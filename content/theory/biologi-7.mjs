// Teorikapitel för biologi i årskurs 7.

export const biologi7 = {
  'Ekologi: populationer och begränsande faktorer': {
    figures: ['population-tillvaxt'],
    intro: [
      'Ekologi handlar om samspelet mellan organismer och deras miljö. En population är alla individer av samma art inom ett område. Hur stor en population kan bli beror på födotillgång, konkurrens, predation, sjukdomar och miljöfaktorer.',
      'I det här kapitlet lär du dig analysera populationer och förklara varför tillväxten bromsas innan den blir obegränsad.',
    ],
    parts: [
      {
        heading: 'Populationens storlek',
        paragraphs: [
          'En population förändras genom födslar, dödsfall, immigration och emigration. Födelsetal och dödstal per individ ger en tillväxthastighet. När resurserna är rikliga växer populationen snabbt, men ökningen avtar när konkurrensen ökar.',
          'Populationer mäts ofta genom stickprov, där man fångar, märker och återfångar individer. Metoden bygger på att andelen märkta i det andra urvalet speglar andelen märkta i populationen. Resultatet är en uppskattning med osäkerhet.',
          'Storleken på en population påverkas av hur många individer som föds och dör, men också av in- och utvandring. I ett öppet landskap kan immigration rädda en liten population som annars skulle dö ut, medan en barriär som en motorväg kan göra att gruppen isoleras. Därför räcker det inte att räkna födslar och dödsfall när man bedömer om en population är livskraftig; även rörligheten mellan områden måste vägas in.',
        ],
      },
      {
        heading: 'Begränsande faktorer',
        paragraphs: [
          'Begränsande faktorer hindrar en population från att växa obegränsat. Det kan vara tillgång på föda, boendeplatser, ljus, vatten eller näringsämnen. Även predation och sjukdomar begränsar, och ibland är vinterkyla eller torka den avgörande faktorn.',
          'En faktor kan vara tätberoende, som konkurrens och smitta, eftersom effekten ökar med populationens täthet. Andra faktorer är tätberoende oberoende, som en köldknäpp, och slår lika hårt oavsett antal individer. Att skilja på dem är centralt i ekologisk analys.',
          'En begränsande faktor kan vara tät beroende, som föda och boendeplatser, eller oberoende av hur tätt individerna lever, som torka och extrem kyla. De täthetsberoende faktorerna gör att tillväxten bromsas kraftigare ju fler individer det finns, medan en sträng vinter slår oberoende av populationens storlek. Virvel av faktorer gör att två områden med samma areal kan bära helt olika många djur beroende på födotillgång och predation.',
        ],
      },
      {
        heading: 'Bärkraft och svängningar',
        paragraphs: [
          'Bärkraft är det största antal individer som ett område kan försörja på lång sikt. När populationen närmar sig bärkraften planar tillväxten ut, och antalet varierar oftast kring en nivå i stället för att vara konstant.',
          'Rovdjur och bytesdjur kan ge cykliska svängningar, eftersom många bytesdjur ger fler rovdjur, som sedan minskar bytespopulationen. Sådana samband är känsliga för störningar, och mänsklig påverkan kan förstärka svängningarna.',
          'Populationer svänger ofta kring bärkraften i stället för att ligga still på den. Efter en mild vinter kan antalet öka snabbt, vilket leder till födobrist och ökad predation, och sedan till en kraftig nedgång. Sådana cykler syns tydligt hos lämlar och sorkar, men också i enklare system som alger i en sjö. Svängningarna är ett tecken på att regleringen sker med fördröjning.',
        ],
      },
    ],
    concepts: [
      { term: 'population', text: 'Alla individer av samma art som lever inom ett avgränsat område.' },
      { term: 'begränsande faktor', text: 'En faktor som hindrar en population från att växa obegränsat.' },
      { term: 'bärkraft', text: 'Det största antal individer som ett område kan försörja på lång sikt.' },
      { term: 'täthet', text: 'Antalet individer per yta eller volym i ett område.' },
      { term: 'immigration', text: 'När individer flyttar in i en population från ett annat område.' },
    ],
    example: {
      title: 'Genomfört exempel: uppskatta en population',
      steps: [
        { label: '1. Fånga', text: 'Fånga och märk 40 sniglar i ett område.' },
        { label: '2. Släpp', text: 'Släpp tillbaka dem och låt dem sprida sig.' },
        { label: '3. Återfånga', text: 'Fånga 50 sniglar och räkna hur många som är märkta, till exempel 8.' },
        { label: '4. Beräkna', text: 'Populationen uppskattas till 40 · 50 / 8 = 250 individer.' },
        { label: '5. Bedöm', text: 'Uppskattningen har osäkerhet och kräver att märkta djur blandar sig jämnt.' },
      ],
    },
    connections: [
      'Populationskunskap behövs för att förstå överfiske, jakt och bevarande av hotade arter.',
      'Kapitlet förbereder arbetet med ekosystemens energiflöde och mångfald.',
    ],
    summary: [
      'En population förändras genom födslar, dödsfall och migration, och tillväxten bromsas av begränsande faktorer. Bärkraften anger hur många individer ett område kan försörja.',
      'Täthetsberoende faktorer som konkurrens och smitta påverkar starkare vid hög täthet, medan andra faktorer slår oberoende av antal.',
    ],
    exam: [
      'Kunna förklara vad en population är.',
      'Kunna beskriva hur populationer uppskattas med märkning och återfångst.',
      'Kunna ge fyra exempel på begränsande faktorer.',
      'Kunna skilja på täthetsberoende och täthetsoberoende faktorer.',
      'Kunna förklara vad bärkraft innebär.',
      'Kunna resonera om varför rovdjur och bytesdjur svänger i cykler.',
    ],
    process: {
      title: 'Uppskatta en population med fångst och återfångst',
      steps: [
        { label: '1. Fånga och märka', text: 'Fånga ett antal individer, märk dem tydligt och släpp tillbaka dem på samma plats. Antalet märkta kallas M och ska vara tillräckligt stort för att ge en stabil uppskattning.' },
        { label: '2. Låt populationen blanda sig', text: 'Vänta tillräckligt länge innan nästa fångst så att de märkta individerna hinner sprida sig. Blandas de inte jämnt blir uppskattningen för låg eller för hög.' },
        { label: '3. Fånga igen', text: 'Gör en ny fångst med samma metod och räkna både det totala antalet i fångsten och hur många av dem som är märkta. Andelen märkta i fångsten antas spegla andelen i hela populationen.' },
        { label: '4. Ställ upp sambandet', text: 'Antalet märkta delat med populationens storlek ska vara lika med andelen märkta i den andra fångsten. Det ger formeln N = M · C / R, där C är den andra fångstens storlek och R antalet återfångade märkta.' },
        { label: '5. Beräkna och avrunda', text: 'Sätt in värdena och räkna ut N. Fångas 40 märkta, 60 totalt i andra fångsten varav 8 märkta, blir N = 40 · 60 / 8 = 300 individer.' },
        { label: '6. Bedöm osäkerheten', text: 'Upprepa försöket och jämför resultaten. Spridningen visar hur säker uppskattningen är, och metoden förutsätter att märkningen inte påverkar överlevnad eller rörlighet.' },
      ],
      note: 'Metoden ger en uppskattning, aldrig ett exakt antal. Den fungerar bäst för djur som rör sig inom ett begränsat område och för populationer som inte påverkas av infångandet.',
    },
    model: {
      title: 'Modell: fångst och återfångst',
      formula: 'N = M · C / R',
      symbols: [
        { symbol: 'N', meaning: 'uppskattat antal individer i populationen' },
        { symbol: 'M', meaning: 'antal individer som märktes i första fångsten' },
        { symbol: 'C', meaning: 'totalt antal individer i andra fångsten' },
        { symbol: 'R', meaning: 'antal märkta individer som återfångades' },
      ],
      note: 'Formeln bygger på antagandet att märkta och omärkta individer fångas med samma sannolikhet. Är märkta djur lättare att fånga blir uppskattningen för låg.',
    },
    misconceptions: [
      { myth: 'Fångst och återfångst ger det exakta antalet djur.', correction: 'Metoden ger en statistisk uppskattning med osäkerhet. Upprepade försök kan ge något olika värden, och resultatet anges därför som ett ungefärligt antal.' },
      { myth: 'En population växer så länge det finns föda.', correction: 'Tillväxten bromsas också av predation, sjukdomar, boendeplatser och väder. Flera begränsande faktorer verkar samtidigt, och den som är knappast styr tillväxten.' },
      { myth: 'Bärkraft är ett fast tal som gäller för all framtid.', correction: 'Bärkraften ändras när miljön förändras, till exempel genom torka, ny predation eller mänsklig markanvändning. Därför varierar den mellan år.' },
      { myth: 'En liten population är alltid livskraftig.', correction: 'Små populationer är känsliga för slump, inavel och sjukdomar. Under en viss storlek ökar risken att populationen dör ut även om miljön är oförändrad.' },
    ],

    pitfall: {
      myth: 'Att populationer alltid växer så länge det finns föda och att alla begränsande faktorer beror på antalet individer.',
      correction: 'Tillväxten bromsas av flera faktorer, och vissa, som väder och katastrofer, verkar oberoende av populationens storlek.',
    },
    inquiry: 'Uppskatta en population med märkning och återfångst i en simulerad modell. Diskutera vilka felkällor som påverkar resultatet.',
    assessment: 'Du visar att du kan området när du kan förklara populationsförändringar och analysera begränsande faktorer.',
  },

  'Ekosystemets energiflöde och näringsvävar': {
    figures: ['naringsvav'],
    intro: [
      'Energi flödar genom ekosystemet i en riktning: från solen via producenter till konsumenter och vidare till nedbrytare. Vid varje överföring förloras energi som värme, vilket begränsar näringskedjornas längd.',
      'I det här kapitlet lär du dig kvantifiera energiförluster, tolka näringsvävar och förklara varför biomassan minskar uppåt i kedjan.',
    ],
    parts: [
      {
        heading: 'Producenter och konsumenter',
        paragraphs: [
          'Producenter, som växter och alger, omvandlar solenergi till kemisk energi genom fotosyntes. Primärkonsumenter äter producenter, sekundärkonsumenter äter primärkonsumenter och så vidare. Nedbrytare tar hand om dött material och återför näringsämnen.',
          'Energins flöden genom ekosystemet börjar med solen och fortsätter genom producenter, konsumenter och nedbrytare. Bara en liten del av solenergin binds i växten, och bara en del av växtens energi blir till biomassa hos växtätaren. Resten används i cellandning och lämnar systemet som värme. Därför minskar tillgänglig energi för varje nivå.',
          'Producenterna är ekosystemets enda väg in för ny energi, eftersom fotosyntesen omvandlar ljus till kemisk energi i socker. Konsumenterna är beroende av den energin och kan delas in i växtätare, rovdjur och allätare. Nedbrytarna står vid sidan av kedjan men är avgörande, eftersom de frigör kväve och fosfor som producenterna behöver. Utan nedbrytning skulle näringsämnena låsas in i döda rester.',
        ],
      },
      {
        heading: 'Näringsväv och nyckelarter',
        paragraphs: [
          'I naturen är näringskedjorna sällan enkla linjer utan bildar näringsvävar, där arter har flera födokällor. En art kan vara både växtätare och rovdjur beroende på ålder och tillgång. Näringsvävar visar hur förändringar fortplantar sig.',
          'En nyckelart har ovanligt stor påverkan i förhållande till sin biomassa. Om en nyckelart försvinner kan hela ekosystemet förändras. Ett klassiskt exempel är sjöstjärnan som håller musselpopulationen i schack i tidvattenzonen.',
          'En näringsväv är mer realistisk än en kedja, eftersom de flesta arter äter flera olika saker och själva blir ätna av flera. En nyckelart påverkar väven mer än sin biomassa antyder; när vargen återinfördes i Yellowstone minskade betestrycket på unga träd, vilket i sin tur påverkade fåglar och bävrar. Sådana kedjor av indirekta effekter kallas trofiska kaskader.',
        ],
      },
      {
        heading: 'Biomassa och energipyramider',
        paragraphs: [
          'En energipyramid visar hur mycket energi som finns på varje trofisk nivå. Den är alltid bredast vid basen och smalnar av uppåt. En biomassapyramid kan ibland vara omvänd i hav, eftersom plankton förökar sig snabbt och konsumeras snabbt.',
          'Att förstå energiförlusterna förklarar varför det krävs stora arealer för att producera kött och varför jordbrukets effektivitet är viktig. Ju lägre i näringskedjan vi äter, desto mer av solenergin kan komma till nytta.',
          'Biomassa mäts som torrvikt per yta och visar hur mycket levande material som finns på varje nivå. I skog och på land minskar biomassan uppåt, men i havet kan den vara större hos konsumenterna än hos producenterna, eftersom plankton förökar sig snabbt och omsätts fort. Energin däremot minskar alltid uppåt, och därför är energipyramiden det säkraste måttet på hur många nivåer en näringsväv kan bära.',
        ],
      },
    ],
    concepts: [
      { term: 'producent', text: 'En organism som bildar sin näring genom fotosyntes, till exempel en växt.' },
      { term: 'primärkonsument', text: 'En växtätare som äter producenter och är först i konsumentledet.' },
      { term: 'näringsväv', text: 'Ett nätverk av näringskedjor som visar vilka arter som äter vilka.' },
      { term: 'nyckelart', text: 'En art med ovanligt stor påverkan på ekosystemet i förhållande till sin biomassa.' },
      { term: 'trofisk nivå', text: 'En nivå i näringskedjan, som producenter, primärkonsumenter och rovdjur.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna energiförlust',
      steps: [
        { label: '1. Utgå från solen', text: 'En växt fångar 1 procent av 100 000 J solljus, alltså 1 000 J.' },
        { label: '2. Växtätare', text: 'En växtätare får i sig 10 procent, alltså 100 J.' },
        { label: '3. Rovdjur', text: 'Ett rovdjur får 10 J och en toppkonsument 1 J.' },
        { label: '4. Tolka', text: 'Varje nivå ger ungefär en tiondel av föregående energi.' },
        { label: '5. Slutsats', text: 'Därför kan bara ett fåtal nivåer försörjas i en näringskedja.' },
      ],
    },
    connections: [
      'Energiflödet förklarar biomassor, fiskekvoter och varför toppredatorer är få.',
      'Kapitlet knyter ihop fotosyntes, cellandning och ekologi.',
    ],
    summary: [
      'Energi flödar från solen genom producenter och konsumenter, och en stor del förloras som värme vid varje steg. Därför är näringskedjorna korta.',
      'Näringsvävar visar hur arter är sammankopplade, och nyckelarter har stor betydelse för ekosystemets stabilitet.',
    ],
    exam: [
      'Kunna förklara varför energi förloras i varje trofisk nivå.',
      'Kunna beräkna energimängder i en näringskedja med tio procents överföring.',
      'Kunna förklara skillnaden mellan näringskedja och näringsväv.',
      'Kunna förklara vad en nyckelart är och ge ett exempel.',
      'Kunna tolka en energipyramid.',
      'Kunna resonera om varför det krävs mer areal för animalisk produktion.',
    ],
    process: {
      title: 'Följ energin genom en näringsväv',
      steps: [
        { label: '1. Börja med producenterna', text: 'Identifiera vilka organismer som fotosyntetiserar i ekosystemet. All energi i näringsväven kommer från dem, eftersom de omvandlar ljusenergi till kemisk energi i socker.' },
        { label: '2. Sätt ut primärkonsumenterna', text: 'Hitta vilka djur som äter producenterna, till exempel insekter på blad eller betande däggdjur. De kallas primärkonsumenter och står på näringsvävens andra nivå.' },
        { label: '3. Lägg till rovdjuren', text: 'Bestäm vilka som äter primärkonsumenterna och vilka som i sin tur äter dem. Varje sådant steg är en trofinivå, och en art kan förekomma på flera nivåer om den äter både växter och djur.' },
        { label: '4. Koppla in nedbrytarna', text: 'Lägg till svampar, bakterier och djur som bryter ned döda rester. De står utanför kedjan men återför näringsämnen till marken, där producenterna kan ta upp dem igen.' },
        { label: '5. Rita pilarna', text: 'Rita pilar som visar energins väg, från den som blir äten till den som äter. Pilarna anger aldrig "äter" utan "energi går till", vilket är avgörande för att figuren ska bli rätt.' },
        { label: '6. Beräkna energiförlusten', text: 'Jämför energin mellan nivåerna och konstatera att bara ungefär tio procent förs vidare. Resten används i cellandningen och lämnar systemet som värme.' },
      ],
      note: 'En energipyramid blir alltid smalare uppåt, eftersom energi försvinner som värme i varje steg. Därför kan en näringsväv bara bära ett fåtal rovdjursnivåer.',
    },
    model: {
      title: 'Modell: trofinivåer och energiflöde',
      formula: 'nivå 1 producenter → nivå 2 växtätare → nivå 3 rovdjur',
      symbols: [
        { symbol: 'producent', meaning: 'organism som bildar sin egen näring genom fotosyntes' },
        { symbol: 'konsument', meaning: 'organism som får energi genom att äta andra organismer' },
        { symbol: 'nedbrytare', meaning: 'organism som bryter ned döda rester och frigör näringsämnen' },
        { symbol: 'energiförlust', meaning: 'energi som lämnar näringsväven som värme vid cellandningen' },
      ],
      note: 'Biomassa är den totala massan levande material på en nivå. Energipyramiden visar energin och är alltid smalare uppåt, medan biomassapyramiden kan vara omvänd i havet eftersom plankton förökar sig snabbt.',
    },
    misconceptions: [
      { myth: 'Rovdjur är skadliga och bör tas bort.', correction: 'Rovdjur håller bytespopulationer i schack och motverkar överbetning och sjukdomsspridning. Utan dem kan hela näringsväven rubbas.' },
      { myth: 'En näringskedja slutar hos det största rovdjuret.', correction: 'Kedjan fortsätter med nedbrytarna, som återför näringsämnen till producenterna. Kretsloppet sluts alltså och är inte en rak linje.' },
      { myth: 'All energi som en växtätare äter blir till biomassa.', correction: 'En stor del används i cellandningen och lämnar kroppen som värme, urin och avföring. Bara omkring en tiondel blir ny biomassa.' },
      { myth: 'En art som äter växter är alltid en primärkonsument.', correction: 'En allätare kan äta både växter och djur och tillhör då flera trofinivåer. Placeringen beror på vad den faktiskt äter i näringsväven.' },
    ],

    pitfall: {
      myth: 'Att rovdjur får all energi som deras byte innehåller och att biomassapyramider alltid är bredast vid basen.',
      correction: 'Bara en liten del av bytets energi blir ny biomassa. I havet kan biomassapyramiden vara omvänd eftersom plankton omsätts snabbt.',
    },
    inquiry: 'Bygg en näringsväv för en svensk skog och markera vad som händer om en nyckelart försvinner. Förklara kedjeeffekterna.',
    assessment: 'Du visar att du kan området när du kan förklara energiförluster och analysera näringsvävar och nyckelarter.',
  },

  'Biologisk mångfald och ekosystemtjänster': {
    figures: ['biologisk-mangfald'],
    intro: [
      'Biologisk mångfald omfattar variationen inom arter, mellan arter och mellan ekosystem. Mångfald ger ekosystemen motståndskraft och människan tjänster som pollinering, vattenrening och mat.',
      'I det här kapitlet lär du dig varför mångfald minskar, vad ekosystemtjänster är och hur skydd av naturen kan utformas.',
    ],
    parts: [
      {
        heading: 'Nivåer av mångfald',
        paragraphs: [
          'Genetisk variation inom en art gör att populationen kan anpassa sig till förändringar. Artrikedom är antalet arter i ett område, och ekosystemmångfald är variationen mellan olika livsmiljöer. Alla tre nivåerna behövs för resilienta ekosystem.',
          'Många arter har små populationer och är känsliga för störningar. När en art försvinner kan andra arter som är beroende av den påverkas, och ekosystemets funktion kan försvagas. Därför är rödlistning och övervakning viktiga verktyg.',
          'Mångfalden kan mätas på flera skalor: i en kvadratmeter gräsmatta, i en hel skog eller i ett land. En stor artrikedom på landskapsnivå kan dölja att varje enskilt område är fattigt, om arterna finns på olika platser. Därför kombineras ofta lokal och regional mätning, och särskilt värdefulla områden med många specialiserade arter pekas ut som nyckelbiotoper.',
        ],
      },
      {
        heading: 'Hot och orsaker',
        paragraphs: [
          'De största hoten mot mångfald är förlust av livsmiljöer, klimatförändringar, överexploatering, föroreningar och invasiva arter. Habitatförlust genom avskogning och utbyggnad är den enskilt största orsaken i många regioner.',
          'Invasiva arter kan konkurrera ut inhemska arter eftersom de ofta saknar naturliga fiender. Föroreningar och övergödning förändrar livsvillkoren, och klimatförändringar flyttar livsmiljöer snabbare än många arter hinner anpassa sig till.',
          'De största hoten mot mångfalden är förlust av livsmiljöer, föroreningar, klimatförändringar, överexploatering och invasiva arter. Ofta samverkar hoten: en art som redan är trängd av habitatförlust klarar inte heller en torr sommar eller en ny konkurrent. Därför är skydd av sammanhängande områden viktigare än att skydda enstaka små fläckar, eftersom fragmentering gör populationerna känsligare.',
        ],
      },
      {
        heading: 'Ekosystemtjänster och skydd',
        paragraphs: [
          'Ekosystemtjänster delas ofta in i försörjande, reglerande, stödjande och kulturella tjänster. Mat, virke och färskvatten är försörjande; klimatreglering, pollinering och vattenrening är reglerande. Rekreation och naturupplevelser är kulturella.',
          'Skydd kan ske genom nationalparker, naturreservat och restaurering av skadade miljöer. Även vardagliga åtgärder som att bevara träd, anlägga ängar och minska bekämpningsmedel bidrar. Att skydda mångfald är både ett etiskt och ett praktiskt åtagande.',
          'Ekosystemtjänster delas ofta in i försörjande, reglerande, kulturella och stödjande tjänster. Mat och virke är försörjande, medan pollinering och vattenrening är reglerande, och rekreation och naturupplevelser är kulturella. Skydd kan ske genom nationalparker, reservat och genom att vardagslandskapet brukas varsamt. Ofta är det billigare att bevara en fungerande natur än att ersätta tjänsten med teknik i efterhand.',
        ],
      },
    ],
    concepts: [
      { term: 'biologisk mångfald', text: 'Variationen inom arter, mellan arter och mellan ekosystem.' },
      { term: 'artrikedom', text: 'Antalet arter som lever i ett visst område.' },
      { term: 'ekosystemtjänst', text: 'En nytta som naturen ger människan, som pollinering eller vattenrening.' },
      { term: 'invasiv art', text: 'En art som sprids till ett nytt område och skadar inhemska arter.' },
      { term: 'rödlistning', text: 'En bedömning av hur stor risken är att en art dör ut.' },
    ],
    example: {
      title: 'Genomfört exempel: kartlägg ekosystemtjänster',
      steps: [
        { label: '1. Välj område', text: 'Välj en park eller skogsdunge nära skolan.' },
        { label: '2. Inventera', text: 'Anteckna arter, träd och vatten.' },
        { label: '3. Koppla tjänster', text: 'Identifiera pollinering, skugga, vattenupptag och rekreation.' },
        { label: '4. Bedöm hot', text: 'Diskutera vad som skulle hända om området byggdes ut.' },
        { label: '5. Föreslå', text: 'Föreslå åtgärder som bevarar de viktigaste tjänsterna.' },
      ],
    },
    connections: [
      'Mångfald knyter ihop ekologi, genetik och samhällsekonomi genom ekosystemtjänster.',
      'Kapitlet förbereder arbetet med hållbar utveckling och miljöpolitik.',
    ],
    summary: [
      'Biologisk mångfald finns på genetisk, art- och ekosystemnivå och ger ekosystemen motståndskraft. Hoten är framför allt habitatförlust, klimatförändringar och invasiva arter.',
      'Ekosystemtjänster är naturens nytta för människan, och skydd sker genom reservat, restaurering och vardagliga åtgärder.',
    ],
    exam: [
      'Kunna förklara de tre nivåerna av biologisk mångfald.',
      'Kunna ge fem hot mot biologisk mångfald.',
      'Kunna förklara varför genetisk variation är viktig.',
      'Kunna ge exempel på fyra ekosystemtjänster.',
      'Kunna förklara vad en invasiv art är och varför den är ett problem.',
      'Kunna föreslå åtgärder som bevarar mångfald lokalt.',
    ],
    process: {
      title: 'Bedöm mångfalden i ett område',
      steps: [
        { label: '1. Avgränsa området', text: 'Bestäm vilket område som ska undersökas och hur stort det är. En tydlig avgränsning behövs för att resultatet ska kunna jämföras med andra områden.' },
        { label: '2. Välj provytor', text: 'Lägg ut flera rutor, till exempel en kvadratmeter stora, så att de representerar olika delar av området. Slumpmässigt valda rutor ger ett mindre snedvridet resultat än att välja där det ser artrikt ut.' },
        { label: '3. Räkna arterna', text: 'Bestäm vilka arter som finns i varje ruta och hur många individer varje art har. Arter som är svåra att bestämma i fält kan fotograferas och bestämmas senare.' },
        { label: '4. Beräkna artrikedom', text: 'Räkna antalet olika arter i hela området och jämför med antalet i varje ruta. Hög artrikedom i alla rutor tyder på en jämn och rik miljö.' },
        { label: '5. Bedöm jämnheten', text: 'Undersök om en art dominerar kraftigt eller om arterna är ungefär lika vanliga. Två områden med samma antal arter kan skilja sig mycket i hur jämnt fördelade de är.' },
        { label: '6. Jämför över tid', text: 'Upprepa inventeringen nästa år och jämför resultaten. Förändringar i artantal eller dominans kan visa att miljön påverkas, till exempel av igenväxning eller gödsling.' },
      ],
      note: 'Mångfald mäts ofta med artrikedom och jämnhet tillsammans. Ett område med många arter men en art som dominerar totalt har lägre effektiv mångfald än ett område där arterna är jämnt fördelade.',
    },
    model: {
      title: 'Modell: mångfaldens nivåer och mått',
      formula: 'mångfald = artrikedom + jämnhet + genetisk variation',
      symbols: [
        { symbol: 'artrikedom', meaning: 'antalet olika arter i ett område' },
        { symbol: 'jämnhet', meaning: 'hur jämnt individerna fördelas mellan arterna' },
        { symbol: 'genetisk variation', meaning: 'skillnader i arvsanlag inom en art' },
        { symbol: 'ekosystemtjänst', meaning: 'nytta som naturen ger människan, som pollinering och vattenrening' },
      ],
      note: 'Pollinering, vattenrening och kolinlagring är ekosystemtjänster som beror på mångfalden. Förloras pollinerande insekter drabbas både vilda växter och jordbrukets skördar.',
    },
    misconceptions: [
      { myth: 'Mångfald handlar bara om antalet arter.', correction: 'Även genetisk variation och variationen mellan ekosystem räknas. En art med stor genetisk variation klarar sjukdomar bättre än en enhetlig population.' },
      { myth: 'En art som är vanlig behöver inget skydd.', correction: 'Vanliga arter kan minska snabbt om deras livsmiljö förändras. Övervakning av vanliga arter är ett tidigt varningssystem för miljöförändringar.' },
      { myth: 'Ekosystemtjänster är gratis och påverkas inte av människan.', correction: 'De är gratis i den meningen att ingen betalar per liter renat vatten, men de kan förloras när ekosystem skadas. Då måste tjänsten ersättas med teknik, vilket kostar.' },
      { myth: 'Inplanterade arter ökar alltid mångfalden.', correction: 'Främmande invasiva arter kan konkurrera ut inhemska arter och minska mångfalden. Effekten beror på arten och på ekosystemet den hamnar i.' },
    ],

    pitfall: {
      myth: 'Att mångfald bara handlar om antalet arter och att ekosystemtjänster är gratis och oändliga.',
      correction: 'Även genetisk variation och ekosystemens variation räknas, och tjänsterna försvagas när naturen skadas.',
    },
    inquiry: 'Inventera arter i två miljöer nära skolan och jämför artrikedom. Föreslå en åtgärd som skulle öka mångfalden i den artfattigare miljön.',
    assessment: 'Du visar att du kan området när du kan förklara mångfaldens nivåer, hoten och ekosystemtjänsternas betydelse.',
  },

  'Celler, vävnader och organsystem – fördjupning': {
    figures: ['organsystem'],
    intro: [
      'Cellens uppbyggnad avgör vad den kan göra. Specialiserade celler samarbetar i vävnader och organ, och organen styrs av signaler från nerver och hormoner. I det här kapitlet fördjupar du dig i hur celler differentieras och hur organen håller kroppen i balans.',
      'Du ska också kunna förklara vad som händer när celler delar sig okontrollerat och varför stamceller är intressanta i medicin.',
    ],
    parts: [
      {
        heading: 'Från stamcell till specialiserad cell',
        paragraphs: [
          'Alla celler i kroppen har samma arvsmassa, men olika gener är aktiva i olika celler. Det kallas genreglering och förklarar varför en muskelcell blir muskelcell och inte hudcell. Differentieringen sker under fosterutvecklingen och pågår delvis hela livet.',
          'Stamceller kan dela sig och bilda flera celltyper. De finns i embryo och i vuxen vävnad, till exempel i benmärgen. Forskning försöker använda stamceller för att reparera skadad vävnad, men metoden väcker etiska frågor.',
          'Specialiseringen sker genom att olika gener slås på och av, inte genom att arvsmassan ändras. Alla celler i kroppen har i princip samma DNA, men en muskelcell använder andra gener än en nervcell. Det förklarar varför en cell kan behålla hela arvsmassan och ändå bli specialiserad, och varför forskning på stamceller kan användas för att ersätta skadad vävnad.',
        ],
      },
      {
        heading: 'Vävnader och organ',
        paragraphs: [
          'Epitel täcker ytor och skyddar, muskelvävnad drar sig samman, nervvävnad leder signaler och bindväv stödjer och fyller ut. I ett organ samverkar flera vävnader, som i magsäcken där epitel, muskel och nervvävnad arbetar tillsammans.',
          'Organens funktion beror på formen. Lungans tunna väggar möjliggör diffusion, tarmens veck ökar ytan och njurens tubuli möjliggör återupptagning. Struktur och funktion hänger alltså ihop på alla nivåer.',
          'Kroppen har fyra huvudtyper av vävnad: epitel, bindväv, muskelvävnad och nervvävnad. Epitel täcker ytor och skyddar, bindväv håller samman och stödjer, muskelvävnad drar ihop sig och nervvävnad leder signaler. De flesta organ innehåller flera av typerna, och organets funktion beror på hur de samverkar. Ett sår läker till exempel genom att bindväv, epitel och immunceller arbetar tillsammans.',
        ],
      },
      {
        heading: 'Reglering och cellskador',
        paragraphs: [
          'Kroppen reglerar sina inre värden genom återkoppling. När blodsockret stiger frisätts insulin, och när det sjunker frisätts glukagon. Regleringen sker med negativ återkoppling, vilket innebär att förändringen motverkas.',
          'Celler kan skadas av syrebrist, gifter och strålning. Om celler delar sig okontrollerat uppstår en tumör, som kan vara godartad eller elakartad. Immunförsvaret kan ibland stoppa avvikande celler, och behandling bygger på kirurgi, strålning och läkemedel.',
          'Celler reglerar sitt inre genom att styra vilka ämnen som släpps in och ut över membranet. Vid skador kan cellen reparera DNA eller, om skadan är för stor, gå i programmed cell death. När regleringen brister kan celler dela sig okontrollerat, vilket är grunden för cancer. Därför är kontrollen av celldelning en av kroppens viktigaste skyddsmekanismer.',
        ],
      },
    ],
    concepts: [
      { term: 'differentiering', text: 'När en cell specialiseras för en bestämd uppgift genom att olika gener aktiveras.' },
      { term: 'stamcell', text: 'En cell som kan dela sig och bilda flera olika celltyper.' },
      { term: 'epitel', text: 'Vävnad som täcker kroppens ytor och invändiga håligheter.' },
      { term: 'negativ återkoppling', text: 'Ett reglersystem där en förändring motverkas så att värdet återgår mot det normala.' },
      { term: 'tumör', text: 'En ansamling celler som delar sig okontrollerat.' },
    ],
    example: {
      title: 'Genomfört exempel: följ blodsockerregleringen',
      steps: [
        { label: '1. Måltid', text: 'Blodsockret stiger efter att maten brutits ned.' },
        { label: '2. Mätning', text: 'Bukspottkörteln känner av nivån.' },
        { label: '3. Insulin', text: 'Insulin frisätts och cellerna tar upp glukos.' },
        { label: '4. Sänkning', text: 'Blodsockret sjunker och insulinfrisättningen minskar.' },
        { label: '5. Balans', text: 'Värdet återgår mot det normala, vilket är negativ återkoppling.' },
      ],
    },
    connections: [
      'Cellbiologi förklarar sjukdomar, läkemedel och vävnadsreparation och knyter ihop alla kapitel om kroppen.',
      'Kapitlet förbereder arbetet med genetik och cancer i åk 8–9.',
    ],
    summary: [
      'Celler differentieras genom att olika gener aktiveras. Stamceller kan bilda flera celltyper och används i medicinsk forskning.',
      'Vävnader bildar organ vars struktur passar funktionen, och kroppen reglerar sina värden med negativ återkoppling. Okontrollerad celldelning ger tumörer.',
    ],
    exam: [
      'Kunna förklara vad celldifferentiering innebär.',
      'Kunna förklara varför alla celler har samma arvsmassa men olika funktion.',
      'Kunna ge exempel på fyra vävnadstyper.',
      'Kunna förklara hur struktur och funktion hänger ihop i lunga och tarm.',
      'Kunna förklara negativ återkoppling med blodsocker som exempel.',
      'Kunna förklara vad en tumör är.',
    ],
    process: {
      title: 'Från cell till fungerande organsystem',
      steps: [
        { label: '1. Utgå från stamceller', text: 'En stamcell kan dela sig och bli flera olika celltyper. Under utvecklingen stängs gener av och på så att cellen får en bestämd uppgift.' },
        { label: '2. Specialisera cellen', text: 'Cellens form och innehåll anpassas till uppgiften. En muskelcell får många mitokondrier och kontraktila proteiner, medan en nervcell förlängs för att kunna skicka signaler.' },
        { label: '3. Bygg vävnad', text: 'Celler med samma uppgift bildar en vävnad, till exempel muskelvävnad eller epitelvävnad. Cellerna hålls samman av bindningar och ett gemensamt extracellulärt material.' },
        { label: '4. Sätt ihop organ', text: 'Flera vävnadstyper bildar ett organ, som hjärtat med muskelvävnad, bindväv, nervvävnad och blodkärl. Organets funktion uppstår ur samverkan mellan vävnaderna.' },
        { label: '5. Koppla organen till system', text: 'Organ som arbetar mot samma mål bildar ett organsystem, som cirkulationssystemet. Systemet kan bara fungera om alla delar samverkar och regleras tillsammans.' },
        { label: '6. Reglera helheten', text: 'Nerver och hormoner håller systemen i balans, så att till exempel blodtryck och blodsocker hålls inom snäva gränser. Regleringen sker ofta med negativ återkoppling.' },
      ],
      note: 'Nivåerna hänger ihop uppåt och nedåt: en sjukdom i en celltyp kan påverka hela organsystemet, och en förändring i systemet påverkar cellernas villkor.',
    },
    model: {
      title: 'Modell: kroppens organisationsnivåer',
      formula: 'cell → vävnad → organ → organsystem → organism',
      symbols: [
        { symbol: 'cell', meaning: 'minsta enhet som utför livsfunktioner' },
        { symbol: 'vävnad', meaning: 'grupp av liknande celler med gemensam uppgift' },
        { symbol: 'organ', meaning: 'struktur av flera vävnader med bestämd funktion' },
        { symbol: 'organsystem', meaning: 'flera organ som tillsammans utför en huvuduppgift' },
      ],
      note: 'Membran, cytoplasma och cellkärna finns i alla celler, men mängden mitokondrier och andra organeller varierar med uppgiften. Det är specialiseringen som gör att vävnaderna kan ha så olika funktion.',
    },
    misconceptions: [
      { myth: 'Alla celler i kroppen ser ungefär likadana ut.', correction: 'Celler är specialiserade och har mycket olika form och innehåll. En nervcell kan vara över en meter lång, medan en röd blodkropp är rund och saknar cellkärna.' },
      { myth: 'En vävnad består av en enda celltyp.', correction: 'Många vävnader innehåller flera celltyper, till exempel bindväv med fibroblaster och immunceller. Vävnaden definieras av sin funktion och sammansättning.' },
      { myth: 'Organen arbetar oberoende av varandra.', correction: 'Organen i ett organsystem är beroende av varandra och av reglering från nerver och hormoner. Störs en del påverkas helheten.' },
      { myth: 'Specialiserade celler kan byta uppgift fritt.', correction: 'När en cell specialiserats behåller den oftast sin uppgift. Vissa stamceller finns kvar och kan ersätta skadade celler, men de flesta mogna celler byter inte typ.' },
    ],

    pitfall: {
      myth: 'Att olika celler har olika gener och att en tumör alltid sprids i kroppen.',
      correction: 'Alla celler har samma gener men olika gener är aktiva. Godartade tumörer sprider sig inte.',
    },
    inquiry: 'Jämför mikroskopbilder av epitel, muskel och nervvävnad. Beskriv hur formen passar funktionen.',
    assessment: 'Du visar att du kan området när du kan förklara differentiering, vävnaders uppbyggnad och kroppens reglering.',
  },

  'Blodet, immunförsvaret och vaccin': {
    figures: ['immunforsvar'],
    intro: [
      'Blodet transporterar syre, näring och hormoner och deltar i försvaret mot smitta. Immunförsvaret har flera lager och kan minnas tidigare angripare, vilket är grunden för vaccination.' ,
      'I det här kapitlet lär du dig hur det specifika immunförsvaret fungerar och hur vaccin och antikroppar används i medicin.' ,
    ],
    parts: [
      {
        heading: 'Blodets uppgifter',
        paragraphs: [
          'Blodet består av plasma och celler. Röda blodkroppar transporterar syre med hemoglobin, vita blodkroppar försvarar kroppen och blodplättar stoppar blödningar. Plasman bär näring, hormoner och avfallsämnen.' ,
          'Blodets sammansättning regleras av njurar och benmärg. Vid blodförlust bildas nya blodkroppar i benmärgen, och vid infektion ökar antalet vita blodkroppar. Blodvärden används därför som indikator på hälsa.' ,
          'Blodet transporterar syre, näringsämnen, hormoner och restprodukter, och det hjälper också till att reglera kroppstemperaturen. Ungefär hälften av volymen är plasma, medan resten är celler: röda blodkroppar med hemoglobin, vita blodkroppar och blodplättar. Blodplättarna bildar proppar vid sår, och tillsammans med koagulationsfaktorerna stoppar de blödningen innan vävnaden hinner läka. Hos en vuxen människa ryms ungefär fem liter blod, och mängden hålls stabil genom att njurarna reglerar hur mycket vätska som lämnar kroppen. Blodets sammansättning kontrolleras dessutom löpande i provrör, där både cellantal och halten av olika ämnen kan mätas.',
        ],
      },
      {
        heading: 'Immunförsvarets lager',
        paragraphs: [
          'Hud och slemhinnor utgör en fysisk barriär. Det ospecifika försvaret med makrofager och inflammation reagerar snabbt men utan inriktning på en viss smitta. Det specifika försvaret riktar sig mot en bestämd struktur, ett antigen.' ,
          'B-lymfocyter bildar antikroppar som binder antigenet, och T-lymfocyter kan döda infekterade celler. Efter en infektion finns minnesceller kvar, vilket ger ett snabbare och starkare svar vid ny kontakt med samma smitta.' ,
          'Immunförsvaret delas i en medfödd del som reagerar snabbt men ospecifikt, och en förvärvad del som är långsam men precis. Den medfödda delen känner igen mönster som är typiska för många patogener, medan den förvärvade delen bygger upp ett specifikt svar mot just den patogenen. De två delarna samarbetar: den medfödda fördröjer infektionen medan det specifika försvaret hinner aktiveras.',
        ],
      },
      {
        heading: 'Vaccin och antikroppar',
        paragraphs: [
          'Ett vaccin ger immunförsvaret en förhandsvisning av smittämnet utan att sjukdomen bryter ut. Immunförsvaret bildar antikroppar och minnesceller, så att svaret blir snabbt vid en verklig infektion.' ,
          'Antikroppar används också som läkemedel, till exempel vid vissa infektioner och behandlingar. Flockimmunitet uppstår när tillräckligt många är immuna, vilket skyddar dem som inte kan vaccineras. Därför är vaccination både en individuell och en kollektiv åtgärd.' ,
          'Vaccin kan innehålla försvagade eller avdödade patogener, enstaka proteiner eller instruktioner för att tillverka ett antigen. Kroppen reagerar som vid en infektion och bildar antikroppar och minnesceller, men utan att sjukdomen bryter ut. För att ett vaccin ska ge ett bra skydd krävs ofta flera doser, och skyddet kan behöva förstärkas när patogenen förändras, som vid influensa.',
        ],
      },
    ],
    concepts: [
      { term: 'antigen', text: 'En struktur på ett smittämne som immunförsvaret känner igen som främmande.' },
      { term: 'antikropp', text: 'Ett protein från B-lymfocyter som binder specifikt till ett antigen.' },
      { term: 'minnescell', text: 'En lymfocyt som finns kvar efter infektion eller vaccin och ger snabbare försvar.' },
      { term: 'flockimmunitet', text: 'När tillräckligt många är immuna att smittan får svårt att spridas.' },
      { term: 'inflammation', text: 'En ospecifik reaktion med rodnad, värme och svullnad vid skada eller infektion.' },
    ],
    example: {
      title: 'Genomfört exempel: följ ett vaccins verkan',
      steps: [
        { label: '1. Vaccination', text: 'Ett ofarligt antigen tillförs kroppen.' },
        { label: '2. Igenkänning', text: 'B- och T-lymfocyter aktiveras.' },
        { label: '3. Bildning', text: 'Antikroppar och minnesceller bildas.' },
        { label: '4. Nedgång', text: 'Antikroppsnivån sjunker men minnet finns kvar.' },
        { label: '5. Skydd', text: 'Vid smitta bildas snabbt nya antikroppar och sjukdomen stoppas.' },
      ],
    },
    connections: [
      'Immunförsvaret knyter ihop cellbiologi med folkhälsa och förklarar vaccinationens roll i samhället.' ,
      'Kapitlet förbereder arbetet med resistens och global hälsa i åk 9.' ,
    ],
    summary: [
      'Blodet transporterar syre och näring och deltar i försvaret. Immunförsvaret har en ospecifik och en specifik del, där lymfocyter och antikroppar är centrala.' ,
      'Minnesceller ger långvarigt skydd, och vaccin utnyttjar detta. Flockimmunitet skyddar även dem som inte kan vaccineras.' ,
    ],
    exam: [
      'Kunna beskriva blodets beståndsdelar och uppgifter.' ,
      'Kunna skilja på ospecifikt och specifikt immunförsvar.' ,
      'Kunna förklara vad antikroppar och minnesceller gör.' ,
      'Kunna förklara hur ett vaccin ger skydd.' ,
      'Kunna förklara vad flockimmunitet innebär.' ,
      'Kunna resonera om varför vaccination är en samhällsfråga.' ,
    ],
    process: {
      title: 'Följ en infektion genom immunförsvaret',
      steps: [
        { label: '1. Patogenen tar sig in', text: 'Bakterier eller virus kommer in genom sår, luftvägar eller mat. Slemhinnor, hud och magsyra är första försvaret och stoppar de flesta innan de når djupare.' },
        { label: '2. Medfödd immunitet reagerar', text: 'Makrofager och neutrala granulocyter känner igen främmande mönster och börjar äta upp patogener. Området blir varmt och rött eftersom blodkärlen vidgas och fler immunceller strömmar till.' },
        { label: '3. Antigen presenteras', text: 'En del av patogenen, ett antigen, visas upp på ytan av en antigenpresenterande cell. Det är signalen som sätter igång det specifika försvaret.' },
        { label: '4. T-celler aktiveras', text: 'Hjälpar-T-celler känner igen antigenet och frisätter signalämnen. De aktiverar B-celler och mördar-T-celler, som letar upp infekterade celler och dödar dem.' },
        { label: '5. Antikroppar bildas', text: 'B-cellerna bildar antikroppar som binder till patogenen och gör den ofarlig eller lättare att äta upp. Efter några dagar finns tillräckligt många antikroppar för att infektionen ska bromsas.' },
        { label: '6. Minnesceller blir kvar', text: 'En del B- och T-celler omvandlas till minnesceller som stannar kvar i åratal. Vid ett nytt möte med samma patogen svarar de snabbt, vilket ger immunitet.' },
      ],
      note: 'Antikroppar är specifika: en antikropp passar bara till ett bestämt antigen, ungefär som en nyckel till ett lås. Därför ger en infektion av mässling inte skydd mot influensa.',
    },
    model: {
      title: 'Modell: immunförsvarets nivåer',
      formula: 'yttre barriär → medfödd → specifik → minne',
      symbols: [
        { symbol: 'antigen', meaning: 'molekyl på patogenens yta som immunförsvaret känner igen' },
        { symbol: 'antikropp', meaning: 'protein från B-celler som binder specifikt till ett antigen' },
        { symbol: 'T-cell', meaning: 'immuncell som aktiverar andra celler eller dödar infekterade celler' },
        { symbol: 'minnescell', meaning: 'cell som ger snabbare svar vid ett nytt möte med samma patogen' },
      ],
      note: 'Vaccin ger immunitet utan sjukdom: kroppen får möta ett ofarligt antigen och bildar då minnesceller. Vid en verklig infektion är försvaret redan förberett.',
    },
    misconceptions: [
      { myth: 'Feber är farlig och ska alltid sänkas direkt.', correction: 'Feber är en del av försvaret och gör att immunförsvaret arbetar effektivare. Vid mycket hög feber eller uttalat obehag kan den lindras, men lätt feber behöver inte behandlas.' },
      { myth: 'Antibiotika hjälper mot alla infektioner.', correction: 'Antibiotika verkar mot bakterier, inte mot virus. Vid virusinfektioner gör de ingen nytta men kan ändå påverka tarmfloran och bidra till resistens.' },
      { myth: 'Immunförsvaret blir starkare av att undvika alla smittor.', correction: 'Immunförsvaret byggs upp genom att möta och hantera patogener, och vaccin ger samma träning utan sjukdom. Att undvika allt ger inget skydd.' },
      { myth: 'Vaccin gör att man får sjukdomen.', correction: 'Vaccin innehåller ofarliga delar av patogenen eller försvagade former. Kroppen bildar antikroppar och minnesceller utan att sjukdomen bryter ut.' },
    ],

    pitfall: {
      myth: 'Att vaccin innehåller sjukdomen och att immunförsvaret bara består av antikroppar.' ,
      correction: 'Vaccin innehåller ofarliga delar eller försvagade smittämnen. Immunförsvaret består också av celler som makrofager och T-lymfocyter.' ,
    },
    inquiry: 'Jämför hur antikroppsnivån varierar efter infektion och efter vaccination med hjälp av ett diagram. Diskutera vad som krävs för långvarigt skydd.' ,
    assessment: 'Du visar att du kan området när du kan förklara immunförsvarets delar och hur vaccin ger skydd.' ,
  },

  'Hormoner och signalsystem': {
    figures: ['hormoner'],
    intro: [
      'Kroppen använder två signalsystem: nervsystemet för snabba signaler och hormonsystemet för långsamma, långvariga regleringar. Hormoner bildas i körtlar och verkar bara på celler med rätt receptor.' ,
      'I det här kapitlet lär du dig hur hormoner reglerar ämnesomsättning, stress och fortplantning, och hur systemet hålls i balans genom återkoppling.' ,
    ],
    parts: [
      {
        heading: 'Hormonell reglering',
        paragraphs: [
          'Hormoner frisätts ofta i kedjor, där hjärnan styr en körtel som styr en annan. Hypotalamus och hypofysen är överordnade och styr sköldkörtel, binjurar och könskörtlar. Regleringen sker med negativ återkoppling, så att höga nivåer dämpar frisättningen.' ,
          'Sköldkörtelhormon reglerar ämnesomsättningen, kortisol hjälper kroppen klara stress och insulin sänker blodsockret. Varje hormon har en specifik uppgift, men de påverkar varandra, vilket gör systemet känsligt för störningar.' ,
          'Hormonsystemet arbetar ofta i kedjor där en körtel styr en annan. Hypotalamus skickar signaler till hypofysen, som i sin tur styr körtlar som sköldkörteln och binjuren. Den här ordningen gör att en liten förändring högst upp i kedjan kan få stor effekt längre ned, och den gör också att systemet kan bromsas snabbt genom återkoppling.',
        ],
      },
      {
        heading: 'Stress och blodsocker',
        paragraphs: [
          'Vid akut stress frisätts adrenalin, som höjer pulsen, vidgar luftvägarna och frigör glukos. Det förbereder kroppen för kamp eller flykt. Långvarig stress höjer kortisolet, vilket kan påverka sömn, immunförsvar och blodtryck.' ,
          'Blodsockret regleras av insulin och glukagon. Vid diabetes typ 1 bildas för lite insulin, medan typ 2 ofta beror på nedsatt känslighet för insulin. Behandling handlar om insulin, kost, motion och i vissa fall läkemedel.' ,
          'Vid stress frisätts adrenalin och kortisol, som höjer blodsockret och förbereder kroppen för ansträngning. Hjärtfrekvensen ökar, luftvägarna vidgas och blodet leds till musklerna. Kortvarig stress är nyttig, men långvarig stress kan påverka sömn, immunförsvar och blodtryck negativt. Regleringen av blodsocker sker samtidigt genom insulin och glukagon, som håller nivån stabil mellan måltiderna.',
        ],
      },
      {
        heading: 'Pubertet och fortplantning',
        paragraphs: [
          'Under puberteten ökar könshormonerna och startar utvecklingen av könsorgan och sekundära könskaraktärer. Hormonerna påverkar också humör och hjärna, eftersom puberteten är en period av snabb omorganisation.' ,
          'Menscykeln styrs av samspel mellan hypofys, äggstockar och livmoder. Hormonella preventivmedel påverkar cykeln och hindrar ägglossning. Kunskap om hormoner gör det möjligt att förstå både kroppens normala variation och medicinsk behandling.' ,
          'Puberteten startar när hypotalamus börjar skicka signaler som ökar produktionen av könshormoner. Hormonerna ger ökad längd, muskelmassa och förändrad kroppsform, och de gör också att könsceller mognar. Tidpunkten varierar mycket mellan individer och påverkas av gener, näring och levnadsförhållanden. Förändringarna sker gradvis under flera år och styrs av ett samspel mellan flera hormoner.',
        ],
      },
    ],
    concepts: [
      { term: 'hormon', text: 'En kemisk budbärare som bildas i en körtel och verkar på celler med rätt receptor.' },
      { term: 'hypofys', text: 'En körtel under hjärnan som styr andra körtlar och frisätter flera hormoner.' },
      { term: 'kortisol', text: 'Ett stresshormon från binjurarna som höjer blodsockret och påverkar immunförsvaret.' },
      { term: 'insulin', text: 'Ett hormon som sänker blodsockret genom att cellerna tar upp glukos.' },
      { term: 'negativ återkoppling', text: 'När en hög hormonnivå dämpar sin egen frisättning och därmed håller nivån stabil.' },
    ],
    example: {
      title: 'Genomfört exempel: följ en stressreaktion',
      steps: [
        { label: '1. Hot', text: 'Du hör en plötslig smäll och blir rädd.' },
        { label: '2. Signal', text: 'Hjärnan skickar signal via nerver till binjurarna.' },
        { label: '3. Adrenalin', text: 'Pulsen och andningen ökar och glukos frigörs.' },
        { label: '4. Återhämtning', text: 'När faran är över minskar hormonerna och kroppen varvar ned.' },
        { label: '5. Slutsats', text: 'Reaktionen är snabb och nyttig vid akut fara men påfrestande om den varar länge.' },
      ],
    },
    connections: [
      'Hormoner knyter ihop nervsystem, ämnesomsättning och fortplantning och förklarar många sjukdomar.' ,
      'Kapitlet förbereder arbetet med genetik och utveckling i åk 8–9.' ,
    ],
    summary: [
      'Hormoner bildas i körtlar och verkar på celler med rätt receptor. Regleringen sker ofta i kedjor med negativ återkoppling.' ,
      'Adrenalin och kortisol hanterar stress, insulin reglerar blodsocker och könshormoner styr pubertet och fortplantning.' ,
    ],
    exam: [
      'Kunna förklara skillnaden mellan nervsignaler och hormoner.' ,
      'Kunna beskriva hur negativ återkoppling fungerar i hormonsystemet.' ,
      'Kunna förklara vad adrenalin och kortisol gör.' ,
      'Kunna förklara hur insulin och glukagon reglerar blodsockret.' ,
      'Kunna förklara skillnaden mellan diabetes typ 1 och typ 2.' ,
      'Kunna beskriva hur könshormoner påverkar puberteten.' ,
    ],
    process: {
      title: 'Följ en hormonsignal i kroppen',
      steps: [
        { label: '1. Stimulus upptäcks', text: 'En förändring i kroppen, som sjunkande blodsocker eller stress, upptäcks av sensorer i blodet eller av nervsystemet. Sensorn skickar information vidare till en reglerande körtel.' },
        { label: '2. Körteln frisätter hormon', text: 'Körteln släpper ut hormon i blodet, till exempel insulin från bukspottkörteln. Hormonet sprids med blodet till hela kroppen men påverkar bara celler med rätt receptor.' },
        { label: '3. Receptorn känner igen hormonet', text: 'Hormonet binder till en receptor på målcellets membran eller inne i cellen. Bindningen är specifik, och celler utan receptorn påverkas inte alls.' },
        { label: '4. Cellen ändrar sitt arbete', text: 'Bindningen startar en kedja av reaktioner i cellen. Cellen kan börja ta upp socker, bryta ned fett eller bilda ett protein, beroende på vilket hormon som kom.' },
        { label: '5. Effekten syns i kroppen', text: 'Blodsockret sjunker när cellerna tar upp glukos, och kroppen återgår mot sitt normalvärde. Effekten märks först efter en stund, eftersom hormoner verkar långsammare än nervsignaler.' },
        { label: '6. Återkopplingen bromsar', text: 'När värdet är tillbaka på normal nivå minskar frisättningen av hormon. Den negativa återkopplingen håller systemet stabilt och förhindrar att värdet skjuter över.' },
      ],
      note: 'Hormoner verkar långsamt men länge, medan nervsignaler går snabbt men kortvarigt. Tillsammans reglerar de allt från blodsocker till pubertet och dygnsrytm.',
    },
    model: {
      title: 'Modell: hormonell reglering',
      formula: 'stimulus → hormon → receptor → effekt → återkoppling',
      symbols: [
        { symbol: 'hormon', meaning: 'signalämne som bildas i en körtel och transporteras med blodet' },
        { symbol: 'receptor', meaning: 'protein som binder ett specifikt hormon på eller i en cell' },
        { symbol: 'negativ återkoppling', meaning: 'reglering som motverkar en förändring och återställer balansen' },
        { symbol: 'målcella', meaning: 'cell som har receptor för hormonet och därför påverkas av det' },
      ],
      note: 'Insulin sänker blodsockret och glukagon höjer det. De två hormonerna arbetar mot varandra och håller tillsammans blodsockret inom ett snävt intervall.',
    },
    misconceptions: [
      { myth: 'Hormoner påverkar alla celler i kroppen.', correction: 'Bara celler med rätt receptor påverkas. Hormonet finns i hela blodet, men verkan är begränsad till de vävnader som kan ta emot signalen.' },
      { myth: 'Hormoner verkar omedelbart som nervsignaler.', correction: 'Hormoner transporteras med blodet och verkar långsammare, men effekten kan hålla i sig längre. Nervsignaler är snabba men kortvariga.' },
      { myth: 'Mer hormon ger alltid starkare effekt.', correction: 'Vid en viss nivå är receptorerna mättade och effekten planar ut. Dessutom regleras känsligheten, så en cell kan bli mindre känslig vid långvarigt hög hormonhalt.' },
      { myth: 'Puberteten styrs av ett enda hormon.', correction: 'Flera hormoner samverkar, bland annat från hypotalamus, hypofysen och könskörtlarna. De påverkar varandra i ett reglerat samspel.' },
    ],

    pitfall: {
      myth: 'Att hormoner bara påverkar kroppen och inte hjärnan, och att stress alltid är skadligt.' ,
      correction: 'Hormoner påverkar humör och kognition, och akut stress är en nyttig reaktion. Problemet är långvarig stress.' ,
    },
    inquiry: 'Mät puls före och efter en stressexponering som att hålla andan eller lösa en tidspressad uppgift. Förklara med adrenalin.' ,
    assessment: 'Du visar att du kan området när du kan förklara hormonell reglering, stress och blodsocker.' ,
  },

  'Genetik: DNA, gener och kromosomer': {
    figures: ['dna'],
    intro: [
      'Arvsmassan finns i DNA, som innehåller instruktioner för att bygga proteiner. Gener är avsnitt av DNA som kodar för egenskaper, och DNA är packat i kromosomer i cellkärnan. Människan har 46 kromosomer, 23 par.' ,
      'I det här kapitlet lär du dig hur DNA kopieras, hur gener uttrycks och varför mutationer kan ge nya egenskaper.' ,
    ],
    parts: [
      {
        heading: 'DNA och kromosomer',
        paragraphs: [
          'DNA är en dubbelspiral där baserna A, T, G och C parar sig enligt regeln A–T och G–C. Sekvensen av baser utgör koden. En gen är en sekvens som ger instruktion för ett protein eller en RNA-molekyl.' ,
          'DNA är lindat kring proteiner och bildar kromosomer. Vid celldelning kopieras DNA så att varje ny cell får en komplett uppsättning. Fel i kopieringen kan ge mutationer, som ibland leder till sjukdom men också till variation.' ,
          'DNA består av två komplementära strängar som hålls ihop av baspar, där A alltid parar sig med T och G med C. Denna parning gör att DNA kan kopieras nästan felfritt inför en celldelning. Kromosomerna finns i par, och vid meios bildas könsceller med enbart en kromosom av varje par. Det är den halveringen som gör att avkomman får rätt antal kromosomer.',
        ],
      },
      {
        heading: 'Från gen till protein',
        paragraphs: [
          'Gener uttrycks genom att DNA läses av och omvandlas till mRNA, som sedan används som mall vid proteinsyntesen i ribosomerna. Proteinet veckas till en form som bestämmer dess funktion. Aminosyrornas ordning bestäms av bassekvensen.' ,
          'Olika celler uttrycker olika gener, vilket ger differentiering. Miljön kan också påverka vilka gener som aktiveras. Arv och miljö samverkar alltså, och de flesta egenskaper beror på båda.' ,
          'Avläsningen av en gen börjar med att DNA:t öppnas och en kopia bildas. Kopians baser läses i grupper om tre, och varje grupp bestämmer vilken aminosyra som ska sättas in i proteinet. Proteinet viks därefter till sin fungerande form, ofta med hjälp av andra proteiner. Fel i en enda bas kan därför ge ett protein som inte fungerar, som vid sicklecellanemi.',
        ],
      },
      {
        heading: 'Mutationer och variation',
        paragraphs: [
          'En mutation är en förändring i DNA-sekvensen. Den kan uppstå spontant eller orsakas av strålning och kemikalier. Många mutationer är neutrala, en del skadliga och några kan ge fördelar i en viss miljö.' ,
          'Mutationer är källan till ny genetisk variation och därmed en förutsättning för evolution. Ärftliga mutationer finns i könscellerna och kan föras vidare, medan mutationer i kroppsceller bara påverkar individen.' ,
          'Mutationer uppstår när DNA kopieras eller skadas, och de kan vara tysta, ge ett ändrat protein eller påverka regleringen av en gen. De är den ursprungliga källan till all genetisk variation, och därmed till den variation som naturligt urval kan verka på. De flesta mutationer har ingen effekt, men i stora populationer ökar chansen att någon enstaka variant visar sig vara fördelaktig i en ny miljö.',
        ],
      },
    ],
    concepts: [
      { term: 'DNA', text: 'En molekyl som bär arvsmassan och består av baser i en dubbelspiral.' },
      { term: 'gen', text: 'En del av DNA som innehåller instruktionen för ett protein eller en RNA-molekyl.' },
      { term: 'kromosom', text: 'En struktur av DNA och proteiner som finns i cellkärnan.' },
      { term: 'mutation', text: 'En förändring i DNA-sekvensen som kan ge ny variation.' },
      { term: 'proteinsyntes', text: 'Processen där cellen bygger proteiner efter instruktion från generna.' },
    ],
    example: {
      title: 'Genomfört exempel: para baser',
      steps: [
        { label: '1. Utgå från sekvens', text: 'En DNA-sträng har baserna A T G C A.' },
        { label: '2. Para', text: 'Motsträngen blir T A C G T enligt parningsregeln.' },
        { label: '3. Läs av', text: 'Sekvensen kan läsas i tripletter som kodon.' },
        { label: '4. Jämför', text: 'En ändrad bas kan ändra en aminosyra i proteinet.' },
        { label: '5. Slutsats', text: 'Små förändringar i sekvensen kan få stor effekt på proteinets funktion.' },
      ],
    },
    connections: [
      'Genetik knyter ihop cellbiologi med evolution och sjukdomar och förklarar ärftlighet.' ,
      'Kapitlet förbereder arbetet med korsningsscheman och genteknik.' ,
    ],
    summary: [
      'DNA bär arvsmassan i form av bassekvenser, och gener kodar för proteiner. DNA är packat i kromosomer och kopieras vid celldelning.' ,
      'Mutationer ger variation och kan vara neutrala, skadliga eller fördelaktiga. Arv och miljö samverkar om egenskaper.' ,
    ],
    exam: [
      'Kunna beskriva DNA:s uppbyggnad och basparning.' ,
      'Kunna förklara vad en gen är.' ,
      'Kunna förklara hur många kromosomer en människa har.' ,
      'Kunna beskriva vägen från gen till protein.' ,
      'Kunna förklara vad en mutation är och vilka konsekvenser den kan få.' ,
      'Kunna resonera om hur arv och miljö samverkar.' ,
    ],
    process: {
      title: 'Från DNA till ett synligt drag',
      steps: [
        { label: '1. DNA finns i kromosomerna', text: 'DNA är lindat runt proteiner och packat i kromosomer i cellkärnan. En människa har 46 kromosomer, ordnade i 23 par med en från varje förälder.' },
        { label: '2. Genen läses av', text: 'En gen är en bestämd sekvens av baser som innehåller instruktionen för ett protein. Vid avläsningen öppnas DNA:t och en kopia av sekvensen bildas.' },
        { label: '3. Kopian lämnar kärnan', text: 'Kopian förs ut i cytoplasman till ribosomerna, där proteinet byggs av aminosyror i den ordning sekvensen anger. Tre baser i följd kodar för en aminosyra.' },
        { label: '4. Proteinet får en form', text: 'Proteinets kedja viker sig till en bestämd tredimensionell form som avgör dess funktion. Fel i sekvensen kan ge en felaktig form och nedsatt funktion.' },
        { label: '5. Proteinet utför sitt arbete', text: 'Proteinet kan vara ett enzym, ett strukturprotein eller en signalmolekyl. Tillsammans ger proteinerna cellen dess egenskaper och därmed det synliga draget.' },
        { label: '6. Miljön påverkar resultatet', text: 'Samma gen kan ge olika utfall beroende på miljö och ålder. Längd och hudfärg påverkas av flera gener och av näring, sol och andra faktorer.' },
      ],
      note: 'En mutation är en förändring i bassekvensen. Den kan vara tyst, ge ett annat protein eller förstöra funktionen, beroende på var i genen den sker och om den ändrar en aminosyra.',
    },
    model: {
      title: 'Modell: genetikens begrepp',
      formula: 'DNA → gen → protein → egenskap',
      symbols: [
        { symbol: 'DNA', meaning: 'arvsmassa av baspar som lagrar informationen' },
        { symbol: 'gen', meaning: 'avsnitt av DNA som kodar för ett protein eller reglerar andra gener' },
        { symbol: 'kromosom', meaning: 'packad DNA-molekyl med många gener' },
        { symbol: 'allel', meaning: 'variant av en gen, till exempel A eller a' },
      ],
      note: 'Människan har ungefär 20 000 gener, men varje gen kan ge flera proteinvarianter genom hur kopian klipps och sätts ihop. Därför är antalet proteiner i kroppen mycket större än antalet gener.',
    },
    misconceptions: [
      { myth: 'En gen bestämmer en enda egenskap.', correction: 'De flesta egenskaper styrs av många gener som samverkar med miljön. Längd, hudfärg och personlighet påverkas av flera gener och av livsvillkor.' },
      { myth: 'Mutationer är alltid skadliga.', correction: 'De flesta mutationer har ingen märkbar effekt, och en del kan vara fördelaktiga. Det är förändringar som påverkar proteinets funktion negativt som ger sjukdom.' },
      { myth: 'Allt som finns i cellen styrs av DNA.', correction: 'Miljön påverkar vilka gener som används och hur mycket protein som bildas. Två individer med samma arvsanlag kan därför utvecklas olika.' },
      { myth: 'Generna bestämmer allt redan vid befruktningen.', correction: 'Generna ger förutsättningar, men utvecklingen beror på samspelet med miljön under hela livet. Kost, sjukdomar och levnadsvanor påverkar hur generna kommer till uttryck.' },
    ],

    pitfall: {
      myth: 'Att en gen ger en egenskap direkt och att alla mutationer är skadliga.' ,
      correction: 'Gener ger instruktioner till proteiner som påverkar egenskaper i samspel med miljön. De flesta mutationer är neutrala.' ,
    },
    inquiry: 'Modellera DNA med pappersbitar i fyra färger och visa hur kopiering och en punktmutation går till.' ,
    assessment: 'Du visar att du kan området när du kan förklara DNA, gener och mutationer och deras betydelse för variation.' ,
  },

  'Ärftlighet och korsningsscheman': {
    figures: ['korsningsschema'],
    intro: [
      'Egenskaper ärvs enligt mönster som kan förutsägas. Varje individ får en genvariant, en allel, från varje förälder. Vilka alleler som syns beror på om de är dominanta eller recessiva.' ,
      'I det här kapitlet lär du dig använda korsningsscheman, tolka släktträd och skilja på genotyp och fenotyp.' ,
    ],
    parts: [
      {
        heading: 'Dominans och alleler',
        paragraphs: [
          'En dominant allel ger sin egenskap även om individen bara har en kopia. En recessiv allel ger bara egenskapen om individen har två kopior. En individ med två lika alleler är homozygot, med två olika heterozygot.' ,
          'Genotypen är individens kombination av alleler, medan fenotypen är de egenskaper som syns. Två individer kan ha samma fenotyp men olika genotyp, vilket är viktigt vid avel och i genetisk rådgivning.' ,
          'Dominans innebär att en allel syns i fenotypen även när den bara finns i en upplaga, men det finns också ofullständig dominans och samdominans. Vid ofullständig dominans blir blandningen ett mellanting, som när röda och vita blommor ger rosa avkomma. Vid samdominans syns båda dragen samtidigt, som blodgrupp AB. Därför räcker inte alltid förhållandet 3 : 1 för att beskriva en korsning.',
        ],
      },
      {
        heading: 'Korsningsschema',
        paragraphs: [
          'Ett korsningsschema visar möjliga kombinationer av alleler från två föräldrar. Vid korsning mellan två heterozygoter (Aa × Aa) blir fördelningen 1 AA : 2 Aa : 1 aa, vilket ger fenotyperna 3 : 1 om A är dominant.' ,
          'Sannolikheten gäller per avkomma, inte som ett garanterat antal. Har paret fyra barn behöver fördelningen inte bli exakt 3 : 1. Ju fler avkommor, desto närmare det förväntade värdet brukar resultatet ligga.' ,
          'Schemat kan också användas baklänges, för att räkna ut sannolikheten för en viss genotyp hos avkomman. Vet man att båda föräldrarna är heterozygota kan man direkt säga att chansen för en recessiv avkomma är en fjärdedel. Vid korsning mellan en heterozygot och en recessiv blir förhållandet i stället 1 : 1. Därför måste föräldrarnas genotyper bestämmas först, och fenotypen ger inte alltid tillräcklig information.',
        ],
      },
      {
        heading: 'Kön och könsbundet arv',
        paragraphs: [
          'Kön bestäms av könskromosomerna: XX ger flickor och XY ger pojkar hos människan. X-kromosomen är större och bär fler gener, vilket gör att vissa sjukdomar är könsbundna och drabbar pojkar oftare.' ,
          'Blödarsjuka och rödfärgssvaghet är exempel på könsbundet arv. En flicka behöver två kopior av den recessiva allelen för att drabbas, medan en pojke bara har en X-kromosom och därför drabbas om den bär allelen.' ,
          'Könsbundna gener ligger på X-kromosomen, och eftersom pojkar bara har en X-kromosom räcker det med en recessiv allel för att sjukdomen ska bryta ut. Flickor behöver två, vilket gör att de oftare är anlagsbärare utan symtom. Klassiska exempel är röd-grön färgblindhet och blödarsjuka. Därför är ärftlighetsmönstret olika beroende på kön, vilket syns tydligt i släktträd över flera generationer.',
        ],
      },
    ],
    concepts: [
      { term: 'allel', text: 'En variant av en gen som kan ge olika egenskaper beroende på kombinationen.' },
      { term: 'dominant', text: 'En allel som ger sin egenskap även när individen bara har en kopia.' },
      { term: 'recessiv', text: 'En allel som bara ger sin egenskap när individen har två kopior.' },
      { term: 'genotyp', text: 'Individens kombination av alleler för en egenskap.' },
      { term: 'fenotyp', text: 'De egenskaper som syns hos en individ, som beror på arv och miljö.' },
    ],
    example: {
      title: 'Genomfört exempel: korsning Aa × aa',
      steps: [
        { label: '1. Skriv föräldrar', text: 'Den ena föräldern är Aa och den andra aa.' },
        { label: '2. Gör schema', text: 'Kombinationerna blir Aa, Aa, aa och aa.' },
        { label: '3. Räkna', text: 'Hälften Aa och hälften aa.' },
        { label: '4. Fenotyp', text: 'Om A är dominant visar hälften den dominanta egenskapen.' },
        { label: '5. Slutsats', text: 'Sannolikheten är 50 procent per avkomma.' },
      ],
    },
    connections: [
      'Ärftlighet knyter ihop DNA med evolution och medicinsk genetik.' ,
      'Kapitlet förbereder arbetet med genteknik och etiska frågor i åk 9.' ,
    ],
    summary: [
      'Varje individ får en allel från varje förälder, och dominant respektive recessiv allel avgör vilken egenskap som syns. Genotyp och fenotyp skiljer sig åt.' ,
      'Korsningsscheman ger sannolikheter per avkomma, och könsbundet arv förklarar varför vissa sjukdomar är vanligare hos pojkar.' ,
    ],
    exam: [
      'Kunna skilja på genotyp och fenotyp.' ,
      'Kunna förklara skillnaden mellan dominant och recessiv allel.' ,
      'Kunna göra ett korsningsschema för Aa × Aa.' ,
      'Kunna förklara varför förväntad fördelning inte alltid blir exakt.' ,
      'Kunna förklara hur kön bestäms.' ,
      'Kunna förklara varför könsbundna sjukdomar drabbar pojkar oftare.' ,
    ],
    process: {
      title: 'Lös en genetisk korsning med schema',
      steps: [
        { label: '1. Bestäm föräldrarnas genotyper', text: 'Läs av vilka alleler föräldrarna har utifrån beskrivningen. En svart kanin kan vara AA eller Aa, och en vit är alltid aa om vit är recessiv.' },
        { label: '2. Rita rutnätet', text: 'Rita ett rutnät med en kolumn och en rad för varje förälder. Antalet rutor blir antalet möjliga kombinationer av könsceller.' },
        { label: '3. Sätt ut könscellerna', text: 'Skriv föräldrarnas möjliga könsceller längs kanterna. En heterozygot Aa ger könscellerna A och a i lika stor andel.' },
        { label: '4. Kombinera i rutorna', text: 'Fyll varje ruta med en allel från raden och en från kolumnen. Rutorna visar nu alla möjliga genotyper hos avkomman.' },
        { label: '5. Räkna förhållandet', text: 'Räkna hur många rutor som ger varje genotyp och förenkla förhållandet. Aa × Aa ger 1 AA : 2 Aa : 1 aa.' },
        { label: '6. Koppla till fenotyp', text: 'Avgör vilka genotyper som ger samma synliga drag. Med fullständig dominans ger AA och Aa samma fenotyp, alltså 3 : 1 mellan de två fenotyperna.' },
      ],
      note: 'Sannolikheten gäller varje enskild avkomma. Att två föräldrar får en vit unge betyder inte att nästa unge också blir vit, utan bara att chansen är en av fyra vid varje födsel.',
    },
    model: {
      title: 'Modell: arv och sannolikhet',
      formula: 'Aa × Aa → 1 AA : 2 Aa : 1 aa → 3 : 1 i fenotyp',
      symbols: [
        { symbol: 'dominant allel', meaning: 'allel som ger sitt drag även när den finns i enkel upplaga' },
        { symbol: 'recessiv allel', meaning: 'allel som bara ger sitt drag när den finns i dubbel upplaga' },
        { symbol: 'genotyp', meaning: 'individens kombination av alleler' },
        { symbol: 'fenotyp', meaning: 'det synliga draget som genotypen ger i en viss miljö' },
      ],
      note: 'Könsbundet arv innebär att genen ligger på X-kromosomen. Därför drabbas pojkar oftare av recessiva könsbundna sjukdomar, eftersom de bara har en X-kromosom.',
    },
    misconceptions: [
      { myth: 'En dominant allel är vanligare än en recessiv.', correction: 'Dominans handlar om vilket drag som syns, inte om hur vanlig allelen är. En recessiv allel kan vara mycket vanligare i befolkningen än den dominanta.' },
      { myth: 'Förhållandet 3 : 1 gäller exakt i varje kull.', correction: 'Förhållandet är en sannolikhet som stämmer bättre ju fler avkommor som föds. I en liten kull kan utfallet bli helt annat.' },
      { myth: 'Ett barn ärver hälften av sina gener från mormor.', correction: 'Barnet ärver hälften från varje förälder, men fördelningen av morföräldrarnas gener är slumpmässig. Andelen kan variera mellan syskon.' },
      { myth: 'Kön bestäms av moderns äggcell.', correction: 'Det är faderns spermie som avgör könet, eftersom den kan bära antingen X eller Y. Äggcellen bär alltid X.' },
    ],

    pitfall: {
      myth: 'Att dominanta alleler är vanligare i en population och att fördelningen 3 : 1 alltid stämmer exakt.' ,
      correction: 'Dominans säger inget om hur vanlig en allel är. Fördelningen är en sannolikhet som gäller i genomsnitt över många avkommor.' ,
    },
    inquiry: 'Korsa ärtsorter med olika färg och räkna fenotyper i avkomman. Jämför med korsningsschema och diskutera avvikelser.' ,
    assessment: 'Du visar att du kan området när du kan använda korsningsscheman och förklara ärftliga mönster.' ,
  },

  'Evolution: naturligt urval och anpassning': {
    figures: ['naturligt-urval'],
    intro: [
      'Evolution är förändring av populationers ärftliga egenskaper över generationer. Den drivs av mutationer, urval, genflöde och slump. Naturligt urval innebär att vissa egenskaper gynnas i en viss miljö.' ,
      'I det här kapitlet lär du dig förklara urvalets mekanism, skillnaden mellan anpassning och tillfällighet och hur resistens uppstår.' ,
    ],
    parts: [
      {
        heading: 'Urvalets mekanism',
        paragraphs: [
          'Urval kräver variation, ärftlighet och olika reproduktiv framgång. Individer med egenskaper som passar miljön får fler avkommor, och allelerna bakom egenskaperna blir vanligare. Det är en statistisk förändring i populationen, inte en medveten anpassning.' ,
          'Riktat urval gynnar en egenskap åt ett håll, som pälsfärg i en viss miljö. Sexuellt urval gynnar egenskaper som ökar chansen att få partner, även om de kan vara en nackdel för överlevnad, som en påfågels stjärt.' ,
          'Urvalet verkar på fenotypen men det som ärvs vidare är generna, och därför krävs att skillnaden har en ärftlig grund. Miljön avgör vilka egenskaper som gynnas, och samma egenskap kan vara fördelaktig i en miljö och skadlig i en annan. Ett exempel är färgteckning hos möss: ljus päls skyddar på sandmark men syns tydligt på mörk lava. Därför är anpassning alltid knuten till en bestämd miljö.',
        ],
      },
      {
        heading: 'Anpassningar och slump',
        paragraphs: [
          'En anpassning är en ärftlig egenskap som ökar överlevnad eller reproduktion i en miljö. Kamouflage, gift och effektiv ämnesomsättning är exempel. Men inte alla egenskaper är anpassningar; en del beror på slumpmässig genetisk drift, särskilt i små populationer.' ,
          'Genetisk drift innebär att allelfrekvenser ändras av slumpen. I små populationer kan det leda till att fördelaktiga alleler försvinner. Därför är små populationer mer utsatta, och bevarandearbete fokuserar på att hålla dem tillräckligt stora.' ,
          'Inte alla förändringar i en population beror på urval. I små populationer kan slumpen göra att en allel blir vanligare eller försvinner helt, vilket kallas genetisk drift. Drift kan motverka urvalet och göra att en mindre gynnsam egenskap blir vanlig, särskilt om populationen är isolerad. Vid flaskhalsar, när få individer överlever en katastrof, minskar den genetiska variationen kraftigt.',
        ],
      },
      {
        heading: 'Resistens som exempel',
        paragraphs: [
          'När antibiotika används dödas känsliga bakterier medan resistenta överlever och förökar sig. På kort tid blir resistens vanligt i populationen. Samma sak sker med insekticider och ogräsmedel.' ,
          'Resistens är evolution som kan observeras direkt och visar att urvalet verkar på befintlig variation. Därför är minskad och korrekt användning av antibiotika en evolutionär åtgärd, inte bara en medicinsk.' ,
          'Antibiotikaresistens uppstår när en bakteriepopulation utsätts för antibiotika och de få individer som redan har motståndskraft överlever. De förökar sig snabbt, och snart dominerar resistenta bakterier i populationen. Ju mer antibiotika som används, desto starkare blir selektionstrycket. Därför är det viktigt att bara använda antibiotika när det behövs och att fullfölja behandlingen, så att så få resistenta bakterier som möjligt gynnas.',
        ],
      },
    ],
    concepts: [
      { term: 'evolution', text: 'Förändring av ärftliga egenskaper i en population över generationer.' },
      { term: 'naturligt urval', text: 'När individer med fördelaktiga egenskaper får fler avkommor och egenskaperna blir vanligare.' },
      { term: 'anpassning', text: 'En ärftlig egenskap som ökar överlevnad eller reproduktion i en viss miljö.' },
      { term: 'genetisk drift', text: 'Slumpmässig förändring av allelfrekvenser, särskilt i små populationer.' },
      { term: 'resistens', text: 'När en population blir motståndskraftig mot till exempel antibiotika eller bekämpningsmedel.' },
    ],
    example: {
      title: 'Genomfört exempel: urval i en population',
      steps: [
        { label: '1. Variation', text: 'Bakterier har olika känslighet för antibiotika.' },
        { label: '2. Behandling', text: 'Antibiotika dödar de känsliga bakterierna.' },
        { label: '3. Urval', text: 'Resistenta bakterier överlever och förökar sig.' },
        { label: '4. Förändring', text: 'Andelen resistenta ökar i populationen.' },
        { label: '5. Slutsats', text: 'Urvalet verkar på variation som redan fanns, inte genom att bakterierna lär sig.' },
      ],
    },
    connections: [
      'Evolution knyter ihop genetik, ekologi och resistens och förklarar mångfaldens uppkomst.' ,
      'Kapitlet förbereder arbetet med artbildning och släktskap.' ,
    ],
    summary: [
      'Evolution bygger på variation, ärftlighet och olika reproduktiv framgång. Naturligt urval ökar frekvensen av fördelaktiga alleler.' ,
      'Inte alla egenskaper är anpassningar; genetisk drift kan ändra frekvenser av slump. Resistens mot antibiotika är ett tydligt exempel på urval.' ,
    ],
    exam: [
      'Kunna förklara vad som krävs för att naturligt urval ska ske.' ,
      'Kunna skilja på anpassning och genetisk drift.' ,
      'Kunna förklara hur resistens uppstår.' ,
      'Kunna förklara varför små populationer är känsliga.' ,
      'Kunna ge exempel på sexuellt urval.' ,
      'Kunna resonera om varför evolution inte är målstyrd.' ,
    ],
    process: {
      title: 'Förklara en anpassning med naturligt urval',
      steps: [
        { label: '1. Beskriv egenskapen', text: 'Precisera vilken egenskap som ska förklaras, till exempel tjock päls hos ett däggdjur i kallt klimat. Undvik att blanda in flera drag samtidigt.' },
        { label: '2. Visa variationen', text: 'Undersök om individerna i populationen skiljer sig i egenskapen. Finns ingen variation kan urvalet inte förändra något, eftersom det inte finns något att välja mellan.' },
        { label: '3. Koppla till överlevnad', text: 'Förklara hur egenskapen påverkar chansen att överleva och föröka sig. Tjock päls minskar värmeförlusten, vilket ger mer energi över till fortplantning.' },
        { label: '4. Visa ärftligheten', text: 'Kontrollera att egenskapen går i arv från föräldrar till avkomma. Bara ärftliga skillnader kan bli vanligare i nästa generation.' },
        { label: '5. Följ förändringen', text: 'Jämför andelen individer med egenskapen över flera generationer. Ökar andelen har urvalet verkat, och förändringen sker gradvis under lång tid.' },
        { label: '6. Skilj från behov', text: 'Kontrollera att förklaringen inte bygger på att djuret "behövde" egenskapen. Individerna förändras inte under livet, det är populationens sammansättning som ändras.' },
      ],
      note: 'Naturligt urval förklarar anpassning men inte allt: slumpen påverkar också vilka alleler som förs vidare, särskilt i små populationer. Därför är evolution både urval och slump.',
    },
    model: {
      title: 'Modell: urvalets villkor',
      formula: 'variation + selektion + ärftlighet → evolution',
      symbols: [
        { symbol: 'variation', meaning: 'skillnader i egenskaper mellan individer i en population' },
        { symbol: 'fitness', meaning: 'hur många avkommor en individ i genomsnitt får som överlever' },
        { symbol: 'selektionstryck', meaning: 'den faktor i miljön som gör vissa egenskaper gynnsamma' },
        { symbol: 'anpassning', meaning: 'egenskap som ökar överlevnaden i en viss miljö' },
      ],
      note: 'Resistens mot antibiotika är ett snabbt exempel: bakterier med en ärftlig motståndskraft överlever behandlingen och förökar sig. Därför blir resistens vanligare när antibiotika används mycket.',
    },
    misconceptions: [
      { myth: 'Djuret anpassar sig för att det behöver det.', correction: 'Individer förändras inte för att de behöver det. Det som händer är att ärftliga varianter som passar bättre får fler avkommor, så populationen förändras.' },
      { myth: 'Evolution sker alltid långsamt.', correction: 'Vanligen tar evolution lång tid, men vid starkt selektionstryck kan förändringar synas på få år. Antibiotikaresistens är ett exempel på snabb evolution.' },
      { myth: 'Den starkaste individen överlever alltid.', correction: 'Det är inte styrka i sig som avgör utan förmågan att överleva och få avkomma i den aktuella miljön. Ibland gynnas samarbete eller små kroppsstorlekar.' },
      { myth: 'Evolution leder alltid mot mer komplexa organismer.', correction: 'Evolution har ingen riktning eller mål. Anpassningar sker till den miljö som råder, och enklare organismer kan vara mycket framgångsrika.' },
    ],

    pitfall: {
      myth: 'Att individer anpassar sig medvetet och att evolution alltid leder till något bättre.' ,
      correction: 'Urvalet verkar på befintlig variation utan mål. Vad som är fördelaktigt beror helt på miljön.' ,
    },
    inquiry: 'Simulera urval med olika färgade papperslappar under flera generationer och rita hur frekvensen ändras.' ,
    assessment: 'Du visar att du kan området när du kan förklara urvalets mekanism och skilja den från slumpmässiga processer.' ,
  },

  'Artbildning och släktskap': {
    figures: ['slakttrad'],
    intro: [
      'Nya arter kan bildas när populationer isoleras och utvecklas åt olika håll. Släktskap mellan arter kan studeras genom jämförelser av arvsmassa, anatomi och fossil, och visas ofta som släktträd.' ,
      'I det här kapitlet lär du dig hur arter definieras, hur artbildning går till och hur släktskap tolkas.' ,
    ],
    parts: [
      {
        heading: 'Vad är en art?',
        paragraphs: [
          'Den vanligaste definitionen är att en art består av individer som kan få fertil avkomma med varandra. Definitionen fungerar bra för djur som förökar sig sexuellt men sämre för organismer som förökar sig asexuellt.' ,
          'I praktiken används flera kriterier: utseende, arvsmassa och ekologisk nisch. Därför kan gränsen mellan närstående arter vara omdiskuterad, och forskare behöver ibland revidera indelningen när ny data kommer.' ,
          'Det biologiska artbegreppet utgår från att individerna kan få fertil avkomma med varandra, men det fungerar inte för organismer som förökar sig asexuellt. För dem används i stället likhet i DNA eller i egenskaper, och gränsen blir mer godtycklig. Hos ringarter, där populationer gradvis skiljer sig åt runt ett hinder, kan närliggande grupper korsas medan de yttersta inte kan. Därför är artbegreppet ett verktyg, inte en naturgiven sanning.',
        ],
      },
      {
        heading: 'Artbildning',
        paragraphs: [
          'Allopatrisk artbildning sker när en population delas av ett geografiskt hinder, som ett berg eller hav. De två delarna utsätts för olika urval och mutationer ansamlas. Efter tillräckligt lång tid kan de inte längre få fertil avkomma.' ,
          'Sympatrisk artbildning sker utan geografisk isolering, till exempel genom polyploidi hos växter eller genom att individer specialiserar sig på olika värdväxter. Den är vanligare hos växter än hos djur.' ,
          'Artbildning kan ske gradvis under lång tid eller snabbt, till exempel när en ny ö bildas eller när en växt får dubbelt antal kromosomer. Polyploidi är vanligt hos växter och ger omedelbar reproduktiv isolering, eftersom kromosomtalen inte passar ihop vid befruktning. Även beteendemässig isolering kan uppstå snabbt, som när fåglar utvecklar olika sång. Därför finns ingen bestämd tid som artbildning måste ta.',
        ],
      },
      {
        heading: 'Släktträd och homologi',
        paragraphs: [
          'Ett släktträd visar hur arter grenas av från gemensamma förfäder. Ju närmare grenarna möts, desto närmare släktskap. Trädet bygger på data, inte på en avsiktlig ordning, och kan revideras när nya fynd görs.' ,
          'Homologa organ har samma ursprung men kan ha olika funktion, som frambenet hos människa och val. Analoga organ har samma funktion men olika ursprung, som fågelvinge och insektsvinge. Att skilja på dem är avgörande för att tolka släktskap.' ,
          'Släktträd byggs av delade egenskaper, och särskilt värdefulla är sådana som uppstått en enda gång i en gemensam förfader. Homologa strukturer, som armbågsbenet hos människa, val och fladdermus, visar gemensamt ursprung trots olika funktion. Analogier, som vingar hos fåglar och insekter, uppstår av olika vägar och säger inget om släktskap. Därför måste man skilja på likhet i funktion och likhet i ursprung.',
        ],
      },
    ],
    concepts: [
      { term: 'art', text: 'En grupp organismer som kan få fertil avkomma med varandra.' },
      { term: 'geografisk isolering', text: 'När en population delas av ett hinder så att grupperna inte kan blandas.' },
      { term: 'släktträd', text: 'En diagram som visar hur arter grenas av från gemensamma förfäder.' },
      { term: 'homologa organ', text: 'Organ med samma evolutionära ursprung men ibland olika funktion.' },
      { term: 'analoga organ', text: 'Organ med samma funktion men olika evolutionärt ursprung.' },
    ],
    example: {
      title: 'Genomfört exempel: tolka ett släktträd',
      steps: [
        { label: '1. Läs grenarna', text: 'Varje förgreningspunkt är en gemensam förfader.' },
        { label: '2. Jämför avstånd', text: 'Arter som möts nära varandra är närmare släkt.' },
        { label: '3. Kontrollera data', text: 'Trädet bygger på arvsmassa eller anatomi.' },
        { label: '4. Undvik missförstånd', text: 'En art längst ut är inte mer utvecklad än en annan.' },
        { label: '5. Slutsats', text: 'Alla nu levande arter har lika lång evolutionär historia.' },
      ],
    },
    connections: [
      'Artbildning knyter ihop evolution, genetik och systematik och förklarar mångfaldens uppkomst.' ,
      'Kapitlet förbereder arbetet med livets historia och bevarandebiologi.' ,
    ],
    summary: [
      'Arter definieras ofta genom förmågan att få fertil avkomma. Artbildning sker när populationer isoleras eller specialiseras och till slut inte kan blandas.' ,
      'Släktträd bygger på data, och homologa organ visar gemensamt ursprung medan analoga visar liknande funktion.' ,
    ],
    exam: [
      'Kunna förklara hur en art definieras och vilka problem definitionen har.' ,
      'Kunna beskriva allopatrisk artbildning.' ,
      'Kunna ge ett exempel på sympatrisk artbildning.' ,
      'Kunna tolka ett enkelt släktträd.' ,
      'Kunna skilja på homologa och analoga organ.' ,
      'Kunna förklara varför släktträd kan revideras.' ,
    ],
    process: {
      title: 'Förklara hur en ny art kan uppstå',
      steps: [
        { label: '1. Populationen delas', text: 'En population kan delas av en geografisk barriär, som ett berg, en flod eller ett hav. Delningen gör att grupperna inte längre utbyter arvsanlag med varandra.' },
        { label: '2. Grupperna isoleras', text: 'När grupperna lever åtskilda upphör genflödet mellan dem. Varje grupp får nu egna mutationer och påverkas av olika selektionstryck.' },
        { label: '3. Skillnaderna ökar', text: 'Under tusentals generationer samlas olika förändringar i grupperna. De kan få olika pälsfärg, näbbform eller parningsbeteende beroende på miljön de lever i.' },
        { label: '4. Reproduktiv isolering uppstår', text: 'Till slut kan grupperna inte längre få fertil avkomma med varandra, eller de väljer inte varandra vid parning. Då är de skilda arter enligt biologiska artbegreppet.' },
        { label: '5. Arterna samexisterar', text: 'Om barriären försvinner och arterna möts igen blandas de inte, eftersom de nu är reproduktivt isolerade. De kan leva sida vid sida som två arter.' },
        { label: '6. Släktskapet kartläggs', text: 'Genom att jämföra gener och egenskaper kan forskare avgöra när arterna skildes åt. Ju fler likheter, desto närmare släkt och desto senare skedde förgreningen.' },
      ],
      note: 'Artbegreppet är inte entydigt: för organismer som förökar sig asexuellt används i stället likhet i gener eller egenskaper. Alla arter passar inte in i samma definition.',
    },
    model: {
      title: 'Modell: artbildning och släktskap',
      formula: 'geografisk isolering → genetisk isolering → reproduktiv isolering',
      symbols: [
        { symbol: 'genflöde', meaning: 'utbyte av arvsanlag mellan populationer genom fortplantning' },
        { symbol: 'reproduktiv isolering', meaning: 'att två grupper inte längre kan få fertil avkomma' },
        { symbol: 'homologi', meaning: 'liknande struktur med gemensamt ursprung' },
        { symbol: 'släktträd', meaning: 'diagram som visar förgreningsordningen mellan arter' },
      ],
      note: 'Homologa organ har samma ursprung men kan ha olika funktion, som frambenen hos valar och människor. Analogier, som vingar hos fåglar och fladdermöss, har olika ursprung och säger inget om släktskap.',
    },
    misconceptions: [
      { myth: 'En art är en grupp djur som ser likadana ut.', correction: 'Utseendet räcker inte som definition. Det avgörande är att individerna kan få fertil avkomma med varandra, och många arter ser mycket lika ut.' },
      { myth: 'Artbildning kräver alltid en geografisk barriär.', correction: 'Isolering kan också uppstå utan barriär, till exempel genom olika parningstider eller värdväxter. Det kallas sympatrisk artbildning.' },
      { myth: 'En art är en mellanform mellan två andra.', correction: 'Mellanformer är snarare bevis på gradvis förändring. Varje art är en egen utvecklingslinje, inte ett steg på väg mot en annan.' },
      { myth: 'Släktträd visar vilken art som är bättre utvecklad.', correction: 'Trädet visar bara förgreningsordning och släktskap, inte rangordning. Alla nutida arter har lika lång evolutionär historia bakom sig.' },
    ],

    pitfall: {
      myth: 'Att en art längst ut i ett släktträd är mer utvecklad och att liknande organ alltid visar släktskap.' ,
      correction: 'Alla nu levande arter har lika lång historia. Liknande funktion kan uppstå oberoende av släktskap, som vingar hos fåglar och insekter.' ,
    },
    inquiry: 'Bygg ett släktträd för fem påhittade arter utifrån givna egenskaper och förklara vilka antaganden du gjort.' ,
    assessment: 'Du visar att du kan området när du kan förklara artbildning och tolka släktskap med stöd av data.' ,
  },

  'Livets historia och fossil – fördjupning': {
    figures: ['fossil'],
    intro: [
      'Jordens historia omfattar 4,6 miljarder år, och livet har funnits i minst 3,5 miljarder år. Fossil, bergarter och isotopdatering ger en tidslinje över utvecklingen från encelliga organismer till dagens mångfald.' ,
      'I det här kapitlet fördjupar du dig i dateringsmetoder, stora händelser och hur forskare drar slutsatser av ofullständiga fynd.' ,
    ],
    parts: [
      {
        heading: 'Dateringsmetoder',
        paragraphs: [
          'Relativ datering bygger på lagerföljder: lager längre ned är äldre, om de inte störts. Absolut datering mäter radioaktiva isotoper med känd halveringstid. Kol-14 används för organiskt material upp till cirka 50 000 år, medan uran-bly används för miljontals år.' ,
          'Metoderna har olika tillförlitlighet och räckvidd. Provförorening kan ge fel ålder, och därför dateras ofta flera prover. Att kombinera flera metoder ger en säkrare bild än en enda mätning.' ,
          'Olika metoder används beroende på material och ålder. Kol-14 passar organiskt material upp till ungefär 50 000 år, medan kalium-argon används för vulkaniska bergarter som kan vara miljoner år gamla. Trädringar och islager ger årliga skikt som kan räknas, och de används för att kalibrera de radioaktiva metoderna. Ofta kombineras flera metoder för att kontrollera att åldern stämmer.',
        ],
      },
      {
        heading: 'Stora händelser',
        paragraphs: [
          'För cirka 2,4 miljarder år sedan ökade syret i atmosfären genom fotosyntetiserande organismer, vilket förändrade livets villkor. Senare uppstod flercelliga organismer, och för cirka 540 miljoner år sedan skedde en snabb ökning av djurformer.' ,
          'Massutdöenden har flera gånger slagit ut stora delar av livet. Det största inträffade för cirka 250 miljoner år sedan, och det mest kända för 66 miljoner år sedan då dinosaurierna dog ut. Efter varje utdöende har nya grupper spridits i de lediga nischerna.' ,
          'Livets historia rymmer händelser som förändrat villkoren för allt levande. Syreökningen för ungefär 2,4 miljarder år sedan gjorde syrekrävande liv möjligt men var giftig för många dåtida organismer. Utrotningen vid krittidens slut för 66 miljoner år sedan tog bort de stora dinosaurierna och öppnade för däggdjurens spridning. Efter varje sådan händelse har nya grupper kunnat ta över tomma nischer.',
        ],
      },
      {
        heading: 'Att tolka ofullständiga fynd',
        paragraphs: [
          'Fossil är ovanliga och ger en ofullständig bild. Mjukvävnad bevaras sällan, och många arter har lämnat få spår. Forskare använder därför även jämförande anatomi, arvsmassa och kemiska spår för att komplettera bilden.' ,
          'En hypotes om livets historia prövas mot flera oberoende bevis. Nya fynd kan tvinga fram revideringar, vilket är en styrka i vetenskapen. Att förstå osäkerheten gör det lättare att skilja på etablerad kunskap och pågående forskning.' ,
          'Fossil är oftast fragment, och tolkningen bygger på jämförelser med närstående arter. Ett enskilt ben kan ge ledtrådar om storlek och rörelse men säger lite om pälsfärg eller beteende. Nya fynd kan därför ändra bilden av en art, och rekonstruktioner ritas om när mer material hittas. Därför presenteras osäkra delar ofta som just osäkra, med alternativ och förbehåll.',
        ],
      },
    ],
    concepts: [
      { term: 'halveringstid', text: 'Den tid det tar för hälften av en radioaktiv isotop att sönderfalla.' },
      { term: 'absolut datering', text: 'Att bestämma en ålder i år med radioaktiva isotoper.' },
      { term: 'relativ datering', text: 'Att bestämma ordningen i tid genom att jämföra lagerföljder.' },
      { term: 'massutdöende', text: 'En period då en stor del av jordens arter dör ut under kort tid.' },
      { term: 'spårfossil', text: 'Bevarade spår av aktivitet, som fotavtryck eller bohål.' },
    ],
    example: {
      title: 'Genomfört exempel: tolka en lagerföljd',
      steps: [
        { label: '1. Studera lagren', text: 'Ett lager med fossil ligger under ett yngre lager.' },
        { label: '2. Bestäm ordning', text: 'Det undre lagret är äldst enligt relativ datering.' },
        { label: '3. Datera', text: 'Ett prov från lagret ger en absolut ålder med isotopmetod.' },
        { label: '4. Jämför', text: 'Resultaten stämmer och stärker tolkningen.' },
        { label: '5. Slutsats', text: 'Kombination av metoder ger en säkrare tidsbestämning.' },
      ],
    },
    connections: [
      'Livets historia knyter ihop evolution, geologi och kemi och visar hur långsamma processer ger stora förändringar.' ,
      'Kapitlet förbereder arbetet med människans påverkan och artförlust.' ,
    ],
    summary: [
      'Relativ och absolut datering kompletterar varandra, och flera prover ger säkrare resultat. Stora händelser som syreökningen och massutdöenden har format livets historia.' ,
      'Fossil ger en ofullständig bild, och hypoteser prövas mot flera oberoende bevis. Nya fynd kan leda till revideringar.' ,
    ],
    exam: [
      'Kunna förklara skillnaden mellan relativ och absolut datering.' ,
      'Kunna förklara vad en halveringstid är.' ,
      'Kunna namnge tre stora händelser i livets historia.' ,
      'Kunna förklara varför fossilbilden är ofullständig.' ,
      'Kunna beskriva vilka bevis som kompletterar fossil.' ,
      'Kunna resonera om varför vetenskapliga tolkningar kan revideras.' ,
    ],
    process: {
      title: 'Datera ett fossil och tolka fyndet',
      steps: [
        { label: '1. Bestäm lagrets läge', text: 'Fossilets position i lagerföljden ger en första åldersuppskattning. Lager som ligger under andra är i regel äldre, vilket kallas den stratigrafiska principen.' },
        { label: '2. Välj dateringsmetod', text: 'För organiskt material används kol-14, som fungerar upp till ungefär 50 000 år. För äldre bergarter används radioaktiva isotoper med längre halveringstid, som kalium-40.' },
        { label: '3. Mät halten isotop', text: 'Genom att mäta hur mycket av den radioaktiva isotopen som återstår kan tiden sedan materialet bildades beräknas. Halveringstiden är känd för varje isotop.' },
        { label: '4. Bestäm arten', text: 'Fossilets form jämförs med kända arter och med nu levande släktingar. Ofta krävs hela eller delar av skelett för att bestämma arten säkert.' },
        { label: '5. Tolkning av livsmiljön', text: 'Omkringliggande sediment och andra fossil i lagret ger ledtrådar om miljön. Pollen, skal och växtdelar kan visa om platsen varit hav, skog eller slätt.' },
        { label: '6. Bedöm osäkerheten', text: 'Redovisa åldern som ett intervall och ange vad som är säkert respektive tolkat. Ofullständiga fynd ger bredare intervall och mer försiktiga slutsatser.' },
      ],
      note: 'Fossil bildas bara under särskilda förhållanden, oftast i vattenmiljöer där fyndet snabbt täcks av sediment. Därför är bilden av livets historia alltid ofullständig.',
    },
    model: {
      title: 'Modell: datering och tolkning',
      formula: 'N = N₀ · (1/2)^(t / T½)',
      symbols: [
        { symbol: 'halveringstid', meaning: 'tiden det tar för hälften av en radioaktiv isotop att sönderfalla' },
        { symbol: 'kol-14', meaning: 'isotop som används för att datera organiskt material upp till cirka 50 000 år' },
        { symbol: 'lagerföljd', meaning: 'ordningen mellan sedimentlager, där undre lager är äldre' },
        { symbol: 'fossil', meaning: 'spår eller rest av en organism bevarad i berggrunden' },
      ],
      note: 'Kol-14 bildas hela tiden i atmosfären och tas upp av levande organismer. När organismen dör slutar upptaget och halten börjar sjunka med känd hastighet.',
    },
    misconceptions: [
      { myth: 'Alla döda organismer blir fossil.', correction: 'Fossilbildning kräver särskilda förhållanden, som snabb begravning i syrefattig sediment. De flesta organismer lämnar inga spår efter sig.' },
      { myth: 'Kol-14 kan datera hur gamla fynd som helst.', correction: 'Efter ungefär 50 000 år återstår för lite kol-14 för att mätas. Äldre material dateras med andra isotoper eller med lagerföljd.' },
      { myth: 'Ett fossil visar exakt hur djuret såg ut.', correction: 'Fossil bevarar oftast skelett eller skal, inte mjukdelar. Utseende och beteende måste rekonstrueras och är därför en tolkning.' },
      { myth: 'Evolutionen är en rak kedja från enkelt till avancerat.', correction: 'Utvecklingen är förgrenad och många linjer har dött ut. Nutida arter är inte slutpunkter utan grenar som råkar finnas kvar.' },
    ],

    pitfall: {
      myth: 'Att fossil kan dateras exakt med en enda metod och att frånvaro av fossil betyder att arten inte funnits.' ,
      correction: 'Datering kräver ofta flera metoder, och fossil bevaras bara under särskilda förhållanden. Frånvaro av fynd är inte bevis på frånvaro av art.' ,
    },
    inquiry: 'Jämför två dateringsmetoders räckvidd och noggrannhet och föreslå vilken som passar ett givet fynd.' ,
    assessment: 'Du visar att du kan området när du kan förklara datering och tolka livets historia utifrån ofullständiga bevis.' ,
  },

  'Människans påverkan på ekosystem': {
    figures: ['kolets-kretslopp'],
    intro: [
      'Människan påverkar ekosystemen genom markanvändning, utsläpp, resursuttag och införsel av arter. Effekterna syns lokalt, som i en sjö, och globalt, som i klimatet. I det här kapitlet lär du dig analysera orsaker och konsekvenser.' ,
      'Du ska också kunna värdera åtgärder och förklara varför vissa miljöproblem är svåra att lösa.' ,
    ],
    parts: [
      {
        heading: 'Markanvändning och habitat',
        paragraphs: [
          'Jordbruk, skogsbruk och stadsutbyggnad förändrar livsmiljöer. När ett område fragmenteras blir kvarvarande naturområden mindre och mer isolerade, vilket försvårar spridning och minskar populationernas storlek.' ,
          'Åtgärder kan vara att bevara korridorer mellan naturområden, skydda nyckelbiotoper och anpassa skogsbruket. Restaurering av våtmarker och ängar kan återställa både mångfald och ekosystemtjänster.' ,
          'När skog avverkas eller våtmark dikas försvinner livsmiljöer snabbare än nya hinner bildas. Fragmentering delar upp kvarvarande natur i små öar, vilket gör att populationer isoleras och blir känsligare för slump och inavel. Kantzoner påverkas dessutom av vind, ljus och torka långt in i området. Därför är sammanhängande områden med buffertar viktigare för mångfalden än samma totala areal uppdelad i små bitar.',
        ],
      },
      {
        heading: 'Utsläpp och övergödning',
        paragraphs: [
          'Näringsämnen från jordbruk och avlopp kan orsaka övergödning i sjöar och hav. Algblomning följs av syrebrist när algerna bryts ned, vilket kan ge fiskdöd och döda bottnar. Åtgärder handlar om bättre rening och minskad läckage.' ,
          'Försurande utsläpp har minskat tack vare internationella avtal, men miljögifter och plast är fortsatta problem. Mikroplast sprids i näringskedjor, och kemikalier kan ansamlas i organismer. Därför krävs både tekniska och politiska lösningar.' ,
          'Näringsämnen som kväve och fosfor läcker från jordbruk, avlopp och dagvatten ut i vattendrag. I sjöar och hav leder det till algblomning, som skymmer ljuset och när algerna dör förbrukar nedbrytningen syre. Resultatet kan bli syrefria bottnar där fisk och bottenfauna dör. Åtgärderna handlar om att fånga upp näringen vid källan, till exempel med skyddszoner och bättre rening. Eftersom fosfor kan ligga kvar i bottensedimenten i många år fortsätter läckaget även efter att utsläppen minskat, och därför mäts vattnet under lång tid innan en förbättring kan bekräftas.',
        ],
      },
      {
        heading: 'Klimat och samhälle',
        paragraphs: [
          'Klimatförändringar påverkar arter genom högre temperaturer, ändrade nederbördsmönster och försurning av hav. Arter som inte hinner flytta eller anpassa sig riskerar att försvinna lokalt, vilket minskar mångfalden.' ,
          'Samhället kan minska påverkan genom energiomställning, hållbart jordbruk och skydd av kolsänkor. Samtidigt krävs anpassning till förändringar som redan sker, som översvämningsskydd och torktåliga grödor. Miljöarbete handlar därför både om att minska orsaker och hantera konsekvenser.' ,
          'Klimatförändringen påverkar ekosystemen genom varmare vatten, ändrade nederbördsmönster och tidigare vårar. Arter som inte hinner flytta eller anpassa sig kan slås ut, medan andra gynnas och sprider sig norrut. Samtidigt drabbas samhällen av översvämningar, torka och försämrade skördar. Därför kopplas ekologiska konsekvenser alltid till frågor om mat, hälsa och ekonomisk trygghet. Kommuner och länder behöver därför både minska utsläppen och anpassa samhället till ett varmare klimat, till exempel med skydd mot översvämningar och odling av sorter som klarar torka.',
        ],
      },
    ],
    concepts: [
      { term: 'habitatfragmentering', text: 'När ett sammanhängande naturområde delas upp i mindre, isolerade delar.' },
      { term: 'övergödning', text: 'När näringsämnen ger kraftig algväxt och syrebrist i vatten.' },
      { term: 'miljögift', text: 'Ett ämne som skadar levande organismer och kan ansamlas i näringskedjor.' },
      { term: 'kolsänka', text: 'Något som tar upp och lagrar kol, som en skog eller en våtmark.' },
      { term: 'restaurering', text: 'Att återställa en skadad miljö så att ekosystemfunktioner återkommer.' },
    ],
    example: {
      title: 'Genomfört exempel: analysera en sjö',
      steps: [
        { label: '1. Samla data', text: 'Mät näringsämnen, syre och algmängd i sjön.' },
        { label: '2. Identifiera källa', text: 'Spåra utsläpp från jordbruk eller avlopp.' },
        { label: '3. Bedöm effekt', text: 'Hög algväxt ger syrebrist vid bottnen.' },
        { label: '4. Föreslå åtgärd', text: 'Förbättrad rening och skyddszoner mot vattendrag.' },
        { label: '5. Följ upp', text: 'Mät igen efter några år för att se om åtgärden fungerade.' },
      ],
    },
    connections: [
      'Människans påverkan knyter ihop ekologi, kemi och samhällsfrågor och förbereder arbetet med hållbar utveckling.' ,
      'Kapitlet ger underlag för att värdera miljöpolitik och egna val.' ,
    ],
    summary: [
      'Människan påverkar ekosystem genom markanvändning, utsläpp och resursuttag. Fragmentering och övergödning är två tydliga exempel.' ,
      'Åtgärder handlar om att minska orsaker, restaurera miljöer och anpassa samhället till förändringar som redan pågår.' ,
    ],
    exam: [
      'Kunna ge fyra exempel på mänsklig påverkan på ekosystem.' ,
      'Kunna förklara vad habitatfragmentering innebär.' ,
      'Kunna förklara hur övergödning uppstår och vilka följder den får.' ,
      'Kunna förklara vad en kolsänka är.' ,
      'Kunna föreslå åtgärder mot ett lokalt miljöproblem.' ,
      'Kunna resonera om skillnaden mellan att minska orsaker och anpassa sig.' ,
    ],
    process: {
      title: 'Analysera mänsklig påverkan på ett ekosystem',
      steps: [
        { label: '1. Välj område och tidsperiod', text: 'Bestäm vilket ekosystem och vilken tidsperiod som ska undersökas. Jämförelsen blir tydligare om perioden är avgränsad, till exempel femtio år.' },
        { label: '2. Identifiera påverkansfaktorerna', text: 'Lista de mänskliga aktiviteter som påverkar området, som avskogning, dikning, gödsling eller trafik. Flera faktorer verkar ofta samtidigt.' },
        { label: '3. Mät förändringen', text: 'Använd data om artantal, vattenkvalitet, areal eller utsläpp. Historiska kartor och inventeringar kan visa hur området förändrats.' },
        { label: '4. Analysera orsakskedjan', text: 'Följ hur en faktor leder till effekt, till exempel att gödsling ger algblomning som ger syrebrist som ger fiskdöd. Kedjan gör sambandet begripligt.' },
        { label: '5. Bedöm konsekvenserna', text: 'Avgör vilka ekosystemtjänster som påverkas, som vattenrening, fiske eller rekreation. Konsekvenserna kan vara både ekologiska och ekonomiska.' },
        { label: '6. Föreslå åtgärder', text: 'Föreslå åtgärder som riktar sig mot orsaken, till exempel skyddszoner mot läckage. Jämför åtgärdernas effekt med deras kostnad och genomförbarhet.' },
      ],
      note: 'Övergödning uppstår när näringsämnen som kväve och fosfor tillförs vattendrag snabbare än ekosystemet kan ta upp dem. Algblomning och syrebrist blir följden, och effekterna kan dröja kvar i decennier.',
    },
    model: {
      title: 'Modell: påverkan i kedjor',
      formula: 'aktivitet → utsläpp → förändring i miljön → effekt på arter',
      symbols: [
        { symbol: 'habitatförlust', meaning: 'när livsmiljöer försvinner eller delas upp av mänsklig aktivitet' },
        { symbol: 'övergödning', meaning: 'för stor tillförsel av näringsämnen till vatten' },
        { symbol: 'försurning', meaning: 'sänkt pH i mark och vatten på grund av sura utsläpp' },
        { symbol: 'ekosystemtjänst', meaning: 'nytta som ett fungerande ekosystem ger människan' },
      ],
      note: 'Klimatförändringen påverkar ekosystemen på flera sätt samtidigt: varmare vatten, tidigare vårar och ändrade artutbredningar. Effekterna förstärker ofta varandra.',
    },
    misconceptions: [
      { myth: 'Naturen återhämtar sig alltid av sig själv.', correction: 'Många ekosystem återhämtar sig, men det kan ta decennier och kräva att störningen upphör. Arter som dött ut lokalt kommer inte tillbaka av sig själva.' },
      { myth: 'Övergödning beror bara på utsläpp från städer.', correction: 'Jordbruket står för en stor del av näringsläckaget, liksom enskilda avlopp och dagvatten. Åtgärder behövs där utsläppen sker.' },
      { myth: 'En enda åtgärd kan lösa miljöproblemen i ett vattendrag.', correction: 'Flera faktorer verkar samtidigt, och åtgärder måste riktas mot alla stora källor. Dessutom kan effekter dröja kvar i sedimenten.' },
      { myth: 'Arter som försvinner ersätts automatiskt av andra.', correction: 'En förlorad art fyller inte alltid samma roll i näringsväven. Förlusten kan påverka hela ekosystemets funktion.' },
    ],

    pitfall: {
      myth: 'Att miljöproblem bara är lokala och att tekniken ensam kan lösa dem.' ,
      correction: 'Många problem är globala och kräver både tekniska, ekonomiska och politiska åtgärder samt förändrade beteenden.' ,
    },
    inquiry: 'Undersök en lokal vattensamling och bedöm risken för övergödning utifrån omgivande markanvändning. Föreslå åtgärder.' ,
    assessment: 'Du visar att du kan området när du kan analysera orsaker och konsekvenser av mänsklig påverkan och föreslå åtgärder.' ,
  },

  'Hållbar utveckling och resurseffektivitet': {
    figures: ['livscykel'],
    intro: [
      'Hållbar utveckling innebär att tillgodose dagens behov utan att äventyra kommande generationers möjligheter. Den bygger på tre dimensioner: ekologisk, social och ekonomisk hållbarhet, som ofta måste vägas mot varandra.' ,
      'I det här kapitlet lär du dig om kretslopp, resurseffektivitet och hur man värderar olika lösningar.' ,
    ],
    parts: [
      {
        heading: 'De tre dimensionerna',
        paragraphs: [
          'Ekologisk hållbarhet handlar om att inte överutnyttja naturens system. Social hållbarhet handlar om hälsa, rättvisa och delaktighet, och ekonomisk hållbarhet om att resurser används så att välfärd kan bestå över tid.' ,
          'De tre kan hamna i konflikt: en åtgärd som är billig kan vara miljöskadlig, och en miljöåtgärd kan kortsiktigt kosta jobb. Hållbarhetsarbete handlar därför om att hitta lösningar som fungerar på flera plan samtidigt.' ,
          'Ekologisk, social och ekonomisk hållbarhet hänger ihop och kan ibland dra åt olika håll. Ett skogsbruk kan vara ekonomiskt lönsamt men minska den biologiska mångfalden, och en miljöåtgärd kan bli dyr för hushåll med låg inkomst. Hållbar utveckling handlar därför om att väga intressen mot varandra och hitta lösningar som fungerar på lång sikt. Ingen dimension kan prioriteras bort utan att helheten blir bräcklig.',
        ],
      },
      {
        heading: 'Kretslopp och resurser',
        paragraphs: [
          'Linjära flöden, där material blir avfall, ersätts successivt av cirkulära flöden där material återanvänds och repareras. Design som gör produkter reparerbara och återvinningsbara är central i cirkulär ekonomi.' ,
          'Resurseffektivitet handlar om att få ut mer nytta per resurs. Minskad energiåtgång, längre livslängd och delning av produkter kan minska belastningen kraftigt. Att mäta effekter är viktigt, annars riskerar åtgärder att bara flytta problemen.' ,
          'I naturen cirkulerar kol, kväve och fosfor genom levande organismer, mark och vatten. Människans linjära flöden, där material tas ut, används en gång och blir avfall, bryter mot den principen. Genom att återvinna metaller, kompostera matavfall och återanvända byggmaterial kan flödena bli mer cirkulära. Ju längre en produkt används, desto mindre behöver utvinnas ur naturen.',
        ],
      },
      {
        heading: 'Att värdera lösningar',
        paragraphs: [
          'Livscykelanalys kartlägger påverkan från råvara till avfall. Den kan visa att en lösning som verkar bra i ett steg har stora konsekvenser i ett annat. Därför ska beslut bygga på helhetsbedömningar, inte enskilda indikatorer.' ,
          'Kritisk granskning av påståenden om hållbarhet är nödvändig, eftersom begreppet ofta används i marknadsföring. Tydliga mål, mätbara indikatorer och oberoende granskning gör det möjligt att skilja på verkliga förbättringar och symboliska åtgärder.' ,
          'När flera lösningar finns måste de jämföras systematiskt, till exempel med livscykelanalys och kostnadsberäkningar. En lösning som minskar utsläppen i Sverige men flyttar produktionen till ett land med sämre miljökrav är ingen förbättring globalt sett. Det är också viktigt att skilja på åtgärder som minskar problemet och åtgärder som bara flyttar det. Därför vägs effekt, kostnad och genomförbarhet samman innan beslut fattas.',
        ],
      },
    ],
    concepts: [
      { term: 'hållbar utveckling', text: 'Att tillgodose dagens behov utan att äventyra kommande generationers möjligheter.' },
      { term: 'cirkulär ekonomi', text: 'Ett system där material återanvänds och återvinns i stället för att bli avfall.' },
      { term: 'resurseffektivitet', text: 'Att få ut mer nytta med mindre resurser och mindre påverkan.' },
      { term: 'livscykelanalys', text: 'En kartläggning av en produkts påverkan från råvara till avfall.' },
      { term: 'indikator', text: 'Ett mätbart mått som används för att följa utvecklingen mot ett mål.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två mobillösningar',
      steps: [
        { label: '1. Kartlägg', text: 'Beskriv material, tillverkning och livslängd för två alternativ.' },
        { label: '2. Jämför', text: 'En reparerbar telefon kan användas längre än en billig.' },
        { label: '3. Beräkna', text: 'Längre livslängd minskar påverkan per användningsår.' },
        { label: '4. Bedöm', text: 'Väg in sociala och ekonomiska aspekter, som pris och arbetsvillkor.' },
        { label: '5. Slutsats', text: 'Hållbarhet kräver helhetsbedömning över produktens hela liv.' },
      ],
    },
    connections: [
      'Kapitlet knyter ihop ekologi, kemi och samhällsekonomi och ger verktyg för att värdera miljöpåståenden.' ,
      'Det förbereder arbetet med klimat och resursfrågor i åk 8–9.' ,
    ],
    summary: [
      'Hållbar utveckling har ekologiska, sociala och ekonomiska dimensioner som ofta måste vägas samman.' ,
      'Cirkulära flöden och resurseffektivitet minskar belastningen, och livscykelanalys ger en helhetsbild. Kritiskt granskande behövs eftersom begreppet används brett.' ,
    ],
    exam: [
      'Kunna förklara de tre dimensionerna av hållbar utveckling.' ,
      'Kunna ge exempel på målkonflikter.' ,
      'Kunna förklara vad cirkulär ekonomi innebär.' ,
      'Kunna förklara hur resurseffektivitet kan mätas.' ,
      'Kunna beskriva vad en livscykelanalys används till.' ,
      'Kunna granska ett hållbarhetspåstående kritiskt.' ,
    ],
    process: {
      title: 'Värdera en lösning mot hållbarhetsmål',
      steps: [
        { label: '1. Dela upp i tre dimensioner', text: 'Bedöm lösningen ur ekologisk, social och ekonomisk synvinkel. En åtgärd som är billig men skadar miljön är inte hållbar, och en dyr lösning kan slå ut dem den skulle hjälpa.' },
        { label: '2. Följ resursflödet', text: 'Rita hur material och energi kommer in i systemet och vart de tar vägen. Syns det att en resurs används en enda gång blir behovet av återvinning eller substitution tydligt.' },
        { label: '3. Kontrollera kretsloppen', text: 'Undersök om näringsämnen och material återförs till systemet. Linjära flöden, från råvara till avfall, tömmer resurser och bygger upp avfallshögar.' },
        { label: '4. Mät nyttan', text: 'Jämför lösningens nytta med dess resursanvändning. En åtgärd som sparar mycket energi per krona är ofta mer värdefull än en som ger liten effekt till hög kostnad.' },
        { label: '5. Pröva mot mål', text: 'Ställ lösningen mot de globala målen och mot lagar och riktlinjer. Målen hjälper till att avgöra om åtgärden löser problemet eller bara flyttar det.' },
        { label: '6. Granska långsiktigt', text: 'Fråga vad som händer om lösningen används i stor skala och under lång tid. Effekter som syns först efter decennier måste vägas in i bedömningen.' },
      ],
      note: 'Hållbar utveckling innebär att behoven hos dagens människor tillgodoses utan att kommande generationers möjligheter minskar. De tre dimensionerna måste därför vägas samtidigt, inte efter varandra.',
    },
    model: {
      title: 'Modell: hållbarhetens tre dimensioner',
      formula: 'ekologisk + social + ekonomisk hållbarhet',
      symbols: [
        { symbol: 'ekologisk hållbarhet', meaning: 'att ekosystemen behåller sin funktion och mångfald' },
        { symbol: 'social hållbarhet', meaning: 'att människor har hälsa, trygghet och möjlighet att påverka' },
        { symbol: 'ekonomisk hållbarhet', meaning: 'att resurser används så att de räcker långsiktigt' },
        { symbol: 'kretslopp', meaning: 'att material återförs och används igen i stället för att bli avfall' },
      ],
      note: 'En cirkulär ekonomi bygger på att produkter repareras, återanvänds och återvinns. Det minskar behovet av ny råvara och mängden avfall jämfört med en linjär ekonomi.',
    },
    misconceptions: [
      { myth: 'Hållbarhet handlar bara om miljö.', correction: 'Hållbarhet omfattar även sociala och ekonomiska frågor. En miljöåtgärd som slår ut människors försörjning är inte hållbar i sin helhet.' },
      { myth: 'Återvinning är alltid det bästa alternativet.', correction: 'Att minska användningen och förlänga livslängden kommer oftast före återvinning. Återvinning kräver energi och ger ofta material av lägre kvalitet.' },
      { myth: 'Teknikutveckling löser miljöproblemen utan beteendeförändring.', correction: 'Teknik kan minska påverkan men räcker sällan ensam. Utan förändrade vanor och minskad konsumtion ökar den totala belastningen ändå.' },
      { myth: 'En produkt är hållbar om den är gjord av naturmaterial.', correction: 'Hållbarheten beror på hela livscykeln: odling, tillverkning, användning och avfall. Naturmaterial kan kräva stora arealer och mycket vatten.' },
    ],

    pitfall: {
      myth: 'Att en produkt är hållbar bara för att den är märkt miljövänlig och att hållbarhet bara handlar om miljö.' ,
      correction: 'Märkningar varierar i omfattning, och hållbarhet omfattar även sociala och ekonomiska aspekter. Påståenden bör granskas mot data.' ,
    },
    inquiry: 'Gör en enkel livscykeljämförelse mellan två vardagsprodukter och föreslå vilken åtgärd som ger störst minskning.' ,
    assessment: 'Du visar att du kan området när du kan analysera hållbarhet ur flera dimensioner och värdera lösningar kritiskt.' ,
  },

  'Vetenskapligt arbetssätt i biologi': {
    figures: ['matning-osakerhet'],
    intro: [
      'Biologi bygger på observationer, experiment och modeller. En undersökning börjar med en fråga och en hypotes, följs av datainsamling och avslutas med en slutsats som kan prövas av andra.' ,
      'I det här kapitlet lär du dig planera undersökningar, hantera variabler och värdera biologiska data med osäkerhet.' ,
    ],
    parts: [
      {
        heading: 'Planering av en undersökning',
        paragraphs: [
          'En hypotes ska vara testbar och kopplad till befintlig kunskap. Variablerna delas in i oberoende, beroende och konstanta. Bara den oberoende variabeln ändras, medan de andra hålls lika för att jämförelsen ska bli rättvis.' ,
          'En kontrollgrupp ger en referens. Vid fältstudier är förhållandena svårare att styra, och då krävs fler observationer och noggrann dokumentation. Etiska överväganden är viktiga när djur eller människor ingår.' ,
          'Innan försöket börjar ska metoden skrivas ned så noggrant att någon annan kan upprepa den. Det gäller val av försöksobjekt, mängder, temperatur, mättillfällen och hur många replikat som behövs. En pilotstudie i liten skala kan avslöja praktiska problem innan den stora undersökningen genomförs. Planeringen avgör ofta om resultatet blir användbart, oavsett hur noggrann mätningen är.',
        ],
      },
      {
        heading: 'Data och osäkerhet',
        paragraphs: [
          'Biologiska data varierar naturligt, och därför behövs upprepningar och medelvärden. Spridningen visas ofta med felstaplar i diagram. Ett tydligt diagram med rätt axlar och enheter gör resultatet lättare att tolka.' ,
          'Slumpmässiga fel minskar med fler mätningar, medan systematiska fel kräver att metoden ändras. Man bör också skilja på korrelation och orsak: att två faktorer varierar tillsammans betyder inte att den ena orsakar den andra.' ,
          'Insamlade data ska redovisas så att läsaren kan bedöma dem, med medelvärden, spridning och antal mätningar. Ett medelvärde utan spridning säger lite, eftersom två grupper med samma medelvärde kan skilja sig kraftigt i variation. Diagram ska ha storheternas namn och enheter på axlarna, och skalorna ska börja på noll om inget särskilt skäl talar emot. Avvikande värden undersöks och förklaras, inte tas bort utan motivering.',
        ],
      },
      {
        heading: 'Slutsats och granskning',
        paragraphs: [
          'En slutsats ska knyta tillbaka till hypotesen och redovisa osäkerheten. Om resultatet inte stöder hypotesen är det inte ett misslyckande, utan information som kräver ny förklaring. Vetenskap går framåt genom att hypoteser prövas och förkastas.' ,
          'Granskning innebär att andra upprepar försöket och bedömer metoden. Kritisk granskning av källor är avgörande, eftersom biologisk information ofta sprids utan källhänvisning. Att kunna värdera påståenden är en del av den naturvetenskapliga kompetensen.' ,
          'Slutsatsen ska bara gälla det som undersökningen faktiskt visar och knytas tillbaka till frågan och hypotesen. Det är viktigt att skilja på vad som är ett resultat och vad som är en tolkning, och att föreslå vad som skulle krävas för att bli säkrare. Kritisk granskning innebär också att leta efter felkällor och att överväga om något annat än den undersökta faktorn kan förklara resultatet. Först då blir slutsatsen hållbar.',
        ],
      },
    ],
    concepts: [
      { term: 'hypotes', text: 'En testbar förklaring som kan prövas med observationer eller experiment.' },
      { term: 'oberoende variabel', text: 'Den faktor som undersökaren ändrar i ett experiment.' },
      { term: 'beroende variabel', text: 'Den faktor som mäts som ett resultat av ändringen.' },
      { term: 'korrelation', text: 'När två faktorer varierar tillsammans, utan att det bevisar orsak.' },
      { term: 'kontrollgrupp', text: 'En grupp som inte utsätts för behandlingen och används som jämförelse.' },
    ],
    example: {
      title: 'Genomfört exempel: planera ett växtförsök',
      steps: [
        { label: '1. Fråga', text: 'Hur påverkar ljusmängd tillväxten hos krasse?' },
        { label: '2. Hypotes', text: 'Mer ljus ger större tillväxt, upp till en gräns.' },
        { label: '3. Variabler', text: 'Ljuset varieras, medan vatten, jord och temperatur hålls lika.' },
        { label: '4. Mät', text: 'Mät höjden på tio plantor per grupp efter tre veckor.' },
        { label: '5. Slutsats', text: 'Jämför medelvärden och spridning och bedöm om hypotesen stöds.' },
      ],
    },
    connections: [
      'Arbetssättet gäller alla biologiska undersökningar och förbereder gymnasiet.' ,
      'Det knyter ihop kunskaperna om ekologi och cellbiologi med källkritik.' ,
    ],
    summary: [
      'En undersökning kräver testbar hypotes, tydliga variabler och kontrollgrupp. Upprepningar och dokumentation ger tillförlitliga data.' ,
      'Slutsatser ska redovisa osäkerhet, och korrelation får inte förväxlas med orsak. Kritisk granskning av källor är en del av arbetssättet.' ,
    ],
    exam: [
      'Kunna formulera en testbar hypotes.' ,
      'Kunna skilja på oberoende och beroende variabel.' ,
      'Kunna förklara varför en kontrollgrupp behövs.' ,
      'Kunna förklara skillnaden mellan slumpmässiga och systematiska fel.' ,
      'Kunna skilja på korrelation och orsak.' ,
      'Kunna granska en biologisk slutsats kritiskt.' ,
    ],
    process: {
      title: 'Genomför en biologisk undersökning',
      steps: [
        { label: '1. Avgränsa frågan', text: 'Formulera en fråga som går att besvara med mätningar, till exempel hur ljus påverkar tillväxten hos krasse. Frågan ska vara så precis att metoden blir självklar.' },
        { label: '2. Gör en hypotes', text: 'Skriv en förutsägelse som bygger på biologisk kunskap, till exempel att plantor med mer ljus blir längre. Hypotesen ska kunna motbevisas av resultatet.' },
        { label: '3. Planera kontrollen', text: 'Bestäm vilken faktor som ska varieras och vilka som ska hållas konstanta, som vattenmängd, jord och temperatur. Bestäm också hur många plantor som ska ingå i varje grupp.' },
        { label: '4. Samla in data', text: 'Mät med samma metod och vid samma tidpunkter varje gång. Skriv upp alla värden direkt, även de som avviker från förväntan, så att inget försvinner.' },
        { label: '5. Bearbeta och rita', text: 'Beräkna medelvärde för varje grupp och rita ett diagram med tydliga axlar och enheter. Jämför gruppernas spridning, inte bara medelvärdena.' },
        { label: '6. Dra slutsats och granska', text: 'Knyt slutsatsen till frågan och hypotesen och ange osäkerheten. Diskutera vad som kunde ha påverkat resultatet och vad som skulle krävas för ett säkrare svar.' },
      ],
      note: 'En kontrollgrupp gör jämförelsen rättvis: den behandlas likadant utom i den faktor som undersöks. Utan kontrollgrupp går det inte att avgöra om effekten beror på den varierade faktorn.',
    },
    model: {
      title: 'Modell: undersökningens byggstenar',
      formula: 'fråga → hypotes → variabel → kontroll → slutsats',
      symbols: [
        { symbol: 'oberoende variabel', meaning: 'den faktor som undersökaren ändrar' },
        { symbol: 'beroende variabel', meaning: 'det som mäts som svar på ändringen' },
        { symbol: 'kontrollgrupp', meaning: 'grupp som behandlas likadant utom i den undersökta faktorn' },
        { symbol: 'replikat', meaning: 'upprepning av försöket för att minska slumpens inverkan' },
      ],
      note: 'Slumpmässigt urval av försöksobjekt minskar risken att resultatet beror på något annat än den variabel som undersöks. Det är särskilt viktigt när individerna skiljer sig mycket åt.',
    },
    misconceptions: [
      { myth: 'Ett enda försök räcker för att dra en säker slutsats.', correction: 'Upprepningar krävs för att visa att resultatet inte beror på slumpen. Ett enstaka försök kan ge ett värde som inte går att upprepa.' },
      { myth: 'Om resultatet stämmer med hypotesen är hypotesen bevisad.', correction: 'Resultatet stöder hypotesen men bevisar den inte. Nya experiment med bättre metoder kan ge ett annat svar.' },
      { myth: 'Man behöver inte kontrollera andra faktorer om man mäter noga.', correction: 'Noggranna mätningar hjälper inte om flera faktorer ändras samtidigt. Då går det inte att veta vilken som orsakade effekten.' },
      { myth: 'Biologiska försök ger alltid samma resultat som i läroboken.', correction: 'Levande organismer varierar, och miljön påverkar resultatet. Avvikelser är en del av biologin och ska analyseras, inte tystas.' },
    ],

    pitfall: {
      myth: 'Att ett experiment som inte stöder hypotesen är misslyckat och att korrelation bevisar orsak.' ,
      correction: 'Ett resultat som inte stöder hypotesen ger ny kunskap. Korrelation kan bero på en tredje faktor och bevisar inte orsak.' ,
    },
    inquiry: 'Planera och genomför ett växtförsök med minst två grupper och tre upprepningar. Redovisa resultat i tabell och diagram med slutsats.' ,
    assessment: 'Du visar att du kan området när du kan planera en undersökning, bearbeta data och granska slutsatser kritiskt.' ,
  },
};
