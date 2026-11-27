/**
 * Kemi åk 8 – kapitel med färdigskriven teori enligt Lgr22.
 * Varje kapitel följer samma struktur som åk 4–7: introduktion, tre
 * delområden, begrepp, genomfört exempel, samband, sammanfattning,
 * provpunkter, missuppfattning, undersökning och bedömning.
 */
export const kemi8 = {
  'Atomet och periodiska systemet – fördjupning': {
    figures: ['atom-skal'],
    intro: [
      'Atomen består av protoner och neutroner i en liten kärna med elektroner i skal runt omkring. Atomens elektronkonfiguration förklarar varför grundämnen har olika egenskaper och varför de står där de står i periodiska systemet.',
      'I det här kapitlet lär du dig att läsa periodiska systemet som ett mönster av elektronstruktur och att förutsäga hur ett grundämne reagerar.',
    ],
    parts: [
      {
        heading: 'Elektroner i skal',
        paragraphs: [
          'Elektronerna fylls i skal från kärnan och utåt. Det yttersta skalet bestämmer i hög grad ämnets kemiska egenskaper, eftersom det är där reaktioner sker. Atomer strävar efter en stabil elektronstruktur, ofta med fullt yttersta skal.',
          'Antalet valenselektroner avgör om atomen lätt ger bort, tar upp eller delar elektroner. Det förklarar varför alkalimetaller reagerar häftigt med vatten medan ädelgaser knappt reagerar alls.',
          'Skalen fylls i ordningen 2, 8, 8 och därefter 18 elektroner, även om grundskolan oftast stannar vid de tre första. Kalium har elva elektroner i skalet innanför valenselektronen, vilket gör att den yttersta sitter långt från kärnan.',
          'En atom som avger eller tar upp elektroner blir en jon. Natrium bildar Na⁺ och klor bildar Cl⁻, och båda får då samma elektronstruktur som en ädelgas.',
          'Jonladdningen kan förutsägas ur gruppnumret för huvudgrupperna. Metaller till vänster avger elektroner, icke-metaller till höger tar upp, och ädelgaserna har redan fyllda skal.',
        ],
      },
      {
        heading: 'Grupper och perioder',
        paragraphs: [
          'Grundämnen i samma grupp har lika många valenselektroner och därför liknande egenskaper. I period 1–3 finns metaller till vänster, halvmetaller i mitten och icke-metaller till höger.',
          'Elektronegativiteten ökar åt höger i en period och minskar nedåt i en grupp. Därför blir bindningarna mer polära mot syre och fluor, och ämnena får olika löslighet och reaktivitet.',
          'Grupp 1 kallas alkalimetaller och reagerar häftigt med vatten, medan grupp 17 kallas halogener och gärna tar upp en elektron. Grupp 18, ädelgaserna, har fyllda skal och reagerar därför mycket svårt.',
          'Atomradien minskar åt höger i en period och ökar nedåt i en grupp. Det påverkar hur hårt kärnan håller kvar valenselektronerna och därmed hur lätt ämnet reagerar.',
          'Metaller, halvmetaller och icke-metaller bildar tre områden i systemet. Gränsen dem emellan är flytande, och halvmetaller som kisel har egenskaper mitt emellan.',
        ],
      },
      {
        heading: 'Modeller och deras gränser',
        paragraphs: [
          'Bohrs skalmodell är en förenkling som fungerar bra för att förklara periodicitet. Modernare modeller beskriver elektroner som sannolikhetsfördelningar i orbitaler, vilket behövs för att förklara bindningar och spektra.',
          'Ingen modell är en bild av verkligheten; den är ett verktyg. Därför ska du kunna välja modell efter frågan och redovisa vilka förenklingar du gör.',
          'Bohrs modell med cirkelformade banor förklarar periodiciteten men inte varför bindningar uppstår. Därför används den i undervisningen som en första bild, inte som en fullständig beskrivning.',
          'En modell kan bara svara på vissa frågor. Skalmodellen svarar på vilka ämnen som reagerar likartat, medan en bindningsmodell behövs för att förklara varför vatten är polärt.',
          'När du redovisar en modell ska du ange vad den förenklar. Det visar att du förstår skillnaden mellan modellen och det den beskriver.',
        ],
      },
    ],
    concepts: [
      { term: 'valenselektron', text: 'Elektron i atomens yttersta skal, som avgör kemiska egenskaper.' },
      { term: 'elektronkonfiguration', text: 'Hur elektronerna är fördelade i atomens skal.' },
      { term: 'period', text: 'Vågrät rad i periodiska systemet där skalantalet är detsamma.' },
      { term: 'grupp', text: 'Lodrät kolumn där grundämnena har lika många valenselektroner.' },
      { term: 'elektronegativitet', text: 'Ett mått på hur starkt en atom drar till sig elektroner i en bindning.' },
    ],
    example: {
      title: 'Genomfört exempel: förutsäg reaktiviteten',
      steps: [
        { label: '1. Hitta ämnet', text: 'Natrium står i grupp 1, period 3.' },
        { label: '2. Räkna valenselektroner', text: 'Grupp 1 ger en valenselektron.' },
        { label: '3. Resonera', text: 'Atomen avger lätt elektronen och bildar jon med laddning +1.' },
        { label: '4. Jämför', text: 'Magnesium i grupp 2 avger två elektroner och reagerar långsammare.' },
        { label: '5. Slutsats', text: 'Läget i periodiska systemet förutsäger reaktiviteten.' },
      ],
    },
    connections: [
      'Elektronstrukturen förklarar bindningar och reaktioner och knyter ihop kemi med fysikens atommodeller.',
      'Kapitlet förbereder arbetet med bindningstyper, redox och organiska ämnen i åk 9.',
    ],
    summary: [
      'Elektronerna fylls i skal och det yttersta skalet styr de kemiska egenskaperna. Grupper har lika många valenselektroner och liknande reaktivitet.',
      'Elektronegativiteten ökar åt höger och minskar nedåt, vilket påverkar bindningarnas polaritet. Modeller är förenklingar som väljs efter frågan.',
    ],
    exam: [
      'Kunna förklara vad valenselektroner är.',
      'Kunna beskriva hur elektroner fördelas i skal.',
      'Kunna förklara varför grundämnen i samma grupp liknar varandra.',
      'Kunna förutsäga jonladdning utifrån grupptillhörighet.',
      'Kunna förklara hur elektronegativitet varierar.',
      'Kunna resonera om atommodellers förenklingar.',
    ],
    process: {
      title: 'Läs ut ett grundämnes egenskaper ur periodiska systemet',
      steps: [
        { label: '1. Hitta rutan', text: 'Slå upp ämnet och läs atomnumret, som anger antalet protoner i kärnan. Antalet protoner bestämmer vilket grundämne det är.' },
        { label: '2. Bestäm perioden', text: 'Periodnumret talar om hur många elektronskal atomen har. Väte och helium ligger i period 1 och har därför bara ett skal.' },
        { label: '3. Bestäm gruppen', text: 'För grupp 1–2 och 13–18 motsvarar gruppnumret antalet valenselektroner. Det är dessa elektroner som deltar i reaktioner.' },
        { label: '4. Räkna ut skalens innehåll', text: 'Fyll skalen med 2, 8 och 8 elektroner i tur och ordning. Natrium med elva elektroner får då 2, 8, 1.' },
        { label: '5. Förutsäg jonladdningen', text: 'En atom som lätt avger sin enda valenselektron blir en positiv jon, medan en atom som saknar två blir negativ. Laddningen blir ofta ädelgaslika.' },
        { label: '6. Jämför reaktiviteten', text: 'Ju längre en valenselektron sitter från kärnan, desto lättare avges den. Därför reagerar kalium häftigare än litium och fluor häftigare än klor.' },
      ],
      note: 'Periodiska systemet är ordnat efter atomnummer, inte efter atommassa. Det var först när ordningen byggdes på protonantal som alla ämnen hamnade på rätt plats.',
    },
    model: {
      title: 'Modell: elektronskal och valenselektroner',
      formula: 'K 2   L 8   M 8   N 2   (kalium: 2, 8, 8, 1)',
      symbols: [
        { symbol: 'K, L, M, N', meaning: 'beteckningar för elektronskalen räknat inifrån och ut' },
        { symbol: 'valenselektron', meaning: 'elektron i yttersta skalet, den som styr kemiska egenskaper' },
        { symbol: 'period', meaning: 'rad i systemet som anger antalet skal' },
        { symbol: 'grupp', meaning: 'kolumn som anger antalet valenselektroner' },
      ],
      note: 'Skalmodellen är en förenkling: den visar var elektronerna ungefär finns, inte hur de rör sig. För att förklara bindningar behövs en modell där elektronerna beskrivs som sannolikhetsfördelningar.',
    },
    misconceptions: [
      { myth: 'Grundämnen i samma grupp har lika många elektronskal.', correction: 'De har lika många valenselektroner, men antalet skal ökar nedåt i gruppen. Litium har två skal och kalium fyra, trots att båda står i grupp 1.' },
      { myth: 'Periodnumret anger antalet neutroner.', correction: 'Perioden anger antalet elektronskal. Antalet neutroner varierar mellan isotoper av samma grundämne och syns inte i periodiska systemet.' },
      { myth: 'Ett grundämne är en enda atom.', correction: 'Ett grundämne är en sort atomer med samma antal protoner. Ett prov av ämnet består av oerhört många atomer, ofta bundna till varandra.' },
      { myth: 'Elektronerna kretsar kring kärnan som planeter kring solen.', correction: 'Det är en modell, inte en bild av verkligheten. Elektroner har ingen bestämd bana utan beskrivs som sannolikheter att befinna sig i olika områden.' },
    ],

    pitfall: {
      myth: 'Att Bohrs modell är en exakt bild av atomen och att alla grundämnen i en period har liknande egenskaper.',
      correction: 'Bohrs modell är en förenkling, och det är grupptillhörigheten som ger liknande egenskaper.',
    },
    inquiry: 'Jämför reaktionen mellan vatten och små bitar av litium, natrium och kalium och förklara skillnaden med grupp och skalantal.',
    assessment: 'Du visar att du kan området när du kan förklara atomens elektronstruktur och använda periodiska systemet som verktyg.',
  },

  'Kemisk bindning och ämnens egenskaper': {
    figures: ['bindningar'],
    intro: [
      'Bindningarna mellan atomer och molekyler förklarar varför ämnen har olika smältpunkt, löslighet och ledningsförmåga. Jonbindning, kovalent bindning och metallbindning ger helt olika materialegenskaper.',
      'I det här kapitlet lär du dig förutsäga ett ämnes egenskaper utifrån dess bindningstyp.',
    ],
    parts: [
      {
        heading: 'Jonbindning och jonföreningar',
        paragraphs: [
          'I jonföreningar har elektroner överförts från en metall till en icke-metall. Jonerna hålls samman av elektrostatiska krafter i ett regelbundet gitter. Därför är jonföreningar hårda med höga smältpunkter.',
          'Fast jonförening leder inte ström, men en smälta eller lösning gör det eftersom jonerna då kan röra sig. De flesta salter löses i vatten eftersom vattenmolekyler är polära.',
          'Jonbindningar uppstår när en atom avger elektroner och en annan tar upp dem, så att båda får fyllda skal. Jonerna hålls sedan samman av elektrisk attraktion mellan motsatta laddningar.',
          'Eftersom jonerna sitter i ett gitter krävs mycket energi för att bryta upp det, vilket ger höga smältpunkter. Salter som natriumklorid smälter därför först vid omkring 800 grader.',
          'I vatten löses jonerna upp och rör sig fritt, vilket gör saltlösningar ledande. Fast salt leder däremot inte, eftersom laddningarna då sitter fast i gittret.',
        ],
      },
      {
        heading: 'Kovalenta bindningar och molekyler',
        paragraphs: [
          'Kovalenta bindningar uppstår när atomer delar elektroner. Bindningen kan vara opolär eller polär beroende på skillnaden i elektronegativitet. Polära molekyler löses lättare i vatten än opolära.',
          'Mellan molekyler verkar svagare krafter som vätebindningar och van der Waals-krafter. De förklarar varför vatten har hög kokpunkt och varför olja inte blandas med vatten.',
          'I en kovalent bindning delar två atomer på ett elektronpar. Bindningen blir stark när atomerna delar elektroner ungefär lika, som i en kolvätekedja.',
          'Är skillnaden i elektronegativitet måttlig blir bindningen polär, och molekylen får en positiv och en negativ ände. Vattenmolekylen är det mest kända exemplet på detta.',
          'Molekyler hålls ihop av svaga krafter mellan molekylerna, inte av jonbindningar. Därför får molekylära ämnen lägre smältpunkt och kokpunkt än salter av motsvarande storlek.',
          'Bindningsenergin anger hur mycket energi som krävs för att bryta en bindning. Ju starkare bindning, desto mer energi behövs vid kokning eller kemisk reaktion.',
          'Flera molekyler kan ha samma atomslag men olika form, vilket ger olika egenskaper. Formen avgör hur molekylerna passar ihop och varför vissa ämnen reagerar med varandra men inte med andra.',
        ],
      },
      {
        heading: 'Metallbindning och materialval',
        paragraphs: [
          'I metaller är valenselektronerna fria och bildar ett elektrongas som håller jonerna samman. Det ger ledningsförmåga, formbarhet och metallglans. Legeringar blandar metaller för att förbättra hårdhet eller korrosionsmotstånd.',
          'Materialval bygger på egenskaper som hållfasthet, vikt, pris och återvinningsbarhet. Därför kan samma funktion lösas med olika material beroende på krav och sammanhang.',
          'I en metall ligger positiva metalljoner i ett gitter med ett moln av rörliga elektroner omkring. Elektronmolnet förklarar både ledningsförmågan och att metaller kan böjas utan att gå sönder.',
          'Metallens hårdhet beror på hur starkt jonerna hålls ihop. Järn med flera valenselektroner binds hårdare än natrium med en, vilket märks vid bearbetning.',
          'Vid materialval vägs ledningsförmåga, hållfasthet och vikt mot varandra. Aluminium är lätt men mjukt, medan stål är starkare men tyngre, och valet beror på användningen.',
          'Metallbindningen gör att atomlagren kan glida mot varandra utan att bindningarna bryts. Därför kan en metall hamras till tunn plåt medan en saltkristall spricker.',
          'Legeringar blandas för att förbättra egenskaperna: stål tål mer än rent järn och mässing är hårdare än ren koppar. Tillsatsämnena stör metallgittret och ändrar hårdheten.',
        ],
      },
    ],
    concepts: [
      { term: 'jonbindning', text: 'Bindning mellan positivt och negativt laddade joner i ett gitter.' },
      { term: 'kovalent bindning', text: 'Bindning där atomer delar elektronpar.' },
      { term: 'metallbindning', text: 'Bindning i metaller där fria elektroner håller jonerna samman.' },
      { term: 'vätebindning', text: 'Stark dipol-dipolbindning mellan väte och ett elektronegativt atom.' },
      { term: 'polär molekyl', text: 'Molekyl med ojämn laddningsfördelning och därmed dipol.' },
    ],
    example: {
      title: 'Genomfört exempel: förutsäg egenskaper',
      steps: [
        { label: '1. Bestäm bindningstyp', text: 'Natriumklorid består av en metall och en icke-metall.' },
        { label: '2. Slut om strukturen', text: 'Därför är det en jonförening med gitter.' },
        { label: '3. Förutsäg smältpunkt', text: 'Hög, eftersom jonkrafterna är starka.' },
        { label: '4. Förutsäg ledning', text: 'Ledande i lösning men inte i fast form.' },
        { label: '5. Slutsats', text: 'Bindningstypen förklarar egenskaperna.' },
      ],
    },
    connections: [
      'Bindningstyperna förklarar materialegenskaper och knyter ihop kemi med teknik och vardagens material.',
      'Kapitlet förbereder arbetet med löslighet, elektrokemi och polymerer i åk 9.',
    ],
    summary: [
      'Jonbindningar ger hårda ämnen med höga smältpunkter som leder ström i lösning. Kovalenta bindningar ger molekyler vars polaritet styr löslighet.',
      'Metallbindning förklarar ledningsförmåga och formbarhet, och materialval bygger på flera egenskaper samtidigt.',
    ],
    exam: [
      'Kunna skilja på jonbindning, kovalent bindning och metallbindning.',
      'Kunna förklara varför salt leder ström i lösning men inte i fast form.',
      'Kunna förklara vad en polär molekyl är.',
      'Kunna förklara varför vatten har hög kokpunkt.',
      'Kunna ge exempel på hur legeringar används.',
      'Kunna resonera om materialval utifrån egenskaper.',
    ],
    process: {
      title: 'Avgör vilken bindningstyp ett ämne har',
      steps: [
        { label: '1. Ta reda på atomslagen', text: 'Se vilka grundämnen som ingår. Metaller tillsammans med icke-metaller pekar mot jonförening, medan två icke-metaller oftast ger molekyler.' },
        { label: '2. Jämför elektronegativitet', text: 'Slå upp värdena för de ingående atomslagen. Skillnaden anger hur ojämnt elektronerna delas mellan atomerna.' },
        { label: '3. Bestäm bindningstyp', text: 'Liten skillnad ger en opolär kovalent bindning, måttlig skillnad en polär kovalent bindning och stor skillnad en jonbindning.' },
        { label: '4. Bedöm strukturen', text: 'Jonföreningar bygger på ett gitter av joner, medan molekylära ämnen består av avgränsade molekyler. Metallbindning ger ett gitter av positiva joner i ett elektronmoln.' },
        { label: '5. Förutsäg egenskaperna', text: 'Hög smältpunkt och ledningsförmåga i smält form talar för jonförening. Låg smältpunkt och dålig ledning talar för molekyler.' },
        { label: '6. Kontrollera mot ett prov', text: 'Jämför förutsägelsen med hur ämnet faktiskt beter sig i vatten och vid uppvärmning. Stämmer det inte har något antagande varit fel.' },
      ],
      note: 'Bindningstyperna är inte skarpt åtskilda utan bildar en skala. Därför talar man om hur jonisk eller hur kovalent en bindning är, inte om två helt olika slag.',
    },
    model: {
      title: 'Modell: elektronegativitetsskillnad',
      formula: 'ΔEN < 0,4 opolär   ΔEN 0,4–1,7 polär   ΔEN > 1,7 jonisk',
      symbols: [
        { symbol: 'ΔEN', meaning: 'skillnaden i elektronegativitet mellan två bundna atomer' },
        { symbol: 'opolär bindning', meaning: 'bindning där elektronerna delas ungefär lika, som i kolväten' },
        { symbol: 'polär bindning', meaning: 'bindning där elektronerna dras mot den mest elektronegativa atomen' },
        { symbol: 'jonbindning', meaning: 'bindning där elektroner i praktiken flyttats helt mellan atomerna' },
      ],
      note: 'Gränsvärdena är tumregler, inte naturlagar. De hjälper dig att förutsäga egenskaper men måste alltid prövas mot hur ämnet faktiskt beter sig.',
    },
    misconceptions: [
      { myth: 'Jonföreningar består av molekyler.', correction: 'En jonförening består av positiva och negativa joner i ett regelbundet gitter. Det finns ingen avgränsad molekyl som man kan peka ut som enheten.' },
      { myth: 'Allt som innehåller jonbindningar leder ström.', correction: 'Fast salt leder praktiskt taget inte alls, eftersom jonerna sitter fast i gittret. Först när saltet smälter eller löses upp kan jonerna röra sig och leda ström.' },
      { myth: 'Alla metaller är hårda och starka.', correction: 'Hårdheten varierar kraftigt: natrium kan skäras med kniv medan järn är hårt. Skillnaden beror på hur starkt metalljonerna hålls ihop.' },
      { myth: 'En bindning är antingen helt jonisk eller helt kovalent.', correction: 'De flesta bindningar ligger mellan ytterligheterna och kallas polära kovalenta. Bindningstypen är en skala, inte två fack.' },
    ],

    pitfall: {
      myth: 'Att alla ämnen som löses i vatten leder ström och att metaller är hårda för att atomerna sitter fast.',
      correction: 'Socker löses utan att leda ström, och metallers formbarhet beror på att jonlagren kan glida.',
    },
    inquiry: 'Testa ledningsförmåga hos fast salt, saltlösning, sockerlösning och metall och förklara resultaten.',
    assessment: 'Du visar att du kan området när du kan koppla bindningstyp till ämnens egenskaper.',
  },

  'Reaktioner och energiförändringar': {
    figures: ['energidiagram'],
    intro: [
      'Vid kemiska reaktioner bryts bindningar och nya bildas. Det kräver energi och frigör energi, och nettoeffekten avgör om reaktionen är endoterm eller exoterm.',
      'I det här kapitlet lär du dig tolka energidiagram och beräkna energiförändringar i enkla reaktioner.',
    ],
    parts: [
      {
        heading: 'Aktiveringsenergi',
        paragraphs: [
          'För att en reaktion ska starta måste molekylerna kollidera med tillräcklig energi i rätt riktning. Den energi som krävs kallas aktiveringsenergi och motsvarar en energibarriär.',
          'Katalysatorer sänker aktiveringsenergin genom att erbjuda en annan väg för reaktionen. De förbrukas inte och ändrar inte reaktionens energiförändring, bara hur snabbt den sker.',
          'Aktiveringsenergin är den energi som kollisionen mellan partiklarna måste ha för att bindningar ska börja brytas. Utan den fortsätter ämnena att ligga sida vid sida utan att reagera.',
          'Partiklarna i en vätska har olika mycket rörelseenergi, och bara en liten andel har nog för att ta sig över hindret. Vid högre temperatur flyttas fördelningen så att andelen ökar.',
          'En katalysator erbjuder en väg med lägre hinder, men den förbrukas inte och ändrar inte slutläget. Därför kan samma reaktion gå mycket snabbare utan att ge mer energi.',
          'Även en reaktion som totalt avger energi kan behöva en knuff för att starta. Tändstickan ger den knuffen, och därefter räcker värmen från reaktionen själv för att hålla den igång.',
          'Om aktiveringsenergin är mycket hög går reaktionen långsamt trots att den är gynnsam. Omvandlingen av diamant till grafit är ett exempel som knappt märks under en människas livstid.',
        ],
      },
      {
        heading: 'Exoterma och endoterma reaktioner',
        paragraphs: [
          'En exoterm reaktion avger energi till omgivningen och produkterna har lägre energi än reaktanterna. Förbränning och neutralisation är exoterma. En endoterm reaktion tar upp energi och produkterna har högre energi.',
          'Energin bevaras alltid. Vid exoterma reaktioner värms omgivningen upp, vid endoterma kyls den ned. Därför känns det kallt när ammoniumnitrat löses i vatten.',
          'Vid en exoterm reaktion är produkternas energi lägre än reaktanternas, och skillnaden lämnar systemet som värme. Förbränning och neutralisation är typiska exempel.',
          'Vid en endoterm reaktion måste energi tillföras för att produkterna ska bildas. Upplösning av ammoniumnitrat i vatten är ett exempel, och blandningen kyler då omgivningen.',
          'Tecknet på ΔH talar om riktningen medan storleken talar om mängden. Båda behövs för att beskriva en reaktion fullständigt.',
        ],
      },
      {
        heading: 'Beräkningar och tillämpningar',
        paragraphs: [
          'Med kända energimängder kan du beräkna hur mycket värme som bildas, till exempel vid förbränning av etanol. Beräkningen bygger på massan, ämnets energivärde och temperaturändringen i vattnet.',
          'Energiförändringar är centrala i samhället: bränslen, batterier och matens energiinnehåll beskrivs med samma principer. Därför knyter området ihop laborationer med energi- och klimatfrågor.',
          'Vid beräkning av värmemängd antas att all energi stannar i vätskan. I verkligheten värms även behållaren och en del värme läcker ut, så det uppmätta värdet blir lägre.',
          'Genom att räkna om till kJ per mol kan reaktioner jämföras oberoende av försökets storlek. Då syns det vilket bränsle som ger mest energi per mol.',
          'Kunskaperna används vid val av bränsle, dimensionering av värmeelement och bedömning av matens energiinnehåll. Beräkningen är densamma, men frågan varierar.',
          'Vid jämförelse mellan bränslen anges ofta energin per kilogram i stället för per mol. Då syns skillnaden mellan ett lätt bränsle som vätgas och ett tyngre som bensin.',
          'I näringsberäkningar används samma principer för att bestämma energiinnehållet i mat. Fett ger mer energi per gram än kolhydrater och protein, vilket förklarar skillnader i energitäthet.',
        ],
      },
    ],
    concepts: [
      { term: 'aktiveringsenergi', text: 'Den energi som krävs för att en reaktion ska starta.' },
      { term: 'exoterm reaktion', text: 'Reaktion som avger energi till omgivningen.' },
      { term: 'endoterm reaktion', text: 'Reaktion som tar upp energi från omgivningen.' },
      { term: 'entalpiändring', text: 'Skillnaden i energi mellan produkter och reaktanter.' },
      { term: 'katalysator', text: 'Ämne som ger en snabbare reaktion genom att sänka energibarriären, utan att självt förbrukas.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna avgiven energi',
      steps: [
        { label: '1. Väg bränslet', text: '0,50 g etanol förbränns.' },
        { label: '2. Mät temperaturen', text: '100 g vatten värms från 20 till 55 grader.' },
        { label: '3. Beräkna energin', text: '4,18 · 100 · 35 = 14 630 J.' },
        { label: '4. Per gram', text: '14 630 / 0,50 ≈ 29 kJ per gram.' },
        { label: '5. Slutsats', text: 'Värdet kan jämföras med tabellvärde och avvikelsen förklaras av förluster.' },
      ],
    },
    connections: [
      'Energiförändringar knyter ihop kemi med fysikens energi och med samhällets energifrågor.',
      'Kapitlet förbereder arbetet med reaktionshastighet och jämvikt i åk 9.',
    ],
    summary: [
      'Reaktioner kräver aktiveringsenergi, och katalysatorer sänker den. Exoterma reaktioner avger energi, endoterma tar upp energi.',
      'Energin bevaras alltid, och energiförändringar kan beräknas och jämföras med tabellvärden.',
    ],
    exam: [
      'Kunna förklara vad aktiveringsenergi är.',
      'Kunna skilja på exoterm och endoterm reaktion.',
      'Kunna förklara varför en katalysator påskyndar reaktionen utan att förbrukas.',
      'Kunna tolka ett energidiagram.',
      'Kunna beräkna avgiven energi vid uppvärmning av vatten.',
      'Kunna resonera om felkällor i en energimätning.',
    ],
    process: {
      title: 'Mät en reaktions energiförändring',
      steps: [
        { label: '1. Välj en kalorimeter', text: 'Använd en behållare som isolerar väl, till exempel en termos med lock. Utan isolering läcker värme ut och resultatet blir för lågt.' },
        { label: '2. Mät mängden vätska', text: 'Väg vätskan noggrant, eftersom värmemängden är proportionell mot massan. Anteckna massan i gram.' },
        { label: '3. Läs av starttemperaturen', text: 'Låt termometern stabiliseras innan reaktionen startar. Ett för snabbt avläsande ger ett osäkert startvärde.' },
        { label: '4. Blanda och rör', text: 'Sätt igång reaktionen och rör om så att temperaturen blir jämn i hela vätskan. Läs av den högsta eller lägsta temperaturen.' },
        { label: '5. Beräkna värmemängden', text: 'Räkna med q = c · m · ΔT, där vattnets värmekapacitet är 4,18 J per gram och kelvin. Dela sedan med antalet mol för att få entalpin.' },
        { label: '6. Jämför och bedöm', text: 'Jämför med litteraturvärdet och diskutera avvikelsen. Värmeförluster och förenklade antaganden förklarar varför det uppmätta värdet sällan stämmer exakt.' },
      ],
      note: 'En reaktion kan vara exoterm och ändå kräva uppvärmning för att starta. Aktiveringsenergin avgör om reaktionen kommer igång, medan ΔH avgör hur mycket energi som frigörs totalt.',
    },
    model: {
      title: 'Modell: energi i en reaktion',
      formula: 'ΔH = H(produkter) − H(reaktanter)      q = c · m · ΔT',
      symbols: [
        { symbol: 'ΔH', meaning: 'entalpiändring i kJ per mol, negativ när energi avges' },
        { symbol: 'Ea', meaning: 'aktiveringsenergi, den energi som krävs för att starta reaktionen' },
        { symbol: 'q', meaning: 'värmemängd som vätskan tar upp eller avger, i joule' },
        { symbol: 'c', meaning: 'värmekapacitet, för vatten 4,18 J per gram och kelvin' },
      ],
      note: 'Ett negativt ΔH betyder att produkterna har lägre energi än reaktanterna. Tecknet visar energins riktning, inte hur snabbt reaktionen förlopp går.',
    },
    misconceptions: [
      { myth: 'En katalysator gör en endoterm reaktion exoterm.', correction: 'Katalysatorn sänker bara aktiveringsenergin. Energiskillnaden mellan reaktanter och produkter, alltså ΔH, påverkas inte alls.' },
      { myth: 'En endoterm reaktion kan inte ske av sig själv.', correction: 'Den kan ske om den totala oordningen ökar, som när is smälter och tar upp värme från omgivningen. Energi och ordning måste bedömas tillsammans.' },
      { myth: 'Ju mer värme som avges, desto snabbare går reaktionen.', correction: 'Energimängden och hastigheten är två skilda saker. En reaktion kan avge mycket energi men ändå gå långsamt, som rostbildning.' },
      { myth: 'Aktiveringsenergi och reaktionsenergi är samma sak.', correction: 'Aktiveringsenergi är hindret på vägen, medan reaktionsenergin är höjdskillnaden mellan start och slut. En katalysator ändrar bara hindret.' },
    ],

    pitfall: {
      myth: 'Att en katalysator ökar energimängden i reaktionen och att endoterma reaktioner inte sker spontant.',
      correction: 'Katalysatorn sänker bara aktiveringsenergin, och endoterma reaktioner sker när energi tillförs.',
    },
    inquiry: 'Mät temperaturändringen när magnesium löses i saltsyra och avgör om reaktionen är exoterm eller endoterm.',
    assessment: 'Du visar att du kan området när du kan förklara och beräkna energiförändringar i reaktioner.',
  },

  'Mol, molmassa och stökiometri': {
    figures: ['stokiometri', 'molbegreppet'],
    intro: [
      'Mol är kemins mängdenhet och kopplar massa till antal partiklar. Med molmassa kan du räkna om mellan gram och mol, och med molförhållanden kan du beräkna mängder i reaktioner.',
      'I det här kapitlet lär du dig räkna i tre steg: massa till mol, mol via reaktionsformeln och mol till massa.',
    ],
    parts: [
      {
        heading: 'Mol och molmassa',
        paragraphs: [
          'Ett mol innehåller 6,022 · 10²³ partiklar, Avogadros tal. Molmassan är massan av ett mol och anges i gram per mol. För grundämnen anges den av atommassan i periodiska systemet.',
          'För en förening summeras atommassorna för alla atomer i formeln. Vatten har molmassan 18,0 g/mol, vilket gör att 18 g vatten är ett mol.',
          'Ett mol är 6,02 · 10²³ partiklar, vilket är så många att massan blir hanterbar i gram. Molmassan för ett grundämne är ungefär lika stor som atommassan i periodiska systemet.',
          'För en förening adderas atommassorna för alla atomer i formeln. Vatten har molmassan 18,0 gram per mol eftersom två väte och ett syre väger 2,0 + 16,0.',
          'Molmassan fungerar som brygga mellan vågens gram och reaktionens molförhållande. Utan den går det inte att koppla en invägd massa till en formel.',
        ],
      },
      {
        heading: 'Stökiometriska beräkningar',
        paragraphs: [
          'En balanserad reaktionsformel anger molförhållandet mellan reaktanter och produkter. Koefficienterna är nyckeln: 2 mol väte reagerar med 1 mol syre och ger 2 mol vatten.',
          'Beräkningen går från känd massa till mol, använder molförhållandet och omvandlar tillbaka till massa. Det gör det möjligt att beräkna utbyte och avgöra vilken reaktant som begränsar.',
          'Koefficienterna i en balanserad formel ger molförhållandet mellan alla ingående ämnen. Förbränning av metan visar att ett mol metan kräver två mol syre.',
          'Beräkningen går alltid via mol, aldrig direkt mellan massor. Ordningen massa till mol, mol till mol och mol till massa håller ordning på enheterna.',
          'Svaret ska anges med enhet och rimligt antal siffror. Fler decimaler än underlagen medger ger ett falskt intryck av precision.',
          'En balanserad formel kontrolleras genom att antalet atomer av varje slag är lika stort på båda sidor. Stämmer inte det blir molförhållandet fel och hela beräkningen faller.',
          'Vid gaser kan molförhållandet ibland läsas direkt som volymförhållande, eftersom lika stora volymer gas innehåller lika många molekyler vid samma tryck och temperatur.',
        ],
      },
      {
        heading: 'Begränsande reaktant och utbyte',
        paragraphs: [
          'När mängderna inte är i rätt förhållande tar en reaktant slut först. Den begränsar hur mycket produkt som kan bildas och kallas begränsande reaktant.',
          'Det verkliga utbytet är ofta lägre än det teoretiska på grund av förluster, sidoreaktioner och ofullständiga reaktioner. Utbytesprocenten beräknas som verkligt utbyte delat med teoretiskt utbyte.',
          'När två ämnen blandas i andra proportioner än formeln anger tar ett av dem slut först. Det ämnet kallas begränsande reaktant och styr den största möjliga produktmängden.',
          'Att identifiera den begränsande reaktanten kräver att man räknar mol av båda ämnena och jämför med förhållandet i formeln. Massan ensam räcker inte som underlag.',
          'Utbytet beräknas som kvoten mellan faktisk och teoretisk mängd. Ett lågt utbyte kan bero på sidoreaktioner, förluster vid upparbetning eller ofullständig reaktion.',
          'I industrin är det viktigt att känna till den begränsande reaktanten, eftersom överskott av en råvara annars blir onödig kostnad. Därför doseras ämnena ofta nära det ideala förhållandet.',
          'En del reaktioner drivs med avsiktligt överskott av ett billigt ämne för att få ut mer av det dyra. Då är det den dyra råvaran som ska utnyttjas så väl som möjligt.',
        ],
      },
    ],
    concepts: [
      { term: 'mol', text: 'Mängdenhet som motsvarar 6,022 · 10²³ partiklar.' },
      { term: 'molmassa', text: 'Massan av ett mol av ett ämne, i gram per mol.' },
      { term: 'molförhållande', text: 'Förhållandet mellan mängderna i en balanserad reaktionsformel.' },
      { term: 'begränsande reaktant', text: 'Den reaktant som tar slut först och begränsar produktmängden.' },
      { term: 'utbyte', text: 'Hur stor del av den teoretiska produktmängden som faktiskt bildas.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna bildad massa',
      steps: [
        { label: '1. Skriv formeln', text: '2 H₂ + O₂ → 2 H₂O.' },
        { label: '2. Omvandla', text: '4,0 g väte är 2,0 mol.' },
        { label: '3. Använd förhållandet', text: '2 mol väte ger 2 mol vatten.' },
        { label: '4. Beräkna massa', text: '2 mol · 18 g/mol = 36 g vatten.' },
        { label: '5. Kontrollera', text: 'Massan stämmer med massbevarandet.' },
      ],
    },
    connections: [
      'Molberäkningar knyter ihop laborativt arbete med teoretiska modeller och används i all kemisk analys.',
      'Kapitlet förbereder arbetet med koncentration, titrering och jämvikt i åk 9.',
    ],
    summary: [
      'Mol kopplar massa till antal partiklar, och molmassan används för omvandling. Balanserade formler ger molförhållanden för beräkningar.',
      'Den begränsande reaktanten avgör produktmängden, och utbytet anger hur stor del som faktiskt bildas.',
    ],
    exam: [
      'Kunna förklara vad ett mol är.',
      'Kunna beräkna molmassa för en förening.',
      'Kunna omvandla mellan massa och mol.',
      'Kunna använda molförhållande i en beräkning.',
      'Kunna identifiera begränsande reaktant.',
      'Kunna beräkna utbytesprocent.',
    ],
    process: {
      title: 'Räkna en stökiometrisk uppgift steg för steg',
      steps: [
        { label: '1. Skriv reaktionsformeln', text: 'Ställ upp en balanserad formel med rätt koefficienter. Utan balans stämmer inte molförhållandet mellan ämnena.' },
        { label: '2. Räkna om massa till mol', text: 'Dela massan med molmassan: n = m / M. Molmassan fås ur periodiska systemet och anges i gram per mol.' },
        { label: '3. Läs molförhållandet', text: 'Koefficienterna visar hur många mol av varje ämne som reagerar. Förhållandet 1:2 betyder att dubbelt så många mol av det ena ämnet behövs.' },
        { label: '4. Beräkna mängden produkt', text: 'Multiplicera antalet mol reaktant med förhållandet för att få mol produkt. Håll reda på vilket ämne som efterfrågas.' },
        { label: '5. Räkna tillbaka till massa', text: 'Multiplicera antalet mol med produktens molmassa: m = n · M. Då har du svaret i gram i stället för mol.' },
        { label: '6. Kontrollera rimligheten', text: 'Jämför svaret med utgångsmassorna och bedöm storleksordningen. Ett svar som är tyngre än allt utgångsmaterial är orimligt.' },
      ],
      note: 'Vid beräkning av utbyte jämförs den massa som faktiskt bildats med den teoretiskt möjliga. Utbytet anges i procent och är alltid under hundra i ett verkligt försök.',
    },
    model: {
      title: 'Modell: mol, molmassa och molförhållande',
      formula: 'n = m / M        m = n · M        utbyte = m(faktisk) / m(teoretisk)',
      symbols: [
        { symbol: 'n', meaning: 'substansmängd i mol' },
        { symbol: 'm', meaning: 'massa i gram' },
        { symbol: 'M', meaning: 'molmassa i gram per mol, summan av atommassorna i formeln' },
        { symbol: 'utbyte', meaning: 'andelen av den teoretiskt möjliga mängden som faktiskt bildas' },
      ],
      note: 'Begränsande reaktant är det ämne som tar slut först och därför bestämmer hur mycket produkt som kan bildas. Överskottet av det andra ämnet reagerar aldrig.',
    },
    misconceptions: [
      { myth: 'Ett mol väger alltid lika mycket.', correction: 'Ett mol är ett bestämt antal partiklar, inte en bestämd massa. Molmassan skiljer sig mellan ämnen, så ett mol bly väger mycket mer än ett mol vatten.' },
      { myth: 'Man kan räkna på gram direkt i reaktionsformeln.', correction: 'Formelns koefficienter anger molförhållanden, inte massförhållanden. Därför måste massan först räknas om till mol.' },
      { myth: 'Det ämne som finns i störst mängd är alltid begränsande.', correction: 'Begränsande reaktant är det ämne som tar slut först enligt molförhållandet. Ett ämne som finns i stor mängd kan ändå ta slut först om det går åt fler mol av det.' },
      { myth: 'Utbytet kan bli hundra procent i ett skolförsök.', correction: 'En del produkt förloras alltid vid filtrering, överföring och rening. Därför ligger utbytet i praktiken under hundra procent.' },
    ],

    pitfall: {
      myth: 'Att koefficienterna i en formel anger massa och att man kan räkna direkt mellan gram av olika ämnen.',
      correction: 'Koefficienterna anger mol, och omvandling via molmassa krävs alltid.',
    },
    inquiry: 'Lös en känd massa magnesium i saltsyra, samla gas och jämför volymen med teoretiskt beräknad mängd.',
    assessment: 'Du visar att du kan området när du kan genomföra stökiometriska beräkningar med rimlig säkerhet.',
  },

  'Lösningar, koncentration och spädning': {
    figures: ['losning'],
    intro: [
      'Koncentration anger hur mycket löst ämne som finns i en viss volym lösning. Molaritet används i laboratoriet för att bereda lösningar med bestämd styrka.',
      'I det här kapitlet lär du dig bereda, späda och beräkna lösningar och förklara vad som påverkar lösligheten.',
    ],
    parts: [
      {
        heading: 'Molaritet',
        paragraphs: [
          'Molaritet är mängden löst ämne i mol dividerat med lösningens volym i liter. En lösning med 0,50 mol natriumklorid i 1,0 liter har koncentrationen 0,50 mol/dm³.',
          'Vid beredning vägs ämnet upp och löses i mindre volym vatten innan lösningen späds till rätt volym i en mätkolv. Det är viktigt att volymen mäts efter att ämnet lösts.',
          'Molaritet är antalet mol löst ämne per liter lösning och skrivs ofta med enheten M. En lösning med 0,50 mol natriumklorid per liter har koncentrationen 0,50 M.',
          'Koncentrationen gäller volymen färdig lösning, inte volymen tillsatt vatten. Vid beredning fylls därför mätkolven till märket efter att ämnet lösts upp.',
          'Eftersom molmassan kopplar massa till mol kan en bestämd koncentration översättas till en invägning. Det är den vanligaste beräkningen i laboratoriet.',
          'Koncentration kan också anges i massa per volym, som gram per liter, men mol per liter är vanligast i kemiska beräkningar. Enheten gör det möjligt att räkna med formler direkt.',
          'När temperaturen ändras ändras vätskans volym något, vilket påverkar koncentrationen marginellt. Vid noggranna arbeten mäts därför volymen vid en bestämd temperatur.',
        ],
      },
      {
        heading: 'Spädning',
        paragraphs: [
          'Vid spädning är mängden löst ämne konstant medan volymen ökar. Därför gäller att koncentration gånger volym före spädning är lika med koncentration gånger volym efter.',
          'Spädning används för att ställa in rätt koncentration i analyser och för att undvika mättnad. Fel i volymmätning slår direkt igenom i koncentrationen.',
          'Vid spädning tas en liten volym av en stammlösning och späds med lösningsmedel till en större volym. Mängden löst ämne är densamma före och efter.',
          'Sambandet c₁V₁ = c₂V₂ gör att man kan räkna ut vilken volym stammlösning som behövs. Vill man halvera koncentrationen fördubblas volymen.',
          'Spädning används för att få halter inom mätområdet för ett instrument. Att späda för mycket gör att skillnaden mot nollprovet försvinner.',
        ],
      },
      {
        heading: 'Löslighet',
        paragraphs: [
          'Löslighet anger hur mycket av ett ämne som kan lösas i en given mängd lösningsmedel vid en viss temperatur. För de flesta fasta ämnen ökar lösligheten med temperaturen, medan gasers löslighet minskar.',
          'Löslighet beror på polaritet: polära ämnen löses i polära lösningsmedel och opolära i opolära. Mättnad uppstår när ingen mer substans kan lösas och överskottet blir kvar som fast ämne.',
          'Löslighet anger hur mycket av ett ämne som högst kan lösas i en bestämd mängd lösningsmedel vid en viss temperatur. Överskrids gränsen bildas en fällning eller en mättad lösning.',
          'Lösligheten beror på hur väl lösningsmedlets molekyler kan omge de lösta partiklarna. Polära ämnen löser sig i vatten, medan opolära ämnen löser sig i fett.',
          'Temperaturen påverkar lösligheten, men åt olika håll för fasta ämnen och gaser. Därför kan man fälla ut ett salt genom att kyla en mättad lösning.',
          'En mättad lösning innehåller så mycket löst ämne att mer inte kan lösas vid den temperaturen. Tillsätts ändå mer bildas en fällning eller blir ämnet liggande olöst.',
          'Löslighetskurvor visar hur mycket som löser sig vid olika temperaturer och används för att planera omkristallisering. Genom att lösa upp varmt och kyla får man ut ren kristall.',
        ],
      },
    ],
    concepts: [
      { term: 'molaritet', text: 'Koncentration uttryckt i mol löst ämne per liter lösning.' },
      { term: 'spädning', text: 'När volymen ökas utan att mängden löst ämne ändras.' },
      { term: 'löslighet', text: 'Hur mycket av ett ämne som kan lösas i ett lösningsmedel vid given temperatur.' },
      { term: 'mättad lösning', text: 'Lösning som inte kan lösa mer av ämnet vid aktuell temperatur.' },
      { term: 'mätkolv', text: 'Kärl med noggrant angiven volym som används vid beredning av lösningar.' },
    ],
    example: {
      title: 'Genomfört exempel: späd en lösning',
      steps: [
        { label: '1. Utgå från data', text: '100 cm³ av 0,50 mol/dm³ späds till 500 cm³.' },
        { label: '2. Använd sambandet', text: '0,50 · 0,10 = c · 0,50.' },
        { label: '3. Lös ut c', text: 'c = 0,10 mol/dm³.' },
        { label: '4. Kontrollera', text: 'Volymen femdubblas och koncentrationen blir en femtedel.' },
        { label: '5. Slutsats', text: 'Mängden löst ämne är oförändrad vid spädning.' },
      ],
    },
    connections: [
      'Koncentration knyter ihop laborativt arbete med beräkningar och används i analys, medicin och livsmedel.',
      'Kapitlet förbereder arbetet med pH-beräkningar och titrering i åk 9.',
    ],
    summary: [
      'Molaritet anger mol per liter, och beredning kräver noggrann volymmätning. Vid spädning är mängden löst ämne konstant.',
      'Löslighet beror på temperatur och polaritet, och en mättad lösning kan inte lösa mer.',
    ],
    exam: [
      'Kunna beräkna molaritet.',
      'Kunna beskriva hur en lösning bereds korrekt.',
      'Kunna använda sambandet vid spädning.',
      'Kunna förklara vad löslighet beror på.',
      'Kunna förklara vad en mättad lösning är.',
      'Kunna resonera om felkällor vid volymmätning.',
    ],
    process: {
      title: 'Bered en lösning med bestämd koncentration',
      steps: [
        { label: '1. Bestäm volymen', text: 'Välj volym på mätkolven, till exempel 250 ml. Volymen ska mätas vid den temperatur som kolven är kalibrerad för.' },
        { label: '2. Räkna ut massan', text: 'Använd n = c · V för att få antalet mol och multiplicera med molmassan. För 0,100 mol per liter i 250 ml behövs 0,025 mol.' },
        { label: '3. Väg upp ämnet', text: 'Väg på en analysvåg med tillräcklig noggrannhet. Ett fel i invägningen slår igenom direkt i den färdiga koncentrationen.' },
        { label: '4. Lös upp i lite vatten', text: 'Överför ämnet till en bägare och lös upp det i en mindre mängd vatten innan det hälls över i mätkolven.' },
        { label: '5. Fyll till märket', text: 'Spola över rester och fyll på till märket med pipett. Menisken ska ligga i höjd med märket, inte över.' },
        { label: '6. Blanda och märk', text: 'Vänd kolven flera gånger så att koncentrationen blir jämn. Märk flaskan med ämne, koncentration och datum.' },
      ],
      note: 'Koncentrationen anges i mol per liter, förkortat M. Att bereda en lösning med bestämd halt är grunden för titrering och alla kvantitativa försök.',
    },
    model: {
      title: 'Modell: koncentration och spädning',
      formula: 'c = n / V        n = c · V        c₁ · V₁ = c₂ · V₂',
      symbols: [
        { symbol: 'c', meaning: 'koncentration i mol per liter' },
        { symbol: 'n', meaning: 'substansmängd i mol' },
        { symbol: 'V', meaning: 'volym i liter, inte milliliter' },
        { symbol: 'c₁V₁ = c₂V₂', meaning: 'sambandet vid spädning, där mängden ämne är oförändrad' },
      ],
      note: 'Vid spädning ändras volymen men inte mängden ämne. Därför sjunker koncentrationen proportionellt när volymen ökar.',
    },
    misconceptions: [
      { myth: 'Koncentrationen ökar när man häller lösningen i en mindre bägare.', correction: 'Koncentrationen beror på mängden ämne och volymen, inte på kärlets form. Hälls lösningen i ett mindre kärl blir volymen densamma.' },
      { myth: 'Man kan blanda milliliter och liter hur som helst i formeln.', correction: 'Enheterna måste stämma: volymen ska anges i liter om koncentrationen är mol per liter. Annars blir svaret tusen gånger fel.' },
      { myth: 'Alla ämnen löser sig bättre i varmt vatten.', correction: 'De flesta fasta salter löser sig bättre varmt, men gaser löser sig sämre när temperaturen stiger. Därför blir varm läsk snabbt avslagen.' },
      { myth: 'Spädning förändrar mängden lösta ämnen.', correction: 'Vid spädning tillsätts bara lösningsmedel, så mängden lösta ämnen är oförändrad. Det är därför c₁V₁ = c₂V₂ gäller.' },
    ],

    pitfall: {
      myth: 'Att man kan späda genom att hälla vatten i mätkolven efter att ha mätt volymen fel och att koncentrationen är densamma som mängden.',
      correction: 'Volymen ska ställas in efter lösning, och koncentrationen är mängd per volym.',
    },
    inquiry: 'Bered 250 cm³ av en lösning med given koncentration och späd den sedan till tre olika koncentrationer.',
    assessment: 'Du visar att du kan området när du kan bereda och beräkna lösningar med god noggrannhet.',
  },

  'Syror, baser och pH-beräkningar': {
    figures: ['ph-skala'],
    intro: [
      'En syra avger vätejoner och en bas tar upp dem. Hur många vätejoner som finns i lösningen uttrycks med pH, som är en logaritmisk skala.',
      'I det här kapitlet lär du dig beräkna pH och koncentration för starka syror och baser och förstå varför buffrar håller pH stabilt.',
    ],
    parts: [
      {
        heading: 'Syror och baser',
        paragraphs: [
          'Starka syror som saltsyra avger nästan alla sina vätejoner i vatten, medan svaga syror bara gör det delvis. Därför ger samma koncentration av en svag syra ett högre pH än den starka.',
          'Baser kan vara hydroxider som avger hydroxidjoner eller ämnen som tar upp vätejoner, som ammoniak. Vid neutralisation bildas vatten och ett salt, och pH närmar sig 7.',
          'En syra är ett ämne som kan avge en proton till vattnet, medan en bas kan ta upp en proton. Vid reaktionen bildas en vätejon och en hydroxidjon som tillsammans ger vatten.',
          'Starka syror som saltsyra avger nästan alla sina protoner i utspädd lösning. Svaga syror som ättiksyra avger bara en liten del, vilket ger ett högre pH vid samma koncentration.',
          'Baser kan vara hydroxider eller ämnen som ammoniak, vilka tar upp protoner från vattnet. Båda höjer pH, men genom olika mekanismer.',
        ],
      },
      {
        heading: 'pH-skalan',
        paragraphs: [
          'pH definieras som den negativa tiologaritmen av vätejonkoncentrationen. En lösning med 0,010 mol/dm³ vätejoner har pH 2, och en ändring på en pH-enhet motsvarar en tiofaldig ändring av koncentrationen.',
          'Vid 25 grader är pH 7 neutralt, lägre värden är sura och högre basiska. Skalan är temperaturberoende, vilket är viktigt i noggranna sammanhang.',
          'Skalan går från 0 till 14 vid rumstemperatur, med 7 som neutralt värde. Eftersom skalan är logaritmisk motsvarar en enhet tio gånger ändrad halt.',
          'Indikatorer byter färg inom ett bestämt pH-intervall, vilket gör dem användbara för grov bestämning. För noggranna värden krävs en kalibrerad pH-meter.',
          'Vid beräkning av pH för en stark syra kan koncentrationen användas direkt, eftersom den avger alla protoner. För svaga syror krävs mer avancerade beräkningar som ligger utanför grundskolan.',
        ],
      },
      {
        heading: 'Buffrar och tillämpningar',
        paragraphs: [
          'En buffert består av en svag syra och dess bas och motstår pH-förändringar när små mängder syra eller bas tillsätts. Blodet hålls inom ett snävt pH-intervall av buffertsystem, och avvikelser kan vara livshotande.',
          'I vardagen används syror och baser i matlagning, rengöring och jordbruk. Att mäta pH med indikator eller pH-meter är en vanlig laborativ färdighet som kräver kalibrering.',
          'En buffert består av en svag syra och dess salt och motstår pH-förändringar. Blodet hålls på pH 7,4 av ett sådant system, vilket är nödvändigt för att enzymerna ska fungera.',
          'I vardagen används buffertar i läkemedel, livsmedel och kosmetika för att hålla pH stabilt. Även jordens pH regleras delvis av buffrande ämnen i marken.',
          'Kunskaper om pH behövs vid bedömning av försurning, vattenrening och livsmedelshantering. I alla sammanhang är det halten vätejoner som styr effekterna.',
        ],
      },
    ],
    concepts: [
      { term: 'syra', text: 'Ämne som avger vätejoner i vatten.' },
      { term: 'bas', text: 'Ämne som tar upp vätejoner eller avger hydroxidjoner i vatten.' },
      { term: 'pH', text: 'Negativ tiologaritm av vätejonkoncentrationen.' },
      { term: 'neutralisation', text: 'Reaktion mellan syra och bas som ger salt och vatten.' },
      { term: 'buffert', text: 'Lösning som motstår förändringar i pH.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna pH',
      steps: [
        { label: '1. Bestäm syran', text: 'Saltsyra är stark och avger alla vätejoner.' },
        { label: '2. Läs koncentrationen', text: '0,0010 mol/dm³ ger samma halt vätejoner.' },
        { label: '3. Beräkna', text: 'pH = −log(0,0010) = 3,0.' },
        { label: '4. Kontrollera', text: 'Värdet är surt och rimligt för en utspädd syra.' },
        { label: '5. Jämför', text: 'Tio gånger lägre koncentration ger pH 4,0.' },
      ],
    },
    connections: [
      'Syror och baser knyter ihop kemiska beräkningar med kroppens reglering, miljö och vardagskemi.',
      'Kapitlet förbereder arbetet med titrering, buffrar och analytisk kemi i åk 9.',
    ],
    summary: [
      'Syror avger vätejoner och baser tar upp dem. pH är en logaritmisk skala där en enhet motsvarar tiofaldig koncentrationsändring.',
      'Buffrar håller pH stabilt, och pH-mätning kräver kalibrering för tillförlitliga värden.',
    ],
    exam: [
      'Kunna definiera syra och bas.',
      'Kunna skilja på stark och svag syra.',
      'Kunna beräkna pH för en stark syra.',
      'Kunna förklara vad en pH-ändring på en enhet innebär.',
      'Kunna förklara hur en buffert fungerar.',
      'Kunna resonera om varför blodets pH måste regleras.',
    ],
    process: {
      title: 'Bestäm pH i en lösning och bedöm syran',
      steps: [
        { label: '1. Bestäm lösningens art', text: 'Avgör om ämnet är en syra, en bas eller ett salt. Syror avger protoner till vattnet, medan baser tar upp protoner.' },
        { label: '2. Kontrollera styrkan', text: 'Starka syror avger nästan alla sina protoner, svaga bara en liten del. Det avgör om koncentrationen kan användas direkt i pH-beräkningen.' },
        { label: '3. Mät pH', text: 'Använd pH-papper för en grov bestämning eller en pH-meter för noggrann mätning. Kalibrera mätaren mot buffertar före användning.' },
        { label: '4. Beräkna vid behov', text: 'För en stark syra gäller pH = −lg[H⁺], där vätejonkoncentrationen är lika stor som syrans koncentration. Var noga med att ange koncentrationen i mol per liter.' },
        { label: '5. Bedöm resultatet', text: 'Ett pH under 7 betyder sur lösning, över 7 basisk och exakt 7 neutral vid rumstemperatur. Jämför med förväntat värde.' },
        { label: '6. Koppla till sammanhanget', text: 'Relatera pH till användningen, som magsäckens surhet eller blodets snäva intervall. Då syns varför reglering är viktig i levande system.' },
      ],
      note: 'pH-skalan är logaritmisk: en ändring på en enhet motsvarar tio gånger högre eller lägre halt av vätejoner. Därför är skillnaden mellan pH 3 och pH 5 hundra gånger.',
    },
    model: {
      title: 'Modell: pH och vätejonkoncentration',
      formula: 'pH = −lg[H⁺]        [H⁺] · [OH⁻] = 10⁻¹⁴',
      symbols: [
        { symbol: 'pH', meaning: 'ett mått på halten vätejoner, där lågt värde betyder surt' },
        { symbol: '[H⁺]', meaning: 'vätejonkoncentration i mol per liter' },
        { symbol: '[OH⁻]', meaning: 'hydroxidjonkoncentration i mol per liter' },
        { symbol: 'buffert', meaning: 'lösning som motstår pH-förändringar vid tillsats av syra eller bas' },
      ],
      note: 'Vid 25 grader är vattnets jonprodukt 10⁻¹⁴, vilket ger neutralt pH 7. Vid andra temperaturer förskjuts det neutrala värdet något.',
    },
    misconceptions: [
      { myth: 'pH 0 betyder att det inte finns några vätejoner.', correction: 'pH 0 motsvarar tvärtom en mycket hög halt vätejoner, en mol per liter. Lågt pH betyder surt, inte tomt.' },
      { myth: 'En stark syra har alltid lågt pH oavsett koncentration.', correction: 'pH beror både på styrkan och på koncentrationen. En mycket utspädd stark syra kan ha högre pH än en koncentrerad svag syra.' },
      { myth: 'Buffertar gör lösningen helt oförändrad.', correction: 'En buffert dämpar pH-förändringen inom ett begränsat område men kan överbelastas. Tillsätts för mycket syra eller bas ändras pH ändå.' },
      { myth: 'Alla syror fräter på huden.', correction: 'Frätande egenskaper varierar kraftigt mellan syror och beror på koncentrationen. Starka syror i hög koncentration är farligast, medan utspädda kan hanteras varsamt.' },
    ],

    pitfall: {
      myth: 'Att pH är en linjär skala och att alla syror med samma koncentration ger samma pH.',
      correction: 'Skalan är logaritmisk, och svaga syror ger högre pH eftersom de bara delvis avger vätejoner.',
    },
    inquiry: 'Mät pH i hushållsprodukter och jämför med beräknade värden för utspädda lösningar.',
    assessment: 'Du visar att du kan området när du kan beräkna pH och förklara syrors och basers egenskaper.',
  },

  'Salter, fällning och neutralisation': {
    figures: ['jonkristall'],
    intro: [
      'Salter bildas vid neutralisation och består av katjoner och anjoner. Vissa salter är svårlösliga och bildar fällning när jonerna möts i lösning.',
      'I det här kapitlet lär du dig skriva jonreaktioner och förutsäga när en fällning uppstår.',
    ],
    parts: [
      {
        heading: 'Neutralisation',
        paragraphs: [
          'Vid neutralisation reagerar vätejoner med hydroxidjoner och bildar vatten. Kvar blir saltets joner i lösning. Reaktionen är exoterm och kan följas med temperaturmätning.',
          'Formeln visar molförhållandet: saltsyra och natriumhydroxid reagerar ett till ett, medan svavelsyra kräver två hydroxidjoner per syramolekyl.',
          'Vid neutralisation reagerar vätejoner från syran med hydroxidjoner från basen och bildar vatten. Samtidigt blir syrans anjon och basens katjon kvar som ett salt.',
          'Reaktionen är exoterm, eftersom bildningen av vattenbindningar frigör energi. Vid titrering märks det som en svag temperaturhöjning i lösningen.',
          'I magsäcken neutraliseras saltsyra av bikarbonat i tarmen, och i trädgården används kalk för att höja pH i sur jord. Samma princip gäller i båda fallen.',
          'Vid titrering används en byrett som ger noggrann volymmätning och en indikator som visar omslaget. Ur den förbrukade volymen beräknas syrans eller basens koncentration.',
          'Neutralisation används vid behandling av surt avfall och vid reglering av pH i processvatten. Dosen måste beräknas så att vattnet varken blir surt eller starkt basiskt.',
        ],
      },
      {
        heading: 'Fällningsreaktioner',
        paragraphs: [
          'När två lösningar blandas kan svårlösliga jonkombinationer bilda fast fällning. Silverjoner och kloridjoner ger silverklorid, som är mycket svårlösligt och används som test för klorid.',
          'Fällning används i vattenrening och i analys för att avlägsna eller påvisa joner. Fällningen avskiljs genom filtrering eller centrifugering.',
          'En fällning uppstår när två lösliga salter blandas och en kombination av joner är olöslig. Jonerna lämnar då lösningen och bildar ett fast ämne som kan filtreras bort.',
          'Fällning används för att påvisa joner i okända prover, till exempel klorid med silvernitrat. En vit fällning av silverklorid är ett tydligt tecken.',
          'Fällning används också för att rena vatten, där tungmetaller fälls ut som svårlösliga föreningar. Slam som bildas måste sedan tas om hand som avfall.',
          'För att en fällning ska bildas måste jonkoncentrationerna överstiga löslighetsprodukten för föreningen. Därför kan en utfällning utebli om lösningarna är mycket utspädda.',
          'Vid gravimetrisk analys fälls ämnet ut, filtreras, torkas och vägs. Massan av den torra fällningen ger då ett mått på mängden av det sökta ämnet i provet.',
        ],
      },
      {
        heading: 'Salter i vardag och miljö',
        paragraphs: [
          'Salter finns i kroppen som elektrolyter och är viktiga för nervsignaler och vätskebalans. I miljön kan salter från vägsalt och gödning påverka vattendrag och växtliv.',
          'Gödselmedel innehåller nitrater och fosfater som kan ge övergödning. Därför är kunskap om salters löslighet och spridning viktig för hållbar markanvändning.',
          'Koksalt, bikarbonat och gödselmedel är alla salter med stor betydelse i vardagen. Deras egenskaper beror på vilka joner de innehåller.',
          'Vägsalt sprids för att smälta is, men saltet följer med smältvattnet ut i mark och vattendrag. Där kan det påverka växter och djur som är känsliga för salthalt.',
          'Gödselmedel innehåller kväve och fosfor som salter, och övergödning uppstår när mer näring tillförs än vad växterna kan ta upp. Därför är doseringen viktig.',
        ],
      },
    ],
    concepts: [
      { term: 'salt', text: 'Förening av en katjon och en anjon som bildas vid neutralisation.' },
      { term: 'katjon', text: 'Positivt laddad jon.' },
      { term: 'anjon', text: 'Negativt laddad jon.' },
      { term: 'fällning', text: 'Fast ämne som bildas när svårlösliga joner möts i lösning.' },
      { term: 'elektrolyt', text: 'Ämne som leder ström i lösning eller smälta genom sina joner.' },
    ],
    example: {
      title: 'Genomfört exempel: förutsäg fällning',
      steps: [
        { label: '1. Läs lösningarna', text: 'Silvernitrat och natriumklorid blandas.' },
        { label: '2. Byt partner', text: 'Silver och klorid bildar silverklorid.' },
        { label: '3. Bedöm löslighet', text: 'Silverklorid är svårlösligt och fälls ut.' },
        { label: '4. Skriv formel', text: 'Ag⁺ + Cl⁻ → AgCl(s).' },
        { label: '5. Slutsats', text: 'Fällningen visar att kloridjoner finns i lösningen.' },
      ],
    },
    connections: [
      'Salter knyter ihop neutralisation med vattenrening, jordbruk och kroppens elektrolytbalans.',
      'Kapitlet förbereder arbetet med titrering och vattenanalys i åk 9.',
    ],
    summary: [
      'Vid neutralisation bildas salt och vatten. Svårlösliga jonkombinationer ger fällning som kan användas för att påvisa joner.',
      'Salter är viktiga i kroppen men kan ge miljöproblem genom övergödning och vägsalt.',
    ],
    exam: [
      'Kunna förklara vad som bildas vid neutralisation.',
      'Kunna skriva en jonreaktion för fällning.',
      'Kunna förutsäga om en fällning uppstår.',
      'Kunna förklara hur fällning kan avskiljas.',
      'Kunna ge exempel på salter i kroppen.',
      'Kunna resonera om gödselmedels miljöpåverkan.',
    ],
    process: {
      title: 'Genomför en neutralisation och isolera saltet',
      steps: [
        { label: '1. Välj syra och bas', text: 'Bestäm vilket salt du vill bilda och välj därför syra och bas med rätt joner. Saltsyra och natriumhydroxid ger natriumklorid.' },
        { label: '2. Mät upp volymerna', text: 'Använd mätcylinder eller pipett så att mängderna blir kända. Vid titrering behövs exakta volymer för att beräkna åtgången.' },
        { label: '3. Tillsätt indikator', text: 'Några droppar indikator visar när lösningen blir neutral. Färgomslaget är den punkt där mängden syra precis räcker till basen.' },
        { label: '4. Tillsätt droppvis', text: 'Låt basen droppa ned under omrörning och minska takten nära omslaget. Ett enda droppsfel kan flytta pH flera enheter.' },
        { label: '5. Indunsta lösningen', text: 'Värm försiktigt så att vattnet avdunstar. Kvar blir saltet, som kan vägas och jämföras med den teoretiska mängden.' },
        { label: '6. Beräkna och bedöm', text: 'Räkna ut mängden salt ur volym och koncentration och jämför med det som vägdes upp. Skillnaden beror på förluster och på indikatorns omslagspunkt.' },
      ],
      note: 'Neutralisation är en exoterm reaktion, eftersom bindningarna i vattnet är starkare än jonernas bindning till vattnet. Därför stiger temperaturen när syra och bas blandas.',
    },
    model: {
      title: 'Modell: neutralisation och fällning',
      formula: 'H⁺ + OH⁻ → H₂O        Ag⁺ + Cl⁻ → AgCl(s)',
      symbols: [
        { symbol: 'H⁺', meaning: 'vätejon från syran som avges till vattnet' },
        { symbol: 'OH⁻', meaning: 'hydroxidjon från basen som tar upp protonen' },
        { symbol: '(s)', meaning: 'markering att ämnet faller ut som fast fällning' },
        { symbol: 'salt', meaning: 'jonförening som bildas av syrans anjon och basens katjon' },
      ],
      note: 'En fällning bildas när två lösningar blandas och en av kombinationerna är olöslig. Då lämnar jonerna lösningen som ett fast ämne.',
    },
    misconceptions: [
      { myth: 'Vid neutralisation försvinner ämnena.', correction: 'Jonerna finns kvar men bildar vatten och ett salt. Massan bevaras, även om lösningen inte längre är sur eller basisk.' },
      { myth: 'Neutral betyder att lösningen är ren.', correction: 'Neutral betyder bara att pH är 7. Lösningen kan fortfarande innehålla andra joner, till exempel natrium och klorid.' },
      { myth: 'Alla salter löser sig i vatten.', correction: 'Många salter är svårlösliga, som silverklorid och bariumsulfat. Det är just därför de kan användas för att påvisa joner genom fällning.' },
      { myth: 'Neutralisation sker bara mellan starka syror och baser.', correction: 'Även svaga syror neutraliseras av baser, men pH vid omslaget blir högre än 7. Därför väljs indikator efter vilken syra och bas som används.' },
    ],

    pitfall: {
      myth: 'Att alla salter löses i vatten och att neutralisation alltid ger en lösning med pH 7 oavsett mängderna.',
      correction: 'Många salter är svårlösliga, och pH beror på om syra eller bas finns i överskott.',
    },
    inquiry: 'Blanda lösningar parvis och undersök vilka kombinationer som ger fällning. Skriv jonreaktioner.',
    assessment: 'Du visar att du kan området när du kan förklara neutralisation och förutsäga fällningar.',
  },

  'Redox: oxidation och reduktion': {
    figures: ['rost'],
    intro: [
      'Vid redoxreaktioner överförs elektroner från ett ämne till ett annat. Oxidation innebär att ett ämne avger elektroner, reduktion att det tar upp elektroner. Processerna sker alltid samtidigt.',
      'I det här kapitlet lär du dig identifiera oxidationstal och balansera enkla redoxreaktioner.',
    ],
    parts: [
      {
        heading: 'Oxidationstal',
        paragraphs: [
          'Oxidationstal anger hur många elektroner en atom har tagit upp eller avgivit i en förening. I en neutral förening summerar oxidationstalen till noll, och i en jon till jonens laddning.',
          'Syre har oftast oxidationstal −2 och väte +1. När oxidationstalet ökar har oxidation skett, när det minskar har reduktion skett.',
          'Oxidationstal är ett bokföringssätt för elektroner och anger hur många elektroner en atom formellt har tagit upp eller avgett. I en jonförening motsvarar talet jonladdningen.',
          'Reglerna gör att oxidationstalen kan räknas ut även i molekyler: syre får −2, väte +1 och ett grundämne i ren form får 0. Summan ska alltid stämma med laddningen.',
          'Genom att jämföra oxidationstal före och efter en reaktion syns vilka atomer som förlorat och vilka som tagit upp elektroner. Det ger en entydig bild av redoxförloppet.',
        ],
      },
      {
        heading: 'Redoxpar och balansering',
        paragraphs: [
          'Varje redoxreaktion består av ett oxidationspar och ett reduktionspar. Antalet avgivna elektroner måste vara lika med antalet upptagna, annars är reaktionen inte balanserad.',
          'Vid balansering delas reaktionen upp i två halvreaktioner som balanseras var för sig och sedan kombineras. Det ger en kontrollerbar metod även för komplicerade reaktioner.',
          'Ett redoxpar består av den oxiderade och den reducerade formen av samma ämne, som Fe²⁺ och Fe³⁺. Paret visar hur många elektroner som kan överföras.',
          'Vid balansering delas reaktionen upp i en oxidationsdel och en reduktionsdel. Delreaktionerna multipliceras sedan så att antalet elektroner blir lika stort.',
          'Balanseringen kontrolleras genom att både atomslag och laddning stämmer på båda sidor. Stämmer laddningen inte är någon elektron obeaktad.',
          'Delreaktionerna skrivs separat med elektroner utsatta, eftersom de visar hur många elektroner som överförs. Sedan adderas de efter multiplikation till en gemensam formel.',
          'I sur lösning kan vätejoner och vatten användas för att balansera syre och väte i delreaktionerna. Det är samma princip som används vid balansering av redox i laboratoriet.',
        ],
      },
      {
        heading: 'Redox i vardag och teknik',
        paragraphs: [
          'Rost är oxidation av järn i närvaro av syre och vatten. Förbränning är redox där bränslet oxideras och syret reduceras. Batterier och bränsleceller bygger också på redoxreaktioner.',
          'Korrosionsskydd som galvanisering fungerar genom att ett oädlare metallskikt oxideras först och skyddar materialet under. Därför är kunskap om ädla och oädla metaller praktiskt användbar.',
          'Rost är en redoxreaktion där järn oxideras av syre i närvaro av vatten. Skyddsfärg och galvanisering fungerar genom att hindra syret från att nå metallen.',
          'Batterier och bränsleceller omvandlar kemisk energi till elektrisk genom att skilja oxidation och reduktion åt. Elektronerna tvingas då gå genom en yttre krets.',
          'I cellandningen oxideras glukos och syre reduceras till vatten. Energin som frigörs binds i ATP och används av cellen.',
          'Fotografering byggde tidigare på redoxreaktioner där silverjoner reducerades till metalliskt silver. Samma princip används i speglar och i vissa typer av sensorer.',
          'I vattenrening används oxidationsmedel för att bryta ned organiskt material och oskadliggöra bakterier. Klor och ozon är vanliga exempel på sådana medel.',
        ],
      },
    ],
    concepts: [
      { term: 'oxidation', text: 'När ett ämne avger elektroner och oxidationstalet ökar.' },
      { term: 'reduktion', text: 'När ett ämne tar upp elektroner och oxidationstalet minskar.' },
      { term: 'redoxreaktion', text: 'Reaktion där elektroner överförs mellan ämnen.' },
      { term: 'oxidationstal', text: 'Ett tal som anger atomens laddningstillstånd i en förening.' },
      { term: 'halvreaktion', text: 'Den del av en redoxreaktion som visar oxidation eller reduktion separat.' },
    ],
    example: {
      title: 'Genomfört exempel: analysera redox',
      steps: [
        { label: '1. Skriv reaktionen', text: 'Zn + Cu²⁺ → Zn²⁺ + Cu.' },
        { label: '2. Bestäm förändring', text: 'Zink går från 0 till +2 och koppar från +2 till 0.' },
        { label: '3. Identifiera oxidation', text: 'Zink oxideras och avger två elektroner.' },
        { label: '4. Identifiera reduktion', text: 'Kopparjoner tar upp elektronerna och reduceras.' },
        { label: '5. Slutsats', text: 'Elektronöverföringen förklarar att reaktionen är redox.' },
      ],
    },
    connections: [
      'Redox knyter ihop reaktioner med korrosion, batterier och energiomvandling i samhället.',
      'Kapitlet förbereder arbetet med elektrokemi och elektrolys i åk 9.',
    ],
    summary: [
      'Oxidation är elektronavgivning och reduktion elektronupptagning, och de sker alltid tillsammans. Oxidationstal används för att avgöra vad som oxideras.',
      'Balansering sker genom halvreaktioner, och redox förklarar rost, förbränning och batterier.',
    ],
    exam: [
      'Kunna definiera oxidation och reduktion.',
      'Kunna bestämma oxidationstal i en förening.',
      'Kunna identifiera vad som oxideras i en reaktion.',
      'Kunna balansera en enkel redoxreaktion.',
      'Kunna förklara varför rost är en redoxreaktion.',
      'Kunna resonera om hur galvanisering skyddar järn.',
    ],
    process: {
      title: 'Avgör vad som oxideras och reduceras',
      steps: [
        { label: '1. Skriv formeln', text: 'Utgå från den balanserade reaktionsformeln. Redox kan bara bedömas när alla ingående ämnen är kända.' },
        { label: '2. Bestäm oxidationstal', text: 'Räkna ut oxidationstalen med reglerna: grundämne noll, syre −2 och väte +1 i föreningar. Summan ska motsvara laddningen.' },
        { label: '3. Jämför före och efter', text: 'Se vilket grundämne som får högre oxidationstal och vilket som får lägre. Ändringen visar vad som händer med elektronerna.' },
        { label: '4. Läs ut oxidationen', text: 'Det ämne vars oxidationstal ökar avger elektroner och oxideras. Oxidation är alltså en förlust av elektroner.' },
        { label: '5. Läs ut reduktionen', text: 'Det ämne vars oxidationstal minskar tar upp elektroner och reduceras. Båda sker samtidigt, eftersom elektroner inte kan försvinna.' },
        { label: '6. Balansera elektronerna', text: 'Justera koefficienterna så att antalet avgivna elektroner är lika stort som antalet upptagna. Först då är formeln balanserad.' },
      ],
      note: 'Redoxreaktioner driver både rostbildning och cellandning. I cellandningen fungerar syre som oxidationsmedel och tar upp elektroner från glukosen.',
    },
    model: {
      title: 'Modell: oxidationstal och elektronöverföring',
      formula: 'oxidation: oxidationstal ökar (elektroner avges)   reduktion: oxidationstal minskar',
      symbols: [
        { symbol: 'oxidationstal', meaning: 'ett tal som visar hur många elektroner en atom formellt har tagit upp eller avgett' },
        { symbol: 'oxidationsmedel', meaning: 'ämne som tar upp elektroner och därför själv reduceras' },
        { symbol: 'reduktionsmedel', meaning: 'ämne som avger elektroner och därför själv oxideras' },
        { symbol: 'redoxpar', meaning: 'den oxiderade och den reducerade formen av samma ämne' },
      ],
      note: 'Oxidation och reduktion sker alltid tillsammans, eftersom varje avgiven elektron måste tas upp av någon annan partikel. Därför kallas de gemensamt redoxreaktioner.',
    },
    misconceptions: [
      { myth: 'Oxidation betyder att syre alltid ingår.', correction: 'Oxidation betyder förlust av elektroner och kan ske utan syre, som när natrium reagerar med klor. Namnet kommer från de första kända reaktionerna med syre.' },
      { myth: 'Reduktion betyder att ämnet minskar i mängd.', correction: 'Reduktion betyder att ämnet tar upp elektroner. Mängden ämne behöver inte minska, och i en balanserad reaktion bevaras alla atomer.' },
      { myth: 'Ett ämne kan oxideras utan att något annat reduceras.', correction: 'Elektroner kan inte försvinna, så varje oxidation kräver en samtidig reduktion. De två delreaktionerna hör oupplösligt ihop.' },
      { myth: 'Rost är bara färg som försvinner från metallen.', correction: 'Rost är ett nytt ämne, järnoxid, som bildas när järn oxideras av syre och vatten. Metallen omvandlas och förlorar hållfasthet.' },
    ],

    pitfall: {
      myth: 'Att oxidation alltid innebär att syre är inblandat och att reduktion betyder att ämnet minskar i massa.',
      correction: 'Oxidation handlar om elektroner, inte om syre, och massan ändras inte av reduktion i sig.',
    },
    inquiry: 'Lägg en järnspik i kopparsulfatlösning och en koppartråd i zinkjonlösning. Förklara skillnaderna med redox.',
    assessment: 'Du visar att du kan området när du kan identifiera och balansera redoxreaktioner.',
  },

  'Elektrokemi: galvaniska element och elektrolys': {
    figures: ['galvanisk-cell'],
    intro: [
      'I ett galvaniskt element omvandlas kemisk energi till el, medan elektrolys använder el för att driva en kemisk reaktion. Båda bygger på redoxreaktioner som separeras i två halvceller.',
      'I det här kapitlet lär du dig hur ett batteri fungerar och vad som krävs för elektrolys.',
    ],
    parts: [
      {
        heading: 'Galvaniska element',
        paragraphs: [
          'I ett galvaniskt element oxideras en metall vid anoden och joner reduceras vid katoden. Elektronerna går genom en yttre krets och jonerna vandrar genom en saltbrygga så att laddningen utjämnas.',
          'Spänningen beror på skillnaden i reaktivitet mellan metallerna. Ju längre ifrån varandra i spänningsserien de står, desto högre spänning kan elementet ge.',
          'Ett galvaniskt element består av två halvceller med olika metaller, förbundna med en saltbrygga och en yttre krets. Skillnaden i metallernas benägenhet att avge elektroner ger cellspänningen.',
          'I anoden sker oxidation, där metallen övergår till joner och avger elektroner. I katoden tar jonerna upp elektroner och fälls ut som metall.',
          'Cellspänningen beror på skillnaden mellan halvcellernas potential. Ju mer ädla metaller som ingår, desto lägre spänning ger kombinationen.',
        ],
      },
      {
        heading: 'Elektrolys',
        paragraphs: [
          'Vid elektrolys tvingas en reaktion gå mot sin spontana riktning med hjälp av en yttre spänningskälla. Det används för att framställa metaller som aluminium och för att galvanisera ytor.',
          'Även vid elektrolys sker oxidation vid anoden och reduktion vid katoden, men rollerna bestäms av den påtvingade strömriktningen. Därför måste man hålla reda på vilken elektrod som är vilken.',
          'Vid elektrolys tvingas en reaktion gå åt motsatt håll med hjälp av en yttre spänningskälla. Elektrisk energi lagras då som kemisk energi.',
          'Elektrolys av vatten ger vätgas vid katoden och syrgas vid anoden, i förhållandet två till ett. Samma princip används vid framställning av aluminium och klor.',
          'Vid förkromning och försilvring läggs ett tunt metallskikt på en yta genom elektrolys. Skiktets tjocklek styrs av ström och tid.',
          'Mängden bildat ämne vid elektrolys beror på strömmen och tiden. Med högre ström och längre tid bildas mer av produkten vid elektroden.',
          'Elektrolys används för att framställa rena metaller ur sina föreningar. Aluminium framställs genom elektrolys av aluminiumoxid löst i smält kryolit, eftersom metoden annars kräver för hög temperatur.',
        ],
      },
      {
        heading: 'Batterier och hållbarhet',
        paragraphs: [
          'Batterier används för att lagra energi i bärbara system och är centrala i omställningen till förnybar el. Litiumjonbatterier har hög energitäthet men kräver material som utvinns under svåra förhållanden.',
          'Återvinning av batterier minskar resursuttag och risker för läckage. Därför hänger elektrokemi ihop med både teknikutveckling och ansvar för miljö och människor.',
          'Ett laddningsbart batteri kan drivas baklänges, så att reaktionen återställs när ström tillförs. Antalet laddningscykler begränsas av materialslitage och sidoreaktioner.',
          'Litiumjonbatterier ger hög energi per massa och används i elfordon och elektronik. Uttagningen av litium och kobolt är förknippad med miljö- och sociala frågor.',
          'Återvinning av batterier är viktig eftersom metallerna är värdefulla och kan läcka ut i miljön. Insamling och materialåtervinning regleras därför särskilt.',
          'Batteriets kapacitet anges ofta i amperetimmar och anger hur mycket laddning det kan leverera. Kapaciteten minskar gradvis med antalet laddningscykler.',
          'Säker hantering av batterier kräver skydd mot kortslutning och överhettning. Skadade celler kan börja brinna, vilket är skälet till särskilda regler för transport och förvaring.',
        ],
      },
    ],
    concepts: [
      { term: 'galvaniskt element', text: 'Anordning som omvandlar kemisk energi till elektrisk ström.' },
      { term: 'elektrolys', text: 'När elektrisk ström driver en icke-spontan kemisk reaktion.' },
      { term: 'anod', text: 'Elektrod där oxidation sker.' },
      { term: 'katod', text: 'Elektrod där reduktion sker.' },
      { term: 'saltbrygga', text: 'Förbindelse som låter joner vandra mellan halvceller så att laddningen utjämnas.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg ett element',
      steps: [
        { label: '1. Välj metaller', text: 'Zink och koppar i varsin lösning.' },
        { label: '2. Koppla ihop', text: 'Metallerna förbinds med en ledning och lösningarna med saltbrygga.' },
        { label: '3. Mät spänningen', text: 'Voltmetern visar cirka 1,1 V.' },
        { label: '4. Bestäm riktning', text: 'Zink oxideras vid anoden och kopparjoner reduceras vid katoden.' },
        { label: '5. Slutsats', text: 'Skillnaden i reaktivitet driver elektronflödet.' },
      ],
    },
    connections: [
      'Elektrokemi knyter ihop redox med elproduktion, batteriteknik och metallframställning.',
      'Kapitlet förbereder arbetet med energilagring och hållbarhet i åk 9.',
    ],
    summary: [
      'I ett galvaniskt element ger redoxreaktioner elektrisk ström, och spänningen beror på metallernas reaktivitetsskillnad.',
      'Elektrolys driver reaktioner med yttre ström och används vid metallutvinning och galvanisering. Batterier kräver ansvarsfull materialhantering.',
    ],
    exam: [
      'Kunna förklara hur ett galvaniskt element fungerar.',
      'Kunna ange var oxidation och reduktion sker.',
      'Kunna förklara varför en saltbrygga behövs.',
      'Kunna förklara vad elektrolys innebär.',
      'Kunna ge två användningsområden för elektrolys.',
      'Kunna resonera om batteriers miljöpåverkan.',
    ],
    process: {
      title: 'Bygg och mät på ett galvaniskt element',
      steps: [
        { label: '1. Välj två metaller', text: 'Ta två metaller med olika ädelhet, till exempel koppar och zink. Ju större skillnad i benägenhet att avge elektroner, desto högre spänning.' },
        { label: '2. Förbered halvcellerna', text: 'Ställ metallerna i var sin lösning av sina egna joner. Lösningarna leder ström genom de joner som finns i dem.' },
        { label: '3. Koppla ihop lösningarna', text: 'Sätt en saltbrygga mellan halvcellerna så att jonerna kan vandra och laddningarna utjämnas. Utan brygga stannar reaktionen.' },
        { label: '4. Anslut en yttre krets', text: 'Förbind metallerna med en ledning och sätt en voltmeter i kretsen. Då mäts spänningen mellan polerna.' },
        { label: '5. Bestäm polerna', text: 'Metallen som oxideras är anod och ger ifrån sig elektroner, medan den som reduceras är katod. Elektronerna går genom ledningen från anod till katod.' },
        { label: '6. Förklara mätvärdet', text: 'Jämför spänningen med skillnaden i metallernas benägenhet att avge elektroner. Mätvärdet ska stämma med tabellvärden inom mätosäkerheten.' },
      ],
      note: 'I ett galvaniskt element sker oxidation och reduktion i separata halvceller, vilket gör att elektronerna måste gå genom den yttre kretsen. Det är skillnaden mot en vanlig redoxreaktion i en bägare.',
    },
    model: {
      title: 'Modell: galvanisk cell och elektrolys',
      formula: 'cell: kemisk energi → elenergi        elektrolys: elenergi → kemisk energi',
      symbols: [
        { symbol: 'anod', meaning: 'elektrod där oxidation sker och elektroner avges' },
        { symbol: 'katod', meaning: 'elektrod där reduktion sker och elektroner tas upp' },
        { symbol: 'saltbrygga', meaning: 'förbindelse som låter joner vandra mellan halvcellerna' },
        { symbol: 'elektrolys', meaning: 'påtvingad reaktion med yttre spänning, det omvända mot en cell' },
      ],
      note: 'I en galvanisk cell sker reaktionen av sig själv och ger energi. Vid elektrolys tillförs energi för att driva reaktionen åt motsatt håll.',
    },
    misconceptions: [
      { myth: 'Elektronerna rör sig genom saltbryggan.', correction: 'I saltbryggan vandrar joner, inte elektroner. Elektronerna går genom metalledningen i den yttre kretsen.' },
      { myth: 'Anoden är alltid den positiva polen.', correction: 'I en galvanisk cell är anoden den negativa polen, eftersom den avger elektroner. Vid elektrolys är förhållandet det omvända.' },
      { myth: 'Ett batteri tar slut på elektroner.', correction: 'Antalet elektroner är hela tiden detsamma. Batteriet tar slut när reaktionen inte längre kan driva elektronerna genom kretsen.' },
      { myth: 'Elektrolys sker av sig själv när man sätter ned två metaller i en lösning.', correction: 'Elektrolys kräver en yttre spänningskälla som driver reaktionen mot det spontana hållet. Utan spänning sker ingen elektrolys.' },
    ],

    pitfall: {
      myth: 'Att anoden alltid är positiv och att batterier skapar energi utan att något förbrukas.',
      correction: 'Anodens laddning beror på celltyp, och batterier omvandlar lagrad kemisk energi.',
    },
    inquiry: 'Bygg ett enkelt element med två metaller och mät spänningen. Jämför med spänningsserien.',
    assessment: 'Du visar att du kan området när du kan förklara galvaniska element och elektrolys.',
  },

  'Reaktionshastighet och katalys': {
    figures: ['kollisionsteori'],
    intro: [
      'Reaktionshastighet anger hur snabbt reaktanter omvandlas till produkter. Hastigheten påverkas av koncentration, temperatur, yta och katalysatorer.',
      'I det här kapitlet lär du dig förklara och mäta hur olika faktorer påverkar hastigheten och varför det är viktigt i industri och vardag.',
    ],
    parts: [
      {
        heading: 'Kollisionsteori',
        paragraphs: [
          'För att en reaktion ska ske måste partiklar kollidera med tillräcklig energi och i rätt orientering. Ju fler sådana kollisioner per tidsenhet, desto högre hastighet.',
          'Högre koncentration och temperatur ökar antalet och energin i kollisionerna. Finfördelning ökar ytan, vilket gör att fler partiklar kan mötas samtidigt.',
          'Enligt kollisionsteorin kan en reaktion bara ske när partiklarna kolliderar med tillräcklig energi och i rätt riktning. De flesta kollisioner leder därför inte till någon reaktion.',
          'Temperaturen avgör hur stor andel av partiklarna som har energi nog att ta sig över hindret. En höjning med tio grader kan fördubbla hastigheten i många reaktioner.',
          'Koncentration och yta påverkar hur ofta kollisionerna sker, medan temperaturen påverkar hur många av dem som lyckas. Tillsammans förklarar de varför hastigheten varierar så mycket.',
          'Även med rätt energi måste partiklarna mötas på ett sätt som gör att bindningarna kan brytas. Fel orientering ger ingen reaktion trots att energin räcker.',
          'I heterogena reaktioner sker reaktionen vid en yta, till exempel mellan en metall och en syra. Därför påverkar ytans storlek hastigheten mer än vad som syns i en homogen lösning.',
        ],
      },
      {
        heading: 'Katalysatorer och inhibitorer',
        paragraphs: [
          'En katalysator sänker aktiveringsenergin och ger en snabbare reaktion utan att förbrukas. I bilens katalysator omvandlas skadliga avgaser till mindre skadliga ämnen.',
          'Enzymer är biologiska katalysatorer som är mycket specifika. Inhibitorer minskar hastigheten och används bland annat som läkemedel och konserveringsmedel.',
          'En katalysator sänker aktiveringsenergin genom att erbjuda en annan väg för reaktionen. Därmed kan fler kollisioner lyckas utan att temperaturen höjs.',
          'I bilens katalysator omvandlas skadliga gaser till mindre farliga ämnen. I kroppen fungerar enzymer som katalysatorer och gör att reaktionerna går tillräckligt snabbt vid kroppstemperatur.',
          'En inhibitor gör det motsatta och sänker hastigheten. Konserveringsmedel i mat är ett exempel, eftersom de hämmar mikroorganismernas enzymer.',
          'En katalysator kan vara homogen eller heterogen. Homogena katalysatorer finns i samma fas som reaktanterna, medan heterogena sitter på en yta som gasen eller vätskan passerar.',
          'Katalysatorer kan också förgiftas av ämnen som binds till ytan och blockerar den. Därför kräver vissa processer mycket rena råvaror för att fungera länge.',
        ],
      },
      {
        heading: 'Mäta hastighet',
        paragraphs: [
          'Hastigheten kan mätas som volym gas per tid, massminskning eller färgförändring. Diagram över mängd mot tid visar hur hastigheten avtar när reaktanterna förbrukas.',
          'Vid planering ska en faktor ändras i taget medan övriga hålls konstanta. Det gör att slutsatsen kan knytas till rätt orsak i stället för att blandas ihop med andra effekter.',
          'Hastigheten mäts genom att följa en storhet som ändras, som gasvolym, massminskning eller färg. Vilken storhet som väljs beror på vad som är lätt att observera.',
          'Gasvolym mäts enklast i en spruta eller över vatten, medan massminskning följs på en våg. Färgförändringar kan mätas med spektrofotometer.',
          'Resultatet redovisas som en graf där lutningen anger hastigheten. En brantare kurva betyder snabbare reaktion, och en plan kurva betyder att reaktionen avstannat.',
          'Vid fotosyntes kan syreproduktionen mätas med en syresensor eller genom att samla gas över vatten. Samma metodiska tänkande används i alla försök där en gas bildas.',
          'Hastigheten kan också beräknas ur lutningen i en graf över massa mot tid. Ju brantare lutning, desto snabbare förbrukas eller bildas ämnet.',
        ],
      },
    ],
    concepts: [
      { term: 'reaktionshastighet', text: 'Hur snabbt reaktanter omvandlas till produkter.' },
      { term: 'kollisionsteori', text: 'Förklaringen att reaktioner kräver kollisioner med tillräcklig energi.' },
      { term: 'katalysator', text: 'Ämne som sänker aktiveringsenergin utan att förbrukas.' },
      { term: 'enzym', text: 'Biologisk katalysator som är specifik för ett visst ämne.' },
      { term: 'inhibitor', text: 'Ämne som minskar reaktionshastigheten.' },
    ],
    example: {
      title: 'Genomfört exempel: mät hastigheten',
      steps: [
        { label: '1. Välj reaktion', text: 'Magnesium och saltsyra bildar vätgas.' },
        { label: '2. Variera en faktor', text: 'Använd olika koncentration av syran.' },
        { label: '3. Mät volymen', text: 'Läs av gasvolymen varje halvminut.' },
        { label: '4. Rita graf', text: 'Volym mot tid ger lutning som visar hastigheten.' },
        { label: '5. Slutsats', text: 'Högre koncentration ger brantare kurva och snabbare reaktion.' },
      ],
    },
    connections: [
      'Reaktionshastighet knyter ihop kemiska modeller med industriella processer och biologiska enzymsystem.',
      'Kapitlet förbereder arbetet med kemisk jämvikt och energifrågor i åk 9.',
    ],
    summary: [
      'Hastigheten ökar med koncentration, temperatur och yta, och förklaras av kollisionsteorin. Katalysatorer sänker aktiveringsenergin.',
      'Hastigheten avtar när reaktanterna förbrukas och kan mätas med volym, massa eller färg.',
    ],
    exam: [
      'Kunna förklara kollisionsteorin.',
      'Kunna beskriva fyra faktorer som påverkar hastigheten.',
      'Kunna förklara hur en katalysator verkar.',
      'Kunna ge exempel på ett enzym.',
      'Kunna beskriva hur hastigheten kan mätas.',
      'Kunna förklara varför en faktor ändras i taget.',
    ],
    process: {
      title: 'Undersök vad som påverkar reaktionshastigheten',
      steps: [
        { label: '1. Välj en mätbar storhet', text: 'Bestäm vad som ska mätas, till exempel volymen gas som bildas per minut. Hastigheten måste knytas till en storhet som går att följa.' },
        { label: '2. Håll allt annat konstant', text: 'Variera bara en faktor i taget, som temperatur eller partikelstorlek. Annars går det inte att avgöra vilken faktor som påverkade resultatet.' },
        { label: '3. Ändra temperaturen', text: 'Värm lösningen och mät igen. Högre temperatur ger fler partiklar med tillräcklig energi och därmed snabbare reaktion.' },
        { label: '4. Ändra finhetsgraden', text: 'Jämför hela bitar med pulver av samma ämne. Pulver har större yta och fler partiklar som kan kollidera med reaktanten.' },
        { label: '5. Ändra koncentrationen', text: 'Testa en starkare lösning av samma ämne. Fler partiklar per volym ger tätare kollisioner och snabbare förlopp.' },
        { label: '6. Jämför kurvorna', text: 'Rita grafer över den uppmätta storheten mot tiden och jämför lutningarna. Lutningen är ett mått på reaktionshastigheten.' },
      ],
      note: 'Hastigheten avtar oftast under reaktionens gång, eftersom koncentrationen av reaktanterna minskar. Därför mäts hastigheten ofta i början av förloppet.',
    },
    model: {
      title: 'Modell: reaktionshastighet',
      formula: 'hastighet = ändrad mängd / tid        Ea sänks av katalysator',
      symbols: [
        { symbol: 'reaktionshastighet', meaning: 'hur snabbt reaktanter omvandlas till produkter, ofta i mol per liter och sekund' },
        { symbol: 'kollisionsfrekvens', meaning: 'hur ofta partiklarna stöter ihop, som ökar med koncentrationen' },
        { symbol: 'Ea', meaning: 'aktiveringsenergi, det hinder en kollision måste övervinna' },
        { symbol: 'inhibitor', meaning: 'ämne som sänker reaktionshastigheten genom att hämma reaktionen' },
      ],
      note: 'En katalysator deltar i reaktionen men förbrukas inte. Den kan därför användas om och om igen och behövs bara i liten mängd.',
    },
    misconceptions: [
      { myth: 'En katalysator förbrukas när reaktionen är klar.', correction: 'Katalysatorn finns kvar efter reaktionen och kan användas igen. Därför räcker det med en mycket liten mängd.' },
      { myth: 'Pulver reagerar snabbare för att det är varmare.', correction: 'Pulver reagerar snabbare eftersom ytan är större, inte för att temperaturen ändrats. Fler partiklar finns tillgängliga på ytan samtidigt.' },
      { myth: 'Högre koncentration ger alltid högre temperatur.', correction: 'Koncentrationen ändrar antalet partiklar per volym, inte temperaturen. Temperatur och koncentration är två skilda faktorer.' },
      { myth: 'Reaktionshastigheten är konstant under hela förloppet.', correction: 'Hastigheten minskar vanligen när reaktanterna förbrukas, eftersom kollisionerna blir färre. Därför avtar kurvan mot slutet.' },
    ],

    pitfall: {
      myth: 'Att en katalysator gör att reaktionen ger mer produkt och att hastigheten är konstant hela reaktionen.',
      correction: 'Katalysatorn ändrar bara hastigheten, och hastigheten avtar när reaktanterna minskar.',
    },
    inquiry: 'Undersök hur temperatur och finfördelning påverkar upplösningen av en brustablett i vatten.',
    assessment: 'Du visar att du kan området när du kan förklara och undersöka faktorer som påverkar reaktionshastigheten.',
  },

  'Kemisk jämvikt': {
    figures: ['jamvikt'],
    intro: [
      'Många reaktioner är reversibla: produkterna kan reagera tillbaka till reaktanter. När hastigheterna är lika stora uppstår jämvikt, men reaktionen stannar inte.',
      'I det här kapitlet lär du dig hur jämvikt uppstår och hur förändringar i koncentration, tryck och temperatur påverkar läget.',
    ],
    parts: [
      {
        heading: 'Dynamisk jämvikt',
        paragraphs: [
          'Vid jämvikt sker reaktionerna i båda riktningarna med samma hastighet. Koncentrationerna är konstanta men inte nödvändigtvis lika stora, och systemet är inte stilla.',
          'Jämviktskonstanten beskriver förhållandet mellan koncentrationerna vid jämvikt. Ett högt värde betyder att produktsidan dominerar, ett lågt att reaktanterna dominerar.',
          'I ett slutet system börjar reaktionen med hög halt reaktanter och ingen produkt. Efter hand ökar framåtreaktionens produktmängd medan bakåtreaktionen kommer igång.',
          'Till slut är de två hastigheterna lika stora och halterna ändras inte längre. Tillståndet kallas dynamisk jämvikt eftersom reaktionerna fortsätter trots att inget syns hända.',
          'Jämviktsläget beskriver var halten ligger, inte hur snabbt det nås. Två system kan ha samma jämviktsläge men nå det på mycket olika tid.',
        ],
      },
      {
        heading: 'Le Chateliers princip',
        paragraphs: [
          'När ett system i jämvikt störs förskjuts jämvikten i den riktning som motverkar störningen. Ökad koncentration av en reaktant driver reaktionen mot produkterna.',
          'Högre tryck gynnar den sida som har färre gasmolekyler, och temperaturändring påverkar beroende på om reaktionen är endoterm eller exoterm. Katalysatorer ändrar inte jämviktsläget, bara hur snabbt det nås.',
          'När en faktor ändras förskjuts jämvikten åt det håll som motverkar ändringen. Tillsätts mer reaktant förskjuts jämvikten mot produkterna.',
          'Vid tryckökning i ett gassystem förskjuts jämvikten mot den sida som har färre gasmolekyler. Vid temperaturhöjning gynnas den endoterma riktningen.',
          'Principen ger en kvalitativ förutsägelse, inte ett exakt värde. För att beräkna halterna behövs jämviktskonstanten och temperaturen.',
          'Tillsätts mer produkt förskjuts jämvikten mot reaktanterna, eftersom systemet då minskar mängden produkt. Samma resonemang gäller när ett ämne avlägsnas ur systemet.',
          'En ändring av trycket påverkar bara system med gaser, och bara om antalet gasmolekyler skiljer sig mellan sidorna. Är antalet lika stort förskjuts inte jämvikten.',
        ],
      },
      {
        heading: 'Jämvikt i praktiken',
        paragraphs: [
          'Industriella processer som ammoniaksyntes optimeras genom att välja tryck och temperatur som ger rimligt utbyte utan orimliga kostnader. Kompromisser mellan hastighet, utbyte och energi är vanliga.',
          'I kroppen regleras många reaktioner nära jämvikt, och enzymer hjälper till att nå jämvikt snabbt. Syretransport i blodet är ett exempel där jämvikter styr hur mycket syre som binds och avges.',
          'Industriella processer utnyttjas genom att välja tryck och temperatur där utbytet blir rimligt. Ammoniaksyntesen kräver högt tryck men en temperatur som ger lagom hastighet.',
          'I kroppen hålls många jämvikter inom snäva gränser, till exempel syrabasbalansen i blodet. Buffertsystem förskjuter jämvikten för att motverka ändringar.',
          'Kolsyra i läsk står i jämvikt med koldioxid i gasen ovanför. När trycket släpps förskjuts jämvikten och koldioxiden lämnar vätskan som bubblor.',
          'Haberprocessen för ammoniak kräver högt tryck för att gynna produktsidan, men temperaturen måste ändå vara tillräckligt hög för att reaktionen ska gå i rimlig takt. Därför väljs en avvägd temperatur.',
          'Vid rening av dricksvatten utnyttjas jämvikter för att fälla ut hårdhet och avlägsna metaller. Genom att ändra pH förskjuts jämvikten så att ämnena lämnar lösningen.',
        ],
      },
    ],
    concepts: [
      { term: 'reversibel reaktion', text: 'Reaktion som kan gå både framåt och bakåt.' },
      { term: 'dynamisk jämvikt', text: 'Tillstånd där båda riktningarna sker lika snabbt och koncentrationerna är konstanta.' },
      { term: 'jämviktskonstant', text: 'Kvoten mellan produkters och reaktanters koncentrationer vid jämvikt.' },
      { term: 'Le Chateliers princip', text: 'Jämvikten förskjuts i den riktning som motverkar en störning.' },
      { term: 'utbyte', text: 'Hur stor del av reaktanterna som omvandlats till produkt vid jämvikt.' },
    ],
    example: {
      title: 'Genomfört exempel: förutse förskjutning',
      steps: [
        { label: '1. Skriv reaktionen', text: 'N₂ + 3 H₂ ⇌ 2 NH₃, exoterm.' },
        { label: '2. Stör systemet', text: 'Temperaturen höjs.' },
        { label: '3. Använd principen', text: 'Systemet motverkar uppvärmning genom att gå i endoterm riktning.' },
        { label: '4. Bestäm riktning', text: 'Jämvikten förskjuts mot reaktanterna och utbytet minskar.' },
        { label: '5. Slutsats', text: 'Lägre temperatur ger högre utbyte men långsammare reaktion.' },
      ],
    },
    connections: [
      'Jämvikt knyter ihop reaktionshastighet med industriella processer och kroppens reglering av kemiska system.',
      'Kapitlet förbereder arbetet med syra-bas-jämvikter och biokemi i åk 9.',
    ],
    summary: [
      'Vid dynamisk jämvikt sker båda riktningarna lika snabbt. Jämviktskonstanten beskriver läget, inte hastigheten.',
      'Enligt Le Chateliers princip förskjuts jämvikten för att motverka störningar. Katalysatorer ändrar inte läget, bara hur snabbt det nås.',
    ],
    exam: [
      'Kunna förklara vad dynamisk jämvikt är.',
      'Kunna förklara vad jämviktskonstanten beskriver.',
      'Kunna tillämpa Le Chateliers princip på koncentration.',
      'Kunna förklara hur tryck påverkar en gasjämvikt.',
      'Kunna förklara varför katalysator inte ändrar jämviktsläget.',
      'Kunna resonera om avvägningar i en industriell process.',
    ],
    process: {
      title: 'Analysera ett jämviktssystem',
      steps: [
        { label: '1. Kontrollera att systemet är slutet', text: 'Jämvikt kräver att inga ämnen kan lämna systemet. I en öppen behållare försvinner gasen och jämvikt kan inte uppnås.' },
        { label: '2. Skriv reaktionen åt båda håll', text: 'Använd en dubbelpil mellan reaktanter och produkter. Den visar att både framåtreaktion och bakåtreaktion pågår.' },
        { label: '3. Jämför hastigheterna', text: 'Vid jämvikt är hastigheten för framåtreaktionen lika stor som för bakåtreaktionen. Halterna står stilla trots att reaktionerna fortsätter.' },
        { label: '4. Ändra en faktor', text: 'Ändra temperatur, tryck eller koncentration och se hur systemet svarar. Jämvikten förskjuts då åt det håll som motverkar ändringen.' },
        { label: '5. Läs av nytt jämviktsläge', text: 'Efter en stund ställer sig systemet in på ett nytt läge med andra halter. Det nya läget kan jämföras med det gamla.' },
        { label: '6. Förklara med Le Chateliers princip', text: 'Koppla förskjutningen till principen om minsta motstånd. Systemet motverkar den påtvingade ändringen så långt det kan.' },
      ],
      note: 'En katalysator påskyndar både framåt- och bakåtreaktionen lika mycket. Därför når jämvikten snabbare, men jämviktsläget flyttas inte.',
    },
    model: {
      title: 'Modell: dynamisk jämvikt',
      formula: 'v(framåt) = v(bakåt) vid jämvikt        K = [produkter] / [reaktanter]',
      symbols: [
        { symbol: 'dubbelpil', meaning: 'tecken som visar att reaktionen går åt båda hållen' },
        { symbol: 'jämviktsläge', meaning: 'det tillstånd där halterna är konstanta och de två hastigheterna är lika' },
        { symbol: 'förskjutning', meaning: 'att jämvikten flyttas så att halterna ändras åt ena hållet' },
        { symbol: 'Le Chateliers princip', meaning: 'systemet motverkar en ändring genom att förskjuta jämvikten' },
      ],
      note: 'Jämviktskonstanten är ett mått på var jämvikten ligger men beror av temperaturen. Vid en temperaturändring ändras därför konstantens värde.',
    },
    misconceptions: [
      { myth: 'Vid jämvikt har reaktionen stannat.', correction: 'Reaktionerna fortsätter hela tiden åt båda hållen med samma hastighet. Att halterna står stilla betyder inte att inget händer.' },
      { myth: 'Vid jämvikt är mängden reaktanter och produkter lika stor.', correction: 'Jämvikt säger inget om att halterna är lika, bara att de är konstanta. Ofta dominerar den ena sidan kraftigt.' },
      { myth: 'En katalysator flyttar jämvikten åt produktsidan.', correction: 'Katalysatorn påskyndar båda riktningarna lika mycket. Jämviktsläget blir detsamma, men det nås snabbare.' },
      { myth: 'Jämvikt kan uppnås i ett öppet system.', correction: 'I ett öppet system kan produkter lämna systemet, och då kan jämvikt inte ställa in sig. Jämvikt kräver ett slutet system.' },
    ],

    pitfall: {
      myth: 'Att reaktionen stannar vid jämvikt och att en katalysator ökar utbytet.',
      correction: 'Vid jämvikt pågår båda reaktionerna, och katalysatorn påverkar bara hur snabbt jämvikten nås.',
    },
    inquiry: 'Undersök hur tillsats av jon i en jämviktslösning ändrar färgen och förklara med Le Chateliers princip.',
    assessment: 'Du visar att du kan området när du kan förklara jämvikt och förutsäga hur den förskjuts.',
  },

  'Organisk kemi: kolväten och funktionella grupper': {
    figures: ['funktionella-grupper', 'molekylmodeller'],
    intro: [
      'Organisk kemi handlar om kolens föreningar. Kol kan binda till sig själv i kedjor och ringar och ge miljontals olika molekyler med skiftande egenskaper.',
      'I det här kapitlet lär du dig känna igen kolväten och funktionella grupper och förklara hur de påverkar egenskaper och reaktioner.',
    ],
    parts: [
      {
        heading: 'Kolväten',
        paragraphs: [
          'Alkaner har bara enkelbindningar och är relativt reaktionströga. Alkener har dubbelbindning och alkiner trippelbindning, vilket gör dem mer reaktiva och möjliggör additionsreaktioner.',
          'Bensin, diesel och naturgas består av kolväten. De är opolära och löses inte i vatten, vilket förklarar varför olja lägger sig som ett skikt på vatten.',
          'Kolväten består enbart av kol och väte och delas in efter bindningstyp. Mättade kolväten har bara enkelbindningar, medan omättade har dubbel- eller trippelbindningar.',
          'Eftersom kolväten är opolära löser de sig inte i vatten men väl i fett och andra opolära lösningsmedel. Det förklarar varför oljefläckar inte sköljs bort med vatten.',
          'Vid förbränning bildas koldioxid och vatten, och vid syrebrist även kolmonoxid. Därför krävs god lufttillförsel i alla förbränningsanordningar.',
          'Kolväten kan vara raka, grenade eller ringformade, vilket ger olika egenskaper trots samma atomslag. Ringformade kolväten finns bland annat i bensin och lösningsmedel.',
          'Naturgas består till största delen av metan, medan gasol innehåller propan och butan. Skillnaden i kokpunkt förklarar varför de förvaras under olika tryck.',
        ],
      },
      {
        heading: 'Funktionella grupper',
        paragraphs: [
          'En funktionell grupp ger molekylen bestämda egenskaper. Alkoholer har hydroxigrupp och är polära, karboxylsyror är sura, och estrar bildas av syra och alkohol.',
          'Många smaker och dofter beror på estrar, medan fettsyror och aminosyror bygger upp fetter och proteiner. Därför är de funktionella grupperna nyckeln till att förstå biologiska molekyler.',
          'En funktionell grupp är en atomgrupp som ger molekylen bestämda egenskaper. Hydroxylgruppen ger alkoholer, karboxylgruppen ger syror och estergruppen ger estrar.',
          'Gruppens polaritet påverkar lösligheten, medan kolkedjans längd avgör hur fettlösligt ämnet blir. Korta alkoholer blandar sig med vatten, längre gör det inte.',
          'Genom att byta grupp kan egenskaperna ändras kraftigt utan att kolkedjan ändras. Det är grunden för att designa ämnen för olika användningar.',
        ],
      },
      {
        heading: 'Namn och isomeri',
        paragraphs: [
          'Organiska föreningar namnges efter antal kolatomer och typ av bindning. Metan, etan, propan och butan har ett, två, tre respektive fyra kolatomer.',
          'Isomerer har samma molekylformel men olika struktur och därmed olika egenskaper. Det visar att formeln inte räcker för att beskriva ett ämne i organisk kemi.',
          'Namngivningen följer regler där stamnamnet kommer från antalet kol och ändelsen från bindningstyp och grupp. Systemet gör att ett namn entydigt beskriver en struktur.',
          'Isomerer har samma molekylformel men olika koppling mellan atomerna. De kan därför ha olika kokpunkt, löslighet och reaktivitet.',
          'I läkemedel är isomeri avgörande, eftersom bara en av flera isomerer ofta har önskad effekt. Därför måste framställningen ge rätt struktur.',
          'Vid namngivning av grenade föreningar anges grenens läge med en siffra och dess längd med ett eget stamnamn. Namnet blir då längre men fortfarande entydigt.',
          'Ringformade föreningar namnges med cyklo- framför stamnamnet. Även här avgör antalet kol och bindningstypen vilket namn föreningen får.',
          'I laboratoriet kan isomerer skiljas åt genom destillation eller kromatografi, eftersom de har olika kokpunkt och olika vandringshastighet. Skillnaden i egenskaper är alltså mätbar.',
        ],
      },
    ],
    concepts: [
      { term: 'kolväte', text: 'Förening som bara består av kol och väte.' },
      { term: 'alkan', text: 'Kolväte med bara enkelbindningar mellan kolatomerna.' },
      { term: 'funktionell grupp', text: 'Atomgrupp som ger molekylen bestämda kemiska egenskaper.' },
      { term: 'alkohol', text: 'Förening med hydroxigrupp, till exempel etanol.' },
      { term: 'isomer', text: 'Förening med samma molekylformel men annan struktur.' },
    ],
    example: {
      title: 'Genomfört exempel: identifiera ämnet',
      steps: [
        { label: '1. Räkna kolatomer', text: 'Molekylen har två kolatomer.' },
        { label: '2. Se bindningstyp', text: 'Det finns en dubbelbindning.' },
        { label: '3. Bestäm grupp', text: 'Därför är det en alken, eteen.' },
        { label: '4. Bedöm egenskaper', text: 'Opolär och reaktiv i additionsreaktioner.' },
        { label: '5. Slutsats', text: 'Struktur och grupp avgör egenskaperna.' },
      ],
    },
    connections: [
      'Organisk kemi knyter ihop bränslen, plaster och biologiska molekyler med samma grundprinciper.',
      'Kapitlet förbereder arbetet med polymerer, läkemedel och hållbara material i åk 9.',
    ],
    summary: [
      'Kolväten indelas efter bindningstyp, och funktionella grupper ger molekylen sina egenskaper. Isomerer visar att struktur spelar roll.',
      'Opolära kolväten löses inte i vatten, medan alkoholer och karboxylsyror är mer polära och reaktiva.',
    ],
    exam: [
      'Kunna skilja på alkan, alken och alkin.',
      'Kunna ge exempel på tre funktionella grupper.',
      'Kunna förklara varför kolväten inte löses i vatten.',
      'Kunna namnge de fyra första alkanerna.',
      'Kunna förklara vad en isomer är.',
      'Kunna resonera om varför estrar doftar.',
    ],
    process: {
      title: 'Identifiera och namnge en organisk förening',
      steps: [
        { label: '1. Räkna kolatomerna', text: 'Bestäm antalet kol i den längsta kedjan, eftersom det ger stamnamnet. Metan, etan och propan har ett, två respektive tre kol.' },
        { label: '2. Läs bindningstypen', text: 'Se om kedjan har enkel-, dubbel- eller trippelbindning. Ändelsen -an, -en eller -yn visar vilket slag det är.' },
        { label: '3. Leta funktionella grupper', text: 'Sök efter hydroxylgrupp, karboxylgrupp eller estergrupp. Gruppen avgör ämnesklassen och sätts som ändelse i namnet.' },
        { label: '4. Numrera från rätt ände', text: 'Numrera kedjan så att den funktionella gruppen får lägsta möjliga nummer. Numret skrivs före namnet.' },
        { label: '5. Jämför med isomerer', text: 'Kontrollera om samma formel kan ge flera strukturer. Isomerer har olika egenskaper trots identisk molekylformel.' },
        { label: '6. Bestäm användning', text: 'Koppla strukturen till egenskaper och användning, som bränsle, lösningsmedel eller byggsten i plaster. Namnet ska stämma med strukturen.' },
      ],
      note: 'Funktionella grupper bestämmer ämnets kemiska karaktär medan kolkedjan avgör löslighet och flyktighet. Båda delarna behövs för att förutsäga hur ämnet beter sig.',
    },
    model: {
      title: 'Modell: namn och struktur',
      formula: 'stamnamn + ändelse för bindning + ändelse för grupp',
      symbols: [
        { symbol: 'stamnamn', meaning: 'namn efter antalet kolatomer i längsta kedjan' },
        { symbol: '-an, -en, -yn', meaning: 'ändelser som visar enkel-, dubbel- respektive trippelbindning' },
        { symbol: '-ol, -syra, -oat', meaning: 'ändelser som visar alkohol, karboxylsyra respektive ester' },
        { symbol: 'isomer', meaning: 'förening med samma molekylformel men annan struktur' },
      ],
      note: 'Två isomerer kan ha mycket olika kokpunkt och reaktivitet, eftersom atomerna sitter i olika ordning. Därför räcker inte formeln för att beskriva ett ämne.',
    },
    misconceptions: [
      { myth: 'Samma molekylformel betyder alltid samma ämne.', correction: 'Isomerer har samma formel men olika struktur och därför olika egenskaper. Butan och isobutan är ett exempel på detta.' },
      { myth: 'Funktionella grupper påverkar inte egenskaperna.', correction: 'Gruppen avgör om ämnet är surt, lösligt i vatten eller reaktivt. Utan gruppen skulle etanol och etan bete sig likadant, vilket de inte gör.' },
      { myth: 'Kolkedjan kan vara hur lång som helst utan att egenskaperna ändras.', correction: 'Kokpunkt och flyktighet ändras tydligt med kedjelängden. Korta kolväten är gaser medan långa är fasta.' },
      { myth: 'Alla organiska ämnen är farliga.', correction: 'Farligheten beror på ämnet och dosen, inte på att det är organiskt. Socker och aminosyror är organiska och nödvändiga för livet.' },
    ],

    pitfall: {
      myth: 'Att alla organiska ämnen är farliga lösningsmedel och att samma formel alltid ger samma egenskaper.',
      correction: 'Många organiska ämnen är ofarliga, och isomerer med samma formel kan ha olika egenskaper.',
    },
    inquiry: 'Jämför löslighet och brännbarhet hos etanol, matolja och vatten och förklara med polaritet.',
    assessment: 'Du visar att du kan området när du kan identifiera organiska ämnen och förklara deras egenskaper.',
  },

  'Polymerer och material': {
    figures: ['polymerer'],
    intro: [
      'Polymerer är stora molekyler som byggs av många små enheter, monomerer. Plaster, fibrer och gummi är polymerer, och naturen bygger proteiner och cellulosa på samma sätt.',
      'I det här kapitlet lär du dig hur polymerer bildas och varför materialval och återvinning är viktiga frågor.',
    ],
    parts: [
      {
        heading: 'Hur polymerer bildas',
        paragraphs: [
          'Vid polymerisation binds monomerer samman till långa kedjor. I additionpolymerisation öppnas dubbelbindningar, medan kondenspolymerisation bildar kedjor och avger en liten molekyl som vatten.',
          'Polyeten, polyester och nylon är exempel. Kedjornas längd och förgrening påverkar materialets hållfasthet, styvhet och smältpunkt.',
          'Vid additionspolymerisation öppnas en dubbelbindning och monomererna kopplas ihop utan att något annat ämne bildas. Polyeten och polypropen tillverkas på detta sätt.',
          'Vid kondensationspolymerisation avges en liten molekyl vid varje koppling, oftast vatten. Polyestrar som PET bildas genom att en syra och en alkohol reagerar.',
          'En initiator eller katalysator startar kedjereaktionen och styr hur snabbt polymeren växer. Kedjelängden blir aldrig exakt densamma i alla kedjor, vilket ger ett medelvärde.',
          'Kedjorna blir olika långa i samma material, och det är medellängden som anges. En bred fördelning ger andra egenskaper än en jämn fördelning.',
          'Kopolymerer byggs av två olika monomerer, vilket ger material som kombinerar egenskaper från båda. Det används för att skräddarsy styvhet och mjukhet.',
        ],
      },
      {
        heading: 'Egenskaper och användning',
        paragraphs: [
          'Termoplaster kan smältas och formas om, medan härdplaster bildar nätverk som inte kan smältas om. Det förklarar varför vissa plastförpackningar kan återvinnas mekaniskt och andra inte.',
          'Tillsatser som mjukgörare och färgämnen ändrar egenskaperna. Samtidigt kan tillsatser försvåra återvinning, eftersom olika materialsorter måste hållas isär.',
          'Plasters egenskaper styrs av kedjelängd, förgreningar och tillsatser. Mjukgörare gör hårda plaster böjliga, medan fyllmedel kan göra materialet styvare och billigare.',
          'Termoplaster används i förpackningar och flaskor eftersom de kan formas om. Härdplaster används där materialet ska tåla värme och inte deformeras, som i elutrustning.',
          'Fibrer som polyester och nylon är också polymerer och används i textil. Deras styrka kommer från långa kedjor som ligger ordnade i fiberriktningen.',
          'Kedjorna kan ligga oordnade eller delvis ordnade, vilket påverkar materialets täthet och styrka. Ordning uppstår när plasten kyls långsamt eller sträcks ut.',
          'Plast som utsätts för sol och syre åldras och blir spröd, eftersom kedjorna bryts ned. Därför tillsätts stabilisatorer i material som används utomhus.',
        ],
      },
      {
        heading: 'Hållbara material',
        paragraphs: [
          'Plast från fossila råvaror bidrar till utsläpp, medan biobaserad plast kan minska dem om råvaran produceras hållbart. Nedbrytbarhet beror på miljön och får inte förväxlas med komposterbarhet.',
          'Mikroplaster sprids till vattendrag och hav och kan tas upp av organismer. Därför är design för återvinning, minskat materialbruk och nedskräpning centrala frågor i materialutvecklingen.',
          'Valet av material påverkar både resursanvändning och utsläpp under hela livscykeln. Att jämföra material kräver därför att hela kedjan från råvara till avfall beaktas.',
          'Återvinning av termoplaster sparar råvara och energi men kräver ren sortering. Blandade plaster ger sämre kvalitet och används ofta till enklare produkter.',
          'Nedbrytbara material kan vara lämpliga där plast riskerar att hamna i naturen, men de kräver rätt förhållanden för att brytas ned. I en vanlig deponi sker nedbrytningen ofta mycket långsamt.',
        ],
      },
    ],
    concepts: [
      { term: 'polymer', text: 'Stor molekyl som består av många sammanbundna enheter.' },
      { term: 'monomer', text: 'Den lilla enhet som bygger upp en polymer.' },
      { term: 'termoplast', text: 'Polymer som kan smältas och formas om.' },
      { term: 'härdplast', text: 'Polymer med nätverksstruktur som inte kan smältas om.' },
      { term: 'mikroplast', text: 'Mycket små plastpartiklar som sprids i miljön.' },
    ],
    example: {
      title: 'Genomfört exempel: välj material',
      steps: [
        { label: '1. Bestäm krav', text: 'Behållaren ska tåla värme och kunna återvinnas.' },
        { label: '2. Jämför polymerer', text: 'Termoplast klarar omformning, härdplast inte.' },
        { label: '3. Bedöm livscykel', text: 'Råvara, tillverkning, användning och avfall.' },
        { label: '4. Väg in kostnad', text: 'Pris och tillgång påverkar valet.' },
        { label: '5. Slutsats', text: 'Materialvalet är en avvägning mellan funktion och miljö.' },
      ],
    },
    connections: [
      'Polymerer knyter ihop organisk kemi med materialteknik, återvinning och miljöfrågor.',
      'Kapitlet förbereder arbetet med cirkulär ekonomi och mikroplaster i åk 9.',
    ],
    summary: [
      'Polymerer byggs av monomerer genom addition eller kondensation, och kedjestrukturen styr egenskaperna.',
      'Termoplaster kan återvinnas mekaniskt, medan härdplaster är svårare. Mikroplaster är ett miljöproblem som kräver design och ansvar.',
    ],
    exam: [
      'Kunna förklara vad en polymer och en monomer är.',
      'Kunna skilja på addition och kondensation.',
      'Kunna skilja på termoplast och härdplast.',
      'Kunna ge tre exempel på polymerer.',
      'Kunna förklara varför tillsatser försvårar återvinning.',
      'Kunna resonera om mikroplasters spridning.',
    ],
    process: {
      title: 'Jämför två plastmaterial och välj rätt',
      steps: [
        { label: '1. Bestäm användningskravet', text: 'Fråga vad materialet ska tåla: värme, böjning, kemikalier eller UV-ljus. Kraven styr vilken plast som kan användas.' },
        { label: '2. Ta reda på polymerisationstypen', text: 'Se om plasten bildas genom addition eller kondensation. Typen påverkar kedjornas uppbyggnad och hur materialet kan smältas.' },
        { label: '3. Undersök tvärbindningar', text: 'Avgör om kedjorna binds samman. Utan tvärbindningar blir materialet en termoplast, med tvärbindningar en härdplast.' },
        { label: '4. Jämför kedjelängd', text: 'Långa kedjor ger styvare och starkare material än korta. Samma monomer kan därför ge både mjuk film och hårt föremål.' },
        { label: '5. Pröva materialet', text: 'Böj, värm och belasta en provbit. Egenskaperna ska stämma med det som förutsagts ur strukturen.' },
        { label: '6. Bedöm återvinningen', text: 'Kontrollera om materialet kan smältas om och om det finns insamling. Termoplaster är oftast lättare att återvinna än härdplaster.' },
      ],
      note: 'Plastbeteckningen på förpackningen, som PET eller PP, anger vilken polymer som används. Märkningen behövs för att sorteringen ska ge ett material av tillräcklig kvalitet.',
    },
    model: {
      title: 'Modell: polymerstruktur och egenskaper',
      formula: 'monomer → polymer        termoplast: inga tvärbindningar        härdplast: tvärbundna kedjor',
      symbols: [
        { symbol: 'monomer', meaning: 'den lilla molekyl som upprepas i polymerkedjan' },
        { symbol: 'polymerisationsgrad', meaning: 'antalet monomerer i en kedja, som styr styrka och styvhet' },
        { symbol: 'termoplast', meaning: 'plast som mjuknar vid uppvärmning och kan formas om' },
        { symbol: 'härdplast', meaning: 'plast med tvärbindningar som inte kan smältas om' },
      ],
      note: 'Ett material kan vara starkt på olika sätt: långa kedjor ger styrka, medan mjukgörare ger flexibilitet. Därför blandas ofta flera ämnen i ett färdigt plastmaterial.',
    },
    misconceptions: [
      { myth: 'Alla plaster är gjorda av olja.', correction: 'De flesta görs av fossila råvaror, men det finns plaster av biomassa och återvunnen råvara. Råvaran avgör inte automatiskt nedbrytbarheten.' },
      { myth: 'Biobaserad plast är alltid nedbrytbar i naturen.', correction: 'Biobaserad betyder att råvaran kommer från växter, inte att materialet bryts ned. Vissa bioplaster är lika svårnedbrytbara som vanlig plast.' },
      { myth: 'Härdplast är bättre eftersom den är starkare.', correction: 'Härdplast tål värme men kan inte smältas om, vilket försvårar återvinning. Valet beror på användningen, inte på att det ena alltid är bättre.' },
      { myth: 'Märkningen på förpackningen är bara dekoration.', correction: 'Plastbeteckningen talar om vilken polymer förpackningen innehåller och behövs för sortering. Utan den blir återvinningen sämre.' },
    ],

    pitfall: {
      myth: 'Att all plast som kallas nedbrytbar försvinner snabbt i naturen och att all plast kan återvinnas lika lätt.',
      correction: 'Nedbrytning beror på miljön, och härdplaster kan inte smältas om som termoplaster.',
    },
    inquiry: 'Jämför egenskaper hos olika plastprover och undersök vilka som flyter, töjs och smälter.',
    assessment: 'Du visar att du kan området när du kan förklara polymerers uppbyggnad och bedöma materialval.',
  },

  'Kemi i samhälle och industri': {
    figures: ['atervinning', 'faropiktogram'],
    intro: [
      'Kemisk industri producerar läkemedel, gödsel, plaster och bränslen och är en förutsättning för det moderna samhället. Samtidigt medför produktionen utsläpp, energianvändning och risker.',
      'I det här kapitlet lär du dig analysera en kemisk process ur nytta, risk och hållbarhet.',
    ],
    parts: [
      {
        heading: 'Från råvara till produkt',
        paragraphs: [
          'En kemisk process börjar med råvaror som olja, mineral eller biomassa och går genom reaktioner, separation och rening till en produkt. Varje steg kräver energi och kan ge utsläpp.',
          'Verkningsgrad och utbyte är centrala mått: en process som ger lågt utbyte förbrukar mer råvara och energi per producerad mängd. Därför arbetar industrin med katalysatorer och värmeåtervinning.',
          'Kemisk industri omvandlar råvaror som mineral, olja och luft till produkter som gödsel, plaster och läkemedel. Varje steg kräver energi och ger restprodukter som måste hanteras.',
          'Processerna bygger på ett fåtal grundreaktioner som upprepas i stor skala. Genom att optimera tryck, temperatur och katalysator kan utbytet ökas.',
          'Kvalitetskontroll sker löpande i produktionen för att halten av produkten ska vara den utlovade. Avvikelser upptäcks genom provtagning och analys.',
        ],
      },
      {
        heading: 'Risker och säkerhet',
        paragraphs: [
          'Kemikalier kan vara giftiga, frätande, brandfarliga eller miljöfarliga. Märkning och säkerhetsdatablad ger information om risker och skyddsåtgärder, och riskbedömning ska göras före varje laboration.',
          'Olyckor som utsläpp av giftiga gaser visar varför beredskap, lagstiftning och tillsyn behövs. Därför är säkerhetsarbete en del av kemins samhällsansvar, inte ett sidospår.',
          'Riskbedömning i industri utgår från ämnenas farlighet, mängderna och hur exponeringen sker. Stora mängder ställer högre krav på inneslutning och larm.',
          'Säkra processer bygger på flera barriärer: slutna system, ventilation, larm och utbildning. Ingen enskild åtgärd räcker om något går fel.',
          'Olyckor som Seveso och Bhopal ledde till strängare regler för kemisk industri. Lagstiftningen kräver riskanalys och beredskap för utsläpp.',
          'Vid arbete med farliga ämnen krävs att riskerna bedöms innan arbetet börjar, inte efteråt. Bedömningen ska omfatta både normal drift och tänkbara fel.',
          'Beredskapsplaner anger vad som ska göras vid utsläpp och vem som larmar. Övningar gör att åtgärderna kan genomföras snabbt när det gäller.',
        ],
      },
      {
        heading: 'Hållbar produktion',
        paragraphs: [
          'Grön kemi handlar om att minska farliga ämnen, spara energi och välja förnybara råvaror. Att byta lösningsmedel, använda katalysatorer och återvinna material kan minska påverkan betydligt.',
          'Livscykelanalys används för att jämföra produkter från råvara till avfall. Analysen visar att miljöpåverkan ofta finns i ett annat steg än det man först tänker på.',
          'Resurseffektivitet handlar om att så stor del som möjligt av råvaran blir produkt och att energi används sparsamt. Biprodukter tas till vara i stället för att kastas.',
          'Förnybar el och återvunna råvaror minskar processens klimatpåverkan. Samtidigt kan nya råvaror kräva andra processteg och ge andra restprodukter.',
          'Grön kemi bygger på att undvika farliga ämnen, minska mängden steg och använda katalysatorer. Då minskar både avfall och energibehov redan i konstruktionen.',
          'Energianvändningen i kemisk industri är stor och står för en betydande del av utsläppen. Därför är värmeåtervinning och effektivare processteg viktiga åtgärder.',
          'Att minska antalet processteg minskar både energiåtgång och avfall. Därför utvecklas katalytiska metoder som ersätter flera separata reaktioner med en enda.',
        ],
      },
    ],
    concepts: [
      { term: 'utbyte', text: 'Hur stor del av råvaran som blir önskad produkt.' },
      { term: 'riskbedömning', text: 'Systematisk bedömning av risker och skyddsåtgärder före arbete.' },
      { term: 'säkerhetsdatablad', text: 'Dokument som beskriver ett ämnes risker och hantering.' },
      { term: 'grön kemi', text: 'Principer för att minska kemikalers påverkan på hälsa och miljö.' },
      { term: 'livscykelanalys', text: 'Bedömning av en produkts miljöpåverkan från råvara till avfall.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en process',
      steps: [
        { label: '1. Bestäm produkten', text: 'Ett rengöringsmedel ska tillverkas.' },
        { label: '2. Kartlägg steg', text: 'Råvaror, reaktion, rening och förpackning.' },
        { label: '3. Identifiera risker', text: 'Farliga ämnen, energi och avfall.' },
        { label: '4. Föreslå förbättring', text: 'Byt lösningsmedel och återvinn restflöden.' },
        { label: '5. Slutsats', text: 'Förbättringen ska följas upp med mätbara mått.' },
      ],
    },
    connections: [
      'Området knyter ihop kemiska beräkningar med samhällsekonomi, lagstiftning och miljöarbete.',
      'Kapitlet förbereder arbetet med hållbar utveckling och kemins yrkesroller i åk 9.',
    ],
    summary: [
      'Kemisk produktion kräver råvaror och energi och ger utsläpp, så utbyte och verkningsgrad är viktiga mått.',
      'Riskbedömning och märkning skyddar människor, och grön kemi och livscykelanalys används för att minska påverkan.',
    ],
    exam: [
      'Kunna beskriva stegen från råvara till produkt.',
      'Kunna förklara varför utbyte är viktigt.',
      'Kunna ge fyra exempel på kemiska risker.',
      'Kunna förklara vad ett säkerhetsdatablad innehåller.',
      'Kunna ge tre principer för grön kemi.',
      'Kunna resonera om vad en livscykelanalys visar.',
    ],
    process: {
      title: 'Följ en kemisk produkt från råvara till avfall',
      steps: [
        { label: '1. Bestäm råvaran', text: 'Ta reda på vilka råvaror som behövs och var de kommer ifrån. Råvarans ursprung påverkar både kostnad och miljöbelastning.' },
        { label: '2. Beskriv framställningen', text: 'Följ de viktigaste processtegen, som reaktion, separation och rening. Varje steg kräver energi och kan ge utsläpp.' },
        { label: '3. Identifiera riskerna', text: 'Leta efter farliga ämnen, höga tryck och temperaturer i processen. Riskbedömningen utgår från både ämnet och arbetsmomentet.' },
        { label: '4. Granska säkerhetsåtgärderna', text: 'Kontrollera ventilation, skyddsutrustning och larm. Åtgärderna ska minska exponeringen, inte bara informera om risken.' },
        { label: '5. Bedöm restprodukterna', text: 'Se vad som blir kvar som avfall eller biprodukt och hur det hanteras. En biprodukt kan ibland bli råvara i en annan process.' },
        { label: '6. Värdera helheten', text: 'Väg nytta mot belastning över hela livscykeln. Slutsatsen ska bygga på både miljöpåverkan och samhällsnytta.' },
      ],
      note: 'Industriell symbios innebär att en anläggnings restprodukt används som råvara av en annan. Då minskar både avfallsmängden och behovet av ny råvara.',
    },
    model: {
      title: 'Modell: livscykel och risk',
      formula: 'livscykel: råvara → produktion → användning → avfall        risk = fara × exponering',
      symbols: [
        { symbol: 'livscykel', meaning: 'alla steg från råvaruuttag till slutlig hantering av avfallet' },
        { symbol: 'biprodukt', meaning: 'ämne som bildas vid sidan av huvudprodukten och kan användas eller måste tas om hand' },
        { symbol: 'utsläpp', meaning: 'ämnen som lämnar processen till luft, vatten eller mark' },
        { symbol: 'resurseffektivitet', meaning: 'hur stor del av råvaran som blir användbar produkt' },
      ],
      note: 'En process kan vara effektiv och ändå belastande om råvaran eller energin kommer från fossila källor. Därför måste hela kedjan bedömas.',
    },
    misconceptions: [
      { myth: 'Utsläpp från industrin är alltid synliga.', correction: 'Många utsläpp är osynliga gaser eller lösta ämnen som lämnar processen via luft eller vatten. Därför krävs mätningar för att upptäcka dem.' },
      { myth: 'Om en produkt är återvinningsbar är den miljövänlig.', correction: 'Återvinningsbarhet är bara en av flera faktorer. Råvaruuttag, energianvändning och livslängd påverkar också den totala belastningen.' },
      { myth: 'Säkerhet handlar bara om att ha skyddsutrustning.', correction: 'Skyddsutrustning är sista barriären. Bäst effekt har åtgärder som tar bort risken, som sluten process eller utbyte av farligt ämne.' },
      { myth: 'Industrins restprodukter är alltid avfall.', correction: 'Många restprodukter kan användas som råvara i en annan process. Det kallas industriell symbios och minskar både avfall och råvarubehov.' },
    ],

    pitfall: {
      myth: 'Att kemisk industri bara är ett miljöproblem och att livscykelanalys bara handlar om avfall.',
      correction: 'Kemin är nödvändig för samhället, och livscykelanalys omfattar hela kedjan från råvara till avfall.',
    },
    inquiry: 'Gör en enkel livscykelanalys av två förpackningar och jämför energi och material.',
    assessment: 'Du visar att du kan området när du kan analysera en kemisk process ur nytta, risk och hållbarhet.',
  },

  'Analytisk kemi och laborativt arbetssätt': {
    figures: ['analysmetoder', 'matning-osakerhet'],
    intro: [
      'Analytisk kemi handlar om att bestämma vilka ämnen en blandning innehåller och hur mycket av dem. Metoderna bygger på kemiska reaktioner, separation och mätning.',
      'I det här kapitlet lär du dig planera en analys, bedöma mätosäkerhet och rapportera resultat.',
    ],
    parts: [
      {
        heading: 'Kvalitativ och kvantitativ analys',
        paragraphs: [
          'Kvalitativ analys svarar på vilka ämnen som finns, ofta med fällningsreaktioner, lågtest eller indikatorer. Kvantitativ analys anger mängden och kräver noggrann mätning och beräkning.',
          'Titrering är en vanlig kvantitativ metod där en lösning med känd koncentration tillsätts tills ekvivalenspunkten nås. Volymen som förbrukats används för att beräkna koncentrationen.',
          'Kvalitativ analys avgör vilka ämnen som finns i provet, medan kvantitativ analys bestämmer hur mycket. De två frågorna kräver ofta olika metoder.',
          'För identifiering används färgreaktioner, fällningar eller flamtest. För mängdbestämning används titrering, spektrofotometri eller vägning efter utfällning.',
          'I praktiken kombineras metoderna: först identifieras ämnet, sedan bestäms halten. Ordningen minskar risken att mäta något annat än det avsedda.',
          'Ett blint prov används för att pröva om analysen ger rätt svar utan att utföraren känner till halten. Metoden avslöjar systematiska fel som annars kan passera obemärkta.',
        ],
      },
      {
        heading: 'Separation och instrument',
        paragraphs: [
          'Filtrering, destillation och kromatografi används för att separera ämnen före analys. Kromatografi bygger på att ämnen rör sig olika snabbt genom en stationär fas.',
          'Instrument som spektrofotometer mäter ljusabsorption och kan bestämma koncentration med hög känslighet. Instrumenten måste kalibreras med kända standardlösningar för att ge tillförlitliga svar.',
          'Filtrering skiljer fast ämne från vätska, medan destillation skiljer ämnen med olika kokpunkt. Extraktion utnyttjar olika löslighet i två vätskor som inte blandar sig.',
          'Kromatografi separerar ämnen som vandrar olika snabbt genom en stationär fas. Metoden används för att analysera blandningar med många likartade ämnen.',
          'Instrument som spektrofotometer och pH-meter måste kalibreras före mätning. Kalibreringen knyter instrumentets signal till kända värden.',
          'Valet av separation beror på om ämnena skiljer sig i aggregationstillstånd, kokpunkt eller löslighet. Ofta behövs flera steg efter varandra för att rena provet.',
          'Instrumentella metoder ger snabba svar men kräver rena prover och kalibrering. Ett förorenat prov kan ge ett svar som ser rimligt ut men är helt fel.',
        ],
      },
      {
        heading: 'Mätosäkerhet och rapport',
        paragraphs: [
          'Alla mätningar har osäkerhet som kommer från instrument, avläsning och hantering. Osäkerheten anges med antal gällande siffror och påverkar hur många siffror som är rimliga i resultatet.',
          'En rapport ska beskriva fråga, metod, resultat och slutsats så att analysen kan upprepas. Kritisk granskning av metod och felkällor är en del av arbetet, inte ett tillägg.',
          'Mätosäkerhet anger hur mycket ett resultat rimligen kan avvika från det sanna värdet. Den byggs upp av både systematiska fel och slumpfel.',
          'Systematiska fel upptäcks med kontrollprover, medan slumpfel minskas genom upprepade mätningar. Båda ska redovisas i rapporten.',
          'Rapporten ska beskriva metod, resultat och slutsats så att någon annan kan upprepa arbetet. Därför är enheter, mängder och temperaturer viktiga att ange exakt.',
          'Osäkerheten anges ofta som ett intervall kring medelvärdet. Ligger två mätningar inom varandras intervall kan de inte säkert skiljas åt.',
          'I rapporten ska slutsatsen bygga på resultatet och inte gå längre än vad mätningarna medger. Överdrivna slutsatser är ett vanligt fel vid bedömning av laborationer.',
        ],
      },
    ],
    concepts: [
      { term: 'kvalitativ analys', text: 'Analys som visar vilka ämnen som finns i ett prov.' },
      { term: 'kvantitativ analys', text: 'Analys som bestämmer hur mycket av ett ämne som finns.' },
      { term: 'titrering', text: 'Metod där en lösning med känd koncentration används för att bestämma en okänd halt.' },
      { term: 'kromatografi', text: 'Separationsteknik där ämnen rör sig olika snabbt genom en stationär fas.' },
      { term: 'mätosäkerhet', text: 'Den osäkerhet som finns i varje mätvärde.' },
    ],
    example: {
      title: 'Genomfört exempel: titrera en syra',
      steps: [
        { label: '1. Mät upp provet', text: '25,0 cm³ saltsyra pipetteras.' },
        { label: '2. Fyll byretten', text: 'Natriumhydroxid med koncentrationen 0,100 mol/dm³.' },
        { label: '3. Titrera', text: 'Tillsätt tills indikatorn slår om vid 20,0 cm³.' },
        { label: '4. Beräkna', text: 'n(NaOH) = 0,00200 mol ger samma mängd syra.' },
        { label: '5. Koncentration', text: 'c = 0,00200 / 0,0250 = 0,0800 mol/dm³.' },
      ],
    },
    connections: [
      'Analytisk kemi knyter ihop laborativt arbete med medicin, miljöanalys och livsmedelskontroll.',
      'Kapitlet förbereder arbetet med mätosäkerhet och vetenskaplig rapport i åk 9.',
    ],
    summary: [
      'Kvalitativ analys visar vilka ämnen som finns, kvantitativ hur mycket. Titrering och kromatografi är vanliga metoder.',
      'Mätosäkerhet begränsar antalet gällande siffror, och rapporten ska vara upprepbar och kritiskt granskad.',
    ],
    exam: [
      'Kunna skilja på kvalitativ och kvantitativ analys.',
      'Kunna beskriva hur en titrering genomförs.',
      'Kunna beräkna koncentration från titrerdata.',
      'Kunna förklara principen för kromatografi.',
      'Kunna förklara vad mätosäkerhet innebär.',
      'Kunna granska en analys kritiskt.',
    ],
    process: {
      title: 'Genomför en analys och skriv en laborationsrapport',
      steps: [
        { label: '1. Formulera frågan', text: 'Bestäm vad analysen ska svara på och vilken noggrannhet som krävs. Frågan styr val av metod och utrustning.' },
        { label: '2. Välj metod', text: 'Använd en metod som kan skilja det sökta ämnet från andra i provet. För spårämnen krävs en känsligare metod än för huvudkomponenten.' },
        { label: '3. Separera vid behov', text: 'Avskilj störande ämnen genom filtrering, destillation eller extraktion. Utan separation kan mätningen visa summan av flera ämnen.' },
        { label: '4. Mät och dokumentera', text: 'Anteckna alla värden direkt med enhet och antal mätningar. Efterhandskonstruerade värden går inte att kontrollera.' },
        { label: '5. Beräkna med osäkerhet', text: 'Redovisa medelvärde och uppskattad osäkerhet. Ange hur många siffror som är meningsfulla utifrån mätningarnas noggrannhet.' },
        { label: '6. Diskutera och bedöm', text: 'Jämför med förväntat värde och förklara avvikelser. Slutsatsen ska svara på den ursprungliga frågan och ange metodens begränsningar.' },
      ],
      note: 'En rapport ska göras så att någon annan kan upprepa försöket. Därför måste metod, mängder och temperaturer beskrivas så noggrant att resultatet kan prövas.',
    },
    model: {
      title: 'Modell: mätosäkerhet och rapport',
      formula: 'resultat = medelvärde ± osäkerhet        avvikelse = uppmätt − förväntat',
      symbols: [
        { symbol: 'medelvärde', meaning: 'summan av mätningarna delat med antalet mätningar' },
        { symbol: 'osäkerhet', meaning: 'ett mått på hur mycket resultatet kan avvika från det sanna värdet' },
        { symbol: 'systematiskt fel', meaning: 'fel som drar alla värden åt samma håll, som en felkalibrerad våg' },
        { symbol: 'slumpfel', meaning: 'fel som varierar mellan mätningarna och minskar vid upprepning' },
      ],
      note: 'Signifikanta siffror visar hur noggrant ett värde är känt. Fler siffror än mätningen medger ger ett falskt intryck av precision.',
    },
    misconceptions: [
      { myth: 'Fler decimaler betyder ett bättre resultat.', correction: 'Antalet decimaler måste matcha mätningens noggrannhet. Ett värde med fyra decimaler från en grov våg är inte mer korrekt.' },
      { myth: 'Ett felaktigt resultat beror alltid på slarv.', correction: 'Systematiska fel kan uppstå trots noggrant arbete, till exempel vid felkalibrering. Därför behövs kontrollprover.' },
      { myth: 'Man kan hoppa över separationen om provet är litet.', correction: 'Storleken på provet påverkar inte om andra ämnen stör mätningen. Separation behövs när provet innehåller störande komponenter.' },
      { myth: 'En rapport behöver inte redovisa felkällor.', correction: 'Utan diskussion om felkällor går resultatet inte att värdera. Felkällorna visar vilka slutsatser som är möjliga att dra.' },
    ],

    pitfall: {
      myth: 'Att en enda mätning ger ett exakt svar och att fler siffror i resultatet alltid betyder bättre noggrannhet.',
      correction: 'Upprepade mätningar behövs, och antalet siffror måste stämma med mätosäkerheten.',
    },
    inquiry: 'Titrera en syra med indikator och jämför tre mätningar. Beräkna medelvärde och spridning.',
    assessment: 'Du visar att du kan området när du kan planera, genomföra och rapportera en kemisk analys.',
  },
};
