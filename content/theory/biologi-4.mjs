// Teorikapitel för biologi i årskurs 4. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const biologi4 = {
  'Naturen och ekosystem': {
    figures: ['kolets-kretslopp'],
    intro: [
      'Ett ekosystem är ett område där levande organismer och den icke-levande miljön påverkar varandra. En skogsdunge, en sjö, en äng och en gräsmatta är alla exempel på ekosystem, och de kan vara små som en stubbe eller stora som en hel skog. I det här kapitlet lär du dig vilka delar ett ekosystem består av, hur de hänger ihop och varför en förändring i en del kan märkas i en helt annan del.',
      'Du behöver kunna skilja på levande och icke-levande faktorer, förklara vad en population är och ge exempel på hur energi och materia rör sig genom ett ekosystem. Det är grunden för resten av biologin: näringskedjor, fotosyntes, kretslopp och biologisk mångfald bygger på samma idé om samspel.',
    ],
    parts: [
      {
        heading: 'Ekosystemets två slags delar',
        paragraphs: [
          'Allt i ett ekosystem kan delas in i biotiska och abiotiska faktorer. Biotiska faktorer är de levande: växter, djur, svampar, bakterier och alla organismer som lever där. Abiotiska faktorer är de icke-levande förutsättningarna: solljus, temperatur, vatten, luft, jord och vind. Ingen av delarna fungerar ensam. En växt behöver både jord och vatten (abiotiskt) och kan bli uppäten av en hare (biotiskt).',
          'Ett ekosystem beskrivs ofta i nivåer. En population är alla individer av samma art som lever i samma område, till exempel alla grodor i en damm. Alla populationer tillsammans bildar ett samhälle, och samhället tillsammans med den abiotiska miljön bildar ekosystemet. Nivåerna hjälper dig att förklara vad som händer: en sjukdom slår mot en population, medan torka påverkar hela ekosystemet.',
        ],
      },
      {
        heading: 'Energin kommer utifrån, materian cirkulerar',
        paragraphs: [
          'Nästan all energi i ett ekosystem kommer från solen. Växterna fångar ljusenergi och bygger socker genom fotosyntes. Energin vandrar sedan vidare när djur äter växter och när andra djur äter dem. Vid varje steg försvinner en stor del av energin som värme, så det finns alltid färre individer högst upp i en näringskedja än längst ner.',
          'Materian beter sig annorlunda än energin. Atomerna i en död växt försvinner inte; nedbrytare som svampar och bakterier gör om dem till jord och näringsämnen som nya växter kan använda. Därför är materia i ett ekosystem ett kretslopp, medan energin hela tiden måste fyllas på från solen.',
          'Solen skickar hela tiden ny energi till ekosystemet, men jorden får inget nytt material utifrån i någon större mängd. Därför måste samma atomer användas om och om igen. Nedbrytarna gör att kolet och kvävet i döda rester blir tillgängliga för växterna igen.',
        ],
      },
      {
        heading: 'Svenska ekosystem du kan undersöka',
        paragraphs: [
          'I en lövskog hittar du flera skikt: trädens krona, buskskiktet, markskiktet och det översta jordlagret. Varje skikt har sin egen fuktighet och sitt eget ljus, och därför lever olika arter där. I en sjö avgör ljus, temperatur och syre vilka växter och djur som klarar sig, och i en äng beror arterna på hur ofta marken slås eller betas.',
          'När du undersöker ett ekosystem i fält börjar du med att beskriva platsen: var ligger den, hur ser marken ut, hur mycket ljus kommer fram och vilka arter ser du? Först därefter kan du ställa frågor om varför just dessa arter finns där. Observationen ska komma före förklaringen. Fältstudier och experiment är biologistens viktigaste verktyg, och du dokumenterar dem med ord, bilder och tabeller.',
          'En del av arbetet är att arterna kan identifieras och grupperas systematiskt efter släktskap och egenskaper, och att du lär dig namnet på några vanligt förekommande arter. Lika viktigt är att känna till några upptäckter inom biologin, till exempel hur mikroskopet gjorde det möjligt att upptäcka cellerna, och vad sådana upptäckter betytt för människans syn på naturen.',
        ],
      },
    ],
    concepts: [
      { term: 'ekosystem', text: 'Ett område där levande organismer och den icke-levande miljön samspelar, till exempel en sjö eller en skogsdunge.' },
      { term: 'biotisk faktor', text: 'En levande faktor i ekosystemet, som växter, djur, svampar och bakterier, och deras inbördes relationer.' },
      { term: 'abiotisk faktor', text: 'En icke-levande faktor som påverkar organismerna, till exempel ljus, temperatur, vatten, luft och jord.' },
      { term: 'population', text: 'Alla individer av samma art som lever inom samma område vid samma tid.' },
      { term: 'livsmiljö', text: 'Den miljö där en art lever och hittar föda, skydd och möjlighet att föröka sig.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en skogsdunge',
      steps: [
        { label: '1. Avgränsa', text: 'Bestäm området: en dungen på tio gånger tio meter bakom skolan.' },
        { label: '2. Beskriv miljön', text: 'Mät ljus, notera marktyp, fuktighet och temperatur. Det är de abiotiska faktorerna.' },
        { label: '3. Inventera arterna', text: 'Skriv upp vilka växter, djur och svampar du ser. Räkna hur många individer du hittar av varje art.' },
        { label: '4. Koppla ihop', text: 'Välj en art och förklara vilka biotiska och abiotiska faktorer den är beroende av.' },
        { label: '5. Pröva en förändring', text: 'Resonera: vad skulle hända med arten om dungen höggs ned eller om en bäck torkade ut?' },
      ],
    },
    connections: [
      'Ekosystembegreppet återkommer i kapitlen om näringskedjor, fotosyntes och kretslopp. Näringskedjan beskriver vem som äter vem, fotosyntesen förklarar var energin kommer in och kretsloppet förklarar hur materian kommer tillbaka.',
      'Samma tänkesätt används när du läser om miljö och hållbarhet: ett ingrepp i ett ekosystem påverkar flera arter samtidigt, och konsekvenserna syns ofta först efter lång tid.',
    ],
    summary: [
      'Ett ekosystem består av biotiska och abiotiska faktorer som påverkar varandra. Energin kommer från solen och försvinner som värme genom näringskedjan, medan materian cirkulerar genom nedbrytare och växter.',
      'För att förklara ett ekosystem behöver du kunna namnge delarna, visa hur de hänger ihop och resonera om vad som händer när en förutsättning ändras.',
    ],
    exam: [
      'Kunna förklara vad ett ekosystem är och ge tre exempel på svenska ekosystem.',
      'Kunna skilja på biotiska och abiotiska faktorer med egna exempel.',
      'Kunna förklara skillnaden mellan individ, population och samhälle.',
      'Kunna beskriva hur energi respektive materia rör sig i ett ekosystem.',
      'Kunna genomföra en enkel fältundersökning och dokumentera den.',
      'Kunna resonera om vad som händer i ekosystemet om en art eller en abiotisk faktor förändras.',
    ],
    process: {
      title: 'Så undersöker du ett ekosystem steg för steg',
      steps: [
        { label: '1. Avgränsa området', text: 'Bestäm en yta som går att överblicka, till exempel tio gånger tio meter. Skriv upp var den ligger och rita en enkel karta så att undersökningen kan göras om på samma plats.' },
        { label: '2. Mät den icke-levande miljön', text: 'Anteckna temperatur, ljusinsläpp, markfuktighet och jordtyp. Mät gärna på två ställen i ytan, eftersom skillnader inom området förklarar varför arterna inte är jämnt fördelade.' },
        { label: '3. Inventera det levande', text: 'Räkna och namnge växter, djur, svampar och spår efter djur. Fotografera det du inte kan bestämma och bestäm arten i efterhand med en flora eller fauna.' },
        { label: '4. Leta efter samspel', text: 'Notera vad som äter vad, var djur gömmer sig och var växter står tätt. Varje noterad koppling är ett belägg för att faktorerna påverkar varandra.' },
        { label: '5. Förklara och pröva', text: 'Koppla ihop observationerna till en förklaring och föreslå en mätning som skulle kunna visa om förklaringen håller, till exempel att jämföra en skuggad och en solig ruta.' },
      ],
      note: 'En fältundersökning är inte färdig förrän observationerna är tolkade. Tabellen visar vad du såg, texten förklarar varför.',
    },
    misconceptions: [
      { myth: 'Ett ekosystem är bara de växter och djur som syns ovan jord.', correction: 'Marken, vattnet, ljuset och organismerna i jorden hör också till ekosystemet. En handfull jord innehåller miljontals bakterier och svampar som är en del av systemet.' },
      { myth: 'Om en art försvinner påverkas bara den arten.', correction: 'Arter är kopplade till varandra genom föda och livsmiljö. Försvinner en art kan dess predatorer och dess byten påverkas, och effekten kan sprida sig vidare i näringsväven.' },
      { myth: 'Ett ekosystem är alltid stort, som en skog eller en sjö.', correction: 'Storleken bestäms av undersökningen. En stubbe med svampar, mossor och insekter är också ett ekosystem, liksom en vattenpöl med alger och mygglarver.' },
      { myth: 'Ett ekosystem är alltid i balans och förändras inte.', correction: 'Balans betyder inte stillhet. Populationer varierar mellan år, och ekosystemet förändras långsamt genom succession, till exempel när en öppen yta växer igen.' },
    ],

    model: {
      title: 'Modell: ekosystemets delar',
      formula: 'ekosystem = miljö + organismer + energiflöde + kretslopp',
      symbols: [
        { symbol: 'biotop', meaning: 'miljön på en plats, till exempel en sjö eller en skog' },
        { symbol: 'producent', meaning: 'växt som tillverkar sin egen näring med hjälp av ljus' },
        { symbol: 'konsument', meaning: 'djur som får energi genom att äta växter eller andra djur' },
        { symbol: 'nedbrytare', meaning: 'svampar och bakterier som bryter ned döda rester' },
      ],
      note: 'Ekosystemet består av levande och icke-levande delar som påverkar varandra. Energin kommer från solen, medan materian cirkulerar mellan organismerna.',
    },

    pitfall: {
      myth: 'Att ett ekosystem bara är de djur och växter som syns.',
      correction: 'Ekosystemet omfattar även den icke-levande miljön – ljus, vatten, temperatur och jord – och samspelet mellan allt detta.',
    },
    inquiry: 'Välj två platser med olika ljus, till exempel under en buske och på en öppen gräsmatta. Mät temperaturen och räkna arterna på en halv kvadratmeter på varje plats. Jämför och försök förklara skillnaderna med abiotiska faktorer.',
    assessment: 'Du visar att du kan området när du kan beskriva en plats med både levande och icke-levande faktorer, förklara ett samband och föreslå vad som händer om en faktor ändras.',
  },

  'Näringskedjor och näringsvävar': {
    figures: ['naringsvav'],
    intro: [
      'En näringskedja visar hur energi och näring flyttas från en organism till en annan. Pilarna i en näringskedja betyder "blir mat till", inte "jagar". Kedjan börjar alltid hos en producent som kan bygga sin egen näring av solljus, och slutar hos en toppkonsument eller hos nedbrytarna.',
      'I verkligheten äter de flesta djur flera olika saker, och därför bildar näringskedjorna ett nätverk: en näringsväv. I det här kapitlet lär du dig bygga både kedjor och vävar, förklara varför de sällan är längre än fyra till fem steg och vad som händer när en art försvinner.',
    ],
    parts: [
      {
        heading: 'Producenter, konsumenter och nedbrytare',
        paragraphs: [
          'Producenter är organismer som tillverkar sin egen näring genom fotosyntes, till exempel gräs, träd och alger. De kallas också primärproducenter och är ekosystemets energiport. Konsumenter är djur som äter andra organismer. Växtätare kallas förstahandskonsumenter, djur som äter växtätare är andrahandskonsumenter, och rovdjur högst upp i kedjan kallas toppkonsumenter.',
          'Nedbrytare är svampar, bakterier och många smådjur som bryter ned döda växter och djur. De finns i alla näringskedjor, men ritas ofta vid sidan om eftersom de tar hand om allt som dör. Utan nedbrytare skulle näringsämnena stanna i de döda resterna och växterna skulle inte få tillbaka dem.',
          'Varje nivå i näringskedjan har sin egen uppgift. Producenterna fångar in energin, konsumenterna flyttar den vidare och nedbrytarna ser till att materialet återgår till jorden. Tar man bort en nivå märks det på hela kedjan.',
        ],
      },
      {
        heading: 'Energi minskar, gifter kan öka',
        paragraphs: [
          'Bara en liten del av energin i födan blir till ny kroppsmassa hos den som äter. Resten används till att hålla kroppen igång och lämnar organismen som värme. Därför behövs det många växter för att försörja få växtätare, och ännu färre rovdjur. Det förklarar varför näringskedjor är korta och varför stora rovdjur är få.',
          'Ämnen som kroppen inte kan bryta ned kan däremot samlas i allt högre halter ju högre upp i kedjan djuret står. Det kallas biomagnifiering och är en av anledningarna till att höga halter av miljögifter har hittats i rovfåglar och rovdjur. Energin avtar alltså uppåt, medan vissa gifter kan öka.',
          'Energin blir mindre för varje steg eftersom en stor del används och blir värme. Vissa gifter beter sig tvärtom och lagras i kroppen, så att halten blir högst hos rovdjuren högst upp i kedjan. Det kallas biomagnifiering.',
        ],
      },
      {
        heading: 'Näringsvävar och vad som händer när en art försvinner',
        paragraphs: [
          'En näringsväv ritas genom att sätta arterna som punkter och dra pilar från den som blir uppäten till den som äter. En art kan då ha flera pilar in och ut. Väven visar att ekosystemet har flera vägar för energin, vilket gör det mer motståndskraftigt: om en art minskar kan en annan ta dess plats.',
          'Men alla arter är inte utbytbara. En art som är den enda födan för en specialiserad konsument kan slå ut hela kedjan om den försvinner. Därför måste du alltid fråga hur många kopplingar arten har innan du drar slutsatsen att förlusten är liten.',
          'En näringsväv är flera näringskedjor som hänger samman. Om en art försvinner kan andra ta över dess plats, men ibland rubbas balansen så att vissa arter blir mycket fler. Därför påverkar även små förändringar hela ekosystemet.',
        ],
      },
    ],
    concepts: [
      { term: 'näringskedja', text: 'En serie organismer där varje led äter det föregående och blir mat till nästa, med pilarna riktade mot den som äter.' },
      { term: 'producent', text: 'En organism som tillverkar sin egen näring genom fotosyntes, till exempel en växt eller alg.' },
      { term: 'konsument', text: 'En organism som får sin näring genom att äta andra organismer.' },
      { term: 'nedbrytare', text: 'Svampar, bakterier och smådjur som bryter ned döda organismer och frigör näringsämnen till marken.' },
      { term: 'näringsväv', text: 'Flera sammankopplade näringskedjor som visar att arterna har flera födokällor och predatorer.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg en näringsväv från en äng',
      steps: [
        { label: '1. Samla arterna', text: 'Gräs, klöver, gräshoppa, humla, mus, sork, ormvråk och räv.' },
        { label: '2. Bestäm producenterna', text: 'Gräs och klöver är producenter eftersom de gör fotosyntes.' },
        { label: '3. Dra pilarna', text: 'Gräs → gräshoppa, gräs → mus, klöver → humla, gräshoppa → ormvråk, mus → ormvråk, sork → räv.' },
        { label: '4. Hitta vävarna', text: 'Ormvråken har flera födokällor, och musen har flera predatorer. Det gör väven stabilare.' },
        { label: '5. Pröva en förlust', text: 'Ta bort gräshoppan: ormvråken kan fortfarande äta mus, men får mindre föda. Ta bort gräset: hela väven kollapsar.' },
      ],
    },
    connections: [
      'Näringskedjan hänger direkt ihop med fotosyntesen, eftersom producenternas förmåga att fånga solljus avgör hur mycket energi som finns i resten av kedjan. Den hänger också ihop med kretsloppet, där nedbrytarna gör att näringsämnena kan användas igen.',
      'När du läser om övergödning, fiskodling eller utrotade arter är det ofta näringsvävar som förändras. Att kunna rita väven gör det lättare att förklara varför en enda förändring sprider sig.',
    ],
    summary: [
      'En näringskedja börjar hos en producent och visar hur energi flyttas vidare till konsumenter och nedbrytare. Energin minskar vid varje steg, medan vissa gifter kan anrikas uppåt i kedjan.',
      'En näringsväv visar att arterna är sammankopplade på flera sätt. Ju fler kopplingar en art har, desto mindre blir följderna om den minskar.',
    ],
    exam: [
      'Kunna förklara vad en näringskedja visar och vad pilarna betyder.',
      'Kunna sätta in producenter, konsumenter och nedbrytare i rätt ordning.',
      'Kunna förklara varför energi minskar genom en näringskedja.',
      'Kunna bygga en näringsväv utifrån en lista med arter.',
      'Kunna förklara skillnaden mellan en näringskedja och en näringsväv.',
      'Kunna resonera om konsekvenserna när en art försvinner ur en väv.',
    ],
    process: {
      title: 'Energins väg genom näringskedjan',
      steps: [
        { label: '1. Solen levererar energi', text: 'Solljuset träffar bladens klorofyll. Växten fångar en del av ljusenergin och använder den för att bygga socker av koldioxid och vatten.' },
        { label: '2. Producenten lagrar energi', text: 'Energin finns nu bunden i sockret och i växtens övriga ämnen. En del av energin går redan här förlorad som värme när växten andas.' },
        { label: '3. Första konsumenten äter', text: 'En hare äter gräset. Växtens ämnen bryts ned i harens tarm och näringen tas upp i blodet och byggs in i harens kropp.' },
        { label: '4. Energi används och lämnar systemet', text: 'Haren använder energi till att röra sig, hålla värmen och växa. En stor del lämnar kroppen som värme, och bara en liten del blir kvar som muskelmassa.' },
        { label: '5. Nästa konsument äter', text: 'Räven äter haren och får en ännu mindre del av den ursprungliga solenergin. Ju fler steg, desto mindre energi finns kvar att föra vidare.' },
        { label: '6. Nedbrytarna tar hand om resten', text: 'Döda växtdelar, päls och avföring bryts ned av svampar och bakterier. Näringsämnena frigörs och kan tas upp av nya växter, men energin fortsätter att lämna systemet som värme.' },
      ],
    },
    model: {
      title: 'Modell: energipyramiden',
      formula: 'energi i steget ovanför ≈ 10 % av energin i steget under',
      symbols: [
        { symbol: 'producent', meaning: 'nedersta nivån, den enda som fångar ny energi från solen' },
        { symbol: 'konsumentnivå', meaning: 'varje steg ovanför producenterna där energi förs vidare genom föda' },
        { symbol: '10 %', meaning: 'en vanlig uppskattning av hur stor del av energin som blir kvar till nästa nivå' },
      ],
      note: 'Modellen är en förenkling: andelen varierar mellan ekosystem, men principen förklarar varför pyramiden blir smalare uppåt och varför kedjorna är korta.',
    },
    misconceptions: [
      { myth: 'Pilarna i en näringskedja betyder att djuret jagar det som pilen pekar på.', correction: 'Pilen betyder blir mat till. Den ritas från organismen som äts till organismen som äter, alltså i energins riktning.' },
      { myth: 'Toppkonsumenten får mest energi eftersom den äter många djur.', correction: 'Toppkonsumenten får minst energi av alla, eftersom energin minskar i varje steg. Därför finns det få stora rovdjur i ett område.' },
      { myth: 'Nedbrytare är en sorts skräp som inte hör till näringskedjan.', correction: 'Nedbrytarna är en förutsättning för att näringsämnen ska komma tillbaka till växterna. Utan dem skulle materian stanna i de döda resterna.' },
      { myth: 'En näringskedja kan vara hur lång som helst.', correction: 'Eftersom ungefär nio tiondelar av energin försvinner i varje steg finns det sällan energi kvar till mer än fyra eller fem nivåer.' },
    ],

    pitfall: {
      myth: 'Att pilen i en näringskedja betyder vem som äter vem, alltså att den pekar mot bytet.',
      correction: 'Pilen pekar mot den organism som tar emot energin, det vill säga mot den som äter. Gräs → hare betyder att haren äter gräset.',
    },
    inquiry: 'Rita en näringsväv med minst sex arter från en miljö du känner till. Markera producenter, konsumenter och nedbrytare med olika färger och pröva sedan att ta bort en art. Vilka andra arter påverkas, och varför?',
    assessment: 'Du visar att du kan området när du kan bygga en kedja och en väv, förklara energiförlusten och resonera om följderna av att en art försvinner.',
  },

  'Växter och fotosyntes': {
    figures: ['fotosyntes'],
    intro: [
      'Växter är ekosystemets producenter. Med hjälp av solljus, vatten och koldioxid bygger de socker som de kan använda som energi och som byggmaterial för att växa. Processen kallas fotosyntes, och den är startpunkten för nästan alla näringskedjor på land och i vatten.',
      'I det här kapitlet lär du dig vad som behövs för fotosyntesen, var i växten den sker, vad som bildas och varför syrehalten i luften beror på växterna. Du får också undersöka vad som händer med en växt som inte får ljus eller vatten.',
    ],
    parts: [
      {
        heading: 'Fotosyntesens beståndsdelar',
        paragraphs: [
          'Fotosyntesen sker i kloroplaster, små gröna organ i växtens celler. Där finns färgämnet klorofyll, som fångar ljusenergi. Växten tar upp vatten genom rötterna och koldioxid genom små öppningar på bladens undersida som kallas klyvöppningar. Med ljusenergin sätts vatten och koldioxid ihop till socker (glukos) och syre.',
          'I ord kan du sammanfatta processen så här: koldioxid + vatten + ljusenergi → socker + syre. Sockret används direkt som energi i cellandningen, byggs om till stärkelse och lagras, eller används som byggsten när växten växer. Syret lämnar växten genom klyvöppningarna.',
          'Fotosyntesen kräver ljus, koldioxid och vatten, och den sker i klorofyllet i bladen. Syre bildas som en restprodukt när koldioxiden byggs in i socker. Sockret används sedan som energi och byggmaterial i växten.',
        ],
      },
      {
        heading: 'Varför fotosyntesen är grunden för liv',
        paragraphs: [
          'Fotosyntesen omvandlar ljusenergi till kemisk energi som är bunden i sockermolekyler. Alla djur, svampar och många bakterier måste få denna energi genom att äta växter eller andra djur som ätit växter. Utan fotosyntes skulle det inte finnas någon föda i ekosystemet.',
          'Fotosyntesen påverkar också luftens innehåll. Växter tar upp koldioxid och avger syre, medan cellandningen i alla organismer gör det motsatta. Under dagen bildar växten mer syre än den förbrukar, medan den på natten bara andas. Det förklarar varför luften i ett tätt växtbestånd är syrerik på dagen.',
          'Nästan all energi i levande organismer kommer från fotosyntesen. Växterna lagrar energin i socker som djur och människor sedan äter. Utan fotosyntes skulle det inte finnas syre i luften eller föda i näringskedjorna.',
        ],
      },
      {
        heading: 'Faktorer som begränsar fotosyntesen',
        paragraphs: [
          'Fotosyntesen kan bara gå så fort som den mest begränsande faktorn tillåter. I ett mörkt rum spelar det ingen roll hur mycket vatten växten får, eftersom ljuset saknas. I en torr jord kan ljuset vara starkt utan att växten kan bygga något, eftersom vattnet är slut. Vid mycket hög temperatur stänger växten klyvöppningarna för att spara vatten, och då kommer mindre koldioxid in.',
          'Den här principen kallas den begränsande faktorn och gäller i hela biologin. Ett experiment där du ändrar en faktor i taget visar vilken faktor som begränsar just din växt. Ändrar du flera saker samtidigt kan du inte veta vilken som orsakade resultatet.',
          'Fotosyntesen går bara så fort som den faktor som räcker sämst tillåter. I ett mörkt rum spelar det ingen roll hur mycket koldioxid som finns, och i torr jord hjälper inte mer ljus. Därför talar man om begränsande faktorer.',
        ],
      },
    ],
    concepts: [
      { term: 'fotosyntes', text: 'Processen där växter med ljusenergi omvandlar koldioxid och vatten till socker och syre i kloroplasterna.' },
      { term: 'klorofyll', text: 'Det gröna färgämne som fångar ljusenergi i kloroplasterna och gör fotosyntesen möjlig.' },
      { term: 'koldioxid', text: 'En gas som växten tar upp genom klyvöppningarna och använder som byggsten i fotosyntesen.' },
      { term: 'glukos', text: 'Sockerarten som bildas i fotosyntesen och som växten använder som energi och byggmaterial.' },
      { term: 'klyvöppning', text: 'En liten öppning i bladets yta där koldioxid kommer in och syre och vattenånga lämnar växten.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök ljusets betydelse',
      steps: [
        { label: '1. Ställ frågan', text: 'Behöver en växt ljus för att bilda stärkelse?' },
        { label: '2. Planera', text: 'Ta två likadana krukväxter. Täck den ena med en kartong och låt den andra stå i fönstret.' },
        { label: '3. Håll lika', text: 'Ge båda lika mycket vatten och ha dem i samma rumstemperatur.' },
        { label: '4. Observera', text: 'Jämför bladen efter en vecka. Den täckta plantan blir blek och gul eftersom klorofyllet inte bildas.' },
        { label: '5. Slutsats', text: 'Ljusa växter bildar stärkelse genom fotosyntes. Den begränsande faktorn i försöket var ljuset.' },
      ],
    },
    connections: [
      'Fotosyntesen hänger ihop med näringskedjan, eftersom den är ekosystemets energiport. Den hänger också ihop med cellandningen, där socker och syre används för att frigöra energi.',
      'Koldioxidkretsloppet binder samman fotosyntesen med djurens andning och med människans utsläpp. När du läser om klimat och skogar är det samma processer som beskrivs.',
    ],
    summary: [
      'I fotosyntesen använder växten ljus, vatten och koldioxid för att bilda socker och syre. Processen sker i kloroplasterna med hjälp av klorofyll, och sockret är energin som resten av näringskedjan bygger på.',
      'Fotosyntesens hastighet bestäms av den faktor som är mest begränsande: ljus, vatten, koldioxid eller temperatur.',
    ],
    exam: [
      'Kunna förklara vad fotosyntes är och vilka ämnen som ingår.',
      'Kunna beskriva i vilka delar av växten fotosyntesen sker och vad klorofyll gör.',
      'Kunna förklara vad som bildas i fotosyntesen och vad växten använder sockret till.',
      'Kunna redogöra för varför fotosyntesen är grunden för liv i ekosystemet.',
      'Kunna genomföra ett kontrollerat försök där en faktor ändras i taget.',
      'Kunna förklara begreppet begränsande faktor med ett eget exempel.',
    ],
    process: {
      title: 'Fotosyntesen steg för steg',
      steps: [
        { label: '1. Ljuset fångas', text: 'Solljus träffar bladet. I klorofyllet i kloroplasten tas ljusenergin upp och omvandlas till kemisk energi som cellen kan använda.' },
        { label: '2. Vatten dras upp', text: 'Rötterna suger upp vatten från marken. Vattnet transporteras genom stjälken upp till bladen, där det delas upp i väte och syre med hjälp av ljusenergin.' },
        { label: '3. Koldioxid tas in', text: 'Koldioxid från luften kommer in genom små öppningar i bladets undersida, kallade klyvöppningar. Gasen transporteras sedan till cellerna inuti bladet.' },
        { label: '4. Socker byggs', text: 'I kloroplasten sätts koldioxid och väte ihop till socker, till exempel glukos. Det är en kemisk reaktion som kräver energi, och energin kommer från ljuset.' },
        { label: '5. Syre lämnar bladet', text: 'Syreatomerna som blev över när vattnet delades bildar syrgas, som lämnar bladet genom klyvöppningarna. Det syret andas djur och människor.' },
        { label: '6. Sockret används eller lagras', text: 'En del socker används direkt som energi i cellandningen, en del byggs om till stärkelse och lagras i rot, stam eller frukt. Sockret är också byggmaterial för växtens nya celler.' },
      ],
      note: 'Fotosyntesen sker bara när det finns ljus. I mörker andas växten som alla andra levande celler, och då tas syre in i stället.',
    },
    model: {
      title: 'Modell: fotosyntesens reaktion i ord',
      formula: 'koldioxid + vatten + ljusenergi → socker + syre',
      symbols: [
        { symbol: 'koldioxid', meaning: 'gas från luften som innehåller kol och syre, CO₂' },
        { symbol: 'vatten', meaning: 'tas upp av rötterna, H₂O' },
        { symbol: 'ljusenergi', meaning: 'energin som klorofyllet fångar och som driver reaktionen' },
        { symbol: 'socker', meaning: 'energirik förening som växten kan använda eller lagra' },
        { symbol: 'syre', meaning: 'gas som bildas när vattnet delas och som lämnar bladet' },
      ],
      note: 'Pilen betyder bildas av eller omvandlas till. Ljusenergin finns inte kvar som ämne efter reaktionen utan är inlagrad i sockret.',
    },
    misconceptions: [
      { myth: 'Växter tar sin näring från jorden och behöver därför inte ljus.', correction: 'Växten hämtar vatten och mineralämnen från jorden, men själva energin och kolet kommer från ljuset respektive luftens koldioxid. Utan ljus stannar fotosyntesen.' },
      { myth: 'Växter andas inte, de fotosyntetiserar bara.', correction: 'Växter andas dygnet runt. Fotosyntesen sker bara i ljus, och då bildas mer syre än vad växten själv gör av med.' },
      { myth: 'Syret som bildas kommer från koldioxiden.', correction: 'Syret i syrgasen kommer från vattnet som delas i bladet. Kolet från koldioxiden hamnar i sockret.' },
      { myth: 'Fotosyntesen sker i hela växten, även i rötterna.', correction: 'Fotosyntesen kräver klorofyll och ljus och sker därför i de gröna delarna. Rötterna tar upp vatten och mineralämnen men kan inte bygga socker.' },
    ],

    pitfall: {
      myth: 'Att växter tar sin näring från jorden och att fotosyntesen bara handlar om att andas.',
      correction: 'Växter tar vatten och mineraler från jorden, men bygger sin energi själva av ljus, koldioxid och vatten. Fotosyntesen är en uppbyggnad, inte andning.',
    },
    inquiry: 'Låt två likadana växter stå i mörker respektive ljus i en vecka. Jämför bladens färg och förklara skillnaden med klorofyll och fotosyntes. Ändra bara en faktor och dokumentera med bild och text.',
    assessment: 'Du visar att du kan området när du kan skriva fotosyntesens ordformel, förklara var den sker, ge ett exempel på en begränsande faktor och motivera ett försök där en faktor hålls konstant.',
  },

  'Djur och deras anpassningar': {
    figures: ['anpassning'],
    intro: [
      'Djur lever i nästan alla miljöer på jorden: i iskallt vatten, i torra öknar, högt uppe i träden och djupt under marken. För att klara sig där har arterna utvecklat anpassningar – egenskaper i kroppen eller beteendet som gör att de bättre klarar kyla, värme, födobrist och faror.',
      'En anpassning är inte något djuret väljer. Den har uppstått genom att individer med fördelaktiga egenskaper har överlevt och fått fler ungar under lång tid. I kapitlet lär du dig skilja på kroppsliga och beteendemässiga anpassningar och förklara varför olika miljöer ger olika lösningar.',
    ],
    parts: [
      {
        heading: 'Anpassningar för kyla och värme',
        paragraphs: [
          'Djur i kalla miljöer har ofta tjock päls eller fettlager som isolerar. Fjädrar, päls och fett minskar värmeavgivningen från kroppen. Många arter har också en kropp som är rundare och mindre i förhållande till sin volym, eftersom en kompakt kropp förlorar mindre värme än en lång och smal. Isbjörnen har till exempel tät päls och ett kraftigt fettlager under huden.',
          'I varma och torra miljöer gäller det motsatta: att bli av med värme och spara vatten. Kameler lagrar fett i puckeln, kan höja sin kroppstemperatur under dagen och koncentrera urinen. Många öknens djur är aktiva på natten och vilar i skugga på dagen. Här är beteendet lika viktigt som kroppen.',
        ],
      },
      {
        heading: 'Anpassningar för föda och faror',
        paragraphs: [
          'Tändernas och tarmarnas utformning berättar vad ett djur äter. Växtätare har ofta breda tänder för att mala växtdelar och långa tarmar för att hinna bryta ned cellulosa. Rovdjur har spetsiga tänder och kraftiga käkar för att fånga och slita kött. Fåglar har näbbar med olika form beroende på om de äter frön, insekter eller fisk.',
          'Mot faror används kamouflage, varningsfärger, snabbhet eller gift. En del djur försvarar sig genom att likna en farlig art, andra genom att gömma sig i vegetationen. Insekter kan ha varningsfärger som rött och svart, medan harar och rådjur har färger som smälter in i marken. Anpassningen ska alltid förstås utifrån miljön: samma pälsfärg kan vara en fördel på en plats och en nackdel på en annan.',
        ],
      },
      {
        heading: 'Beteenden över året',
        paragraphs: [
          'Många djur klarar sig genom att flytta, vinterdvala eller samla mat. Flyttfåglar lämnar Sverige på hösten och återvänder på våren när födan finns igen. Igelkottar och fladdermöss går i dvala med låg kroppstemperatur, medan ekorrar samlar förråd och är aktiva även på vintern.',
          'Andra anpassningar är kopplade till fortplantning. Vissa fiskar vandrar upp i älvar för att leka, och många fåglar bygger bon som skyddar äggen. Beteendet är ärftligt och har utvecklats för att öka chansen att ungarna överlever.',
          'Många djur klarar vintern genom att ändra beteende snarare än kropp. Flyttfåglar lämnar landet, andra samlar förråd eller går i dvala. Sådana beteenden styrs av dagens längd och temperaturen. Att flytta sig, samla mat eller sova bort den kallaste tiden är alltså lika mycket anpassning som en tjock päls, och den som inte klarar vintern lämnar inga ungar.',
        ],
      },
    ],
    concepts: [
      { term: 'anpassning', text: 'En ärftlig egenskap i kroppen eller beteendet som gör att en organism klarar sig bättre i sin livsmiljö.' },
      { term: 'djurart', text: 'En grupp djur som kan få fertil avkomma med varandra och som är anpassade till en gemensam livsmiljö.' },
      { term: 'överlevnad', text: 'Att en organism klarar sig tillräckligt länge för att växa upp och föra sina gener vidare.' },
      { term: 'kamouflage', text: 'En färg eller mönstring som gör att djuret smälter in i omgivningen och blir svårare att upptäcka.' },
      { term: 'vinterdvala', text: 'Ett tillstånd där djuret sänker sin kroppstemperatur och ämnesomsättning för att spara energi över vintern.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två djur i samma miljö',
      steps: [
        { label: '1. Välj miljö', text: 'En svensk blandskog på vintern.' },
        { label: '2. Välj två djur', text: 'Rådjur och ekorre.' },
        { label: '3. Beskriv anpassningar', text: 'Rådjuret har vinterpäls och äter kvistar, ekorren har förråd och är aktiv på dagen.' },
        { label: '4. Jämför', text: 'Båda klarar vintern, men på olika sätt: köldanpassning hos rådjuret och matförråd hos ekorren.' },
        { label: '5. Förklara', text: 'Anpassningen ökar chansen att överleva när födan är knapp och temperaturen låg.' },
      ],
    },
    connections: [
      'Anpassningar hänger ihop med ekosystemet: en art kan bara leva där dess anpassningar räcker till. De hänger också ihop med ärftlighet, eftersom anpassningar måste föras vidare till nästa generation för att finnas kvar.',
      'När människor förändrar en miljö snabbt hinner inte arterna anpassa sig. Det är en av förklaringarna till att arter hotas när skogar avverkas eller vattendrag byggs ut.',
    ],
    summary: [
      'Djur klarar olika miljöer tack vare anpassningar i kropp och beteende. Kyla möts med isolerande päls eller fett, värme med sätt att spara vatten, och födobrist med flytt, förråd eller dvala.',
      'En anpassning ska alltid förklaras i relation till miljön: det som är en fördel på en plats kan vara en nackdel på en annan.',
    ],
    exam: [
      'Kunna förklara vad en anpassning är och hur den uppstår.',
      'Kunna ge exempel på kroppsliga och beteendemässiga anpassningar.',
      'Kunna förklara hur djur klarar kyla respektive stark värme.',
      'Kunna koppla tändernas och tarmarnas utformning till djurets föda.',
      'Kunna beskriva flytt, vinterdvala och matförråd som överlevnadsstrategier.',
      'Kunna resonera om varför en anpassning inte är bra i alla miljöer.',
    ],
    process: {
      title: 'Hur en anpassning blir vanligare i en population',
      steps: [
        { label: '1. Individerna är olika', text: 'Inom samma art finns ärftliga skillnader, till exempel i pälsfärg eller näbbens form. Skillnaderna har uppstått genom slumpvisa förändringar i arvsmassan.' },
        { label: '2. Miljön ställer krav', text: 'Predatorer, föda, kyla eller torka gör att vissa egenskaper fungerar bättre än andra i den miljö där djuret lever.' },
        { label: '3. Några klarar sig bättre', text: 'Individer med en fördelaktig egenskap hittar lättare föda eller undkommer faror. De lever längre och får fler ungar.' },
        { label: '4. Egenskapen ärvs vidare', text: 'Eftersom egenskapen är ärftlig får en stor del av ungarna den. Nästa generation innehåller därför fler individer med egenskapen.' },
        { label: '5. Populationen förändras', text: 'Efter många generationer dominerar egenskapen i populationen. Det är detta som kallas naturligt urval, och det är förklaringen till att djur är anpassade till sin miljö.' },
      ],
      note: 'En anpassning uppstår inte för att djuret behöver den. Den blir vanligare därför att de individer som redan har den klarar sig bättre och får fler ungar.',
    },
    misconceptions: [
      { myth: 'Djur anpassar sig genom att vilja det, till exempel att en giraff sträcker på halsen för att nå högre löv.', correction: 'En egenskap som individen skaffar sig under livet ärvs inte. Anpassning sker genom att ärftliga skillnader som redan finns ger vissa individer fördelar.' },
      { myth: 'Alla djur i en art är identiskt anpassade till samma miljö.', correction: 'Inom en art finns variation. Det är just variationen som gör att arten kan klara en förändring, eftersom några individer då redan har en passande egenskap.' },
      { myth: 'En anpassning är alltid en kroppsdel.', correction: 'Anpassningar kan också vara beteenden, som att flytta på vintern, och livscykler, som att överleva torkan som frö.' },
      { myth: 'En anpassning uppstår snabbt när miljön förändras.', correction: 'Anpassning genom naturligt urval tar många generationer. Förändras miljön snabbare än arten hinner anpassa sig riskerar den att minska eller dö ut.' },
    ],

    model: {
      title: 'Modell: tre slags anpassningar',
      formula: 'kroppens form + kroppens funktion + beteende = anpassning',
      symbols: [
        { symbol: 'form', meaning: 'hur kroppen ser ut, till exempel päls, näbb eller simfötter' },
        { symbol: 'funktion', meaning: 'hur kroppen arbetar, till exempel att svettas eller samla fett' },
        { symbol: 'beteende', meaning: 'vad djuret gör, till exempel flyttning eller vinterdvala' },
      ],
      note: 'En anpassning är en egenskap som gör att djuret klarar sin miljö bättre. Flera slags anpassningar arbetar oftast tillsammans.',
    },

    pitfall: {
      myth: 'Att djur anpassar sig med vilje när miljön förändras.',
      correction: 'Anpassningar uppstår genom urval över många generationer. Individer med fördelaktiga egenskaper överlever och får fler ungar, vilket gör att egenskapen blir vanligare.',
    },
    inquiry: 'Jämför två djur från olika miljöer, till exempel isbjörn och kamel. Gör en tabell med päls, fett, föda, aktivitet och vattenbehov. Förklara varje skillnad med den miljö djuret lever i.',
    assessment: 'Du visar att du kan området när du kan namnge anpassningar, förklara vilken fördel de ger och resonera om varför samma egenskap kan vara en nackdel i en annan miljö.',
  },

  'Människokroppen och dess organ': {
    figures: ['organsystem'],
    intro: [
      'Kroppen består av organsystem som arbetar tillsammans. Andningssystemet tar in syre, blodkretsloppet transporterar syre och näring, matsmältningssystemet bryter ned maten och njurarna rensar blodet. Ingen av delarna klarar sig själv, och det är samarbetet du ska kunna förklara.',
      'I det här kapitlet går vi igenom de viktigaste organen, vad de gör och hur de hänger ihop. Du lär dig också varför pulsen ökar när du springer och vad som händer med maten på vägen genom kroppen.',
    ],
    parts: [
      {
        heading: 'Andning och blodkretslopp',
        paragraphs: [
          'När du andas in går luft genom luftstrupen till lungorna. Där finns miljontals små lungblåsor med tunn vägg och många blodkärl. Syret från luften går genom lungblåsornas väggar in i blodet, och koldioxid går åt andra hållet och lämnar kroppen när du andas ut. Det kallas gasutbyte.',
          'Hjärtat pumpar blodet i två kretslopp. Det ena går från hjärtat till lungorna och tillbaka, det andra går ut i kroppen och tillbaka till hjärtat. Blodet transporterar syre och näring till cellerna och tar med sig koldioxid och andra restprodukter därifrån. När du rör dig kräver musklerna mer syre, och då slår hjärtat snabbare och du andas djupare.',
          'Lungorna hämtar syre ur luften och blodet transporterar det vidare till cellerna. Hjärtat pumpar blodet i två kretslopp, ett till lungorna och ett till kroppen. Tillsammans ser de två systemen till att varje cell får syre.',
        ],
      },
      {
        heading: 'Matsmältningen',
        paragraphs: [
          'Matsmältningen börjar redan i munnen, där tänderna mal maten och saliven blandas in. I magsäcken blandas maten med magsaft som bryter ned proteiner, och i tunntarmen fortsätter nedbrytningen med hjälp av enzymer från bukspottkörteln. Där tas näringsämnena upp genom tarmväggen in i blodet.',
          'I tjocktarmen tas vatten och salter upp, och resten lämnar kroppen. Levern har en central roll: den tar hand om näringsämnen från tarmen, bygger om dem och avgiftar ämnen i blodet. Njurarna filtrerar blodet och bildar urin, så att restprodukter lämnar kroppen.',
          'Matsmältningen börjar i munnen och fortsätter i magsäcken och tarmarna. Där bryts maten ned till näringsämnen som kan tas upp i blodet. Levern tar hand om många av ämnena innan de når resten av kroppen.',
        ],
      },
      {
        heading: 'Sinnen, skelett och muskler',
        paragraphs: [
          'Sinnena tar emot information om omvärlden. Ögat fångar ljus, örat fångar ljud och balans, huden känner beröring, tryck och temperatur, näsan känner lukt och tungan smak. Informationen skickas med nerver till hjärnan, som tolkar den och skickar signaler tillbaka till musklerna.',
          'Skelettet ger kroppen form och skydd och fungerar som fäste för musklerna. När en muskel drar ihop sig drar den i ett ben, och leden fungerar som en rörlig förbindelse. Muskler, ben och nerver arbetar tillsammans varje gång du går, skriver eller kastar en boll.',
          'Sinnena ger hjärnan information om omvärlden och kroppen. Skelettet håller kroppen upprätt och skyddar organen, medan musklerna gör att vi kan röra oss. Nerver för signalerna mellan hjärnan och musklerna.',
        ],
      },
    ],
    concepts: [
      { term: 'organsystem', text: 'Flera organ som tillsammans utför en gemensam uppgift, till exempel andningssystemet eller matsmältningssystemet.' },
      { term: 'lunga', text: 'Organet där gasutbytet sker: syre tas upp i blodet och koldioxid lämnar kroppen.' },
      { term: 'hjärta', text: 'Muskelorganet som pumpar blodet genom lungorna och resten av kroppen.' },
      { term: 'magsäck', text: 'Organet där maten blandas med magsaft och proteiner börjar brytas ned.' },
      { term: 'njure', text: 'Organet som filtrerar blodet och bildar urin så att restprodukter lämnar kroppen.' },
    ],
    example: {
      title: 'Genomfört exempel: följ syret genom kroppen',
      steps: [
        { label: '1. Start', text: 'Du springer och musklerna behöver mer syre.' },
        { label: '2. Andning', text: 'Luften går ned i lungorna och syret passerar in i blodet i lungblåsorna.' },
        { label: '3. Transport', text: 'Hjärtat pumpar det syrerika blodet ut i kroppen.' },
        { label: '4. Avlämning', text: 'Syret lämnar blodet i musklerna och används när socker förbränns till energi.' },
        { label: '5. Retur', text: 'Koldioxid förs tillbaka till lungorna och lämnar kroppen när du andas ut.' },
      ],
    },
    connections: [
      'Organsystemen hänger ihop genom blodet: syre från lungorna, näring från tarmen och restprodukter som njurarna tar hand om transporteras alla med samma blod.',
      'Kapitlet om mat och hälsa bygger vidare på matsmältningen, och kapitlet om cellen förklarar vad syret och näringen används till inne i cellerna.',
    ],
    summary: [
      'Kroppen fungerar genom att organsystemen samarbetar. Lungorna tar upp syre, hjärtat pumpar blodet, tarmen tar upp näring och njurarna rensar blodet.',
      'Du ska kunna följa en syremolekyl och en näringsämne genom kroppen och förklara vad som händer i varje steg.',
    ],
    exam: [
      'Kunna namnge och placera de viktigaste organen i kroppen.',
      'Kunna förklara hur gasutbytet i lungorna går till.',
      'Kunna beskriva hur hjärtat pumpar blodet i två kretslopp.',
      'Kunna följa maten genom matsmältningssystemet och förklara vad som händer i varje steg.',
      'Kunna förklara vad lever och njurar gör.',
      'Kunna förklara varför puls och andning ökar vid ansträngning.',
    ],
    process: {
      title: 'Hur syre och näring når en muskelcell',
      steps: [
        { label: '1. Luften kommer in', text: 'Luften går genom näsa, svalg och luftstrupe ner i lungorna. Lungblåsorna är omgivna av tunna blodkärl, och där sker utbytet av gaser.' },
        { label: '2. Syret går över till blodet', text: 'Syrgasen diffunderar från lungblåsan in i blodet och binds till hemoglobin i de röda blodkropparna. Samtidigt lämnar koldioxid blodet och följer med utandningsluften.' },
        { label: '3. Hjärtat pumpar blodet vidare', text: 'Det syrerika blodet går tillbaka till hjärtats vänstra sida och pumpas ut i kroppspulsådern. Hjärtat arbetar som en pump med fyra kammare och två kretslopp.' },
        { label: '4. Blodet når muskeln', text: 'I musklerna grenar blodkärlen ut sig till hårfina kapillärer. Väggarna är bara en cell tjocka, vilket gör att syre och näring kan passera ut till cellerna.' },
        { label: '5. Cellen använder syret', text: 'I muskelcellen används syret när socker bryts ned i cellandningen. Då frigörs energi som muskeln kan använda till att dra ihop sig, och koldioxid bildas som restprodukt.' },
        { label: '6. Retur till lungorna', text: 'Koldioxiden tas upp av blodet och förs tillbaka till lungorna, där den lämnar kroppen när du andas ut. Kretsloppet är därmed slutet.' },
      ],
      note: 'Andning, blodomlopp och cellandning är tre olika saker som hänger ihop: lungorna fyller blodet med syre, blodet transporterar det, och cellerna använder det.',
    },
    misconceptions: [
      { myth: 'Andning är samma sak som cellandning.', correction: 'Andning är den mekaniska transporten av luft till lungorna. Cellandning är den kemiska processen inuti cellerna där socker och syre omvandlas till energi, koldioxid och vatten.' },
      { myth: 'Blodet är rött i kroppen men blir blått när det är syrefattigt.', correction: 'Blod är aldrig blått. Syrerikt blod är klarrött och syrefattigt är mörkare rött; det blå skenet kommer från hur ljus tränger genom huden ovanför venerna.' },
      { myth: 'Hjärtat vilar mellan slagen och behöver därför ingen syretillförsel.', correction: 'Hjärtmuskeln arbetar dygnet runt och har egna kranskärl som förser den med syre. Stoppas blodflödet där uppstår en hjärtinfarkt.' },
      { myth: 'Organen arbetar var för sig och påverkar inte varandra.', correction: 'Organen samverkar hela tiden: musklerna behöver syre från lungorna, blodet från hjärtat och näring från matsmältningen, och nerverna styr hela kedjan.' },
    ],

    model: {
      title: 'Modell: organsystem och deras uppgifter',
      formula: 'organ → organsystem → uppgift i kroppen',
      symbols: [
        { symbol: 'andningssystemet', meaning: 'tar upp syre och lämnar koldioxid via lungorna' },
        { symbol: 'blodomloppet', meaning: 'transporterar syre, näring och avfall med hjärtat som pump' },
        { symbol: 'matsmältningen', meaning: 'bryter ned maten så att näringen kan tas upp' },
        { symbol: 'rörelseapparaten', meaning: 'skelett och muskler som gör att kroppen kan röra sig' },
      ],
      note: 'Organen arbetar inte var för sig. Syre från lungorna måste till exempel transporteras med blodet för att musklerna ska kunna arbeta.',
    },

    pitfall: {
      myth: 'Att maten omvandlas till blod och att lungorna fyller buken med luft.',
      correction: 'Näringsämnena tas upp genom tarmväggen och transporteras i blodet, men maten blir inte blod. Lungorna ligger i bröstkorgen och fylls med luft, inte buken.',
    },
    inquiry: 'Mät din puls före och efter två minuters rörelse. Jämför resultaten och förklara med musklernas syrebehov, hjärtats pumpning och andningen. Dokumentera med en tabell.',
    assessment: 'Du visar att du kan området när du kan placera organen, förklara deras uppgift och beskriva hur syre och näring transporteras mellan dem.',
  },

  'Mat, näring och hälsa': {
    figures: ['tallrik'],
    intro: [
      'Maten ger kroppen energi och byggmaterial. Men alla livsmedel innehåller olika näringsämnen, och kroppen behöver flera slag för att fungera: kolhydrater och fett för energi, protein för att bygga och reparera, vitaminer och mineraler för att reglera processer, samt vatten för att transportera och kyla.',
      'Kapitlet handlar också om vad som påverkar hälsan utöver maten: sömn, motion, hygien och sociala relationer. Du lär dig läsa en näringsdeklaration, förklara tallriksmodellen och resonera om varför ingen enskild matvara är hela lösningen.',
    ],
    parts: [
      {
        heading: 'Näringsämnena och deras uppgifter',
        paragraphs: [
          'Kolhydrater finns i bröd, pasta, potatis och frukt och är kroppens snabbaste energikälla. Fett ger mest energi per gram och behövs för att kroppen ska kunna ta upp vissa vitaminer. Protein finns i kött, fisk, ägg, bönor och mejeriprodukter och används för att bygga muskler, hud, hår och enzymer.',
          'Vitaminer och mineraler ger ingen energi men behövs i små mängder för att kroppens processer ska fungera. C-vitamin behövs till exempel för att bygga kollagen, och kalcium bygger skelett och tänder. Järn behövs för att blodet ska kunna transportera syre. Vatten är också ett näringsämne: kroppen består till största delen av vatten och behöver fylla på det varje dag.',
          'Kroppen behöver kolhydrater, protein, fett, vitaminer, mineraler och vatten. Kolhydrater och fett ger energi, protein bygger vävnad och vitaminer och mineraler behövs i små mängder för att kroppen ska fungera.',
        ],
      },
      {
        heading: 'Energi, balans och tallriksmodellen',
        paragraphs: [
          'Kroppens energibehov mäts i kilojoule eller kilokalorier. När du äter mer energi än du gör av med lagras överskottet, och när du gör av med mer än du äter tar kroppen av sina reserver. Energibalansen påverkas av ålder, kön, kroppsstorlek och hur mycket du rör dig, så två personer kan behöva olika mycket mat.',
          'Tallriksmodellen är en hjälp att sätta samman en måltid: ungefär en tredjedel grönsaker och rotfrukter, en tredjedel kolhydrater som potatis, pasta eller bröd, och en tredjedel protein. Modellen är en förenkling, men den visar att variation är viktigare än att utesluta en hel livsmedelsgrupp.',
          'Hur mycket energi du behöver beror på ålder, kön och hur aktiv du är. Tallriksmodellen hjälper till att få en lagom fördelning mellan grönsaker, kolhydrater och protein. Variation över dagen är viktigare än varje enskild måltid.',
        ],
      },
      {
        heading: 'Hälsa är mer än mat',
        paragraphs: [
          'Sömn behövs för att hjärnan ska bearbeta intryck och för att kroppen ska återhämta sig. Motion stärker hjärta, muskler och skelett och påverkar humöret positivt. Hygien, som att tvätta händerna, minskar spridningen av smitta. Sociala relationer och att känna trygghet påverkar också hur vi mår.',
          'Hälsa handlar därför inte om en enda vana. En person som äter varierat men sover för lite mår ofta sämre än en person som äter enklare men rör sig och sover tillräckligt. När du värderar hälsopåståenden ska du fråga efter belägg och undvika lösningar som lovar allt.',
          'Hälsa handlar också om sömn, rörelse och att må bra psykiskt. Regelbunden motion stärker hjärta och muskler, och tillräcklig sömn behövs för att kroppen ska återhämta sig. Ingen enskild matvara avgör hälsan.',
        ],
      },
    ],
    concepts: [
      { term: 'näringsämne', text: 'Ett ämne i maten som kroppen behöver, till exempel kolhydrater, fett, protein, vitaminer, mineraler och vatten.' },
      { term: 'energi', text: 'Förmågan att utföra arbete. I mat mäts energin i kilojoule eller kilokalorier.' },
      { term: 'protein', text: 'Ett näringsämne som bygger och reparerar kroppens vävnader, till exempel muskler, hud och enzymer.' },
      { term: 'vitamin', text: 'Ett ämne som behövs i små mängder för att kroppens processer ska fungera, men som inte ger energi.' },
      { term: 'hälsa', text: 'Ett tillstånd av välbefinnande som påverkas av mat, sömn, motion, hygien och sociala relationer.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en skollunch',
      steps: [
        { label: '1. Dela upp tallriken', text: 'Markera grönsaker, kolhydrater och protein på en bild av tallriken.' },
        { label: '2. Jämför med modellen', text: 'Täcker varje del ungefär en tredjedel? Om inte, vad saknas?' },
        { label: '3. Leta näringsämnen', text: 'Vilka vitaminer och mineraler bidrar grönsakerna med? Var finns proteinet?' },
        { label: '4. Bedöm energin', text: 'Räcker lunchen till en skoldag med idrott, eller behövs ett mellanmål?' },
        { label: '5. Föreslå en förbättring', text: 'Lägg till en grönsak eller byt en del mot fullkorn och motivera varför.' },
      ],
    },
    connections: [
      'Näringen från maten tas upp i tunntarmen och transporteras med blodet, vilket knyter ihop kapitlet med matsmältning och blodkretslopp. Energin används sedan i cellerna genom cellandning.',
      'Kapitlet hänger också ihop med ekosystemet: all mat kommer från producenter och konsumenter, och hur vi producerar mat påverkar miljön.',
    ],
    summary: [
      'Kroppen behöver kolhydrater, fett, protein, vitaminer, mineraler och vatten. Energibalansen avgör om du går upp, ned eller håller vikten, och tallriksmodellen hjälper dig att sätta samman en varierad måltid.',
      'Hälsa påverkas av flera vanor samtidigt: mat, sömn, motion, hygien och sociala relationer.',
    ],
    exam: [
      'Kunna namnge de viktigaste näringsämnena och förklara vad de gör i kroppen.',
      'Kunna förklara skillnaden mellan energigivande näringsämnen och vitaminer och mineraler.',
      'Kunna använda tallriksmodellen för att bedöma en måltid.',
      'Kunna förklara vad energibalans innebär.',
      'Kunna beskriva hur sömn, motion och hygien påverkar hälsan.',
      'Kunna granska ett hälsopåstående och avgöra vilka belägg som behövs.',
    ],
    process: {
      title: 'Från matbit till energi i cellen',
      steps: [
        { label: '1. Tuggning och nedbrytning', text: 'Tänderna delar maten i mindre bitar och saliven blöter upp den. Saliven innehåller ett enzym som redan börjar bryta ned stärkelse till socker.' },
        { label: '2. Magens arbete', text: 'I magsäcken blandas maten med magsaft som innehåller saltsyra och enzymer. Proteiner börjar brytas ned, och magsäckens muskulatur knådar maten till en gröt.' },
        { label: '3. Upptag i tunntarmen', text: 'I tunntarmen bryts näringsämnena ned till så små delar att de kan tas upp: socker, aminosyror och fettsyror. Tarmluddet gör upptagets yta mycket stor.' },
        { label: '4. Transport med blodet', text: 'De upptagna ämnena förs med blodet till levern, som sorterar och reglerar. Därifrån går de vidare till kroppens celler, där de används eller lagras.' },
        { label: '5. Cellandningen frigör energi', text: 'I cellen används socker och syre i cellandningen. Energin som frigörs driver muskelarbete, nervsignaler och uppbyggnad av nya ämnen.' },
        { label: '6. Restprodukter lämnar kroppen', text: 'Koldioxid och vatten bildas som restprodukter. Koldioxiden andas ut via lungorna, medan oförbrukade rester lämnar kroppen via tarmen.' },
      ],
      note: 'Energin i maten mäts i kilojoule. Kroppen använder energin till att hålla igång, och överskott lagras främst som fett.',
    },
    model: {
      title: 'Modell: energibalansen',
      formula: 'energi in med maten = energi ut genom arbete och värme + energi som lagras',
      symbols: [
        { symbol: 'energi in', meaning: 'energin i maten, angiven i kilojoule' },
        { symbol: 'energi ut', meaning: 'energi till cellandning, rörelse och värmeavgivning' },
        { symbol: 'lagrad energi', meaning: 'överskott som sparas i kroppen, främst som fett' },
      ],
      note: 'Om du äter mer än du gör av med lagras överskottet. Om du gör av med mer än du äter minskar förrådet. Vikten följer alltså balansen över tid, inte en enskild måltid.',
    },
    misconceptions: [
      { myth: 'Fett är onödigt och bör undvikas helt.', correction: 'Fett behövs för att kroppen ska kunna ta upp vissa vitaminer, bygga cellmembran och lagra energi. Det är mängden och typen av fett som spelar roll.' },
      { myth: 'All energi i maten blir till fett direkt.', correction: 'Energin används först till kroppens arbete och värme. Bara ett överskott över tid lagras, och överskott av socker och fett lagras lättare än överskott av protein.' },
      { myth: 'En produkt som innehåller vitaminer är alltid nyttig.', correction: 'Näringsinnehållet måste bedömas som helhet. En dryck kan ha tillsatta vitaminer och samtidigt innehålla mycket socker.' },
      { myth: 'Vikten bestäms bara av hur mycket man äter.', correction: 'Vikten påverkas av energiintag, energiutgift, sömn, arv och sjukdomar. Därför kan två personer som äter lika mycket väga olika.' },
    ],

    pitfall: {
      myth: 'Att fett är onödigt och att man blir frisk bara av att äta mindre.',
      correction: 'Fett behövs för energi, cellmembran och upptag av vitaminer. Hälsa handlar om balans och variation, inte om att utesluta en hel näringsgrupp.',
    },
    inquiry: 'Jämför två frukostar med hjälp av näringsdeklarationer. Räkna ut vilken som ger mest energi och vilken som innehåller mest protein och fiber. Föreslå en frukost som ger både energi och mättnad.',
    assessment: 'Du visar att du kan området när du kan förklara näringsämnenas uppgifter, bedöma en måltid med tallriksmodellen och resonera om hälsa utifrån flera faktorer.',
  },

  'Livscykler och fortplantning': {
    figures: ['livscykel'],
    intro: [
      'Alla organismer har en livscykel: de föds eller kläcks, växer, förökar sig och dör. Hur livscykeln ser ut skiljer sig kraftigt mellan arter. En del djur liknar sina föräldrar redan vid födseln, medan andra genomgår stora förvandlingar, som en fjäril som går från ägg till larv, puppa och vuxen.',
      'I kapitlet lär du dig vad som krävs för fortplantning hos växter och djur, vad pollinering och fröspridning innebär och hur livscykler hänger ihop med årstider och miljö. Du ska också kunna jämföra livscykler och förklara varför de ser olika ut.',
    ],
    parts: [
      {
        heading: 'Växternas fortplantning',
        paragraphs: [
          'Blommornas uppgift är att göra det möjligt för växten att föröka sig. I blomman finns hanliga och honliga delar. Pollen från ståndarna måste nå fram till pistillens märke, och den överföringen kallas pollinering. Insekter, vind och fåglar kan vara pollinatörer, och många blommor är anpassade för att locka en viss typ av pollinatör.',
          'När pollenet har nått fram bildas frön inuti frukten. Fröna innehåller en liten planta och näring att börja växa med. För att fröet ska gro behövs vatten, syre och lämplig temperatur. Sedan fröet har grott växer plantan med hjälp av fotosyntes, och livscykeln kan börja om.',
          'Växter kan fortplanta sig med frön efter pollinering, men också utan frön genom utlöpare, lökar eller sticklingar. Fröna ger nya kombinationer av anlag, medan delarna ger kopior av moderplantan. Båda sätten har fördelar.',
        ],
      },
      {
        heading: 'Djurens fortplantning och utveckling',
        paragraphs: [
          'Djur förökar sig på olika sätt. Fåglar, reptiler, groddjur och fiskar lägger ägg, medan däggdjur föder levande ungar som diar. Hos insekter och groddjur genomgår många arter en metamorfos: larven ser helt annorlunda ut än den vuxna individen och lever ofta i en annan miljö. En groda börjar som ägg, blir grodyngel med gälar och utvecklar sedan lungor och ben.',
          'Fortplantningen påverkas av miljön. Groddjur behöver vatten för äggen, fåglar behöver boplatser och föda, och däggdjur behöver skydd under ungarnas första tid. Många arter föder ungar på våren när födan är som störst, vilket ökar chansen att ungarna överlever.',
          'Djur fortplantar sig med ägg eller genom att föda levande ungar. Hos insekter och groddjur genomgår ungen ofta en förvandling med larvstadium. Däggdjurens ungar liknar de vuxna redan från början men behöver mat och skydd.',
        ],
      },
      {
        heading: 'Fröspridning och livscykelns koppling till årstiderna',
        paragraphs: [
          'När fröna är färdiga behöver de spridas så att nya plantor inte konkurrerar med moderplantan. Vind, vatten, djur och människan sprider frön på olika sätt. Vissa frön har vingar eller hår som fångar vinden, andra fastnar på päls eller äts upp och lämnar tarmen på en ny plats.',
          'Årstiderna styr livscykeln hos många arter. Lövträd fäller löven på hösten och vilar på vintern, medan vårblommorna hinner blomma innan träden har löv. Att känna till livscykeln hjälper dig att förstå varför en art blommar, leker eller föder ungar vid en viss tid på året.',
          'Frön sprids med vind, vatten, djur eller genom att kastas ut från frukten. Spridningen minskar konkurrensen mellan plantorna. Många växter anpassar blomning och fröbildning till årstiderna så att fröna hinner mogna.',
        ],
      },
    ],
    concepts: [
      { term: 'livscykel', text: 'Den ordning i vilken en organism föds, växer, förökar sig och dör.' },
      { term: 'fortplantning', text: 'Processen där organismer bildar nya individer, antingen med frön, ägg eller levande ungar.' },
      { term: 'pollinering', text: 'Överföringen av pollen från ståndarna till pistillens märke, ofta med hjälp av insekter eller vind.' },
      { term: 'frö', text: 'En liten planta med näringsförråd som kan gro och bli en ny växt när förhållandena är rätt.' },
      { term: 'metamorfos', text: 'En stor förvandling under utvecklingen, till exempel från larv till puppa och vuxen fjäril.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en fjärils livscykel',
      steps: [
        { label: '1. Ägget', text: 'Honan lägger ägg på en växt som larven kan äta.' },
        { label: '2. Larven', text: 'Larven kläcks och äter blad. Den växer och ömsar hud flera gånger.' },
        { label: '3. Puppan', text: 'Larven förpuppar sig och bygger om sin kropp inuti puppan.' },
        { label: '4. Den vuxna', text: 'En fjäril kommer ut. Den parar sig och lägger nya ägg.' },
        { label: '5. Jämför', text: 'Larven och fjärilen lever på olika sätt och äter olika föda. Det gör att de inte konkurrerar med varandra.' },
      ],
    },
    connections: [
      'Livscykeln hänger ihop med näringskedjan, eftersom ägg, larver och ungar är föda för andra arter. Pollinering knyter ihop växter och insekter i ett samspel som båda parter är beroende av.',
      'Fortplantning hänger också ihop med anpassning: de arter som lyckas föra sina gener vidare är de som är bäst anpassade till sin miljö.',
    ],
    summary: [
      'Alla organismer har en livscykel. Växter förökar sig med frön efter pollinering, medan djur lägger ägg eller föder ungar. Många arter genomgår metamorfos, och livscykeln är ofta anpassad till årstiderna.',
      'Du ska kunna beskriva och jämföra livscykler och förklara vilken roll pollinering och fröspridning har.',
    ],
    exam: [
      'Kunna förklara vad en livscykel är och ge exempel från växter och djur.',
      'Kunna beskriva blommans delar och förklara vad pollinering innebär.',
      'Kunna förklara vad som krävs för att ett frö ska gro.',
      'Kunna jämföra äggläggande djur och däggdjur.',
      'Kunna förklara metamorfos med ett exempel.',
      'Kunna resonera om varför livscykeln är anpassad till årstider och miljö.',
    ],
    process: {
      title: 'Från frö till nytt frö hos en blomväxt',
      steps: [
        { label: '1. Fröet gror', text: 'Fröet innehåller en liten grodd och näring i form av stärkelse. När det får vatten och värme börjar det ta upp vatten, svälla och bilda en rot som växer nedåt.' },
        { label: '2. Plantan växer upp', text: 'Skottet växer upp mot ljuset och de första bladen vecklas ut. Så snart bladen är gröna kan plantan göra fotosyntes och börja bygga sin egen näring.' },
        { label: '3. Växten blir könsmogen', text: 'Efter en tid bildar växten blommor. I blomman finns ståndare med pollen och pistillens märke där pollenet måste landa för att en befruktning ska kunna ske.' },
        { label: '4. Pollinering sker', text: 'Pollen förs från ståndare till märke, ofta med hjälp av insekter eller vind. Ett pollenkorn bildar en slang ned till fröämnet, och där smälter könscellerna samman.' },
        { label: '5. Frukten mognar', text: 'Efter befruktningen utvecklas fröämnet till ett frö och blommans fruktämne till en frukt. Frukten skyddar fröna och hjälper dem att spridas, till exempel med vinden eller av djur.' },
        { label: '6. Ett nytt frö är färdigt', text: 'Fröet innehåller en grodd med arvsanlag från båda föräldraväxterna och näring för den första tiden. När det hamnar på rätt plats kan livscykeln börja om.' },
      ],
    },
    misconceptions: [
      { myth: 'Fotosyntesen startar direkt när fröet gror.', correction: 'Först använder grodden näringen som redan finns i fröet. Fotosyntesen börjar när de gröna bladen har vecklats ut och nått ljuset.' },
      { myth: 'Pollen och nektar är samma sak.', correction: 'Pollen är växtens könsceller som måste nå pistillens märke. Nektar är sockerrik vätska som lockar insekter. Insekterna äter nektar och råkar bära med sig pollen.' },
      { myth: 'Alla växter förökar sig med frö.', correction: 'Många växter förökar sig också vegetativt, till exempel med utlöpare som smultron eller med lökar som tulpaner. Då blir avkomman en kopia av föräldraväxten.' },
      { myth: 'Alla organismers livscykel varar ett år.', correction: 'Livscykler varierar kraftigt: en ettårig växt hinner frö till frö på en säsong, medan ett träd kan leva i hundratals år och blomma många gånger.' },
    ],

    model: {
      title: 'Modell: livscykelns steg',
      formula: 'frö eller ägg → unge → vuxen → nytt frö eller ägg',
      symbols: [
        { symbol: 'fortplantning', meaning: 'när en ny individ bildas av en eller två föräldrar' },
        { symbol: 'larv', meaning: 'ungens första form, som ofta ser helt annorlunda ut än den vuxna' },
        { symbol: 'förvandling', meaning: 'när larven förändras till vuxen form, som hos fjärilar' },
        { symbol: 'livscykel', meaning: 'alla stadier från frö eller ägg till vuxen individ som förökar sig' },
      ],
      note: 'Växter kan fortplanta sig med frön eller med delar som utlöpare och lökar. Djur fortplantar sig med ägg eller genom att föda levande ungar.',
    },

    pitfall: {
      myth: 'Att frön bara behöver jord för att gro och att alla djur föds ur ägg.',
      correction: 'Frön behöver vatten, syre och rätt temperatur för att gro, och jord är inte nödvändigt i sig. Däggdjur föder levande ungar och lägger inga ägg.',
    },
    inquiry: 'Odla en böna i en fuktig hushållspappersrulle i en glasburk. Låt en burk stå ljust och en mörkt, och jämför hur rötterna och skottet utvecklas under två veckor.',
    assessment: 'Du visar att du kan området när du kan beskriva en livscykel steg för steg, förklara pollinering och frögroning och jämföra olika djurs fortplantning.',
  },

  'Biologisk mångfald och naturens kretslopp': {
    figures: ['kompost'],
    intro: [
      'Biologisk mångfald betyder variation: mellan arter, inom en art och mellan olika ekosystem. Ju större mångfald, desto fler lösningar finns i ekosystemet när förhållandena förändras. Samtidigt cirkulerar materia i naturen genom kretslopp, där nedbrytarna gör att näringsämnena kan användas igen. Mångfalden och arternas anpassningar förklaras av evolutionsteorin: de arter som är bäst anpassade till sin miljö överlever och för sina egenskaper vidare.',
      'I kapitlet lär du dig varför mångfald är viktig, hur vatten, kol och näringsämnen rör sig i naturen och vad människan gör som påverkar både mångfalden och kretsloppen.',
    ],
    parts: [
      {
        heading: 'Vad biologisk mångfald är',
        paragraphs: [
          'Biologisk mångfald beskrivs ofta på tre nivåer. Artmångfald är antalet olika arter i ett område. Genetisk mångfald är variationen inom en art, till exempel olika egenskaper hos individer av samma växt. Ekosystemmångfald är variationen mellan olika typer av livsmiljöer, som skog, våtmark och sjö.',
          'Mångfalden gör ekosystemet motståndskraftigt. Om en art slås ut kan en annan ta över dess roll i näringsväven, och om sjukdom drabbar en art kan andra arter klara sig. En monokultur, där bara en art odlas, är känsligare: en enda sjukdom kan förstöra hela skörden.',
          'Biologisk mångfald omfattar variationen mellan arter, mellan individer och mellan livsmiljöer. Stor mångfald gör ekosystemet mindre känsligt för sjukdomar och miljöförändringar. Mångfalden minskar när livsmiljöer försvinner eller delas upp.',
        ],
      },
      {
        heading: 'Naturens kretslopp',
        paragraphs: [
          'I vattnets kretslopp avdunstar vatten från hav, sjöar och mark, bildar moln genom kondensering och faller tillbaka som nederbörd. En del vatten rinner ned i marken och bildar grundvatten, som växterna kan ta upp. Solen driver hela kretsloppet genom att ge energi till avdunstningen.',
          'I kolets kretslopp tar växterna upp koldioxid genom fotosyntesen och bygger in kolet i socker och växtdelar. När djur äter växten, eller när växtdelar bryts ned, frigörs kolet igen som koldioxid genom cellandning och nedbrytning. Förbränning av ved, olja och kol frigör också koldioxid som varit bunden länge.',
          'I naturens kretslopp cirkulerar kol, kväve, fosfor och vatten mellan luft, mark, växter och djur. Nedbrytarna är en nyckel i kretsloppen eftersom de frigör näringsämnen ur döda rester. Människan kan snabba på eller störa kretsloppen.',
        ],
      },
      {
        heading: 'Nedbrytning, kompost och människans påverkan',
        paragraphs: [
          'Nedbrytare är svampar, bakterier och smådjur som bryter ned döda organismer. Under nedbrytningen frigörs näringsämnen som kväve och fosfor, och de kan tas upp av nya växter. I en kompost kan du se samma process: matrester och trädgårdsavfall blir till jord som kan användas igen.',
          'Människan påverkar både mångfald och kretslopp. När skog avverkas försvinner livsmiljöer, när våtmarker dikas ut ändras vattnets väg och när näring läcker ut i sjöar kan algblomning uppstå. Att skydda livsmiljöer, återvinna material och minska utsläpp är sätt att behålla både mångfald och fungerande kretslopp.',
          'I en kompost arbetar bakterier, svampar och smådjur med att bryta ned matrester. Resultatet blir näringsrik jord som kan användas i odling. Genom att kompostera och sortera avfall minskar mängden sopor och näringen återförs till jorden.',
        ],
      },
    ],
    concepts: [
      { term: 'biologisk mångfald', text: 'Variationen mellan arter, inom arter och mellan ekosystem. Stor mångfald gör ekosystemet mer motståndskraftigt.' },
      { term: 'kretslopp', text: 'Ett system där ämnen cirkulerar mellan levande organismer och den icke-levande miljön och kan användas igen.' },
      { term: 'nedbrytning', text: 'Processen där svampar, bakterier och smådjur bryter ned döda organismer och frigör näringsämnen.' },
      { term: 'kompost', text: 'En samling organiskt avfall som bryts ned av mikroorganismer och blir till näringsrik jord.' },
      { term: 'hållbarhet', text: 'Att använda naturens resurser så att de finns kvar för kommande generationer och inte skadar ekosystemen.' },
    ],
    example: {
      title: 'Genomfört exempel: följ kolet i ett träd',
      steps: [
        { label: '1. Upptag', text: 'Trädet tar upp koldioxid ur luften genom klyvöppningarna.' },
        { label: '2. Uppbyggnad', text: 'Genom fotosyntes byggs kolet in i socker och sedan i stam, grenar och löv.' },
        { label: '3. Föda', text: 'Ett rådjur äter löv och får i sig kol bundet i växten.' },
        { label: '4. Frigöring', text: 'Djuret andas ut koldioxid, och löven som faller bryts ned av svampar och bakterier.' },
        { label: '5. Tillbaka', text: 'Kolet finns åter i luften som koldioxid och kan tas upp av växter igen.' },
      ],
    },
    connections: [
      'Kretsloppen knyter ihop alla tidigare kapitel: fotosyntesen tar upp koldioxid, cellandningen frigör den och nedbrytarna återför näringsämnen till marken. Mångfalden avgör hur väl ekosystemet klarar förändringar i dessa flöden.',
      'Kapitlet hänger också ihop med samhällskunskap och geografi, där frågor om resurser, utsläpp och hållbar utveckling diskuteras.',
    ],
    summary: [
      'Biologisk mångfald är variationen mellan arter, inom arter och mellan ekosystem, och den gör ekosystemet motståndskraftigt. I naturens kretslopp cirkulerar vatten, kol och näringsämnen med hjälp av fotosyntes, cellandning och nedbrytning.',
      'Människans markanvändning och utsläpp påverkar både mångfalden och kretsloppen, och hållbarhet handlar om att hålla dem fungerande.',
    ],
    exam: [
      'Kunna förklara biologisk mångfald på tre nivåer.',
      'Kunna förklara varför stor mångfald gör ett ekosystem mindre känsligt.',
      'Kunna beskriva vattnets kretslopp steg för steg.',
      'Kunna följa kolet från koldioxid i luften till växt, djur och tillbaka.',
      'Kunna förklara nedbrytarnas roll och hur en kompost fungerar.',
      'Kunna ge exempel på hur människan påverkar mångfald och kretslopp och föreslå en åtgärd.',
    ],
    process: {
      title: 'Kolets kretslopp',
      steps: [
        { label: '1. Kol finns i luften', text: 'Koldioxid i luften innehåller kol. Halten är liten men tillräcklig för att växternas fotosyntes ska kunna bygga socker av den.' },
        { label: '2. Växten binder kolet', text: 'I fotosyntesen byggs koldioxiden in i socker och vidare i stärkelse, cellulosa och andra ämnen i växten. Kolet är nu bundet i levande material.' },
        { label: '3. Kolet går vidare till djur', text: 'När ett djur äter växten flyttas kolet till djurets kropp. En del används som byggmaterial och en del som energikälla i cellandningen.' },
        { label: '4. Andning frigör kol', text: 'I cellandningen omvandlas socker till energi, och kolet lämnar kroppen som koldioxid genom utandningsluften. Kolet är tillbaka i luften.' },
        { label: '5. Nedbrytarna tar hand om resten', text: 'Döda växter, djur och avföring bryts ned av svampar och bakterier. Även de andas, och kolet frigörs som koldioxid medan mineralämnena stannar i jorden.' },
        { label: '6. Kolet kan lagras länge', text: 'En del kol binds i trä som lever länge, och en del lagras i torv och jord. När sådant material bränns frigörs kolet igen, vilket ökar halten koldioxid i luften.' },
      ],
      note: 'Kolet försvinner aldrig, det byter bara plats. Samma kolatom kan ha varit i en växt, i ett djur och i luften flera gånger.',
    },
    misconceptions: [
      { myth: 'Nedbrytning betyder att materialet försvinner.', correction: 'Nedbrytarna omvandlar materialet till andra ämnen, som koldioxid, vatten och mineralämnen. Atomerna finns kvar och blir byggstenar i nya organismer.' },
      { myth: 'Biologisk mångfald handlar bara om att det finns många djur.', correction: 'Mångfalden omfattar alla arter av växter, djur, svampar och mikroorganismer, och dessutom variationen inom arterna och mellan livsmiljöer.' },
      { myth: 'Kretsloppen fungerar bäst om människan inte alls använder naturen.', correction: 'Kretsloppen påverkas av hur vi använder naturen. Hållbar användning, som att återföra näring och skydda livsmiljöer, gör att kretsloppen fungerar även när människan nyttjar dem.' },
      { myth: 'Det är bara stora och välkända djur som behöver skyddas.', correction: 'Insekter, svampar och mikroorganismer är avgörande för pollinering, nedbrytning och jordbildning. Försvinner de påverkas hela ekosystemet.' },
    ],

    model: {
      title: 'Modell: mångfald och kretslopp',
      formula: 'många arter + nedbrytning + kretslopp = ett stabilt ekosystem',
      symbols: [
        { symbol: 'biologisk mångfald', meaning: 'variationen mellan arter, mellan individer och mellan livsmiljöer' },
        { symbol: 'nedbrytning', meaning: 'när döda växt- och djurdelar bryts ned till näring' },
        { symbol: 'kretslopp', meaning: 'när näringsämnen återanvänds av växterna' },
        { symbol: 'livsmiljö', meaning: 'den plats en art behöver för att leva och föröka sig' },
      ],
      note: 'Ju fler arter ett ekosystem har, desto bättre klarar det störningar. Nedbrytarna är nyckeln som gör att materian kan användas igen.',
    },

    pitfall: {
      myth: 'Att materia försvinner när något bryts ned eller brinner upp.',
      correction: 'Atomerna försvinner inte. Vid nedbrytning och förbränning omvandlas ämnet till andra föreningar, som koldioxid och vatten, och ingår sedan i kretsloppet igen.',
    },
    inquiry: 'Starta en liten kompost i en burk med jord, löv och matrester. Väg innehållet i början och undersök det efter några veckor. Förklara vad som hänt med materialet och varför massan minskat.',
    assessment: 'Du visar att du kan området när du kan förklara mångfaldens betydelse, beskriva ett kretslopp och resonera om hur mänskliga val påverkar naturen.',
  },
};
