// Teorikapitel för biologi i årskurs 5. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const biologi5 = {
  'Ekosystem och ekologiska samband': {
    figures: ['naringsvav'],
    intro: [
      'Ett ekosystem är ett samspel mellan levande organismer och den miljö de lever i. I årskurs 5 går vi vidare från att namnge delarna till att förklara sambanden: hur ljus och näring begränsar växternas tillväxt, hur en population påverkas av föda och rovdjur och varför ett ekosystem kan tåla vissa förändringar men inte andra.',
      'Du ska kunna använda begrepp som population, samhälle, biotop och ekologisk nisch, och kunna förklara vad som händer när en faktor ändras.',
    ],
    parts: [
      {
        heading: 'Från individ till ekosystem',
        paragraphs: [
          'En individ är en enskild organism. Alla individer av samma art i ett område bildar en population, och alla populationer tillsammans bildar ett samhälle. Samhället tillsammans med den icke-levande miljön – biotopen – utgör ekosystemet. En biotop är den fysiska platsen med sina abiotiska förutsättningar, till exempel en lerig sjöbotten eller en torr sandmark.',
          'Varje art har en ekologisk nisch: den roll arten har i ekosystemet, vad den äter, var den lever och när den är aktiv. Två arter kan leva på samma plats utan att konkurrera om de använder olika delar av miljön. En fågel som äter insekter i trädens krona och en som söker föda på marken har olika nich.',
          'Nivåerna är inte bara namn utan verktyg för att ställa rätt fråga. Vill du veta varför en viss art minskar undersöker du populationen och dess resurser. Vill du förstå varför hela sjön ändras undersöker du ekosystemet och dess abiotiska faktorer. Ofta krävs båda nivåerna: en art kan minska både för att födan tagit slut och för att vattnet blivit varmare.',
        ],
      },
      {
        heading: 'Begränsande faktorer och konkurrens',
        paragraphs: [
          'En populations storlek begränsas av den faktor som är mest otillräcklig. För en växt kan det vara ljus, vatten eller kväve i marken. För ett djur kan det vara föda, boende eller rovdjur. När en faktor förbättras ökar populationen ofta, men bara till nästa begränsning.',
          'När två arter behöver samma begränsade resurs uppstår konkurrens. Den art som är bättre anpassad kan tränga ut den andra. Konkurrens kan också leda till att arterna delar upp resursen, till exempel genom att äta olika stora frön eller vara aktiva på olika tider av dygnet.',
          'Konkurrens uppstår när två arter behöver samma begränsade resurs. Två fågelarter kan konkurrera om samma bohål, och två växter om samma ljus i markskiktet. Konkurrensen kan leda till att en art trängs undan, men också till att arterna specialiserar sig på olika föda eller olika tider på dygnet, så att de delar på resursen.',
        ],
      },
      {
        heading: 'Stabilitet och förändring',
        paragraphs: [
          'Ett ekosystem med många arter och många kopplingar klarar förändringar bättre, eftersom det finns alternativa vägar för energi och näring. Ett ensidigt ekosystem, som en åker med en enda gröda, är känsligare: en sjukdom eller ett skadedjur kan slå ut hela systemet.',
          'Ändå finns gränser. Om en nyckelart försvinner kan hela strukturen förändras, även om andra arter finns kvar. Nyckelarter är arter som påverkar många andra, till exempel en stor rovdjurspopulation eller en växt som många insekter lever på. Därför måste man undersöka vilken roll arten har, inte bara hur vanlig den är.',
          'Ett ekosystem med många arter och många kopplingar klarar störningar bättre, eftersom energin kan ta flera vägar. Ett system med få arter är känsligare: försvinner en art finns ingen ersättare. Succession är den naturliga förändringen där en öppen yta stegvis tas över av gräs, buskar och till slut skog, och varje steg ändrar förutsättningarna för nästa.',
        ],
      },
    ],
    concepts: [
      { term: 'ekosystem', text: 'Ett område där levande samhällen och den icke-levande miljön samspelar och utbyter energi och materia.' },
      { term: 'population', text: 'Alla individer av samma art som lever inom ett avgränsat område vid samma tid.' },
      { term: 'biotop', text: 'Den fysiska miljön med sina abiotiska förutsättningar, till exempel en sjöbotten eller en sandmark.' },
      { term: 'ekologisk nisch', text: 'Den roll en art har i ekosystemet: vad den äter, var den lever och när den är aktiv.' },
      { term: 'begränsande faktor', text: 'Den resurs som är mest otillräcklig och som bestämmer hur stor en population kan bli.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök en population sniglar',
      steps: [
        { label: '1. Avgränsa', text: 'Märk upp en kvadratmeter i en fuktig trädgård.' },
        { label: '2. Räkna', text: 'Räkna alla sniglar inom rutan tre gånger vid samma tid på dygnet.' },
        { label: '3. Jämför platser', text: 'Gör samma sak på en torr och en fuktig plats.' },
        { label: '4. Förklara', text: 'Fuktigheten är en begränsande faktor. Fler sniglar där marken är fuktig.' },
        { label: '5. Diskutera', text: 'Vad skulle hända om en torr sommar följde? Vilka faktorer ändras då?' },
      ],
    },
    connections: [
      'Kapitlet hänger ihop med näringskedjor, fotosyntes och kretslopp: energin kommer in via producenterna, förs vidare genom konsumenterna och återförs som näring genom nedbrytarna.',
      'Sambanden förklarar också varför miljöförändringar slår olika hårt mot olika ekosystem, vilket du möter igen i kapitlet om hållbar utveckling.',
    ],
    summary: [
      'Ekosystem består av populationer och samhällen i en biotop, och varje art har en ekologisk nisch. Populationer begränsas av den faktor som är mest otillräcklig, och konkurrens uppstår när resurser delas.',
      'Många kopplingar ger stabilitet, men nyckelarter kan påverka hela ekosystemet.',
    ],
    exam: [
      'Kunna förklara skillnaden mellan individ, population, samhälle och ekosystem.',
      'Kunna förklara vad en biotop och en ekologisk nisch är.',
      'Kunna ge exempel på begränsande faktorer för växter och djur.',
      'Kunna förklara hur konkurrens kan leda till uppdelning av resurser.',
      'Kunna resonera om varför ett artrikt ekosystem är stabilare.',
      'Kunna förklara vad en nyckelart är och ge exempel.',
    ],
    process: {
      title: 'En förändring sprider sig genom ett ekosystem',
      steps: [
        { label: '1. En faktor förändras', text: 'En sjö får mer näringsämnen från ett jordbruk, eller en torr sommar sänker vattennivån. Förändringen börjar i en abiotisk faktor eller i en enskild population.' },
        { label: '2. Producenterna påverkas först', text: 'Växter och alger reagerar snabbast eftersom de är direkt beroende av ljus, vatten och näring. Mer näring ger kraftigare algväxt.' },
        { label: '3. Konsumenterna följer efter', text: 'Fler alger ger mer föda åt djurplankton, som i sin tur ger mer föda åt fisk. Men när algerna dör förbrukar nedbrytningen syre, och syrebristen slår mot djuren.' },
        { label: '4. Konkurrensen ändras', text: 'Arter som gynnas av den nya situationen ökar, medan andra trängs undan. Begränsande faktorer som ljus eller näring avgör vilka som klarar sig.' },
        { label: '5. Systemet söker ny balans', text: 'Ekosystemet återgår aldrig exakt till det gamla tillståndet. Efter en tid finns en ny sammansättning av arter som passar de nya förutsättningarna.' },
        { label: '6. Åtgärder kan vända utvecklingen', text: 'Minskar utsläppen kan syrehalten återhämta sig, men det tar tid eftersom näring lagras i bottensediment. Uppföljning med mätningar visar om åtgärden fungerade.' },
      ],
      note: 'Begränsande faktor betyder den resurs som tar slut först och därför bestämmer hur stor en population kan bli.',
    },
    model: {
      title: 'Modell: ekosystemets nivåer',
      formula: 'individ → population → samhälle → ekosystem → biom',
      symbols: [
        { symbol: 'individ', meaning: 'en enskild organism, till exempel en groda' },
        { symbol: 'population', meaning: 'alla individer av samma art i ett område' },
        { symbol: 'samhälle', meaning: 'alla populationer som lever tillsammans' },
        { symbol: 'ekosystem', meaning: 'samhället tillsammans med den icke-levande miljön' },
      ],
      note: 'Nivåerna hjälper dig att avgöra vad en förändring gäller: en sjukdom slår mot en population, medan torka påverkar hela ekosystemet.',
    },
    misconceptions: [
      { myth: 'Ett ekosystem är i balans och ändras inte om människan inte ingriper.', correction: 'Ekosystem förändras hela tiden genom succession, väder och naturliga störningar. Balans betyder att förändringarna sker långsamt, inte att inget händer.' },
      { myth: 'Alla arter i ett ekosystem är lika viktiga för att det ska fungera.', correction: 'Arter har olika många kopplingar. En art som många andra är beroende av kan ge större effekt om den försvinner, medan en art med få kopplingar påverkar mindre.' },
      { myth: 'Mer näring i en sjö är alltid bra för livet i sjön.', correction: 'Lite näring behövs, men överskott ger algblomning som leder till syrebrist när algerna bryts ned. Då dör fisk och bottendjur.' },
      { myth: 'En population kan växa obegränsat så länge det finns föda.', correction: 'Tillväxten bromsas av begränsande faktorer som föda, utrymme, sjukdomar och predatorer. Därför fluktuerar populationer kring en nivå som miljön klarar.' },
    ],

    pitfall: {
      myth: 'Att fler arter alltid betyder att ekosystemet är stabilt, oavsett vilka arter det är.',
      correction: 'Antalet arter är viktigt, men vilka roller de har avgör också. Försvinner en nyckelart kan ekosystemet förändras kraftigt trots att många arter finns kvar.',
    },
    inquiry: 'Jämför två gräsytor, en som klipps ofta och en som får växa fritt. Räkna arter och individer inom en ruta på varje plats och förklara skillnaderna med ljus, konkurrens och störning.',
    assessment: 'Du visar att du kan området när du kan använda begreppen population, biotop och nisch och förklara hur en begränsande faktor påverkar ett ekosystem.',
  },

  'Näringskedjor och näringsvävar': {
    figures: ['energikedja'],
    intro: [
      'Näringskedjor visar hur energi och näring flyttas mellan organismer. I årskurs 5 fördjupar vi bilden: du ska kunna skilja på producenter, konsumenter av olika ordning och nedbrytare, förklara varför energi minskar uppåt i kedjan och bygga näringsvävar som visar flera vägar.',
      'Du ska också kunna resonera om vad som händer när en art försvinner eller när en population ökar kraftigt.',
    ],
    parts: [
      {
        heading: 'Kedjans ordning',
        paragraphs: [
          'En näringskedja börjar alltid hos en producent, som kan bygga sin egen näring genom fotosyntes. Växtätare är förstahandskonsumenter, djur som äter växtätare är andrahandskonsumenter och rovdjur högst upp är toppkonsumenter. Nedbrytare tar hand om döda rester och räknas ofta vid sidan av kedjan.',
          'Pilarna visar energins riktning: från den som blir uppäten till den som äter. En kedja som gräs → hare → räv → lo visar att energin går från gräset till haren, vidare till räven och till lon. Varje steg kallas en trofisk nivå.',
          'Näringskedjan börjar alltid hos en producent, eftersom ingen konsument kan bygga sin näring av ljus. Därefter följer förstahandskonsumenter, som äter växter, och högre konsumenter som äter djur. Nedbrytarna står vid sidan om men tar hand om allt som dör, och deras verksamhet gör att kedjan kan börja om från början igen.',
        ],
      },
      {
        heading: 'Energiförlust och biomassor',
        paragraphs: [
          'Vid varje överföring används en stor del av energin till organismens egen livsprocesser och lämnar systemet som värme. Bara en mindre del blir ny kroppsmassa som nästa nivå kan äta. Därför finns det färre individer och mindre biomassa högre upp i kedjan.',
          'Biomassa är den sammanlagda massan av levande organismer i ett område. En pyramid över biomassor är bredast nederst och smalnar av uppåt. Undantag finns i havet, där algernas biomassa kan vara liten men omsätts snabbt, vilket gör att konsumenterna ändå kan vara många.',
          'Att energin minskar i varje steg får stora konsekvenser för hur naturen är uppbyggd. Det förklarar varför det finns många växter och få rovdjur, varför näringskedjorna är korta och varför det krävs stora områden för att försörja ett rovdjur. Samma princip gäller i jordbruk: att äta växter direkt ger mer energi per yta än att först låta djur äta dem.',
        ],
      },
      {
        heading: 'Näringsvävar och störningar',
        paragraphs: [
          'I verkligheten har de flesta arter flera födokällor och flera predatorer, och därför ritar vi näringsvävar. En väv visar att energin kan ta olika vägar, vilket gör ekosystemet mindre känsligt för att en enskild art minskar.',
          'Störningar fortplantar sig genom väven. Om en växtätare blir fler kan växterna minska, vilket i sin tur påverkar insekter och fåglar. Om ett rovdjur försvinner kan växtätarna öka och beta ned vegetationen. Sådana kedjor av effekter kallas trofiska kaskader.',
          'En näringsväv visar att de flesta arter har flera födokällor, vilket gör systemet motståndskraftigt. Men väven visar också att en art kan påverka många andra. Försvinner en växt som många insekter lever på minskar insekterna, och då får fåglarna som äter insekterna mindre föda. Sådana kedjor av effekter kallas för kaskadeffekter.',
        ],
      },
    ],
    concepts: [
      { term: 'näringskedja', text: 'En serie organismer där varje led äter det föregående och energin går vidare till nästa.' },
      { term: 'producent', text: 'En organism som bygger sin egen näring genom fotosyntes, till exempel en växt eller alg.' },
      { term: 'toppkonsument', text: 'Det rovdjur som står högst i en näringskedja och inte har någon naturlig predator i området.' },
      { term: 'biomassa', text: 'Den sammanlagda massan av levande organismer i ett område, ofta störst hos producenterna.' },
      { term: 'trofisk kaskad', text: 'När en förändring hos en art i en näringskedja sprider sig och påverkar arter på andra nivåer.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg en näringsväv i en sjö',
      steps: [
        { label: '1. Lista arterna', text: 'Alger, vattenpest, daphnier, sländlarver, mört, gädda och häger.' },
        { label: '2. Sätt producenterna', text: 'Alger och vattenpest är producenter.' },
        { label: '3. Dra pilarna', text: 'Alger → daphnier → mört → gädda → häger, och sländlarver → mört.' },
        { label: '4. Hitta vägarna', text: 'Mörten har flera födokällor, och gäddan kan äta både mört och sländlarver.' },
        { label: '5. Pröva en störning', text: 'Om gäddan försvinner ökar mörten, daphnierna minskar och algerna kan blomma. Det är en trofisk kaskad.' },
      ],
    },
    connections: [
      'Näringskedjan bygger på fotosyntesen, som ger energin, och på cellandningen, som gör att energi lämnar systemet som värme.',
      'Kunskapen används i naturvård och fiske, där man behöver veta vilka effekter en förändring får i hela väven.',
    ],
    summary: [
      'Näringskedjor börjar hos producenterna och går vidare genom konsumenter till toppkonsumenter, med nedbrytare vid sidan om. Energi och biomassa minskar uppåt eftersom en del energi försvinner som värme.',
      'Näringsvävar visar flera vägar, och störningar kan sprida sig genom hela väven som trofiska kaskader.',
    ],
    exam: [
      'Kunna sätta in producenter, konsumenter och nedbrytare i rätt ordning.',
      'Kunna förklara vad pilarna i en näringskedja betyder.',
      'Kunna förklara varför biomassa och antal individer minskar uppåt.',
      'Kunna bygga en näringsväv med minst sex arter.',
      'Kunna förklara skillnaden mellan näringskedja och näringsväv.',
      'Kunna resonera om en trofisk kaskad med ett eget exempel.',
    ],
    process: {
      title: 'Energin genom näringskedjan',
      steps: [
        { label: '1. Solenergi fångas', text: 'Producenterna fångar en liten del av solljuset i klorofyllet och binder energin i socker genom fotosyntes.' },
        { label: '2. Energin lagras som biomassa', text: 'En del av sockret byggs in i växtens celler och blir biomassa. En del används direkt i växtens egen cellandning och lämnar systemet som värme.' },
        { label: '3. Första konsumenten äter', text: 'En växtätare får i sig växtens ämnen. Bara en liten del blir ny biomassa hos konsumenten, resten används till rörelse, värme och utsöndras.' },
        { label: '4. Energin minskar i varje steg', text: 'Vid varje överföring försvinner ungefär nio tiondelar av energin som värme. Därför behövs det stora mängder växter för att försörja få växtätare.' },
        { label: '5. Toppkonsumenten får minst', text: 'Högst upp i kedjan finns minst energi kvar, och därför är antalet individer där litet. Kedjan blir sällan längre än fyra till fem nivåer.' },
        { label: '6. Nedbrytarna avslutar', text: 'Döda organismer och avföring tas om hand av nedbrytare. Deras cellandning frigör koldioxid och värme, och mineralämnena återförs till marken.' },
      ],
    },
    model: {
      title: 'Modell: energipyramid och biomassa',
      formula: 'biomassa i steget ovanför är mycket mindre än i steget under',
      symbols: [
        { symbol: 'biomassa', meaning: 'den sammanlagda massan av levande material på en nivå' },
        { symbol: 'producent', meaning: 'nedersta nivån, den enda som fångar ny energi' },
        { symbol: 'toppkonsument', meaning: 'översta nivån, får minst energi och har lägst biomassa' },
      ],
      note: 'Energipyramiden är alltid bredast nederst. Biomassapyramiden kan ibland vara omvänd i havet, eftersom plankton förökar sig snabbt men äts upp lika snabbt.',
    },
    misconceptions: [
      { myth: 'Pilen i en näringskedja visar vem som äter vem, riktad mot bytet.', correction: 'Pilen ritas från bytet till ätaren och visar energins väg. Den betyder blir mat till.' },
      { myth: 'Alla djur äter bara en sak, därför blir kedjorna enkla.', correction: 'De flesta arter äter flera saker och äts av flera. Därför bildar kedjorna ett nätverk, en näringsväv.' },
      { myth: 'Ett djur som står högt i kedjan får mest energi.', correction: 'Toppkonsumenten får minst energi av alla, eftersom energin minskar i varje steg. Därför är stora rovdjur få och behöver stora områden.' },
      { myth: 'Nedbrytare står utanför näringskedjan.', correction: 'Nedbrytarna är en del av kedjan och gör att näringsämnena kommer tillbaka till producenterna. Utan dem skulle materian stanna i döda rester.' },
    ],

    pitfall: {
      myth: 'Att nedbrytare står sist i näringskedjan och bara äter rester som ingen annan vill ha.',
      correction: 'Nedbrytarna är avgörande för att näringsämnen ska återföras till marken och kunna användas av producenterna igen. Utan dem stannar kretsloppet.',
    },
    inquiry: 'Rita en näringsväv från en svensk skog med minst åtta arter. Ta bort en art och rita om väven. Förklara vilka arter som påverkas och varför.',
    assessment: 'Du visar att du kan området när du kan bygga en väv, förklara energiförlusten och beskriva hur en störning sprider sig.',
  },

  'Fotosyntes och cellandning': {
    figures: ['fotosyntes'],
    intro: [
      'Fotosyntes och cellandning är två motsatta processer som tillsammans gör att energi kan cirkulera i ekosystemet. I fotosyntesen bygger växten socker av ljus, koldioxid och vatten. I cellandningen bryts sockret ned igen och energin frigörs till cellens arbete.',
      'I årskurs 5 ska du kunna skriva processerna i ord, förklara var de sker och visa hur de hänger ihop i kolets kretslopp.',
    ],
    parts: [
      {
        heading: 'Fotosyntesen',
        paragraphs: [
          'Fotosyntesen sker i kloroplasterna i växtens celler. Klorofyllet fångar ljusenergi, och med hjälp av den byggs koldioxid och vatten ihop till socker och syre. Ordformen är: koldioxid + vatten + ljusenergi → socker + syre. Sockret kan användas direkt, lagras som stärkelse eller byggas om till cellulosa i cellväggarna.',
          'Fotosyntesen kräver ljus, koldioxid och vatten. Om en av dessa saknas avstannar processen, även om de andra finns i överflöd. Det är samma princip om begränsande faktorer som du mött tidigare, nu tillämpad på cellnivå.',
          'Fotosyntesen är grunden för nästan allt liv på jorden, eftersom den omvandlar ljusenergi till kemisk energi som andra organismer kan använda. Den binder samtidigt kol i organiska ämnen och bildar syre. En liten del av ljuset lagras, men det räcker för att försörja hela ekosystemet eftersom växterna finns i så stor mängd.',
        ],
      },
      {
        heading: 'Cellandningen',
        paragraphs: [
          'Cellandningen sker i cellerna hos alla levande organismer, dygnet runt. Där reagerar socker med syre och bildar koldioxid och vatten, samtidigt som energi frigörs. Ordformen är: socker + syre → koldioxid + vatten + energi. Energin används till att bygga ämnen, transportera ämnen och få muskler att arbeta.',
          'En del energi lämnar alltid kroppen som värme. Därför blir du varm när du motionerar. Cellandningen är alltså inte motsatsen till fotosyntesen i betydelsen att den förstör socker, utan den frigör den energi som fotosyntesen en gång bundit.',
          'Cellandningen sker i alla levande celler, dygnet runt. Den bryter ned socker med hjälp av syre och frigör energi som cellen kan använda till arbete. Utan cellandning skulle ingen organism kunna röra sig, växa eller hålla sin temperatur, och därför är den lika viktig som fotosyntesen.',
        ],
      },
      {
        heading: 'Kolets kretslopp',
        paragraphs: [
          'Kolet i koldioxiden i luften tas upp av växterna i fotosyntesen och binds i socker och växtdelar. När djur äter växterna får de kol, och när djur och växter andas frigörs kolet igen som koldioxid. Nedbrytare gör samma sak när de bryter ned döda rester.',
          'Förbränning av ved och fossila bränslen frigör också kol som varit bundet, men från lager som bildats under miljoner år. Därför ökar koldioxiden i luften när vi använder fossila bränslen, trots att växterna tar upp en del av den.',
          'Kolet i en växt kommer från luftens koldioxid, inte från jorden. När växten dör och bryts ned frigörs kolet igen, och när djur äter växten flyttas det vidare. Eftersom samma kolatom kan användas om och om igen är kolet ett exempel på ett slutet kretslopp, medan energin hela tiden måste fyllas på från solen.',
          'Växterna binder kol genom fotosyntes och bygger in det i organiska ämnen. Djur och nedbrytare frigör kolet genom cellandning, och förbränning av fossila bränslen frigör kol som varit bundet i miljoner år. Det fossila kolet är det som gör att halten koldioxid i luften nu ökar.',
          'En viktig skillnad mellan kolets och vattnets kretslopp är att kolet byggs in i levande material och därför lagras olika länge beroende på var det hamnar. I en ettårig växt binds kolet för några månader, i ett träd för årtionden och i torv eller fossila bränslen för tusentals till miljoner år. Ju längre kolet stannar i en kolsänka, desto mindre påverkar det klimatet under tiden.',
          'När människan bränner fossila bränslen flyttas kol från en långtidslagring till luften på mycket kort tid. Det är den hastigheten som är problemet, inte kolet i sig. Skog som växer binder kol, men betydligt långsammare än vad förbränningen frigör det, och därför ökar halten koldioxid trots att fotosyntesen fortsätter.',
        ],
      },
    ],
    concepts: [
      { term: 'fotosyntes', text: 'Processen där växter med ljusenergi bygger socker av koldioxid och vatten och avger syre.' },
      { term: 'cellandning', text: 'Processen där celler bryter ned socker med syre och frigör energi, koldioxid och vatten.' },
      { term: 'kloroplast', text: 'Den del av växtcellen där fotosyntesen sker och där färgämnet klorofyll finns.' },
      { term: 'stärkelse', text: 'Ett kolhydrat som växten lagrar socker som, till exempel i potatis och frön.' },
      { term: 'kolets kretslopp', text: 'Cirkulationen av kol mellan luft, växter, djur, nedbrytare och förbränning.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför fotosyntes och cellandning',
      steps: [
        { label: '1. Skriv formlerna', text: 'Fotosyntes: koldioxid + vatten + ljus → socker + syre. Cellandning: socker + syre → koldioxid + vatten + energi.' },
        { label: '2. Jämför ämnena', text: 'Det som är utgångsämnen i den ena processen är slutprodukter i den andra.' },
        { label: '3. Placera dem', text: 'Fotosyntesen sker i kloroplaster i ljus, cellandningen i cellerna hela dygnet.' },
        { label: '4. Följ energin', text: 'Fotosyntesen binder energi, cellandningen frigör den.' },
        { label: '5. Koppla till kretsloppet', text: 'Tillsammans håller de kolet i rörelse mellan levande och icke-levande natur.' },
      ],
    },
    connections: [
      'Processerna binder ihop ekosystem, näringskedjor och kretslopp, och förklarar varför växter behöver ljus och djur behöver syre.',
      'De återkommer i kemin, där samma reaktioner beskrivs med formler och energi.',
    ],
    summary: [
      'Fotosyntesen bygger socker av koldioxid, vatten och ljus och avger syre. Cellandningen bryter ned socker med syre och frigör energi, koldioxid och vatten.',
      'Tillsammans driver de kolets kretslopp och gör att energi och materia kan röra sig genom ekosystemet.',
    ],
    exam: [
      'Kunna skriva fotosyntesens och cellandningens ordformer.',
      'Kunna förklara var fotosyntesen respektive cellandningen sker.',
      'Kunna förklara vilka faktorer som begränsar fotosyntesen.',
      'Kunna förklara varför växter andas även på natten.',
      'Kunna beskriva kolets kretslopp steg för steg.',
      'Kunna förklara varför fossila bränslen påverkar koldioxiden i luften.',
    ],
    process: {
      title: 'Fotosyntes och cellandning som ett kretslopp',
      steps: [
        { label: '1. Ljuset fångas i kloroplasten', text: 'Klorofyllet i bladets kloroplaster tar upp ljusenergi. Energin används för att driva reaktionerna i fotosyntesen.' },
        { label: '2. Vatten delas', text: 'Vatten som tagits upp av rötterna delas i väte och syre. Syret bildar syrgas som lämnar bladet genom klyvöppningarna.' },
        { label: '3. Koldioxid binds', text: 'Koldioxid från luften tas in genom klyvöppningarna och sätts ihop med väte till socker. Kolet är nu bundet i energirika molekyler.' },
        { label: '4. Sockret används eller lagras', text: 'En del socker används som byggmaterial och energi, en del lagras som stärkelse i rot, stam eller frukt.' },
        { label: '5. Cellandningen frigör energin', text: 'I mitokondrierna bryts socker ned tillsammans med syre. Energin frigörs och kan användas av cellen, medan koldioxid och vatten bildas.' },
        { label: '6. Gaserna cirkulerar', text: 'Koldioxiden från cellandningen kan användas i fotosyntesen igen, och syret från fotosyntesen kan användas i cellandningen. Materian går i kretslopp medan energin hela tiden tillförs från solen.' },
      ],
      note: 'Fotosyntesen bygger upp och lagrar energi, cellandningen frigör den. Båda sker i växten, men fotosyntesen kräver ljus.',
    },
    model: {
      title: 'Modell: de två reaktionerna i ord',
      formula: 'fotosyntes: koldioxid + vatten + ljus → socker + syre | cellandning: socker + syre → koldioxid + vatten + energi',
      symbols: [
        { symbol: 'kloroplast', meaning: 'platsen för fotosyntesen, innehåller klorofyll' },
        { symbol: 'mitokondrie', meaning: 'platsen för cellandningen i cellen' },
        { symbol: 'socker', meaning: 'energilagret som binds i fotosyntesen och bryts i cellandningen' },
        { symbol: 'energi', meaning: 'frigörs i cellandningen och används för cellens arbete' },
      ],
      note: 'Reaktionerna är varandras motsatser men hänger ihop: syret och koldioxiden som den ena processen använder är den andras restprodukt.',
    },
    misconceptions: [
      { myth: 'Växter andas inte, de gör bara fotosyntes.', correction: 'Växtceller andas dygnet runt. Fotosyntesen sker bara i ljus, och då bildas mer syre än växten själv förbrukar.' },
      { myth: 'Fotosyntesen sker i hela växten, även i rötterna.', correction: 'Fotosyntesen kräver klorofyll och ljus och sker i de gröna delarna. Rötterna tar upp vatten och mineralämnen men bygger inget socker.' },
      { myth: 'Cellandning är samma sak som andning genom lungorna.', correction: 'Andning är transport av luft. Cellandning är den kemiska processen i cellen där socker och syre omvandlas till energi, koldioxid och vatten.' },
      { myth: 'Syret som bildas i fotosyntesen kommer från koldioxiden.', correction: 'Syrgasen bildas när vattnet delas. Kolet från koldioxiden hamnar i sockret.' },
    ],

    pitfall: {
      myth: 'Att växter bara andas på natten och att fotosyntesen är växternas andning.',
      correction: 'Växter andas hela dygnet. Fotosyntesen är en uppbyggnad som kräver ljus, medan cellandningen frigör energi och pågår ständigt.',
    },
    inquiry: 'Lägg blötlagt kalkvatten i två skålar, en i ljus och en i mörker, med en vattenpest i varje. Jämför efter ett dygn och förklara med fotosyntes och cellandning.',
    assessment: 'Du visar att du kan området när du kan skriva båda processerna, förklara skillnaderna och visa hur de hänger ihop i kolets kretslopp.',
  },

  'Växters uppbyggnad och liv': {
    figures: ['vaxter-delar'],
    intro: [
      'En växt är byggd för att fånga ljus, ta upp vatten och näring och föra vidare sina gener. Rötterna förankrar och tar upp vatten, stjälken transporterar och håller upp, bladen fångar ljus och blommorna gör frön. I det här kapitlet lär du dig hur delarna fungerar tillsammans och hur växten anpassar sig till sin miljö.',
      'Du ska kunna förklara vattnets väg genom växten, vad som händer vid fotosyntes i bladet och hur växter förökar sig med och utan blommor.',
    ],
    parts: [
      {
        heading: 'Bladets byggnad och fotosyntes',
        paragraphs: [
          'Bladet är växtens energifabrik. Överst finns ett skikt av celler med mycket klorofyll, där fotosyntesen sker. Under det finns ett löst vävnadslager med luftrum som gör att koldioxid kan nå cellerna. På undersidan sitter klyvöppningar som reglerar gasutbytet och vattenförlusten.',
          'Bladets form och läge är anpassade till ljuset. Ett brett blad fångar mycket ljus men förlorar mer vatten, medan ett smalt blad klarar torka bättre. Bladets yta kan också ha ett vaxskikt som minskar avdunstningen. Alla dessa egenskaper påverkar hur väl växten klarar sin livsmiljö.',
          'Ett blad är byggt för att fånga så mycket ljus som möjligt med så liten vattenförlust som möjligt. Överhuden skyddar, klyvöppningarna reglerar gasutbytet och de inre cellerna innehåller klorofyll. Bladets form och läge på växten avgör hur mycket ljus som träffar det, och därför vrider sig många växter mot ljuset.',
        ],
      },
      {
        heading: 'Vatten och näring genom växten',
        paragraphs: [
          'Rötterna tar upp vatten och mineraler ur marken. Vattnet går genom rötternas fina rotfibrer och vidare upp i stjälken. I stjälken finns rör som transporterar vatten uppåt och rör som transporterar socker från bladen ut till resten av växten. Vattenförlusten genom bladen driver vattnet uppåt, och därför stiger vattnet snabbare en solig dag.',
          'Mineraler som kväve, fosfor och kalium behövs för att växten ska bygga proteiner och växa. En växt som får för lite kväve blir gul och växer långsamt, medan för mycket gödning kan skada rötterna och läcka ut i vattendrag. Näring behöver alltså doseras efter behov.',
          'Växtens ledningsvävnad består av rör som transporterar vatten uppåt och socker mellan olika delar. Vattnet dras upp av avdunstningen i bladen, och sockret flyttas dit det behövs, till exempel till en växande frukt. Mineralämnen som kväve och fosfor tas upp med vattnet och behövs för att bygga proteiner och arvsmassa.',
        ],
      },
      {
        heading: 'Från blomma till ny växt',
        paragraphs: [
          'Blommor förökar sig sexuellt: pollen från ståndarna måste nå pistillens märke för att frön ska bildas. Pollineringen sköts av insekter, vind eller ibland fåglar. Efter befruktningen utvecklas frukten, som skyddar fröna och hjälper dem att spridas.',
          'Växter kan också föröka sig utan blommor, vegetativt. En jordgubbsplanta skickar ut revor som bildar nya plantor, och potatis förökar sig med knölar. Vegetativ förökning ger kloner med samma egenskaper, medan fröförökning ger genetisk variation. Båda sätten har fördelar beroende på miljön.',
          'Pollinering innebär att pollen förs från ståndare till pistillens märke, ofta med insekter eller vind. Efter befruktningen bildas frön och frukter, och fröna sprids med vind, vatten eller djur. Fröet innehåller en grodd och näring, och när det får vatten och värme börjar en ny växt växa.',
        ],
      },
    ],
    concepts: [
      { term: 'rot', text: 'Växtens underjordiska del som förankrar den och tar upp vatten och mineraler ur marken.' },
      { term: 'klyvöppning', text: 'En liten öppning i bladets yta som reglerar gasutbyte och vattenförlust.' },
      { term: 'ledningsvävnad', text: 'Rör i stjälken som transporterar vatten uppåt och socker från bladen till resten av växten.' },
      { term: 'pollinering', text: 'Överföringen av pollen från ståndare till pistillens märke, nödvändig för att frön ska bildas.' },
      { term: 'vegetativ förökning', text: 'Förökning utan blommor och frön, till exempel med revor, knölar eller sticklingar.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök vattnets väg',
      steps: [
        { label: '1. Förbered', text: 'Ställ en vit blomma i en burk med vatten och röd karamellfärg.' },
        { label: '2. Vänta', text: 'Låt den stå i några timmar.' },
        { label: '3. Observera', text: 'Blomman och bladnerverna blir röda, eftersom färgat vatten följer med upp i stjälken.' },
        { label: '4. Förklara', text: 'Vattnet tas upp av rötterna och transporteras genom ledningsvävnaden.' },
        { label: '5. Slutsats', text: 'Växten transportera vatten från rötterna upp till bladen, där det används i fotosyntesen och avdunstar.' },
      ],
    },
    connections: [
      'Växtens byggnad hänger ihop med fotosyntesen: bladets celler behöver koldioxid, vatten och ljus, och rötterna levererar vatten.',
      'Växter är också producenter i näringskedjan och grunden för allt odling, vilket knyter ihop kapitlet med hållbarhet.',
    ],
    summary: [
      'Växten är byggd av rötter, stjälk, blad och blommor som samarbetar. Vatten och mineraler tas upp av rötterna och transporteras genom stjälken till bladen, där fotosyntesen sker.',
      'Växter kan föröka sig med frön efter pollinering eller vegetativt med revor och knölar.',
    ],
    exam: [
      'Kunna namnge växtens delar och deras uppgifter.',
      'Kunna förklara hur vatten och mineraler tas upp och transporteras.',
      'Kunna beskriva hur ett blad är byggt för fotosyntes.',
      'Kunna förklara varför bladets form och klyvöppningar påverkar vattenförlusten.',
      'Kunna beskriva sexuell förökning med blomma och frö.',
      'Kunna jämföra fröförökning och vegetativ förökning.',
    ],
    process: {
      title: 'Så transporteras vatten och socker i växten',
      steps: [
        { label: '1. Vattnet tas upp', text: 'Rötterna har fina rothår som ger stor yta mot marken. Vatten och mineralämnen tas upp genom rothåren och förs in i växtens ledningsvävnad.' },
        { label: '2. Vattnet stiger uppåt', text: 'Vattnet rör sig uppåt i stjälkens ledningsrör. När vatten avdunstar från bladen uppstår ett sug som drar upp nytt vatten, och vattnet hänger dessutom ihop genom sina egna bindningar.' },
        { label: '3. Vattnet når bladet', text: 'I bladet förs vattnet till cellerna. Där används det i fotosyntesen, och en del avdunstar genom klyvöppningarna.' },
        { label: '4. Sockret bildas', text: 'I kloroplasterna bildas socker av koldioxid och vatten med hjälp av ljusenergi. En del socker används direkt i bladets celler.' },
        { label: '5. Sockret transporteras', text: 'Resten av sockret förs i andra ledningsrör ned till rötter, stam och frukter, där det används för tillväxt eller lagras som stärkelse.' },
        { label: '6. Gaserna byts ut', text: 'Genom klyvöppningarna tas koldioxid in och syre ut. Öppningarna styrs av celler som kan stänga dem när växten behöver spara vatten.' },
      ],
      note: 'Vatten rör sig uppåt och socker kan röra sig både uppåt och nedåt. Transpirationen driver vattnet och kyler samtidigt bladet.',
    },
    model: {
      title: 'Modell: växtens delar och deras uppgifter',
      formula: 'rot → stjälk → blad → blomma',
      symbols: [
        { symbol: 'rot', meaning: 'tar upp vatten och mineralämnen samt förankrar växten' },
        { symbol: 'stjälk', meaning: 'transporterar och håller upp bladen mot ljuset' },
        { symbol: 'blad', meaning: 'platsen för fotosyntesen, med klyvöppningar för gasutbyte' },
        { symbol: 'blomma', meaning: 'växtens fortplantningsdel med ståndare och pistill' },
      ],
      note: 'En del av växten kan inte bytas ut mot en annan: bladet kan inte ta upp vatten och roten kan inte göra fotosyntes.',
    },
    misconceptions: [
      { myth: 'Växten får sin näring från jorden.', correction: 'Jorden ger vatten och mineralämnen, men energin och kolet kommer från ljuset och luftens koldioxid. Näringen bygger växten själv i fotosyntesen.' },
      { myth: 'Vatten sugs upp därför att rötterna pumpar det uppåt.', correction: 'Växten har ingen pump. Vattnet dras upp av avdunstningen från bladen och av att vattenmolekyler drar i varandra.' },
      { myth: 'Klyvöppningarna används bara för att ta in koldioxid.', correction: 'Genom klyvöppningarna sker både intag av koldioxid, utsläpp av syre och avgivning av vattenånga. Därför stängs de när växten riskerar att torka ut.' },
      { myth: 'Blommor finns för att växten ska bli vackrare.', correction: 'Blomman är växtens fortplantningsorgan. Färg och doft lockar pollinerare som för pollen mellan blommor.' },
    ],

    pitfall: {
      myth: 'Att växter bara tar näring genom rötterna och att blomman är till för att vara fin.',
      correction: 'Rötterna tar upp vatten och mineraler, men energin bygger växten själv i fotosyntesen. Blomman är växtens fortplantningsorgan, inte en dekoration.',
    },
    inquiry: 'Odl en böna i en genomskinlig burk med fuktig hushållspapper. Mät roten och skottet varje dag i en vecka och förklara hur plantan växer nedåt och uppåt.',
    assessment: 'Du visar att du kan området när du kan koppla varje växtdel till sin funktion och förklara hur vatten, näring och frön hänger ihop.',
  },

  'Djurens anpassningar och överlevnad': {
    figures: ['anpassning'],
    intro: [
      'Djur klarar sig i sin miljö tack vare anpassningar i kropp och beteende. Pälsen, fettlagret, tändernas form, förmågan att flytta eller gå i dvala är alla svar på kyla, födobrist eller fara. I årskurs 5 ska du kunna förklara hur anpassningar ökar överlevnaden och varför samma egenskap kan vara en fördel på en plats och en nackdel på en annan.',
      'Du ska också kunna resonera om hur människan påverkar djurens möjligheter att anpassa sig.',
    ],
    parts: [
      {
        heading: 'Anpassningar för föda och tänder',
        paragraphs: [
          'Tänder, käkar och tarmar berättar vad ett djur äter. Växtätare har breda tänder som mal växtdelar och långa tarmar som hinner bryta ned cellulose. Rovdjur har spetsiga tänder och starka käkar för att fånga och slita kött, plus en kortare tarm. Allätare har en blandning av egenskaper.',
          'Fåglar har näbbar med olika form. En fröätare har kraftig näbb som kan knäcka skal, en insektätare har tunn näbb, och en fiskätare har lång näbb med taggar. Näbben är alltså ett tydligt exempel på hur en kroppsdel är anpassad till en viss föda.',
          'Tändernas utformning visar vad ett djur äter. Rovdjur har vassa hörntänder för att hålla byte och skärande kindtänder för att slita kött, medan växtätare har breda kindtänder för att mala växtdelar. Gnagare har framtänder som växer hela livet, eftersom de slits ned när de gnager.',
        ],
      },
      {
        heading: 'Kyla, värme och vatten',
        paragraphs: [
          'Djur i kalla miljöer har tjock päls, fettlager eller fjädrar som isolerar, och en kompakt kropp som förlorar mindre värme. Djur i torra miljöer sparar vatten, är aktiva på natten och kan lagra fett. Kamelens puckel lagrar fett, inte vatten, men fettet ger både energi och vatten när det bryts ned.',
          'Beteenden är också anpassningar. Att söka skugga, gräva hålor, samlas i flock eller flytta till en annan trakt kan vara avgörande. Flyttfåglar lämnar Sverige när födan tar slut och återvänder när insekterna kommer tillbaka.',
          'Djur klarar kyla och värme på olika sätt. Tjock päls och fettlager isolerar, medan stor kroppsyta underlättar avkylning. Ökenlevande djur är ofta nattaktiva och kan spara vatten genom att koncentrera urinen. Växter kan minska vattenförlusten genom att stänga klyvöppningarna under de varmaste timmarna.',
        ],
      },
      {
        heading: 'Försvar och fortplantning',
        paragraphs: [
          'Mot faror används kamouflage, varningsfärger, snabbhet, skal eller gift. En del arter liknar en farlig art utan att själva vara giftiga. Andra gömmer sig i vegetationen eller är aktiva när predatorerna sover. Försvaret är alltid en avvägning: starkt kamouflage kan göra det svårare att hitta en partner.',
          'Fortplantningen är också anpassad. Arter som lägger många ägg utan omsorg kompenserar med stort antal, medan däggdjur föder få ungar och lägger mycket tid på dem. Strategierna ger olika chanser i olika miljöer, och ingen är bäst i alla sammanhang.',
          'Försvar kan vara kamouflage, gift, taggar eller att leva i flock, där flera individer upptäcker faror tidigare. Fortplantningen är också anpassad: djur som lägger få ägg tar ofta hand om ungarna, medan djur som lägger många ägg lämnar dem. Antalet ungar och omsorgen hänger ihop med hur stor risken är att ungarna dör.',
        ],
      },
    ],
    concepts: [
      { term: 'anpassning', text: 'En ärftlig egenskap i kropp eller beteende som gör att en organism klarar sin miljö bättre.' },
      { term: 'överlevnad', text: 'Att en organism klarar sig till vuxen ålder och kan föra sina gener vidare.' },
      { term: 'kamouflage', text: 'Färg eller mönster som gör att ett djur smälter in i omgivningen.' },
      { term: 'varningsfärg', text: 'Stark färg som signalerar att ett djur är giftigt eller farligt.' },
      { term: 'vinterdvala', text: 'Ett tillstånd med sänkt kroppstemperatur och ämnesomsättning som sparar energi över vintern.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två fåglars näbbar',
      steps: [
        { label: '1. Välj arter', text: 'En domherre och en grönfink.' },
        { label: '2. Beskriv näbben', text: 'Domherren har kraftig, konisk näbb. Grönfinken har mindre, spetsigare näbb.' },
        { label: '3. Koppla till föda', text: 'Domherren knäcker hårda frön, grönfinken tar mindre frön och knoppar.' },
        { label: '4. Jämför', text: 'Näbbens form avgör vilken föda fågeln kan utnyttja effektivt.' },
        { label: '5. Slutsats', text: 'Anpassningen gör att arterna kan leva i samma miljö utan att konkurrera om exakt samma föda.' },
      ],
    },
    connections: [
      'Anpassningar hänger ihop med evolution och naturligt urval: de egenskaper som ger fler överlevande ungar blir vanligare över tid.',
      'De hänger också ihop med ekosystemet, eftersom en arts anpassningar avgör var den kan leva och vilken nisch den har.',
    ],
    summary: [
      'Djur har anpassningar i kropp och beteende för föda, klimat, faror och fortplantning. Tänder, näbbar, päls och flytt är exempel på lösningar som ökar överlevnaden.',
      'Samma egenskap kan vara en fördel i en miljö och en nackdel i en annan, och fortplantningsstrategier är avvägningar mellan antal och omsorg.',
    ],
    exam: [
      'Kunna förklara vad en anpassning är.',
      'Kunna koppla tändernas och näbbarnas form till födan.',
      'Kunna ge exempel på anpassningar mot kyla och torka.',
      'Kunna förklara hur kamouflage och varningsfärger fungerar.',
      'Kunna jämföra två fortplantningsstrategier.',
      'Kunna resonera om varför en anpassning inte är bra överallt.',
    ],
    process: {
      title: 'Hur en anpassning uppstår genom naturligt urval',
      steps: [
        { label: '1. Variation i populationen', text: 'Individerna i en art är inte identiska. Skillnader i pälsfärg, näbbform eller beteende beror på ärftliga anlag som uppstått genom slumpvisa förändringar.' },
        { label: '2. Miljön skapar urval', text: 'Föda, predatorer, kyla och sjukdomar gör att vissa egenskaper fungerar bättre än andra i den miljö där arten lever.' },
        { label: '3. Vissa överlever bättre', text: 'Individer med fördelaktiga egenskaper hittar lättare föda eller undkommer faror. De lever längre och hinner få fler ungar.' },
        { label: '4. Egenskapen ärvs', text: 'Eftersom egenskapen är ärftlig bär en del av ungarna den vidare. Nästa generation innehåller därför fler individer med egenskapen.' },
        { label: '5. Frekvensen ökar', text: 'Efter många generationer blir egenskapen vanlig i populationen. Det är detta som kallas naturligt urval.' },
        { label: '6. Miljön kan skifta', text: 'Förändras miljön kan en annan egenskap bli fördelaktig. Anpassningar är därför alltid anpassningar till en viss miljö, inte en gång för alla.' },
      ],
      note: 'En anpassning uppstår inte för att djuret behöver den. Den blir vanligare därför att de individer som redan har den får fler ungar.',
    },
    model: {
      title: 'Modell: tre slag av anpassningar',
      formula: 'kropp + fysiologi + beteende = anpassning',
      symbols: [
        { symbol: 'kroppslig', meaning: 'form och byggnad, till exempel näbbens form eller pälsens tjocklek' },
        { symbol: 'fysiologisk', meaning: 'inre funktion, till exempel förmågan att spara vatten eller reglera kroppsvärmen' },
        { symbol: 'beteende', meaning: 'hur djuret gör, till exempel flyttning eller att söka skugga' },
      ],
      note: 'De tre slagen verkar tillsammans. En kamel har tjock päls, kan spara vatten och ändrar sitt beteende för att klara hettan.',
    },
    misconceptions: [
      { myth: 'Djur anpassar sig genom att vänja sig vid miljön.', correction: 'Det en individ lär sig ärvs inte vidare. Anpassning sker genom att ärftliga egenskaper ger vissa individer fördelar över många generationer.' },
      { myth: 'Alla individer i en art är likadant anpassade.', correction: 'Det finns variation inom arten, och det är den som gör att arten kan klara en förändring. Några individer har redan en passande egenskap.' },
      { myth: 'En anpassning är alltid en kroppsdel.', correction: 'Beteenden som att flytta på vintern eller söka skugga är också anpassningar, liksom inre funktioner som att spara vatten.' },
      { myth: 'Anpassning sker snabbt när miljön förändras.', correction: 'Naturligt urval tar många generationer. Förändras miljön snabbare än arten hinner anpassa sig riskerar den att minska eller dö ut.' },
    ],

    pitfall: {
      myth: 'Att djur medvetet förändrar sig för att passa miljön.',
      correction: 'Anpassningar uppstår genom att vissa ärftliga egenskaper ger fler överlevande ungar. Individen ändrar sig inte med vilje, populationen förändras över generationer.',
    },
    inquiry: 'Jämför näbbar hos tre fåglar på bild. Skriv vilken föda varje näbb passar för och förklara varför formen skiljer sig.',
    assessment: 'Du visar att du kan området när du kan koppla en kroppsdel eller ett beteende till en fördel i miljön och förklara varför anpassningen ökar överlevnaden.',
  },

  'Människokroppens organsystem': {
    figures: ['organsystem'],
    intro: [
      'Kroppen består av organsystem som var och en har en uppgift, men som bara fungerar tillsammans. Andningssystemet tar upp syre, blodkretsloppet transporterar, matsmältningen tar upp näring och njurarna rensar blodet. I årskurs 5 ska du kunna beskriva systemen och förklara hur de samverkar.',
      'Du ska också kunna förklara vad som händer när du anstränger dig och varför kroppen behöver reglera temperatur, socker och vätska.',
    ],
    parts: [
      {
        heading: 'Organ, vävnad och system',
        paragraphs: [
          'Celler med samma uppgift bildar en vävnad, till exempel muskelvävnad. Flera vävnader bildar ett organ, som hjärtat eller magsäcken. Organ som arbetar tillsammans bildar ett organsystem. Nivåerna hänger ihop: en sjukdom i ett organ kan påverka hela systemet och i förlängningen andra system.',
          'Blodet är en vävnad som transporterar syre, näring, hormoner och restprodukter. Eftersom blodet passerar alla organ blir det en gemensam länk mellan systemen. Det är därför man kan mäta syre, socker och salt i blodet för att bedöma hur kroppen mår.',
          'En vävnad är en grupp celler med samma uppgift, till exempel muskelvävnad. Flera vävnader bildar ett organ, som hjärtat eller magsäcken, och flera organ som samverkar bildar ett organsystem. Uppdelningen gör det möjligt att beskriva kroppen på olika nivåer och förklara hur en skada på en liten del kan påverka hela systemet.',
        ],
      },
      {
        heading: 'Samverkan vid ansträngning',
        paragraphs: [
          'När du springer ökar musklernas behov av syre och socker. Andningen blir djupare och snabbare, hjärtat slår fortare och blodet leds om från magen till musklerna. Samtidigt bildas mer koldioxid och värme, som måste föras bort genom lungorna och huden.',
          'Om syret inte räcker till kan musklerna tillfälligt arbeta utan syre och bilda mjölksyra, vilket ger trötthetskänsla. Efter ansträngningen behöver kroppen återhämta sig: andningen fortsätter snabbt ett tag för att bryta ned mjölksyran och fylla på syre.',
          'Vid ansträngning samverkar nästan alla organsystem. Musklerna behöver mer syre och socker, lungorna ökar gasutbytet, hjärtat pumpar snabbare och levern frisätter socker till blodet. Samtidigt leds blodet om från tarm och hud till musklerna, och svettningen kyler kroppen.',
          'Kroppens svar på ansträngning sker i flera steg och regleras av både nerver och hormoner. Adrenalinet höjer pulsen snabbt, medan en långsam ökning av andning och cirkulation sker genom att cellerna signalerar att de behöver mer syre. Att kroppen klarar både snabba rusningar och långa lopp beror på att flera system kan regleras var för sig men samverkar.',
        ],
      },
      {
        heading: 'Reglering och balans',
        paragraphs: [
          'Kroppen strävar efter balans, homeostas. Temperaturen hålls runt 37 grader genom att svettning kyler och genom att blodkärlen i huden vidgas eller dras samman. Njurarna reglerar vätska och salt, och bukspottkörteln reglerar blodsockret med insulin.',
          'När regleringen inte fungerar uppstår symtom. Feber är en höjd temperatur som hjälper kroppen mot infektioner, men hög feber är farlig. Diabetes innebär att blodsockret inte regleras som det ska. Att förstå regleringen gör det lättare att förstå varför man mår dåligt vid sjukdom.',
          'Kroppens inre miljö regleras av nervsystemet och hormonsystemet. Nervsystemet ger snabba svar, som att dra undan handen från en varm platta, medan hormoner ger långsammare och mer långvariga svar, som att reglera blodsockret. Tillsammans håller de temperatur, vätskebalans och blodsocker inom snäva gränser.',
        ],
      },
    ],
    concepts: [
      { term: 'organsystem', text: 'Flera organ som tillsammans utför en gemensam uppgift, till exempel andnings- eller matsmältningssystemet.' },
      { term: 'vävnad', text: 'En grupp celler med samma uppgift, till exempel muskelvävnad eller nervvävnad.' },
      { term: 'homeostas', text: 'Kroppens strävan att hålla en stabil inre miljö, till exempel temperatur och blodsocker.' },
      { term: 'mjölksyra', text: 'Ett ämne som bildas i muskler vid hård ansträngning när syret inte räcker till.' },
      { term: 'insulin', text: 'Ett hormon från bukspottkörteln som sänker blodsockret genom att celler tar upp socker.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en ansträngning',
      steps: [
        { label: '1. Före', text: 'Mät puls och andningsfrekvens i vila.' },
        { label: '2. Ansträng', text: 'Spring i två minuter och mät igen direkt efter.' },
        { label: '3. Jämför', text: 'Pulsen och andningen har ökat kraftigt.' },
        { label: '4. Förklara', text: 'Musklerna behöver mer syre och bildar mer koldioxid, så hjärta och lungor arbetar snabbare.' },
        { label: '5. Återhämtning', text: 'Mät efter fem minuter. Värdena sjunker när syrebehovet minskar.' },
      ],
    },
    connections: [
      'Organsystemen knyter ihop kapitlen om mat och näring, blodomlopp och andning, och förklarar hur kroppen klarar ansträngning.',
      'Regleringen hänger också ihop med kapitlet om sjukdomar och immunförsvar, där kroppens försvar möter hot.',
    ],
    summary: [
      'Kroppen är uppbyggd av celler, vävnader, organ och organsystem som samverkar genom blodet. Vid ansträngning ökar hjärta och lungor sin kapacitet för att musklerna ska få syre och näring.',
      'Homeostas håller temperatur, vätska och blodsocker stabilt, och rubbningar ger symtom.',
    ],
    exam: [
      'Kunna förklara nivåerna cell, vävnad, organ och organsystem.',
      'Kunna namnge kroppens viktigaste organsystem och deras uppgifter.',
      'Kunna förklara vad som händer med puls och andning vid ansträngning.',
      'Kunna förklara varför mjölksyra bildas.',
      'Kunna förklara vad homeostas innebär med två exempel.',
      'Kunna ge exempel på vad som händer när regleringen inte fungerar.',
    ],
    process: {
      title: 'Kroppens samverkan vid ansträngning',
      steps: [
        { label: '1. Muskeln behöver energi', text: 'När du börjar springa ökar musklernas energibehov. Cellerna behöver mer socker och syre för cellandningen.' },
        { label: '2. Andningen ökar', text: 'Nervsignaler gör att andningsmusklerna arbetar snabbare och djupare. Mer luft passerar lungblåsorna, där syret tas upp i blodet.' },
        { label: '3. Hjärtat pumpar snabbare', text: 'Hjärtfrekvensen och slagvolymen ökar så att mer syrerikt blod når musklerna. Blodtrycket regleras samtidigt så att hjärnan och hjärtat får tillräckligt.' },
        { label: '4. Blodet fördelas om', text: 'Blodkärlen i musklerna vidgas medan kärlen i hud och tarm dras samman. Därmed leds mer blod dit behovet är störst.' },
        { label: '5. Kroppen blir varm', text: 'Muskelarbetet bildar värme. Svettningar kyler huden när vätskan avdunstar, och blodflödet till huden ökar för att släppa ut värme.' },
        { label: '6. Balansen återställs', text: 'När arbetet upphör sjunker puls och andning mot viloläge igen. Kroppen strävar hela tiden efter homeostas, en stabil inre miljö.' },
      ],
      note: 'Homeostas innebär att kroppen håller temperatur, blodsocker och vätskebalans inom snäva gränser, trots att förhållandena utanför ändras.',
    },
    model: {
      title: 'Modell: från cell till organsystem',
      formula: 'cell → vävnad → organ → organsystem → organism',
      symbols: [
        { symbol: 'cell', meaning: 'minsta levande enheten, till exempel en muskelcell' },
        { symbol: 'vävnad', meaning: 'grupp av liknande celler med samma uppgift' },
        { symbol: 'organ', meaning: 'flera vävnader som tillsammans utför en uppgift, till exempel hjärtat' },
        { symbol: 'organsystem', meaning: 'flera organ som samverkar, till exempel blodomloppet' },
      ],
      note: 'Nivåerna förklarar varför en sjukdom kan drabba en liten del men märkas i hela kroppen: cellerna i ett organ påverkar hela systemet.',
    },
    misconceptions: [
      { myth: 'Organen arbetar var för sig och påverkar inte varandra.', correction: 'Organen samverkar hela tiden: musklerna behöver syre från lungorna, blodet från hjärtat och näring från matsmältningen, och nerverna styr kedjan.' },
      { myth: 'Hjärtat och lungorna är ett enda organsystem.', correction: 'De är två system som samarbetar. Lungorna tillhör andningssystemet och hjärtat blodomloppet, men de är kopplade genom blodet.' },
      { myth: 'Kroppen behöver inte regleras eftersom cellerna sköter sig själva.', correction: 'Celler behöver rätt temperatur, pH och näringstillförsel. Utan reglering skulle de sluta fungera, och därför finns hormoner och nervsystem.' },
      { myth: 'Blodet blir blått när det saknar syre.', correction: 'Blod är aldrig blått. Syrerikt blod är klarrött och syrefattigt mörkare rött; det blå skenet kommer från hur ljus tränger genom huden.' },
    ],

    pitfall: {
      myth: 'Att organen arbetar var för sig och att blodet bara finns i hjärtat.',
      correction: 'Organen är beroende av varandra, och blodet cirkulerar genom hela kroppen och förbinder systemen.',
    },
    inquiry: 'Mät puls och andning före, direkt efter och fem minuter efter två minuters rörelse. Gör en tabell och förklara hur återhämtningen visar att kroppen reglerar sig.',
    assessment: 'Du visar att du kan området när du kan beskriva systemens uppgifter, förklara deras samverkan och resonera om reglering.',
  },

  'Matspjälkning och näringsämnen': {
    figures: ['matsmaltning'],
    intro: [
      'Maten måste brytas ned för att kroppen ska kunna ta upp den. Matsmältningen börjar i munnen och fortsätter genom magsäcken och tarmarna, där näringsämnena tas upp i blodet. I det här kapitlet lär du dig vilka näringsämnen maten innehåller, var de bryts ned och varför en varierad kost behövs.',
      'Du ska också kunna förklara skillnaden mellan att bryta ned mat mekaniskt och med enzymer, och vad som händer om kroppen inte får tillräckligt av ett näringsämne.',
    ],
    parts: [
      {
        heading: 'Näringsämnen och deras uppgifter',
        paragraphs: [
          'Kolhydrater är kroppens viktigaste energikälla och finns i bröd, ris, pasta och frukt. Fett ger mycket energi och behövs för cellmembran och för att ta upp vitaminer. Protein bygger och reparerar vävnader och finns i kött, fisk, ägg, bönor och mejeriprodukter. Vitaminer och mineraler ger ingen energi men behövs för att processer ska fungera.',
          'Kostfiber är kolhydrater som kroppen inte kan bryta ned. De ger tarmarna något att arbeta med och hjälper maten att röra sig genom tarmarna. Vatten behövs för att transportera ämnen och reglera temperaturen. En varierad kost ger alla dessa ämnen utan att man behöver räkna varje gram.',
          'Näringsämnena delas in efter uppgift. Kolhydrater ger snabb energi, proteiner bygger upp kroppen och fett lagrar energi och skyddar organen. Vitaminer och mineraler behövs i små mängder men är avgörande för att reaktionerna i cellerna ska fungera, och vatten behövs för att transportera ämnen och reglera temperaturen.',
        ],
      },
      {
        heading: 'Matsmältningens steg',
        paragraphs: [
          'I munnen tuggas maten och blandas med saliv som innehåller enzymet amylas, som börjar bryta ned stärkelse. I magsäcken tillsätts magsaft med saltsyra och pepsin, som bryter ned proteiner. Magsäcken arbetar som en muskelpåse och blandar maten till en gröt.',
          'I tunntarmen fortsätter nedbrytningen med enzymer från bukspottkörteln och från tarmväggen. Där tas näringsämnena upp genom tarmluddet, som har en stor yta med fina fingerliknande utskott. I tjocktarmen tas vatten och salter upp, och resten bildar avföring.',
          'Matsmältningen är en kedja av mekanisk och kemisk nedbrytning. Varje steg har sin egen miljö: munnen är neutral, magsäcken sur och tunntarmen basisk. Enzymerna fungerar bara inom sina egna intervall, och därför måste maten passera stegen i rätt ordning för att näringen ska kunna tas upp.',
        ],
      },
      {
        heading: 'Näringsbrist och matvanor',
        paragraphs: [
          'Om kroppen får för lite av ett näringsämne uppstår brist. Järnbrist ger trötthet eftersom blodet inte kan transportera syre lika bra. C-vitaminbrist påverkar sårläkning och bindväv. För mycket socker och mättat fett ökar risken för sjukdomar på lång sikt, medan för lite energi gör att kroppen tar av sina reserver.',
          'Matvanor påverkas av vanor, pris, tid och tillgänglighet. Att äta regelbundet, välja varierat och dricka vatten är enklare och mer hållbart än att följa strikta dieter. Tallriksmodellen är en hjälp att få balans mellan grönsaker, kolhydrater och protein.',
          'Näringsbrist uppstår när kroppen under lång tid får för lite av ett näringsämne. För lite järn ger trötthet och sämre syretransport, och för lite D-vitamin påverkar skelettet. Matvanor formas av vanor, pris, tillgänglighet och reklam, och därför handlar hälsa inte bara om att veta vad som är nyttigt utan också om att vardagen gör det möjligt.',
        ],
      },
    ],
    concepts: [
      { term: 'matsmältning', text: 'Nedbrytningen av mat till näringsämnen som kan tas upp i blodet, både mekaniskt och med enzymer.' },
      { term: 'enzym', text: 'Ett protein som påskyndar en kemisk reaktion, till exempel nedbrytningen av stärkelse eller protein.' },
      { term: 'tarmludd', text: 'Fina utskott i tunntarmen som ger en stor yta för upptag av näringsämnen.' },
      { term: 'kostfiber', text: 'Kolhydrater som kroppen inte kan bryta ned men som behövs för tarmarnas arbete.' },
      { term: 'näringsbrist', text: 'När kroppen får för lite av ett näringsämne, vilket ger symtom som trötthet eller dålig sårläkning.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en smörgås genom kroppen',
      steps: [
        { label: '1. Munnen', text: 'Brödet tuggas och amylas börjar bryta ned stärkelsen.' },
        { label: '2. Magsäcken', text: 'Brödet blandas med magsaft. Proteinet i pålägget börjar brytas ned.' },
        { label: '3. Tunntarmen', text: 'Enzymer bryter ned kolhydrater, protein och fett till mindre delar som tas upp.' },
        { label: '4. Blodet', text: 'Näringsämnena går via tarmväggen ut i blodet och transporteras till cellerna.' },
        { label: '5. Tjocktarmen', text: 'Vatten tas upp och resten lämnar kroppen.' },
      ],
    },
    connections: [
      'Matsmältningen hänger ihop med blodomloppet, som transporterar näringsämnena vidare, och med cellandningen, som använder sockret för att frigöra energi.',
      'Näringsläran knyter också ihop biologi med kemi, där kolhydrater, proteiner och fetter beskrivs som molekyler.',
    ],
    summary: [
      'Maten bryts ned mekaniskt och med enzymer i munnen, magsäcken och tarmarna. Näringsämnena tas upp i tunntarmen och transporteras med blodet.',
      'Kolhydrater, fett, protein, vitaminer, mineraler, fiber och vatten behövs alla, och brist på ett näringsämne ger symtom.',
    ],
    exam: [
      'Kunna namnge näringsämnena och deras uppgifter.',
      'Kunna beskriva matsmältningens steg från mun till tjocktarm.',
      'Kunna förklara vad ett enzym gör och ge exempel.',
      'Kunna förklara varför tunntarmen har tarmludd.',
      'Kunna ge exempel på symtom vid näringsbrist.',
      'Kunna använda tallriksmodellen för att bedöma en måltid.',
    ],
    process: {
      title: 'Maten genom matsmältningskanalen',
      steps: [
        { label: '1. Munnen', text: 'Tänderna finfördelar maten och saliven blöter upp den. Salivens enzym börjar bryta ned stärkelse till socker, och tungan formar en boll som kan sväljas.' },
        { label: '2. Matstrupen', text: 'Maten pressas ned genom matstrupen av vågor i dess muskulatur. Rörelsen kallas peristaltik och sker även om du ligger ned.' },
        { label: '3. Magsäcken', text: 'Magsäcken blandar maten med saltsyra och enzymer som börjar bryta ned proteiner. Miljön är mycket sur, vilket dödar många bakterier.' },
        { label: '4. Tunntarmen', text: 'I tunntarmen bryts näringsämnena ned till socker, aminosyror och fettsyror. Galla från levern hjälper till att finfördela fett.' },
        { label: '5. Upptaget', text: 'Näringsämnena tas upp genom tarmluddet, som ger en mycket stor yta. De förs med blodet till levern och vidare till kroppens celler.' },
        { label: '6. Grovtarmen', text: 'I grovtarmen tas vatten och mineralämnen tillbaka till blodet. Det som blir kvar lämnar kroppen som avföring.' },
      ],
      note: 'Matsmältningen är både mekanisk, som tuggning, och kemisk, som enzymnedbrytning. Utan den kemiska nedbrytningen kan näringen inte tas upp.',
    },
    model: {
      title: 'Modell: näringsämnenas uppgifter',
      formula: 'kolhydrater + protein + fett + vitaminer + mineraler + vatten',
      symbols: [
        { symbol: 'kolhydrater', meaning: 'främsta energikälla, bryts ned till socker' },
        { symbol: 'protein', meaning: 'byggmaterial, bryts ned till aminosyror' },
        { symbol: 'fett', meaning: 'energilager och skydd, bryts ned till fettsyror' },
        { symbol: 'vitaminer och mineraler', meaning: 'behövs i små mängder för att kroppens reaktioner ska fungera' },
      ],
      note: 'Energimängden i mat anges i kilojoule. Ett gram fett ger mer energi än ett gram kolhydrat eller protein.',
    },
    misconceptions: [
      { myth: 'Maten går raka vägen från munnen till magen utan att förändras.', correction: 'Maten finfördelas och blöts upp redan i munnen, och nedbrytningen fortsätter i magsäcken och tunntarmen. Varje steg gör näringen mer upptagbar.' },
      { myth: 'Fett är skadligt och bör undvikas helt.', correction: 'Fett behövs för att ta upp vissa vitaminer, bygga cellmembran och lagra energi. Det är mängden och typen av fett som spelar roll.' },
      { myth: 'Magsäcken tar upp det mesta av näringen.', correction: 'Magsäcken blandar och påbörjar nedbrytningen. Det mesta av upptaget sker i tunntarmen, där ytan är stor och enzymerna många.' },
      { myth: 'Tarmluddet är onödigt eftersom tarmen ändå är lång.', correction: 'Tarmluddet mångfaldigar ytan så att upptaget går snabbt. Utan det skulle näringen passera utan att tas upp.' },
    ],

    pitfall: {
      myth: 'Att maten "bränns upp" i magsäcken och att näringsämnen tas upp där.',
      correction: 'Magsäcken bryter ned maten med syra och enzymer, men själva upptaget av näringsämnen sker framför allt i tunntarmen.',
    },
    inquiry: 'Jämför två frukostar med hjälp av näringsdeklarationer. Räkna ut vilken som ger mest fiber och protein, och föreslå en förbättring med tallriksmodellen som stöd.',
    assessment: 'Du visar att du kan området när du kan beskriva matsmältningens steg, förklara enzymernas roll och motivera en varierad måltid.',
  },

  'Blodomloppet och andningen': {
    figures: ['blodomlopp'],
    intro: [
      'Blodomloppet och andningen arbetar tätt ihop. Lungorna tar upp syre från luften och lämnar ifrån sig koldioxid, medan hjärtat pumpar blodet mellan lungorna och kroppens alla celler. I det här kapitlet lär du dig hur gasutbytet går till, hur hjärtat arbetar och vad som påverkar puls och blodtryck.',
      'Du ska kunna följa en syremolekyl från luften till en muskelcell och tillbaka som koldioxid.',
    ],
    parts: [
      {
        heading: 'Lungorna och gasutbytet',
        paragraphs: [
          'Luften går genom näsa, luftstrupe och bronker ned i lungorna. Lungorna innehåller miljontals lungblåsor med tunn vägg och ett nät av blodkapillärer. I lungblåsorna diffunderar syre in i blodet och koldioxid ut i luften, eftersom gaser rör sig från hög koncentration till låg.',
          'Lungornas yta är stor, ungefär som en tennisplan om den vecklades ut, vilket gör gasutbytet effektivt. Andningen styrs av andningscentrum i hjärnstammen, som reagerar på koldioxidhalten i blodet. Därför andas du automatiskt fortare när du rör dig.',
          'Gasutbytet bygger på diffusion: gaser rör sig från områden med hög halt till områden med låg halt. I lungblåsorna är syrehalten hög och i blodet låg, så syret passerar över. Koldioxiden går motsatt väg. Den tunna väggen och den stora sammanlagda ytan gör att utbytet går snabbt nog för kroppens behov.',
        ],
      },
      {
        heading: 'Hjärtat och blodomloppet',
        paragraphs: [
          'Hjärtat har fyra rum: två förmak och två kammare. Det högra hjärtat pumpar blod till lungorna och det vänstra ut i kroppen. Blodet passerar hjärtat två gånger per varv: först genom lungkretsloppet och sedan genom systemkretsloppet.',
          'Artärer leder blod bort från hjärtat, vener leder det tillbaka, och kapillärer är de tunna kärl där utbytet med cellerna sker. Klaffar i hjärtat ser till att blodet bara går åt ett håll, och pulsen är den tryckvåg som uppstår när hjärtat drar ihop sig.',
          'Hjärtat är en muskel som arbetar som två pumpar i ett. Den högra sidan skickar blodet till lungorna och den vänstra ut i kroppen. Klaffar ser till att blodet bara kan gå åt ett håll, och hjärtats egen muskulatur förses med blod genom kranskärlen.',
        ],
      },
      {
        heading: 'Blodets uppgifter och hälsa',
        paragraphs: [
          'Blodet transporterar syre med hjälp av röda blodkroppar och hemoglobin, näring från tarmarna, hormoner och restprodukter. Vita blodkroppar försvarar kroppen mot smitta, och blodplättar hjälper blodet att koagulera vid sår.',
          'Blodtryck och puls påverkas av ansträngning, stress och hälsa. Regelbunden motion stärker hjärtat så att det kan pumpa mer blod per slag, vilket ger lägre vilopuls. Rökning och stillasittande påverkar blodkärlen negativt. Blodomloppet är alltså både ett transportsystem och en del av kroppens hälsa.',
          'Blodet transporterar syre, näring, hormoner och restprodukter, och det fördelar också värme i kroppen. Det innehåller röda blodkroppar för syretransport, vita blodkroppar för försvaret och blodplättar för att stoppa blödningar. Blodets sammansättning undersöks vid provtagning och kan visa på brist eller sjukdom.',
        ],
      },
    ],
    concepts: [
      { term: 'gasutbyte', text: 'När syre går in i blodet och koldioxid ut i lungorna genom diffusion över tunna väggar.' },
      { term: 'hemoglobin', text: 'Det röda protein i blodkropparna som binder syre och transporterar det till cellerna.' },
      { term: 'kapillär', text: 'En mycket tunn blodkärl där utbytet av syre, näring och restprodukter sker med cellerna.' },
      { term: 'lungblåsa', text: 'En liten säck i lungorna med tunn vägg där gasutbytet mellan luft och blod sker.' },
      { term: 'puls', text: 'Den tryckvåg som känns i en artär varje gång hjärtat drar ihop sig.' },
    ],
    example: {
      title: 'Genomfört exempel: följ syret till muskeln',
      steps: [
        { label: '1. Inandning', text: 'Luften går ned i lungblåsorna.' },
        { label: '2. Diffusion', text: 'Syre går över till blodet och binds till hemoglobin.' },
        { label: '3. Transport', text: 'Hjärtat pumpar det syrerika blodet ut i kroppen.' },
        { label: '4. Kapillär', text: 'I muskelns kapillärer lämnar syret blodet och går in i cellerna.' },
        { label: '5. Retur', text: 'Koldioxid tas upp av blodet, förs till lungorna och andas ut.' },
      ],
    },
    connections: [
      'Andningen och blodomloppet förklarar varför cellandningen fungerar: syre måste hela tiden tillföras och koldioxid föras bort.',
      'Kapitlet hänger också ihop med hälsa och motion, där hjärtats kapacitet påverkar uthålligheten.',
    ],
    summary: [
      'Lungorna tar upp syre och lämnar koldioxid genom gasutbyte i lungblåsorna. Hjärtat pumpar blodet i lungkretsloppet och systemkretsloppet, och kapillärerna förbinder blodet med cellerna.',
      'Blodet transporterar syre, näring, hormoner och restprodukter, och puls och blodtryck påverkas av ansträngning och hälsa.',
    ],
    exam: [
      'Kunna beskriva gasutbytet i lungorna.',
      'Kunna förklara hjärtats fyra rum och de två kretsloppen.',
      'Kunna skilja på artärer, vener och kapillärer.',
      'Kunna förklara vad hemoglobin gör.',
      'Kunna följa syre från luft till muskelcell och tillbaka.',
      'Kunna förklara varför motion ger lägre vilopuls.',
    ],
    process: {
      title: 'Gasutbytet och blodets två kretsar',
      steps: [
        { label: '1. Luften når lungblåsorna', text: 'Luften går genom näsa, luftstrupe och bronker ned till lungblåsorna, där väggarna är mycket tunna och omgivna av blodkapillärer.' },
        { label: '2. Syret diffunderar in', text: 'Syrgasen går från lungblåsan in i blodet och binds till hemoglobin i de röda blodkropparna. Koldioxiden går motsatt väg och lämnar blodet.' },
        { label: '3. Blodet går till hjärtat', text: 'Det syrerika blodet förs till hjärtats vänstra sida och pumpas ut i kroppspulsådern. Hjärtat har fyra kammare och två skilda kretsar.' },
        { label: '4. Utbytet i vävnaderna', text: 'I kapillärerna lämnar blodet syre och näring till cellerna och tar upp koldioxid och restprodukter. Blodet blir syrefattigt och mörkare rött.' },
        { label: '5. Blodet återvänder', text: 'Det syrefattiga blodet förs tillbaka till hjärtats högra sida och vidare till lungorna. Där börjar gasutbytet om igen.' },
        { label: '6. Andningen regleras', text: 'Nervsystemet styr andningsdjup och frekvens efter behovet. Vid ansträngning ökar både andning och puls så att cellerna får tillräckligt med syre.' },
      ],
      note: 'Andning är transporten av luft, gasutbyte är överföringen av syre och koldioxid, och cellandning är cellens användning av syret.',
    },
    model: {
      title: 'Modell: blodomloppets två kretsar',
      formula: 'lungkrets: hjärta → lungor → hjärta | kroppskrets: hjärta → kropp → hjärta',
      symbols: [
        { symbol: 'lungkrets', meaning: 'blodet hämtar syre i lungorna och lämnar koldioxid' },
        { symbol: 'kroppskrets', meaning: 'blodet ger syre och näring till cellerna' },
        { symbol: 'hemoglobin', meaning: 'protein i röda blodkroppar som binder och transporterar syre' },
        { symbol: 'kapillär', meaning: 'hårfint kärl där utbytet med cellerna sker' },
      ],
      note: 'Blodet passerar hjärtat två gånger per varv. Det gör att det alltid får nytt syre innan det skickas ut i kroppen igen.',
    },
    misconceptions: [
      { myth: 'Lungorna fylls av luft som stannar där och används upp.', correction: 'Luften byts ut vid varje andetag. Syret tas upp i blodet och koldioxiden lämnar kroppen när du andas ut.' },
      { myth: 'Hjärtat pumpar blod åt ett håll i en enda krets.', correction: 'Hjärtat driver två kretsar: en till lungorna och en till kroppen. Blodet passerar hjärtat två gånger per varv.' },
      { myth: 'Andning och cellandning är samma process.', correction: 'Andning är den mekaniska transporten av luft. Cellandning är den kemiska reaktionen i cellerna där socker och syre ger energi, koldioxid och vatten.' },
      { myth: 'Puls och blodtryck är samma sak.', correction: 'Pulsen är antalet hjärtslag per minut. Blodtrycket är trycket som blodet utövar mot kärlväggarna, och det mäts i millimeter kvicksilver.' },
    ],

    pitfall: {
      myth: 'Att blodet i venerna är blått och att lungorna fyller magen med luft.',
      correction: 'Blod med lite syre är mörkare rött, inte blått. Lungorna ligger i bröstkorgen och fylls med luft, inte i buken.',
    },
    inquiry: 'Mät puls i vila och efter rörelse. Jämför med andningsfrekvensen och förklara sambandet mellan musklernas syrebehov och hjärtats arbete.',
    assessment: 'Du visar att du kan området när du kan beskriva gasutbyte och blodomlopp och förklara hur syre och koldioxid transporteras.',
  },

  'Fortplantning och människans utveckling': {
    figures: ['foster'],
    intro: [
      'Människan förökar sig sexuellt. En äggcell från en kvinna befruktas av en spermie från en man, och ett nytt liv börjar som en cell som delar sig och utvecklas. I det här kapitlet lär du dig om fortplantningsorganen, befruktningen, fostrets utveckling och vad som händer vid puberteten. Reproduktion är det vetenskapliga ordet för fortplantning, och du ska kunna använda det tillsammans med begrepp som befruktning och fosterutveckling.',
      'Innehållet handlar om biologi och hälsa, och du ska kunna använda korrekta begrepp och resonera respektfullt om kropp, relationer, kärlek och ansvar.',
    ],
    parts: [
      {
        heading: 'Könsorgan och könsceller',
        paragraphs: [
          'Kvinnans fortplantningsorgan är äggstockarna, äggledarna, livmodern och slidan. Äggstockarna bildar äggceller och hormonerna östrogen och progesteron. Mannens fortplantningsorgan är testiklarna, bitestiklarna, sädesledarna och penis. Testiklarna bildar spermier och hormonet testosteron.',
          'Äggcellen är en av kroppens största celler och innehåller näring för de första dagarna. Spermien är liten och rörlig med en svans. Vid befruktningen smälter en spermie samman med äggcellen, och deras arvsmassa blandas. Det nya cellen innehåller då gener från båda föräldrarna.',
          'Könscellerna bildas i äggstockar och testiklar och innehåller hälften så många kromosomer som kroppens övriga celler. Vid befruktningen förenas två könsceller och barnet får då ett fullständigt set kromosomer, hälften från varje förälder. Det är därför egenskaper kan ärvas från båda sidor av familjen.',
        ],
      },
      {
        heading: 'Fostrets utveckling',
        paragraphs: [
          'Efter befruktningen delar sig cellen och vandrar ned till livmodern, där den fäster i livmoderväggen. Moderkakan bildas och förbinder fostret med mammans blod, så att syre och näring kan passera medan restprodukter förs bort. Navelsträngen innehåller blodkärl som förbinder fostret med moderkakan.',
          'Fostret utvecklas under ungefär 40 veckor. Organen bildas tidigt, och under de sista månaderna växer fostret och tränar att röra sig. Vid förlossningen drar livmodern ihop sig och barnet föds. Efter födseln försörjs barnet med mjölk, som innehåller näring och antikroppar.',
          'Fostret utvecklas i en bestämd ordning: först bildas anlagen till de viktigaste organen, sedan växer fostret och organen mognar. Under hela graviditeten sker utbytet över moderkakan, där näring och syre passerar från mammans blod. Skadliga ämnen som alkohol kan också passera, och därför avråds det helt under graviditeten.',
        ],
      },
      {
        heading: 'Puberteten och ansvar',
        paragraphs: [
          'I puberteten påverkas kroppen av hormoner. Flickor får bröst, bredare höfter och menstruation, pojkar får skäggväxt, mörkare röst och ökad muskelmassa. Både flickor och pojkar får könshår och kan få ökad svettning. Puberteten börjar vid olika ålder och pågår i flera år.',
          'Fortplantning handlar också om ansvar, samtycke och hälsa. Preventivmedel och kondomer skyddar mot oönskad graviditet och smitta. Att kunna prata om gränser och relationer är en del av kunskapen. Funderingar kring kropp och sexualitet är vanliga, och det är alltid okej att vända sig till en vuxen man litar på.',
          'I puberteten ökar halten av könshormoner, vilket ger kroppsliga förändringar som längdökning, röstförändring och utveckling av könskaraktärer. Förändringarna sker olika tidigt hos olika personer. Puberteten handlar också om ansvar: att förstå sina egna gränser, respektera andras och kunna söka information och hjälp.',
        ],
      },
    ],
    concepts: [
      { term: 'befruktning', text: 'När en spermie smälter samman med en äggcell och deras arvsmassa blandas.' },
      { term: 'moderkaka', text: 'Organ som förbinder fostret med mammans blod och möjliggör utbyte av syre, näring och restprodukter.' },
      { term: 'pubertet', text: 'Den period då kroppen utvecklas till vuxen och könsorganen blir funktionsdugliga, styrd av hormoner.' },
      { term: 'menstruation', text: 'Den månatliga blödningen där livmoderslemhinnan stöts bort om ägget inte befruktats.' },
      { term: 'samtycke', text: 'Att båda parter frivilligt och med kunskap säger ja till en handling, till exempel en sexuell handling.' },
    ],
    example: {
      title: 'Genomfört exempel: följ utvecklingen från cell till barn',
      steps: [
        { label: '1. Befruktning', text: 'En spermie och en äggcell smälter samman i äggledaren.' },
        { label: '2. Delning', text: 'Cellen delar sig och blir flera celler som vandrar till livmodern.' },
        { label: '3. Fästning', text: 'Embryot fäster i livmoderväggen och moderkakan bildas.' },
        { label: '4. Tillväxt', text: 'Fostret växer och organen mognar under cirka 40 veckor.' },
        { label: '5. Födsel', text: 'Livmodern drar ihop sig, barnet föds och får mjölk med näring och antikroppar.' },
      ],
    },
    connections: [
      'Fortplantning hänger ihop med genetik och celldelning i de högre årskurserna, där arvsmassans roll förklaras mer ingående.',
      'Kapitlet hänger också ihop med hälsa och relationer, där samtycke och skydd är en del av ansvaret.',
    ],
    summary: [
      'Vid befruktningen blandas äggcellens och spermens arvsmassa. Fostret utvecklas i livmodern och försörjs via moderkakan under cirka 40 veckor.',
      'Puberteten styrs av hormoner och innebär stora förändringar i kroppen. Fortplantning handlar också om samtycke, skydd och ansvar.',
    ],
    exam: [
      'Kunna namnge de viktigaste fortplantningsorganen och deras uppgifter.',
      'Kunna förklara vad som händer vid befruktningen.',
      'Kunna beskriva fostrets utveckling och moderkakans funktion.',
      'Kunna förklara vad som händer i puberteten.',
      'Kunna ge exempel på preventivmedel och vad de skyddar mot.',
      'Kunna förklara varför samtycke är en förutsättning för sexuella handlingar.',
    ],
    process: {
      title: 'Från befruktning till förlossning',
      steps: [
        { label: '1. Ägglossning', text: 'Ungefär en gång per menscykel mognar ett ägg i en äggstock och släpps ut. Ägget kan befruktas under ungefär ett dygn.' },
        { label: '2. Befruktning', text: 'En spermie tränger in i ägget och deras arvsanlag smälter samman. Cellen som bildas kallas zygot och innehåller arvsanlag från båda föräldrarna.' },
        { label: '3. Celldelning', text: 'Zygoten delar sig många gånger medan den vandrar ned mot livmodern. Efter ungefär en vecka fäster den i livmoderväggen.' },
        { label: '4. Anlag och organ bildas', text: 'Under de första månaderna bildas anlag till organen, och hjärta och cirkulation börjar fungera tidigt. Fostret får näring via moderkakan och navelsträngen.' },
        { label: '5. Fostret mognar', text: 'Under resten av graviditeten växer fostret och organen mognar. Lungorna är bland de sista organen som blir färdiga för att fungera utanför livmodern.' },
        { label: '6. Förlossning och amning', text: 'Vid förlossningen drar livmodern ihop sig och barnet föds. Efter födelsen andas barnet själv, och amning ger näring och antikroppar.' },
      ],
      note: 'Moderkakan är fostrets förbindelse med mamman, men blodet blandas inte. Näring och syre passerar över, medan många skadliga ämnen också kan passera.',
    },
    model: {
      title: 'Modell: graviditetens tre trimestrar',
      formula: 'trimester 1: anlag | trimester 2: tillväxt | trimester 3: mognad',
      symbols: [
        { symbol: 'zygot', meaning: 'cellen som bildas vid befruktningen' },
        { symbol: 'moderkaka', meaning: 'organ som för över näring och syre mellan mamma och foster' },
        { symbol: 'trimester', meaning: 'graviditetens tre perioder om cirka tretton veckor' },
      ],
      note: 'De tre perioderna beskriver vad som dominerar, inte exakta gränser. Organen bildas tidigt men fortsätter att mogna hela graviditeten.',
    },
    misconceptions: [
      { myth: 'Fostret andas genom mamman.', correction: 'Fostrets lungor är fyllda med vätska och används inte för andning. Syret kommer från mammans blod via moderkakan.' },
      { myth: 'Mammans blod flödar genom fostret.', correction: 'Blodet blandas inte. Moderkakan är en barriär där ämnen passerar över, men de två blodomloppen är åtskilda.' },
      { myth: 'Puberteten inträffar vid samma ålder för alla.', correction: 'Puberteten börjar olika tidigt hos olika personer, och det är normalt med flera års variation. Det som styr är hormoner och arv.' },
      { myth: 'Könsceller bildas på samma sätt som andra celler.', correction: 'Könscellerna bildas genom en särskild celldelning som ger celler med halva antalet kromosomer, så att barnet får rätt antal vid befruktningen.' },
    ],

    pitfall: {
      myth: 'Att fostret andas och äter själv i livmodern.',
      correction: 'Fostret får syre och näring från mammans blod via moderkakan och navelsträngen. Lungorna börjar fungera först efter födseln.',
    },
    inquiry: 'Jämför äggcell och spermie med bilder. Skriv olikheterna i storlek, rörlighet och uppgift och förklara varför de är olika.',
    assessment: 'Du visar att du kan området när du kan beskriva befruktning och fosterutveckling, förklara puberteten och resonera om ansvar och samtycke.',
  },

  'Biologisk mångfald och hotade arter': {
    figures: ['naringsvav'],
    intro: [
      'Biologisk mångfald är variationen mellan arter, inom arter och mellan ekosystem. När en art försvinner minskar mångfalden, och ekosystemet förlorar en lösning som kan behövas när miljön förändras. I det här kapitlet lär du dig varför mångfalden hotas och vad som görs för att skydda arter.',
      'Du ska kunna förklara skillnaden mellan hotade och utrotade arter, ge exempel på hot och beskriva hur skydd och restaurering kan hjälpa.',
    ],
    parts: [
      {
        heading: 'Mångfald på tre nivåer',
        paragraphs: [
          'Artmångfald är antalet olika arter i ett område. Genetisk mångfald är variationen inom en art, till exempel olika anlag hos individer av samma växt. Ekosystemmångfald är variationen mellan livsmiljöer, som skog, våtmark, äng och sjö.',
          'Genetisk mångfald är avgörande för att en art ska klara sjukdomar och klimatförändringar. Om alla individer är nästan identiska kan en enda sjukdom slå ut hela populationen. Därför är det viktigt att bevara inte bara arten utan också variationen inom den.',
          'De tre nivåerna hänger ihop. En mångfald av livsmiljöer ger plats åt fler arter, och en stor artrikedom ger mer genetisk variation sammantaget. När en livsmiljö försvinner slår det därför mot alla nivåer samtidigt: arterna blir färre, populationerna mindre och variationen inom arterna minskar.',
        ],
      },
      {
        heading: 'Varför arter hotas',
        paragraphs: [
          'Det största hotet är att livsmiljöer försvinner eller förändras, till exempel när skog avverkas, våtmarker dikas ut eller älvar byggs ut. Andra hot är föroreningar, klimatförändringar, invasiva arter och överfiske eller överjakt.',
          'Arter med små populationer är särskilt sårbara. De drabbas lättare av sjukdom, inavel och slumpmässiga händelser. En art som bara finns på en enda plats kan utrotas av en enda brand eller ett enda byggprojekt. Därför arbetar naturvården med att skydda områden och skapa spridningsvägar mellan dem.',
          'De vanligaste orsakerna till att arter hotas är att livsmiljöer försvinner, att de utnyttjas för hårt och att främmande arter konkurrerar ut dem. Klimatförändringar och föroreningar förstärker effekten. Ofta samverkar orsakerna: en art som redan är fåtalig klarar inte ytterligare påfrestning.',
        ],
      },
      {
        heading: 'Skydd och restaurering',
        paragraphs: [
          'Skydd kan ske genom nationalparker, naturreservat och biotopskydd, där livsmiljöer får finnas kvar utan exploatering. Restaurering innebär att återställa miljöer, till exempel att återväta en utdikad våtmark eller plantera in en art som försvunnit lokalt.',
          'Åtgärderna måste bygga på kunskap om arten. Att skydda en art kräver ofta att man skyddar dess livsmiljö och de andra arter den är beroende av. Därför arbetar man med handlingsplaner, inventeringar och uppföljning, och resultaten mäts över lång tid.',
          'Skydd kan vara nationalparker, naturreservat och biotopskydd, men också hänsyn i vardagen, som att lämna död ved och blommande kanter. Restaurering innebär att återställa en miljö som skadats, till exempel genom att återställa våtmarker eller återskapa grönstråk mellan skogsområden.',
        ],
      },
    ],
    concepts: [
      { term: 'biologisk mångfald', text: 'Variationen mellan arter, inom arter och mellan ekosystem. Stor mångfald ger ekosystemet fler lösningar.' },
      { term: 'hotad art', text: 'En art som riskerar att försvinna från ett område eller helt, ofta på grund av mänsklig påverkan.' },
      { term: 'invasiv art', text: 'En främmande art som sprids snabbt och kan tränga ut inhemska arter i ett ekosystem.' },
      { term: 'livsmiljöförlust', text: 'När en arts miljö försvinner eller förändras så mycket att arten inte längre kan leva där.' },
      { term: 'restaurering', text: 'Att återställa en skadad livsmiljö så att arter kan återvända och ekosystemet fungera igen.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm hotet mot en art',
      steps: [
        { label: '1. Välj art', text: 'Välj en hotad art i Sverige, till exempel en fågel eller en groda.' },
        { label: '2. Kartlägg livsmiljö', text: 'Var lever arten och vilka krav har den på miljön?' },
        { label: '3. Identifiera hot', text: 'Vad har förändrats: skog, vatten, föroreningar eller predatorer?' },
        { label: '4. Föreslå åtgärd', text: 'Skydda livsmiljön, återställ en miljö eller minska en störning.' },
        { label: '5. Följ upp', text: 'Hur skulle man mäta om åtgärden hjälpte? Bestäm ett mått och en tid.' },
      ],
    },
    connections: [
      'Mångfald hänger ihop med ekosystemens stabilitet och med näringsvävar: fler arter ger fler vägar för energi och näring.',
      'Kapitlet leder vidare till kretslopp och hållbar utveckling, där människans markanvändning och utsläpp står i centrum.',
    ],
    summary: [
      'Biologisk mångfald finns på tre nivåer och gör ekosystemen mer motståndskraftiga. De största hoten är förlust av livsmiljöer, föroreningar, klimatförändringar och invasiva arter.',
      'Skydd av områden och restaurering av miljöer kan hjälpa hotade arter, men åtgärderna måste bygga på kunskap och följas upp.',
    ],
    exam: [
      'Kunna förklara mångfald på tre nivåer.',
      'Kunna ge exempel på varför genetisk mångfald är viktig.',
      'Kunna namnge minst fyra hot mot arter.',
      'Kunna förklara varför små populationer är särskilt sårbara.',
      'Kunna skilja på skydd och restaurering.',
      'Kunna föreslå en åtgärd för en hotad art och motivera den.',
    ],
    process: {
      title: 'Från livsmiljö till hotad art',
      steps: [
        { label: '1. Livsmiljön förändras', text: 'En livsmiljö kan minska eller delas upp när mark byggs, dikas ut eller brukas intensivt. Arterna som lever där förlorar utrymme och föda.' },
        { label: '2. Populationerna krymper', text: 'Mindre livsmiljö ger färre individer i varje population. Små populationer blir känsligare för sjukdomar, slump och inavel.' },
        { label: '3. Arter isoleras', text: 'När livsmiljöer delas upp kan djur inte längre flytta mellan områden. Utbyte av arvsanlag minskar, och risken för utdöende ökar.' },
        { label: '4. Andra påfrestningar tillkommer', text: 'Föroreningar, klimatförändringar, invasiva arter och jakt förstärker effekten. Flera påfrestningar samtidigt slår hårdare än var och en för sig.' },
        { label: '5. Arten klassas som hotad', text: 'Genom inventeringar bedöms hur snabbt populationen minskar och hur stor risken är att arten dör ut. Bedömningen styr vilka åtgärder som sätts in.' },
        { label: '6. Åtgärder sätts in', text: 'Skydd av livsmiljöer, sammanhängande grönområden och restaurering kan vända utvecklingen. Uppföljning avgör om arten återhämtar sig.' },
      ],
    },
    model: {
      title: 'Modell: mångfaldens tre nivåer',
      formula: 'genetisk variation + artrikedom + variation av livsmiljöer',
      symbols: [
        { symbol: 'genetisk variation', meaning: 'skillnader i arvsanlag inom en art, gör arten motståndskraftig' },
        { symbol: 'artrikedom', meaning: 'antal arter i ett område' },
        { symbol: 'livsmiljöer', meaning: 'variationen mellan olika miljöer, till exempel skog, äng och våtmark' },
        { symbol: 'ekosystemtjänst', meaning: 'nytta som naturen ger människan, som pollinering och vattenrening' },
      ],
      note: 'Hög genetisk variation inom en art är ett skydd: om sjukdom slår till finns det individer som klarar sig.',
    },
    misconceptions: [
      { myth: 'Biologisk mångfald handlar bara om antalet djurarter.', correction: 'Mångfalden omfattar alla arter av växter, djur, svampar och mikroorganismer, variationen inom arterna och variationen mellan livsmiljöer.' },
      { myth: 'En art som är fåtalig nu har alltid varit fåtalig.', correction: 'Många arter har minskat snabbt på grund av mänsklig påverkan. En jämförelse över tid behövs för att avgöra om arten är naturligt ovanlig eller hotad.' },
      { myth: 'Det räcker att skydda enstaka områden för att bevara mångfalden.', correction: 'Områdena måste vara tillräckligt stora och hänga samman, annars isoleras populationerna och riskerar att dö ut lokalt.' },
      { myth: 'Invasiva arter är alltid skadliga för att de är nya.', correction: 'En ny art är invasiv när den sprids snabbt och tränger undan inhemska arter. Många införda arter gör ingen skada.' },
    ],

    pitfall: {
      myth: 'Att en art är trygg bara för att den finns i många exemplar på en plats.',
      correction: 'En art som bara finns på en plats är sårbar även om den är talrik där. Ett enda ingrepp eller en sjukdom kan slå ut hela populationen.',
    },
    inquiry: 'Välj en hotad svensk art och gör en kort faktaruta: livsmiljö, hot, åtgärder och hur man följer upp. Jämför med en klasskamrats art och hitta likheter.',
    assessment: 'Du visar att du kan området när du kan förklara mångfaldens nivåer, identifiera hot och motivera skyddsåtgärder med belägg.',
  },

  'Naturens kretslopp': {
    figures: ['kolets-kretslopp'],
    intro: [
      'I naturen går materia runt i kretslopp. Vatten avdunstar och faller tillbaka, kol rör sig mellan luft, växter, djur och mark, och näringsämnen frigörs av nedbrytare och tas upp av nya växter. I det här kapitlet lär du dig hur kretsloppen fungerar och varför de är förutsättningen för allt liv.',
      'Du ska kunna beskriva vattnets, kolets och kvävets kretslopp på en grundläggande nivå och förklara vad människan gör som påverkar dem.',
    ],
    parts: [
      {
        heading: 'Vattnets kretslopp',
        paragraphs: [
          'Solen värmer vatten i hav, sjöar och mark så att det avdunstar. Växter avger också vattenånga genom transpiration. I luften kondenserar ångan till moln, och när dropparna blir tillräckligt stora faller de som nederbörd. En del vatten rinner på ytan tillbaka till haven, en del tränger ned och bildar grundvatten.',
          'Vattnet renas på vägen: när det avdunstar lämnas salter och många föroreningar kvar. Grundvattnet kan dock förorenas av bekämpningsmedel och läckage, och därför skyddas områden där dricksvatten tas upp. Kretsloppet flyttar vatten men tar inte bort alla föroreningar.',
          'Vattnet avdunstar, kondenserar till moln, faller som nederbörd och rinner tillbaka till havet via mark, grundvatten och vattendrag. Växterna bidrar genom transpiration. Människan påverkar flödena genom hårdgjorda ytor, uttag av grundvatten och utsläpp, men mängden vatten på jorden är i stort sett konstant.',
        ],
      },
      {
        heading: 'Kolets kretslopp',
        paragraphs: [
          'Växter tar upp koldioxid genom fotosyntesen och binder kolet i socker och växtdelar. Djur får kol när de äter växter eller andra djur. Genom cellandning och nedbrytning frigörs kolet igen som koldioxid. En del kol lagras under lång tid i mark, torv och sediment.',
          'Förbränning av fossila bränslen frigör kol som varit bundet i miljoner år. Det gör att mängden koldioxid i atmosfären ökar snabbare än kretsloppet hinner ta upp. Att minska utsläppen och bevara skogar och våtmarker påverkar därför kolets balans.',
          'Kolets väg genom naturen bestäms av vilka organismer som tar upp det och hur länge materialet finns kvar. Ett löv som faller bryts ned inom ett år, medan en stock kan ligga i marken i decennier och en våtmark kan hålla kvar kol ännu längre. Det gör att samma kretslopp kan gå snabbt i en åker och långsamt i en skog, beroende på hur materialet lagras.',
        ],
      },
      {
        heading: 'Kväve och näringsämnen',
        paragraphs: [
          'Kväve är nödvändigt för att bygga proteiner, men luftens kvävgas kan växter inte använda direkt. Kvävefixerande bakterier i marken och på rötterna hos ärtväxter omvandlar kvävgas till former som växterna kan ta upp. Nedbrytare frigör sedan kväve från döda organismer.',
          'När människan gödslar med kväve och fosfor kan överskott läcka ut i sjöar och hav, vilket ger övergödning och algblomning. Då kan syret ta slut när algerna bryts ned. Kretsloppet påverkas alltså både av hur vi odlar och av hur vi hanterar avlopp.',
          'Kväve behövs för att bygga proteiner och arvsmassa, men luftens kvävgas kan växterna inte använda direkt. Kvävefixerande bakterier omvandlar kvävgas till former som växterna kan ta upp, och nedbrytare frigör kväve från döda organismer. Gödsling tillför kväve, men överskott läcker ut och ger övergödning.',
        ],
      },
    ],
    concepts: [
      { term: 'kretslopp', text: 'När ämnen cirkulerar mellan levande organismer och den icke-levande miljön och kan användas igen.' },
      { term: 'grundvatten', text: 'Vatten som trängt ned i marken och fyller hålrum mellan jordpartiklar och bergsprickor.' },
      { term: 'kvävefixering', text: 'När bakterier omvandlar kvävgas från luften till former som växter kan ta upp.' },
      { term: 'transpiration', text: 'Växternas avgivning av vattenånga genom klyvöppningarna.' },
      { term: 'övergödning', text: 'När för mycket näringsämnen hamnar i vatten och ger algblomning och syrebrist.' },
    ],
    example: {
      title: 'Genomfört exempel: följ kolet i en kompost',
      steps: [
        { label: '1. Rest', text: 'Ett äppelskrutt och torra löv läggs i komposten.' },
        { label: '2. Nedbrytare', text: 'Bakterier och svampar bryter ned materialet.' },
        { label: '3. Andning', text: 'Nedbrytarna andas och frigör koldioxid till luften.' },
        { label: '4. Näring', text: 'Kväve och fosfor blir kvar i kompostjorden.' },
        { label: '5. Ny växt', text: 'En växt tar upp näringen och kolet från luften i fotosyntesen. Kretsloppet är slutet.' },
      ],
    },
    connections: [
      'Kretsloppen knyter ihop fotosyntes, cellandning, näringskedjor och nedbrytning till ett system.',
      'De förklarar också varför utsläpp och gödsling påverkar miljön långt från platsen där de uppstår.',
    ],
    summary: [
      'Vatten, kol och näringsämnen cirkulerar i naturen genom avdunstning, fotosyntes, cellandning, nedbrytning och upptag i växter. Kretsloppen drivs av solenergi och av organismernas arbete.',
      'Människan påverkar kretsloppen genom utsläpp, gödsling och markanvändning, vilket kan ge övergödning och ökad koldioxidhalt.',
    ],
    exam: [
      'Kunna beskriva vattnets kretslopp steg för steg.',
      'Kunna följa kolet från luft till växt, djur och tillbaka.',
      'Kunna förklara varför kväve måste omvandlas innan växter kan använda det.',
      'Kunna förklara vad nedbrytare gör i kretsloppet.',
      'Kunna förklara hur övergödning uppstår.',
      'Kunna ge exempel på hur människan påverkar ett kretslopp.',
    ],
    process: {
      title: 'Kolets väg genom naturen',
      steps: [
        { label: '1. Koldioxid i luften', text: 'Koldioxid finns i atmosfären i liten halt. Den tas upp av växternas klorofyll när de gör fotosyntes.' },
        { label: '2. Växten binder kolet', text: 'Kolet byggs in i socker och vidare i stärkelse, cellulosa och andra ämnen. Växten blir en tillfällig kolsänka.' },
        { label: '3. Djuren får kolet genom födan', text: 'När djur äter växter flyttas kolet in i deras kroppar. En del används som byggmaterial och en del som energikälla.' },
        { label: '4. Cellandning frigör kolet', text: 'I cellandningen bildas koldioxid som lämnar kroppen med utandningsluften. Kolet är tillbaka i luften.' },
        { label: '5. Nedbrytarna sluter kretsen', text: 'Döda växter och djur bryts ned av svampar och bakterier. Även de andas, så kolet frigörs medan mineralämnena stannar i marken.' },
        { label: '6. Kol lagras och frigörs', text: 'En del kol binds i trä, torv och jord under lång tid. Bränns sådant material frigörs kolet igen, och halten koldioxid i luften ökar.' },
      ],
      note: 'Kolet försvinner aldrig, det byter plats. En kolatom kan ha varit i en växt, ett djur och i luften flera gånger.',
    },
    model: {
      title: 'Modell: kolets kretslopp i ord',
      formula: 'fotosyntes binder kol | andning och förbränning frigör kol',
      symbols: [
        { symbol: 'kolsänka', meaning: 'plats som lagrar kol länge, till exempel skog, torv eller hav' },
        { symbol: 'kolkälla', meaning: 'process som frigör kol till luften, till exempel förbränning' },
        { symbol: 'fossilt kol', meaning: 'kol som varit bundet i marken i miljoner år' },
      ],
      note: 'Fossilt kol har varit utanför kretsloppet länge. När det bränns tillförs ny koldioxid till luften, vilket är skillnaden mot att bränna ved som nyligen bundit sitt kol.',
    },
    misconceptions: [
      { myth: 'Koldioxid är bara skadligt.', correction: 'Koldioxid behövs för fotosyntesen och därmed för allt liv. Problemet är att halten ökar snabbt genom förbränning av fossila bränslen.' },
      { myth: 'Nedbrytning gör att materia försvinner.', correction: 'Nedbrytarna omvandlar materialet till koldioxid, vatten och mineralämnen. Atomerna finns kvar och blir byggstenar i nya organismer.' },
      { myth: 'Vattenkretsloppet och kolets kretslopp fungerar på samma sätt.', correction: 'Vatten cirkulerar utan att ändras kemiskt, medan kolet byggs in i organiska ämnen och frigörs genom andning och förbränning.' },
      { myth: 'Allt kol i marken är fossilt.', correction: 'En stor del av kolet i marken är organiskt material som brutits ned under kortare tid. Fossilt kol är undantaget, bundet under miljoner år.' },
    ],

    pitfall: {
      myth: 'Att nedbrytning gör att materia försvinner.',
      correction: 'Materian försvinner inte. Nedbrytarna omvandlar den till koldioxid, vatten och näringsämnen som ingår i kretsloppet igen.',
    },
    inquiry: 'Bygg en kompost i en burk med jord, löv och matrester. Väg innehållet före och efter fyra veckor, mät temperaturen och förklara vad som hänt.',
    assessment: 'Du visar att du kan området när du kan beskriva minst två kretslopp och förklara hur människan påverkar dem.',
  },

  'Hållbar utveckling och människans påverkan på naturen': {
    figures: ['atervinning'],
    intro: [
      'Hållbar utveckling betyder att vi använder naturens resurser så att kommande generationer också kan leva av dem. Människan påverkar naturen genom markanvändning, utsläpp, konsumtion och transporter. I det här kapitlet lär du dig att analysera en miljöfråga med flera perspektiv och föreslå åtgärder som faktiskt påverkar.',
      'Du ska kunna skilja på lokala och globala effekter, förklara vad ekologiskt fotavtryck innebär och resonera om avvägningar mellan nytta och påverkan.',
    ],
    parts: [
      {
        heading: 'Tre dimensioner av hållbarhet',
        paragraphs: [
          'Hållbarhet brukar delas in i ekologisk, social och ekonomisk hållbarhet. Ekologisk hållbarhet handlar om att inte förbruka naturens resurser snabbare än de återskapas. Social hållbarhet handlar om välfärd, rättvisa och hälsa. Ekonomisk hållbarhet handlar om att samhället långsiktigt kan finansiera det som behövs.',
          'De tre dimensionerna hänger ihop. En åtgärd som är billig kortsiktigt kan bli dyr senare om den skadar miljön, och en miljöåtgärd som inte är socialt hållbar kan möta motstånd. Därför behöver beslut väga flera intressen och följas upp över tid.',
          'De tre dimensionerna hänger samman i praktiken. En fabrik som minskar utsläpp men lägger ned jobb utan ersättning är inte socialt hållbar, och en lösning som är billig nu men dyrare i framtiden är inte ekonomiskt hållbar. Hållbar utveckling kräver att alla tre delarna vägs in samtidigt.',
        ],
      },
      {
        heading: 'Människans påverkan',
        paragraphs: [
          'Människan påverkar naturen genom att bygga, odla, avverka, fiska och släppa ut ämnen. Markanvändning kan fragmentera livsmiljöer så att djur inte kan flytta sig. Utsläpp kan ge övergödning, försurning och klimatpåverkan. Konsumtion kräver resurser och energi, ofta långt från platsen där varan används.',
          'Effekterna syns på olika skalor. En grävd damm påverkar lokalt, medan koldioxidutsläpp påverkar globalt. Att förstå skalan är viktigt för att välja rätt åtgärd: en lokal åtgärd löser inte ett globalt problem ensam, men många lokala åtgärder kan tillsammans göra skillnad.',
          'Människan påverkar naturen genom markanvändning, utsläpp, resursuttag och införsel av arter. Effekterna syns som minskad mångfald, övergödning, klimatförändring och utarmning av jord. Samtidigt finns positiva trender där utsläpp minskat och arter återhämtat sig efter skydd.',
        ],
      },
      {
        heading: 'Att arbeta med hållbarhet',
        paragraphs: [
          'Ett systematiskt arbete börjar med att mäta problemet, sätta ett mål och välja åtgärder. Sedan följer man upp om målet nåddes. Inom biologin kan det handla om att bevara livsmiljöer, minska utsläpp eller restaurera våtmarker som lagrar kol och vatten.',
          'Varje individ kan bidra genom att minska matsvinn, sortera avfall, välja hållbara transporter och undvika onödiga kemikalier. Men individuella val räcker inte ensamma: politiska beslut, teknikutveckling och företagens ansvar behövs också. Hållbarhet är därför både en personlig och en samhällelig fråga.',
          'Hållbarhetsarbete sker på flera nivåer samtidigt: internationella avtal, nationella lagar, kommunala beslut och individuella val. Individuella val har störst effekt när de kombineras med förändrade system, som bättre kollektivtrafik eller krav på produkter. Därför behövs både kunskap och samarbete.',
        ],
      },
    ],
    concepts: [
      { term: 'hållbar utveckling', text: 'Att använda resurser så att behoven kan tillgodoses nu utan att kommande generationers möjligheter minskar.' },
      { term: 'ekologiskt fotavtryck', text: 'Ett mått på hur mycket mark, vatten och energi en persons eller ett lands konsumtion kräver.' },
      { term: 'resurshushållning', text: 'Att använda naturens resurser sparsamt, återanvända och återvinna så att de räcker längre.' },
      { term: 'miljöpåverkan', text: 'Den effekt mänsklig aktivitet har på luft, vatten, mark och levande organismer.' },
      { term: 'ekosystemtjänst', text: 'En nytta människan får av naturen, till exempel rent vatten, pollinering och kolinlagring.' },
    ],
    example: {
      title: 'Genomfört exempel: analysera skolans matsvinn',
      steps: [
        { label: '1. Mät', text: 'Väg matsvinnet i skolans matsal under en vecka.' },
        { label: '2. Orsaker', text: 'Undersök om svinnet kommer från servering, tallrikar eller köket.' },
        { label: '3. Åtgärder', text: 'Föreslå mindre portioner, bättre information eller ändrad meny.' },
        { label: '4. Mät igen', text: 'Väg svinnet efter två veckor och jämför med utgångsvärdet.' },
        { label: '5. Bedöm', text: 'Förklara vilken effekt åtgärden hade och vilka andra vinster den gav, till exempel lägre kostnad.' },
      ],
    },
    connections: [
      'Hållbarhet bygger på kunskaperna om ekosystem, kretslopp och mångfald: utan dem går det inte att bedöma vad en åtgärd gör.',
      'Kapitlet hänger också ihop med samhällskunskap och geografi, där resursfördelning, lagar och globala samband behandlas.',
    ],
    summary: [
      'Hållbar utveckling omfattar ekologisk, social och ekonomisk hållbarhet. Människan påverkar naturen genom markanvändning, utsläpp och konsumtion, och effekterna syns på olika skalor.',
      'Hållbarhetsarbete kräver mätbara mål, åtgärder och uppföljning, och både individer och samhälle behöver bidra.',
    ],
    exam: [
      'Kunna förklara de tre dimensionerna av hållbarhet.',
      'Kunna ge exempel på hur människan påverkar naturen lokalt och globalt.',
      'Kunna förklara vad ekologiskt fotavtryck innebär.',
      'Kunna ge exempel på ekosystemtjänster.',
      'Kunna föreslå en åtgärd och beskriva hur den följs upp.',
      'Kunna resonera om varför individuella val inte räcker ensamma.',
    ],
    process: {
      title: 'Från resurs till hållbar lösning',
      steps: [
        { label: '1. Behovet identifieras', text: 'En verksamhet behöver energi, material eller mark. Första steget är att beskriva behovet och hur stort det faktiskt är.' },
        { label: '2. Påverkan kartläggs', text: 'Utsläpp, resursanvändning och effekter på ekosystem inventeras. Det gör det möjligt att jämföra alternativ på samma grunder.' },
        { label: '3. Alternativ prövas', text: 'Minska behovet, byta teknik eller återanvända material. Ofta ger den första åtgärden, att använda mindre, störst effekt.' },
        { label: '4. Beslut fattas', text: 'Alternativen vägs mot kostnad, nytta och sociala konsekvenser. Hållbarhet kräver att alla tre delarna beaktas samtidigt.' },
        { label: '5. Åtgärden genomförs', text: 'Teknik, regler och beteenden ändras. Utan stöd i vardagen får även en bra åtgärd liten effekt.' },
        { label: '6. Resultatet följs upp', text: 'Mätningar visar om utsläppen minskade och om något oväntat inträffade. Uppföljningen är en del av arbetet, inte slutet på det.' },
      ],
      note: 'Hållbar utveckling vilar på tre ben: ekologisk, social och ekonomisk hållbarhet. En lösning som bara klarar ett av dem håller inte i längden.',
    },
    model: {
      title: 'Modell: tre dimensioner av hållbarhet',
      formula: 'ekologisk + social + ekonomisk hållbarhet',
      symbols: [
        { symbol: 'ekologisk', meaning: 'naturens system och resurser bevaras över tid' },
        { symbol: 'social', meaning: 'människor har drägliga villkor, hälsa och rättigheter' },
        { symbol: 'ekonomisk', meaning: 'verksamheten är långsiktigt bärkraftig' },
        { symbol: 'ekologiskt fotavtryck', meaning: 'den yta som behövs för att producera det vi förbrukar' },
      ],
      note: 'Ett ekologiskt fotavtryck större än jordens tillgång betyder att resurser förbrukas snabbare än de återbildas.',
    },
    misconceptions: [
      { myth: 'Hållbarhet handlar bara om miljö.', correction: 'Hållbarhet omfattar ekologiska, sociala och ekonomiska villkor. En lösning som försämrar människors livsvillkor är inte hållbar.' },
      { myth: 'Teknikutveckling löser miljöproblemen utan att vi ändrar beteende.', correction: 'Teknik kan minska påverkan per produkt, men om användningen ökar kan den totala påverkan ändå växa. Både teknik och beteende behövs.' },
      { myth: 'Att sortera avfall är det viktigaste en individ kan göra.', correction: 'Sortering är viktigt, men att använda mindre, reparera och välja hållbara alternativ ger oftast större effekt eftersom ingen ny tillverkning behövs.' },
      { myth: 'Miljöproblem är alltid lokala.', correction: 'Utsläpp sprids med luft och vatten över ländergränser. Klimatpåverkan och övergödning är exempel på problem som kräver samarbete mellan länder.' },
    ],

    pitfall: {
      myth: 'Att hållbarhet bara handlar om att sopsortera och att miljöfrågor alltid har enkla lösningar.',
      correction: 'Hållbarhet omfattar ekologi, sociala frågor och ekonomi, och lösningar kräver ofta avvägningar mellan olika intressen.',
    },
    inquiry: 'Välj en vara du använder ofta. Undersök var den tillverkas, vilka material den innehåller och vad som händer när den slängs. Föreslå två åtgärder som minskar påverkan.',
    assessment: 'Du visar att du kan området när du kan analysera en miljöfråga ur flera perspektiv, föreslå åtgärder och förklara hur de kan följas upp.',
  },
};
