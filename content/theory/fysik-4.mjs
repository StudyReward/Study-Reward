// Teorikapitel för fysik i årskurs 4. Varje kapitel följer strukturen
// introduktion, delområden, begrepp, exempel, samband, sammanfattning och
// provkunskaper.

export const fysik4 = {
  'Krafter och rörelser': {
    figures: ['kraftdiagram'],
    intro: [
      'En boll ligger stilla på marken. Du sparkar till den och den rullar iväg. Något har förändrat bollens rörelse, och det som orsakar förändringen kallar vi en kraft. Krafter kan starta en rörelse, stoppa den, ändra dess riktning eller ändra dess fart. I det här kapitlet lär du dig beskriva rörelse med sträcka, tid och hastighet och förklara vilka krafter som verkar i vardagliga situationer.',
      'Du ska kunna mäta tid och sträcka, beräkna hastighet med enheter och förklara varför ett föremål stannar även när du slutat knuffa det. Du får också öva på att rita en enkel kraftbild.',
    ],
    parts: [
      {
        heading: 'Att beskriva rörelse',
        paragraphs: [
          'För att beskriva en rörelse behöver du veta hur långt föremålet rört sig och hur lång tid det tog. Sträcka mäts i meter och tid i sekunder. Hastighet är sträcka delat med tid och mäts i meter per sekund, m/s. Om en cyklist kör 20 meter på 4 sekunder är hastigheten 20 dividerat med 4, alltså 5 m/s.',
          'Hastighet är inte samma sak som acceleration. Hastigheten säger hur snabbt något rör sig just nu, medan acceleration beskriver hur hastigheten ändras. En bil som kör jämnt i 50 km/h har en hastighet men ingen acceleration. När den bromsar ändras hastigheten, och då finns en acceleration som riktas mot rörelseriktningen.',
          'För att beskriva en rörelse behöver du tre saker: ett startläge, en riktning och en tid. Utan att veta varifrån mätningen börjar går det inte att säga hur långt något har rört sig. Därför används en referenspunkt, till exempel en dörr eller en mållinje, och alla sträckor mäts från den. Rörelse är alltid relativ: en passagerare i ett tåg sitter stilla i förhållande till sätet men rör sig snabbt i förhållande till marken utanför.',
        ],
      },
      {
        heading: 'Krafter i vardagen',
        paragraphs: [
          'En kraft kan inte ses direkt, men du ser dess verkan. När du drar i en vagn verkar en kraft från din hand, och när du släpper vagnen fortsätter den en bit innan den stannar. Det är friktionen mellan hjulen och marken som bromsar. Om du knuffar en bok över bordet verkar friktion mellan boken och bordet åt motsatt håll.',
          'Krafter verkar ofta i par och kan ta ut varandra. En bok som ligger stilla på ett bord påverkas av tyngdkraften nedåt och en lika stor kraft från bordet uppåt. Eftersom krafterna är lika stora och motsatta rör sig boken inte. När du lyfter boken blir din kraft större än tyngdkraften, och boken rör sig uppåt.',
          'Krafter märks genom sina effekter och kan delas in efter hur de verkar. En kraft kan sätta igång en rörelse, bromsa den, ändra riktning eller deformera ett föremål. När du trycker ihop en fjäder ändrar kraften formen, och när du sparkar en boll ändrar den rörelsen. Att kunna skilja på dessa effekter hjälper dig att förklara vad som händer i en situation i stället för att bara säga att det blev en kraft.',
        ],
      },
      {
        heading: 'Mäta och jämföra rörelser',
        paragraphs: [
          'För att jämföra rörelser rättvist måste du mäta på samma sätt varje gång. Använd samma sträcka, samma tidtagning och samma underlag. Upprepa mätningen flera gånger och räkna ut ett medelvärde, eftersom en enstaka mätning kan bli fel.',
          'Ett experiment kan till exempel undersöka hur långt en leksaksbil rullar på olika underlag. Då är underlaget den faktor du ändrar, medan bil, startsträcka och knuff ska hållas lika. Annars vet du inte om det var underlaget eller knuffen som påverkade resultatet.',
          'En rättvis jämförelse av rörelser kräver att du mäter samma sak på samma sätt. Använd samma sträcka och samma tidtagning för alla försök, och gör flera mätningar så att du kan se om resultatet är stabilt. Medelvärdet av flera mätningar är säkrare än en enda, och om ett värde avviker kraftigt bör du undersöka varför innan du använder det.',
        ],
      },
    ],
    concepts: [
      { term: 'kraft', text: 'En påverkan som kan starta, stoppa eller ändra en rörelse, till exempel en knuff, tyngdkraft eller friktion.' },
      { term: 'rörelse', text: 'När ett föremål ändrar läge i förhållande till sin omgivning.' },
      { term: 'hastighet', text: 'Sträcka per tidsenhet, till exempel meter per sekund, som beskriver hur snabbt något rör sig.' },
      { term: 'acceleration', text: 'Hur snabbt hastigheten ändras, till exempel när en bil bromsar eller ökar farten.' },
      { term: 'kraftbild', text: 'En enkel ritning där pilar visar vilka krafter som verkar på ett föremål och åt vilket håll.' },
    ],
    example: {
      title: 'Genomfört exempel: mät en leksaksbils hastighet',
      steps: [
        { label: '1. Mät sträckan', text: 'Mät upp 3 meter på golvet med ett måttband.' },
        { label: '2. Mät tiden', text: 'Starta tidtagningen när bilen passerar startlinjen och stanna när den passerar mållinjen.' },
        { label: '3. Räkna', text: 'Om bilen kör 3 meter på 2 sekunder blir hastigheten 3 / 2 = 1,5 m/s.' },
        { label: '4. Upprepa', text: 'Gör tre försök och räkna ut medelvärdet av hastigheterna.' },
        { label: '5. Jämför', text: 'Byt underlag till en matta och mät igen. Förklara skillnaden med friktion.' },
      ],
    },
    connections: [
      'Rörelse hänger ihop med kraft och friktion: utan en kraft som bromsar skulle ett föremål fortsätta röra sig. Kapitlet om tyngdkraft och friktion fördjupar detta.',
      'Hastighetsberäkningen återkommer i trafik och idrott, där sträcka och tid används för att jämföra prestationer.',
    ],
    summary: [
      'Rörelse beskrivs med sträcka och tid, och hastighet beräknas som sträcka delat med tid. Acceleration betyder att hastigheten ändras.',
      'Krafter kan starta, stoppa och ändra rörelser, och en kraftbild visar vilka krafter som verkar och åt vilket håll.',
    ],
    exam: [
      'Kunna förklara vad en kraft är och ge tre exempel på krafter.',
      'Kunna beräkna hastighet när sträcka och tid är kända, med rätt enhet.',
      'Kunna skilja på hastighet och acceleration.',
      'Kunna rita en enkel kraftbild för ett föremål som ligger stilla.',
      'Kunna planera en mätning där bara en faktor ändras.',
      'Kunna förklara varför ett föremål stannar trots att ingen knuffar det.',
    ],
    process: {
      title: 'Från vila till rörelse – vad krafterna gör',
      steps: [
        { label: '1. Krafterna på föremålet kartläggs', text: 'Rita alla krafter som verkar på föremålet som pilar från dess mitt. En låda på ett bord påverkas av tyngdkraft nedåt, normalkraft uppåt, dragkraft framåt och friktion bakåt.' },
        { label: '2. Resultanten bestäms', text: 'Summera krafterna med riktning. Drar du med 20 N framåt och friktionen är 12 N bakåt blir resultanten 8 N framåt. Är krafterna lika stora tar de ut varandra.' },
        { label: '3. Rörelsen ändras', text: 'En resultant som pekar i rörelsens riktning gör att föremålet ökar sin hastighet. Pekar resultanten bakåt minskar hastigheten, och är den noll är rörelsen jämn eller föremålet stilla.' },
        { label: '4. Hastigheten mäts', text: 'Hastighet är sträcka delad med tid. Går du 12 meter på 4 sekunder är hastigheten 3 meter per sekund, och det skrivs 3 m/s.' },
        { label: '5. Accelerationen beräknas', text: 'Acceleration är hur mycket hastigheten ändras per sekund. Ökar hastigheten från 0 till 6 m/s på 3 sekunder är accelerationen 2 m/s², alltså 2 meter per sekund varje sekund.' },
        { label: '6. Resultatet förklaras', text: 'Koppla mätningen till kraftbilden: större resultant ger snabbare ändring av hastigheten, och när dragkraften upphör bromsar friktionen föremålet till stillhet.' },
      ],
      note: 'Kraft behövs för att ändra rörelsen, inte för att hålla den igång. Ett föremål som rör sig jämnt påverkas av krafter som tar ut varandra.',
    },
    model: {
      title: 'Modell: sambandet mellan kraft, massa och acceleration',
      formula: 'resultant = massa · acceleration   (F = m · a)',
      symbols: [
        { symbol: 'F', meaning: 'resultanten av alla krafter', unit: 'newton, N' },
        { symbol: 'm', meaning: 'föremålets massa', unit: 'kilogram, kg' },
        { symbol: 'a', meaning: 'accelerationen', unit: 'meter per sekund i kvadrat, m/s²' },
      ],
      note: 'Exempel: en vagn med massan 2 kg och resultanten 4 N får accelerationen 4/2 = 2 m/s². Samma kraft på en tyngre vagn ger mindre acceleration.',
    },
    misconceptions: [
      { myth: 'Ett föremål som rör sig måste hela tiden påverkas av en kraft framåt.', correction: 'Rörelse kräver ingen kraft. Det som kräver kraft är att ändra rörelsen, och i vardagen bromsar friktion och luftmotstånd hela tiden.' },
      { myth: 'Hastighet och acceleration är samma sak.', correction: 'Hastighet är hur snabbt något rör sig, acceleration är hur hastigheten ändras. En bil kan ha hög hastighet och noll acceleration när den kör jämnt.' },
      { myth: 'Stora krafter ger alltid stor acceleration.', correction: 'Accelerationen beror på resultanten i förhållande till massan. En stor kraft på en mycket tung kropp kan ge liten acceleration.' },
      { myth: 'Man kan se en kraft.', correction: 'Kraft är en växelverkan och syns inte i sig. Det vi ser är effekten: en hastighetsändring, en deformation eller att ett föremål hålls kvar.' },
    ],

    pitfall: {
      myth: 'Att ett föremål stannar för att kraften tar slut.',
      correction: 'Föremålet stannar för att en motverkande kraft, oftast friktion, bromsar det. Utan friktion och luftmotstånd skulle det fortsätta röra sig.',
    },
    inquiry: 'Låt en leksaksbil rulla samma sträcka på tre underlag: bord, matta och tidningspapper. Mät tiden tre gånger per underlag och jämför medelhastigheterna. Förklara skillnaderna med friktion.',
    assessment: 'Du visar att du kan området när du kan mäta sträcka och tid, beräkna hastighet med enheter och förklara en rörelse med krafter.',
  },

  'Tyngdkraft och friktion': {
    figures: ['kraftdiagram'],
    intro: [
      'När du tappar en penna faller den mot golvet. Det beror på tyngdkraften, som drar alla föremål mot jordens centrum. När du sedan försöker skjuta pennan över bordet känner du ett motstånd, och det är friktionen mellan pennan och bordet. Två krafter som ständigt påverkar oss, men på olika sätt.',
      'I kapitlet lär du dig vad som påverkar hur snabbt något faller, hur friktion uppstår och hur man kan öka eller minska den. Du får också undersöka hur olika underlag påverkar hur långt ett föremål rullar.',
    ],
    parts: [
      {
        heading: 'Tyngdkraften',
        paragraphs: [
          'Tyngdkraften verkar mellan alla föremål med massa, men eftersom jorden är så stor märker vi mest av dess dragning. Tyngdkraften ger föremål en acceleration nedåt när de faller. I luft bromsas fallet av luftmotstånd, och därför faller en fjäder långsammare än en sten. I vakuum, där luftmotstånd saknas, faller alla föremål lika snabbt.',
          'Tyngdkraften beror på massan. Ett tyngre föremål påverkas av en större tyngdkraft, men det är också svårare att accelerera. Därför faller en tung sten och en lätt sten nästan lika snabbt när luftmotståndet är litet. Det är en viktig skillnad mellan massa och tyngd, som du fördjupar i nästa kapitel.',
          'Tyngdkraften verkar mellan alla föremål med massa, men vi märker den bara när ett av föremålen är mycket stort, som jorden. Kraften avtar med avståndet, vilket är anledningen till att en astronaut väger mindre på månen och att satelliter kan kretsa utan att falla ned. Tyngdkraften är också det som håller atmosfären på plats och gör att regnet faller nedåt.',
        ],
      },
      {
        heading: 'Friktion mellan ytor',
        paragraphs: [
          'Friktion uppstår när två ytor glider mot varandra eller försöker glida. Ytorna är aldrig helt släta, och ojämnheterna hakar i varandra. Ju grövre ytor och ju större kraft som pressar dem samman, desto större blir friktionen. Därför är det tyngre att dra en låda på grus än på ett slätt golv.',
          'Friktion kan vara till nytta eller till besvär. Den gör att du kan gå utan att halka, att bromsarna på en cykel fungerar och att du kan hålla i en penna. Samtidigt gör friktionen att maskiner slits och att energi försvinner som värme. Därför smörjer man rörliga delar med olja och använder lager.',
          'Friktionens storlek beror på hur ytorna ser ut, hur hårt de pressas mot varandra och vilka material som möts. Gummi mot asfalt ger högt grepp, medan metall mot is ger nästan inget. Friktionen omvandlar rörelseenergi till värme, vilket du kan känna när du gnider handflatorna mot varandra eller när bildäck blir varma efter en lång körning.',
        ],
      },
      {
        heading: 'Minska och öka friktion',
        paragraphs: [
          'För att minska friktionen kan du göra ytorna slätare, använda smörjmedel, byta från glidning till rullning eller minska kraften som pressar ytorna mot varandra. Hjul och kullager är exempel på rullning som minskar friktionen kraftigt, och det är därför en vagn är lättare att dra än en låda.',
          'För att öka friktionen kan du använda grövre material, som dubbdäck på is eller sand på en hal trappa. Friktion är också orsaken till att det blir varmt när du gnider händerna mot varandra: rörelseenergi omvandlas till värme. Den värme du känner är ett bevis på att friktionen utfört arbete.',
          'Friktion kan minskas med smörjmedel, som lägger ett tunt lager mellan ytorna, eller genom att använda hjul och kullager som rullar i stället för att glida. Den kan ökas genom mönster som leder bort vatten, genom tyngre belastning eller genom att välja material med högt grepp. Vilket som behövs beror på om du vill spara energi eller få kontroll, och ofta behövs båda i samma konstruktion.',
        ],
      },
    ],
    concepts: [
      { term: 'tyngdkraft', text: 'Den kraft som drar föremål mot jordens centrum och som gör att saker faller nedåt.' },
      { term: 'friktion', text: 'En kraft som verkar mellan ytor som glider mot varandra och som bromsar rörelsen.' },
      { term: 'luftmotstånd', text: 'Friktion mot luften som bromsar föremål i rörelse, till exempel en fallande fjäder.' },
      { term: 'broms', text: 'En anordning som ökar friktionen för att minska ett fordons hastighet.' },
      { term: 'smörjmedel', text: 'Ett ämne, som olja eller fett, som läggs mellan ytor för att minska friktionen.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök friktion på olika underlag',
      steps: [
        { label: '1. Ställ frågan', text: 'På vilket underlag rullar en bil längst?' },
        { label: '2. Förbered', text: 'Bygg en ramp med samma höjd och lägg tre underlag vid rampen: trä, tidning och handduk.' },
        { label: '3. Släpp', text: 'Släpp bilen från samma punkt på rampen varje gång.' },
        { label: '4. Mät', text: 'Mät hur långt bilen rullar efter rampen på varje underlag.' },
        { label: '5. Förklara', text: 'Längst på det släta underlaget, eftersom friktionen där är minst. Handduken ger mest friktion.' },
      ],
    },
    connections: [
      'Tyngdkraft och friktion hänger ihop med kapitlet om krafter och rörelse: tyngdkraften startar rörelsen nedåt och friktionen bromsar den.',
      'De hänger också ihop med energi: friktion omvandlar rörelseenergi till värme, vilket du kan känna när du gnider händerna.',
    ],
    summary: [
      'Tyngdkraften drar föremål mot jorden och ger dem acceleration nedåt. Friktion uppstår mellan ytor som glider mot varandra och bromsar rörelsen.',
      'Friktion kan minskas med släta ytor, smörjmedel eller hjul, och ökas med grövre material eller mer tryck.',
    ],
    exam: [
      'Kunna förklara vad tyngdkraft är och varför föremål faller.',
      'Kunna förklara varför en fjäder faller långsammare än en sten i luft men inte i vakuum.',
      'Kunna förklara hur friktion uppstår mellan två ytor.',
      'Kunna ge exempel på när friktion är nyttig och när den är ett problem.',
      'Kunna beskriva tre sätt att minska friktionen.',
      'Kunna förklara varför händer blir varma när man gnider dem mot varandra.',
    ],
    process: {
      title: 'Varför en låda glider och stannar',
      steps: [
        { label: '1. Lådan står stilla', text: 'Tyngdkraften drar lådan nedåt och underlaget håller emot med normalkraften. Krafterna är lika stora och motriktade, så lådan ligger kvar.' },
        { label: '2. Du börjar dra', text: 'När du drar framåt måste dragkraften först övervinna den vilofriktion som håller lådan fast mot underlaget.' },
        { label: '3. Lådan börjar röra sig', text: 'När dragkraften blir större än friktionen finns en resultant framåt och lådan accelererar. Nu är det rörelsefriktionen som bromsar.' },
        { label: '4. Du drar jämnt', text: 'Drar du med precis lika stor kraft som friktionen är resultanten noll och lådan glider med jämn hastighet. All kraft går åt till att övervinna friktionen.' },
        { label: '5. Du släpper', text: 'Nu finns bara friktionen kvar, och den pekar bakåt mot rörelsen. Resultanten bromsar lådan, som saktar in och till slut stannar.' },
        { label: '6. Underlaget avgör', text: 'På en grov yta är friktionen större och lådan stannar snabbare. På is är friktionen liten och lådan glider långt innan den stannar.' },
      ],
      note: 'Friktion uppstår där två ytor möts. Även mellan till synes släta ytor finns ojämnheter som hakar i varandra.',
    },
    model: {
      title: 'Modell: krafter i balans',
      formula: 'jämn rörelse eller vila: alla krafter tar ut varandra, resultanten = 0',
      symbols: [
        { symbol: 'tyngdkraft', meaning: 'dragning nedåt från jorden' },
        { symbol: 'normalkraft', meaning: 'underlagets kraft uppåt, vinkelrät mot ytan' },
        { symbol: 'dragkraft', meaning: 'kraften som försöker flytta föremålet' },
        { symbol: 'friktion', meaning: 'kraft som motverkar rörelsen mellan ytorna' },
      ],
      note: 'Modellen förklarar varför en tung bok ligger stilla på ett bord och varför en släde glider lättare på snö än på grus.',
    },
    misconceptions: [
      { myth: 'Friktion är alltid något dåligt som ska bort.', correction: 'Utan friktion skulle du inte kunna gå, cykla eller bromsa. Friktion behövs för greppet, men kan minskas där den stjäl energi.' },
      { myth: 'Tyngdkraften blir mindre när ett föremål ligger stilla.', correction: 'Tyngdkraften verkar hela tiden och beror på massan. Att föremålet ligger stilla beror på att normalkraften tar ut tyngdkraften.' },
      { myth: 'Tunga föremål faller alltid snabbare än lätta.', correction: 'Utan luftmotstånd faller alla föremål med samma acceleration. I luft faller ett tungt föremål ofta snabbare eftersom luftmotståndet bromsar det lätta mer.' },
      { myth: 'Ett föremål stannar för att kraften tar slut.', correction: 'Föremålet stannar för att en kraft bromsar det, oftast friktion eller luftmotstånd. Krafter försvinner inte, de verkar mellan föremål.' },
    ],

    pitfall: {
      myth: 'Att tyngre föremål alltid faller snabbare än lätta.',
      correction: 'Utan luftmotstånd faller alla föremål lika snabbt oavsett massa. I luft kan ett lätt föremål med stor yta bromsas mer och därför falla långsammare.',
    },
    inquiry: 'Lägg en bok på ett bord och dra den med en dynamometer eller gummisnodd. Mät hur mycket kraft som behövs på bordet och på en handduk. Jämför och förklara skillnaden med friktion.',
    assessment: 'Du visar att du kan området när du kan förklara tyngdkraft och friktion, ge exempel på deras nytta och problem och motivera hur friktion kan ändras.',
  },

  'Massa och tyngd': {
    figures: ['massa-tyngd'],
    intro: [
      'Massa och tyngd blandas ofta ihop, men de betyder olika saker. Massa är mängden materia i ett föremål och mäts i kilogram. Tyngd är den kraft som tyngdkraften utövar på massan och mäts i newton. Din massa ändras inte om du reser till månen, men din tyngd blir ungefär sex gånger mindre.',
      'I det här kapitlet lär du dig skilja på begreppen, mäta massa med en våg och tyngd med en dynamometer, och förklara varför en astronaut kan hoppa högre på månen än på jorden.',
    ],
    parts: [
      {
        heading: 'Massa är mängden materia',
        paragraphs: [
          'Massan beskriver hur mycket materia ett föremål innehåller och ändras inte när föremålet flyttas. En sten med massan 1 kg har samma massa på jorden, på månen och i rymden. Massan mäts med en balansvåg eller en digital våg och anges i kilogram eller gram.',
          'Två föremål med samma volym kan ha olika massa, eftersom de kan bestå av olika ämnen med olika densitet. En liter vatten har massan ungefär 1 kg, medan en liter luft har en mycket mindre massa. Massan är alltså en egenskap hos själva materian, inte hos platsen där föremålet befinner sig.',
          'Massan är en grundläggande egenskap som inte beror på tyngdkraften. Ett föremål med massan 1 kg har samma massa på jorden, på månen och i rymden, eftersom det innehåller lika många partiklar. Massan påverkar hur trögt föremålet är att sätta i rörelse och hur mycket energi som krävs för att värma det, vilket är anledningen till att en full gryta tar längre tid att koka upp än en tom.',
        ],
      },
      {
        heading: 'Tyngd är en kraft',
        paragraphs: [
          'Tyngd är den kraft som verkar på ett föremål på grund av tyngdkraften. Den mäts i newton med en dynamometer eller fjädervåg. På jorden ger en massa på 1 kg en tyngd på ungefär 10 newton, eftersom tyngdaccelerationen är cirka 9,8 meter per sekund i kvadrat.',
          'På månen är tyngdaccelerationen ungefär en sjättedel av jordens. Därför blir tyngden på månen cirka 1,6 newton för 1 kg, medan massan fortfarande är 1 kg. Det är därför astronauter kan hoppa högre på månen: deras muskler kan lyfta samma massa med mindre kraft.',
          'Tyngd mäts i newton och är alltså en kraft, inte en mängd materia. Det gör att tyngden kan användas när du ska beräkna hur mycket en konstruktion belastas eller hur stor kraft en lina måste hålla. Två föremål med samma massa har samma tyngd på samma plats, men ett av dem kan belasta en yta mer om det har mindre area, eftersom trycket blir högre.',
        ],
      },
      {
        heading: 'Mäta massa och tyngd rätt',
        paragraphs: [
          'När du mäter massa ska vågen stå plant och föremålet ligga stilla. En balansvåg jämför massan med kända vikter, medan en digital våg mäter kraften och räknar om den till massa. Därför visar en digital våg fel om den används på en annan planet eller i en hiss som accelererar.',
          'En dynamometer mäter tyngden direkt genom att en fjäder dras ut. Du läser av kraften i newton, inte i kilogram. Att skriva "vikten är 5 kg" är vanligt i vardagsspråk, men i fysiken skiljer vi på massa i kilogram och tyngd i newton.',
          'Vid mätning är det viktigt att instrumentet är anpassat till det du ska mäta. En balansvåg jämför massor och påverkas inte av tyngdkraften, medan en fjädervåg mäter kraft och därför visar olika på olika platser. Digitala vågar i hemmet är oftast kalibrerade för jordens tyngdacceleration och visar därför massa, trots att de egentligen mäter kraft.',
        ],
      },
    ],
    concepts: [
      { term: 'massa', text: 'Mängden materia i ett föremål, mätt i kilogram eller gram. Massan ändras inte när föremålet flyttas.' },
      { term: 'tyngd', text: 'Den kraft som tyngdkraften utövar på en massa, mätt i newton med en dynamometer.' },
      { term: 'newton', text: 'Enheten för kraft. På jorden motsvarar 1 kg ungefär 10 newton.' },
      { term: 'tyngdacceleration', text: 'Den acceleration som tyngdkraften ger föremål, ungefär 9,8 meter per sekund i kvadrat på jorden.' },
      { term: 'dynamometer', text: 'Ett mätinstrument med fjäder som mäter kraft, till exempel tyngd, i newton.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför massa och tyngd',
      steps: [
        { label: '1. Väg massan', text: 'Väg en väska på en digital våg. Den visar till exempel 2 kg.' },
        { label: '2. Mät tyngden', text: 'Häng väskan i en dynamometer. Den visar ungefär 20 newton på jorden.' },
        { label: '3. Räkna', text: 'Tyngd = massa · tyngdacceleration, alltså 2 kg · 10 m/s² = 20 N.' },
        { label: '4. Byt plats', text: 'På månen skulle dynamometern visa cirka 3,2 N, men massan är fortfarande 2 kg.' },
        { label: '5. Slutsats', text: 'Massan är konstant, medan tyngden beror på var föremålet befinner sig.' },
      ],
    },
    connections: [
      'Massa och tyngd hänger ihop med kapitlet om tyngdkraft: tyngden är den kraft som tyngdkraften ger en massa. De hänger också ihop med densitet, eftersom massa och volym tillsammans beskriver ett ämne.',
      'I rymden och på andra planeter blir skillnaden tydlig, vilket knyter ihop fysiken med astronomi.',
    ],
    summary: [
      'Massa är mängden materia och mäts i kilogram, medan tyngd är en kraft och mäts i newton. Massan är densamma överallt, men tyngden beror på tyngdaccelerationen på platsen.',
      'På månen är tyngden ungefär en sjättedel av tyngden på jorden, trots att massan är oförändrad.',
    ],
    exam: [
      'Kunna förklara skillnaden mellan massa och tyngd.',
      'Kunna ange enheterna kilogram och newton och vad de mäter.',
      'Kunna beräkna tyngden för en given massa på jorden.',
      'Kunna förklara varför massan inte ändras på månen men tyngden gör det.',
      'Kunna beskriva hur en balansvåg och en dynamometer fungerar.',
      'Kunna förklara varför en digital våg kan visa fel i en accelererande hiss.',
    ],
    process: {
      title: 'Mäta massa och tyngd på rätt sätt',
      steps: [
        { label: '1. Bestäm vad som ska mätas', text: 'Ska du veta hur mycket materia föremålet innehåller mäter du massan. Ska du veta hur hårt det dras nedåt mäter du tyngden. Frågan avgör vilket instrument du väljer.' },
        { label: '2. Nollställ vågen', text: 'En balansvåg ska stå still och visa noll innan föremålet läggs på. Då mäts bara föremålets massa och inte kärlets eller underlagets.' },
        { label: '3. Mät massan', text: 'Lägg föremålet på vågens platta och läs av värdet i kilogram eller gram. Massan ändras inte om du flyttar föremålet till en annan plats.' },
        { label: '4. Häng upp dynamometern', text: 'En dynamometer fästs i föremålet och hålls så att det hänger stilla. Fjädern sträcks av tyngdkraften, och skalan visar tyngden i newton.' },
        { label: '5. Läs av och kontrollera', text: 'Jämför värdet med massan gånger 9,8. Ett föremål med massan 1 kg ska visa ungefär 9,8 N. Stämmer det inte har du läst av fel eller använt fel instrument.' },
        { label: '6. Förklara skillnaden', text: 'Massan är lika stor överallt, medan tyngden beror på var du är. På månen är tyngdaccelerationen ungefär en sjättedel, så samma föremål väger mindre där.' },
      ],
    },
    model: {
      title: 'Modell: sambandet mellan tyngd och massa',
      formula: 'tyngd = massa · tyngdacceleration   (F = m · g)',
      symbols: [
        { symbol: 'F', meaning: 'tyngden, alltså kraften nedåt', unit: 'newton, N' },
        { symbol: 'm', meaning: 'massan', unit: 'kilogram, kg' },
        { symbol: 'g', meaning: 'tyngdaccelerationen, cirka 9,8 på jorden', unit: 'newton per kilogram, N/kg' },
      ],
      note: 'Exempel: en ryggsäck med massan 5 kg har tyngden 5 · 9,8 = 49 N på jorden. På månen, där g är cirka 1,6 N/kg, blir tyngden 5 · 1,6 = 8 N.',
    },
    misconceptions: [
      { myth: 'Massa och vikt är samma sak.', correction: 'Massa mäts i kilogram och ändras inte. Tyngd är en kraft som mäts i newton och beror på var föremålet befinner sig.' },
      { myth: 'Man väger sig i kilogram för att få reda på tyngden.', correction: 'En badrumsvåg visar massa i kilogram. Tyngden får du genom att multiplicera massan med tyngdaccelerationen.' },
      { myth: 'En astronaut svävar i rymden för att det inte finns någon massa där.', correction: 'Astronautens massa är oförändrad. Det som saknas är en stor närliggande himlakropp som ger tyngdkraft, och därmed en tyngd som håller kvar foten på golvet.' },
      { myth: 'Tyngdaccelerationen är olika för tunga och lätta föremål.', correction: 'Alla föremål påverkas av samma tyngdacceleration på en given plats. Att tunga föremål faller snabbare i luft beror på luftmotståndet, inte på g.' },
    ],

    pitfall: {
      myth: 'Att massa och vikt är samma sak och att något blir lättare i rymden.',
      correction: 'Massan är oförändrad i rymden, men tyngden blir mindre eftersom tyngdkraften är svagare. Det är tyngden, inte massan, som ändras.',
    },
    inquiry: 'Väg tre föremål med en digital våg och mät deras tyngd med en dynamometer. Jämför värdena och räkna ut tyngden per kilogram. Förklara varför kvoten är ungefär densamma.',
    assessment: 'Du visar att du kan området när du kan skilja på massa och tyngd, använda rätt enheter och förklara skillnaden med ett exempel från en annan planet.',
  },

  'Magnetism': {
    figures: ['magnetfalt'],
    intro: [
      'En magnet kan lyfta ett gem men inte ett mynt av aluminium. Magnetism verkar bara på vissa material, och kraften kan gå genom papper och glas. I det här kapitlet lär du dig vad ett magnetfält är, hur poler fungerar och hur en kompass kan visa riktning.',
      'Du ska kunna undersöka vilka material som är magnetiska, förklara varför två magneter kan stöta bort varandra och beskriva hur magnetism används i vardagen.',
    ],
    parts: [
      {
        heading: 'Poler och magnetfält',
        paragraphs: [
          'Varje magnet har två poler, en nordpol och en sydpol. Lika poler stöter bort varandra, medan olika poler drar till varandra. Kraften verkar i ett område runt magneten som kallas magnetfält. Fältet är starkast vid polerna och avtar med avståndet.',
          'Jordens inre fungerar som en stor magnet, och därför ställer sig en kompassnål i nord-sydlig riktning. Kompassens nordpol pekar mot jordens magnetiska nordpol. Magnetfältet kan göras synligt med järnfilspån, som lägger sig i linjer runt magneten.',
          'En magnet har alltid två poler, även om den delas i mindre bitar. Delar du en stavmagnet får varje bit en ny nordpol och sydpol, eftersom magnetismen uppstår i materialets inre struktur och inte kan isoleras till ena änden. Magnetfältet är starkast nära polerna och avtar med avståndet, vilket du kan se genom att fältlinjerna ligger tätare där.',
        ],
      },
      {
        heading: 'Magnetiska material',
        paragraphs: [
          'Bara vissa material påverkas starkt av magneter: järn, kobolt och nickel. De kallas ferromagnetiska. Aluminium, koppar, glas, trä och plast dras inte till en magnet. Av detta följer att en magnet inte kan användas för att testa om något är metall, eftersom många metaller inte är magnetiska.',
          'En magnet kan också magnetisera ett järnföremål tillfälligt. Om du stryker en nål mot en magnet kan nålen bli en svag magnet och lyfta små gem. När du värmer eller slår på nålen förlorar den sin magnetisering, eftersom partiklarnas riktning störs.',
          'Ett material som dras till en magnet kallas ferromagnetiskt och innehåller järn, nickel eller kobolt. I dessa material kan de små magnetiska områdena riktas in och förstärka varandra, vilket gör att materialet dras mot magneten. Uppvärmning kan förstöra ordningen, och därför tappar en magnet sin kraft om den hettas upp kraftigt.',
        ],
      },
      {
        heading: 'Magnetism i vardagen',
        paragraphs: [
          'Magneter finns i högtalare, hårddiskar, dörrlås, cykeldynamor och hissar. I en högtalare får en magnet en spole att vibrera och skapa ljud. I återvinningen används starka magneter för att sortera ut järnskrot från annat avfall.',
          'Magnetism hänger också ihop med elektricitet. När en elektrisk ström går genom en ledning bildas ett magnetfält, och en magnet kan i sin tur skapa en ström i en ledning. Det är grunden för elmotorer och generatorer, som du möter i kapitlet om elektricitet.',
          'Magnetism används i högtalare, elmotorer, dörrlås, kreditkort och hårddiskar. I en högtalare får en spole i ett magnetfält membranet att svänga, och i en elmotor får magnetfält en axel att rotera. Magnetismen är också grunden för att generera el i kraftverk, där en magnet roterar inuti en spole och driver en ström.',
        ],
      },
    ],
    concepts: [
      { term: 'magnet', text: 'Ett föremål som har ett magnetfält och kan dra till sig vissa material, med en nordpol och en sydpol.' },
      { term: 'magnetfält', text: 'Det område runt en magnet där magnetiska krafter verkar och där järnfilspån ställer sig i linjer.' },
      { term: 'pol', text: 'Änden av en magnet. Lika poler stöter bort varandra och olika poler drar till varandra.' },
      { term: 'ferromagnetisk', text: 'Ett material som dras starkt till magneter, till exempel järn, kobolt och nickel.' },
      { term: 'kompass', text: 'Ett instrument med en magnetnål som ställer sig i jordens magnetfält och visar riktning.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök vilka material som är magnetiska',
      steps: [
        { label: '1. Samla material', text: 'Ett gem, ett aluminiummynt, en träpinne, en glasbit och en plastbit.' },
        { label: '2. Testa', text: 'Håll en magnet nära varje föremål utan att röra det.' },
        { label: '3. Observera', text: 'Bara gemet dras till magneten. Aluminiummyntet påverkas inte.' },
        { label: '4. Slutsats', text: 'Järn är magnetiskt, aluminium är det inte. Alla metaller är alltså inte magnetiska.' },
        { label: '5. Pröva', text: 'Testa om magneten drar genom ett papper. Fältet verkar även genom papperet.' },
      ],
    },
    connections: [
      'Magnetism hänger ihop med elektricitet: ström skapar magnetfält och magnetfält kan skapa ström. Kapitlen om elektricitet och energi bygger vidare på detta.',
      'Kompassen knyter ihop magnetism med geografi och navigation, och magnetsortering används i återvinning av metall.',
    ],
    summary: [
      'Magneter har en nordpol och en sydpol, och lika poler stöter bort varandra. Magnetfältet är starkast vid polerna och kan verka genom papper och glas.',
      'Bara vissa material, som järn, kobolt och nickel, dras starkt till magneter. Magnetism används i kompasser, högtalare och återvinning.',
    ],
    exam: [
      'Kunna beskriva en magnets poler och hur de påverkar varandra.',
      'Kunna förklara vad ett magnetfält är.',
      'Kunna namnge tre magnetiska material.',
      'Kunna förklara varför en kompass visar norr.',
      'Kunna beskriva ett experiment som visar magnetfältet med järnfilspån.',
      'Kunna ge exempel på hur magnetism används i vardagen.',
    ],
    process: {
      title: 'Så hittar en kompass norr',
      steps: [
        { label: '1. Nålen är magnetisk', text: 'Kompassnålen är en liten magnet med en nordpol och en sydpol. Den är lätt upphängd så att den kan vrida sig fritt i planet.' },
        { label: '2. Jorden har ett magnetfält', text: 'Jordens inre fungerar som en stor magnet, och därför finns ett magnetfält runt hela jorden. Fältlinjerna går ut från området nära nordpolen och in igen nära sydpolen.' },
        { label: '3. Polerna påverkar varandra', text: 'Nålens nordpol dras mot jordens magnetiska nordområde, som i själva verket är en magnetisk sydpol. Lika poler stöter bort varandra och olika poler drar i varandra.' },
        { label: '4. Nålen ställer in sig', text: 'Nålen vrider sig tills den ligger längs med fältlinjerna. Då pekar den ena änden mot norr och den andra mot söder, och du kan orientera kartan.' },
        { label: '5. Omgivningen kan störa', text: 'Järnföremål, högtalare och telefoner kan skapa egna magnetfält som drar nålen åt sidan. Därför ska kompassen hållas borta från sådant när du mäter riktning.' },
        { label: '6. Riktningen kontrolleras', text: 'Jämför kompassens riktning med en känd linje i terrängen eller med kartans nordpil. Missvisningen mot den geografiska nordpolen är liten i Sverige men finns.' },
      ],
      note: 'En kompass visar magnetisk nord, inte geografisk nord. Skillnaden kallas missvisning och beror på att jordens magnetfält inte är exakt riktat mot rotationsaxeln.',
    },
    model: {
      title: 'Modell: magnetfältets uppbyggnad',
      formula: 'fältlinjer går utanför magneten från nordpol till sydpol',
      symbols: [
        { symbol: 'nordpol (N)', meaning: 'den pol som en kompassnål pekar mot' },
        { symbol: 'sydpol (S)', meaning: 'den pol som nålens andra ände pekar mot' },
        { symbol: 'fältlinje', meaning: 'tänkt linje som visar fältets riktning, tätare linjer betyder starkare fält' },
        { symbol: 'ferromagnetisk', meaning: 'material som dras till en magnet, till exempel järn' },
      ],
      note: 'Fältet är starkast vid polerna och avtar snabbt med avståndet. Därför orkar en magnet bara lyfta små föremål en bit ifrån sig.',
    },
    misconceptions: [
      { myth: 'Magneter drar till sig alla metaller.', correction: 'Bara järn, nickel och kobolt dras starkt till en magnet. Aluminium, koppar och guld påverkas praktiskt taget inte.' },
      { myth: 'En magnet tappar sin kraft om den ligger nära en annan magnet.', correction: 'Magneter kan påverka varandra och försvaga varandra om de förvaras fel, men en magnet blir inte kraftlös av att möta en annan magnet en kort stund.' },
      { myth: 'Kompassen pekar mot nordpolen eftersom nordpolen är magnetisk nordpol.', correction: 'Jordens magnetiska nordområde är egentligen en magnetisk sydpol, och det är därför nålens nordpol dras dit.' },
      { myth: 'Magnetism och elektricitet är helt skilda saker.', correction: 'De hänger ihop: en strömförande ledare skapar ett magnetfält, och ett föränderligt magnetfält kan ge upphov till ström i en ledare.' },
    ],

    pitfall: {
      myth: 'Att magneter drar till alla metaller.',
      correction: 'Bara vissa material, främst järn, kobolt och nickel, påverkas starkt. Aluminium, koppar och guld dras inte till en magnet.',
    },
    inquiry: 'Lägg en magnet under ett papper och strö järnfilspån ovanpå. Rita av mönstret och jämför med en stavmagnet och en hästskomagnet. Förklara var fältet är starkast.',
    assessment: 'Du visar att du kan området när du kan förklara poler och magnetfält, sortera material efter magnetism och ge exempel på användning i vardagen.',
  },

  'Elektricitet och enkla elektriska kretsar': {
    figures: ['krets'],
    intro: [
      'En lampa lyser när den är kopplad till ett batteri med två sladdar. Strömmen måste kunna gå i en sluten krets från batteriets ena pol, genom lampan och tillbaka till den andra polen. Bryts kretsen någonstans slocknar lampan. I det här kapitlet lär du dig bygga enkla kretsar och förklara skillnaden mellan ledare och isolatorer.',
      'Du ska också kunna förklara varför en kortslutning är farlig, hur en strömbrytare fungerar och varför batterier har två poler.',
    ],
    parts: [
      {
        heading: 'Den slutna kretsen',
        paragraphs: [
          'Ett batteri har en pluspol och en minuspol. När polerna kopplas samman genom en ledning och en lampa kan ström flyta. Kretsen måste vara sluten hela vägen, annars går ingen ström. Det är därför en trasig sladd eller en öppen strömbrytare får lampan att slockna.',
          'I en seriekoppling sitter komponenterna efter varandra, och strömmen går genom alla i tur och ordning. Om en lampa går sönder slocknar hela kretsen. I en parallellkoppling har varje lampa en egen väg, och då kan de andra lysa även om en går sönder. Det är så lamporna hemma är kopplade.',
          'En krets måste vara sluten för att ström ska gå, och den måste innehålla en spänningskälla. Komponenterna kan kopplas i serie, då strömmen går genom alla i tur och ordning, eller parallellt, då strömmen delar sig i flera vägar. I serie slocknar hela kretsen om en lampa går sönder, medan de andra lamporna i en parallellkoppling fortsätter att lysa.',
        ],
      },
      {
        heading: 'Ledare och isolatorer',
        paragraphs: [
          'Material som leder ström kallas ledare. Metaller som koppar, aluminium och järn leder bra, och därför är sladdar gjorda av koppar. Material som inte leder ström kallas isolatorer, till exempel plast, glas, torrt trä och gummi. Isolatorn runt en sladd skyddar dig från att få ström genom kroppen.',
          'Kroppen leder också ström, särskilt om huden är fuktig. Därför ska du aldrig röra en strömförande ledning med våta händer eller sticka in föremål i ett vägguttag. Vatten med salter leder bättre än rent vatten, vilket är en anledning till att el och vatten ska hållas åtskilda.',
          'Om ett material leder ström beror på om det finns laddningar som kan röra sig fritt. Metaller har fria elektroner och leder bra, medan plast och glas håller sina elektroner bundna och leder nästan inte alls. Vatten med salt i leder ström eftersom det finns joner som kan flytta sig, vilket är skälet till att man aldrig ska hantera el med våta händer.',
        ],
      },
      {
        heading: 'Kortslutning och säkerhet',
        paragraphs: [
          'En kortslutning uppstår när strömmen kan gå en väg med mycket litet motstånd, utan att passera en lampa eller annan komponent. Då blir strömmen stark, ledningarna kan bli heta och batteriet kan skadas. I hemmet finns säkringar och jordfelsbrytare som bryter strömmen vid fel.',
          'Ett batteri har begränsad energi. När det är slut måste det laddas eller bytas. Att koppla ihop batteriets poler direkt med en ledning är farligt och ska aldrig göras i försök. Använd alltid en lampa eller ett motstånd i kretsen.',
          'En kortslutning uppstår när strömmen får en väg med mycket låg resistans förbi den komponent som skulle begränsa den. Då blir strömmen mycket stor på kort tid, ledningen hettas upp och ett batteri kan börja brinna. Säkringar och jordfelsbrytare finns för att bryta strömmen innan skadan blir stor.',
        ],
      },
    ],
    concepts: [
      { term: 'strömkrets', text: 'En sluten väg där elektrisk ström kan gå från en pol genom komponenter och tillbaka till den andra polen.' },
      { term: 'ledare', text: 'Ett material som leder elektrisk ström bra, till exempel koppar, aluminium och järn.' },
      { term: 'isolator', text: 'Ett material som inte leder ström, till exempel plast, glas och gummi, och som används för att skydda.' },
      { term: 'kortslutning', text: 'När strömmen kan gå en väg med mycket litet motstånd, vilket ger stark ström och risk för brand.' },
      { term: 'strömbrytare', text: 'En komponent som öppnar eller sluter kretsen så att strömmen kan slås av och på.' },
    ],
    example: {
      title: 'Genomfört exempel: bygg en sluten krets',
      steps: [
        { label: '1. Material', text: 'Batteri, lamphållare med lampa, två sladdar och en strömbrytare.' },
        { label: '2. Koppla', text: 'Koppla sladd från pluspolen till strömbrytaren och vidare till lampan.' },
        { label: '3. Slut kretsen', text: 'Koppla lampan tillbaka till batteriets minuspol.' },
        { label: '4. Testa', text: 'Slå på brytaren. Lampan lyser när kretsen är sluten och slocknar när den öppnas.' },
        { label: '5. Pröva material', text: 'Sätt in ett gem, en plastbit och en penna i kretsen och avgör vilka som leder ström.' },
      ],
    },
    connections: [
      'Elektricitet hänger ihop med magnetism: ström skapar magnetfält, och magneter används i motorer och generatorer. Kapitlet om energi förklarar hur elektrisk energi omvandlas till ljus och värme.',
      'Säkerhet kring el knyter ihop fysiken med vardagen: samma principer gäller i hemmet som i klassrummet.',
    ],
    summary: [
      'Elektrisk ström kräver en sluten krets. Ledare släpper igenom ström, medan isolatorer skyddar och stoppar den. Seriekoppling och parallellkoppling påverkar vad som händer om en lampa går sönder.',
      'Kortslutning ger stark ström och är farlig, och el ska alltid hanteras med torra händer och rätt skydd.',
    ],
    exam: [
      'Kunna förklara vad som krävs för att en lampa ska lysa.',
      'Kunna rita en enkel sluten krets med batteri, lampa och brytare.',
      'Kunna skilja på ledare och isolatorer med exempel.',
      'Kunna förklara skillnaden mellan serie- och parallellkoppling.',
      'Kunna förklara vad en kortslutning är och varför den är farlig.',
      'Kunna ange tre säkerhetsregler för el.',
    ],
    process: {
      title: 'Strömmen genom en sluten krets',
      steps: [
        { label: '1. Batteriet ger spänning', text: 'Batteriet har en pluspol och en minuspol, och mellan dem finns en elektrisk spänning. Spänningen är den drivkraft som kan få laddningar att röra sig.' },
        { label: '2. Kretsen sluts', text: 'Med strömbrytaren sluten bildar batteri, ledare och lampa en obruten väg. Är kretsen öppen kan ingen ström gå, hur starkt batteriet än är.' },
        { label: '3. Strömmen börjar gå', text: 'Laddningarna rör sig genom ledningen från minuspolen genom lampan till pluspolen i batteriet. Utanför batteriet ritas strömmen från plus till minus.' },
        { label: '4. Lampan lyser', text: 'När strömmen passerar lampans tunna tråd hettas tråden upp så mycket att den lyser. Energin kommer från batteriets kemiska energi.' },
        { label: '5. Ledare och isolatorer', text: 'Strömmen går lätt genom ledare som koppar och aluminium. Isolatorer som plast och gummi leder nästan inte alls och används därför runt ledningarna.' },
        { label: '6. Kretsen bryts', text: 'Öppnas strömbrytaren tar vägen slut och strömmen upphör direkt. Lampan slocknar eftersom det inte längre finns någon sluten väg för laddningarna.' },
      ],
      note: 'En kortslutning är en väg med mycket låg resistans förbi lampan. Då blir strömmen stor, ledningen het och batteriet kan skadas.',
    },
    model: {
      title: 'Modell: den slutna kretsens delar',
      formula: 'sluten krets = spänningskälla + ledare + komponent + återledning',
      symbols: [
        { symbol: 'spänning (U)', meaning: 'drivkraften från batteriet, mäts i volt, V' },
        { symbol: 'ström (I)', meaning: 'laddningar som passerar per sekund, mäts i ampere, A' },
        { symbol: 'ledare', meaning: 'material som leder ström, till exempel koppar' },
        { symbol: 'isolator', meaning: 'material som hindrar ström, till exempel plasthöljet' },
      ],
      note: 'Rita alltid kretsen som ett slutet varv innan du kopplar. Då syns det direkt om strömbrytaren, lampan och batteriet verkligen ingår i samma väg.',
    },
    misconceptions: [
      { myth: 'Strömmen förbrukas i lampan och blir mindre längs ledningen.', correction: 'Lika stor ström passerar alla ställen i en seriekopplad krets. Det som förbrukas är energi, inte laddningar.' },
      { myth: 'Ett batteri har ström i sig som töms ut.', correction: 'Batteriet har kemisk energi som omvandlas till elektrisk energi. Strömmen uppstår i kretsen när den sluts, och batteriet driver den så länge energin räcker.' },
      { myth: 'Det är farligt att ta i en ledning även om den är isolerad.', correction: 'Ett helt plastöverdrag skyddar, eftersom plast är isolator. Farligt blir det först om isoleringen är skadad eller om du rör oisolerade delar.' },
      { myth: 'En lampa lyser starkare ju längre ledning man använder.', correction: 'Längre ledning ger högre resistans och lampan lyser svagare. Det märks till exempel på svaga ficklampor med långa tunna sladdar.' },
    ],

    pitfall: {
      myth: 'Att strömmen bara behöver gå från batteriet till lampan.',
      correction: 'Strömmen måste gå hela vägen tillbaka till batteriets andra pol. Om returvägen saknas är kretsen inte sluten och lampan lyser inte.',
    },
    inquiry: 'Bygg en krets med batteri, lampa och två sladdar. Testa att sätta in gem, plast, trä, glas och blyertspenna i kretsen. Gör en tabell över vilka material som leder ström.',
    assessment: 'Du visar att du kan området när du kan bygga en sluten krets, förklara ledare och isolatorer och redogöra för varför kortslutning är farlig.',
  },

  'Ljus och skuggor': {
    figures: ['skugga'],
    intro: [
      'Ljus gör att vi kan se. Det kommer från en ljuskälla, som solen, en lampa eller en låga, och färdas rakt fram tills det träffar något. När ljuset blockeras av ett föremål bildas en skugga bakom det. I det här kapitlet lär du dig hur ljus utbreder sig, hur skuggor uppstår och hur speglar ändrar ljusets riktning.',
      'Du ska också kunna förklara varför skuggan blir större när föremålet flyttas närmare ljuskällan och varför du ser dig själv i en spegel.',
    ],
    parts: [
      {
        heading: 'Ljuset färdas rakt fram',
        paragraphs: [
          'Ljus utbreder sig i räta linjer från en ljuskälla. Det är därför du kan se en tydlig kant på en skugga och därför en solstråle genom en springa bildar ett rakt streck. Ljus behöver inget ämne för att färdas och går mycket snabbare än ljud, ungefär 300 000 kilometer per sekund i vakuum.',
          'Ett föremål som släpper igenom ljus kallas genomskinligt, till exempel glas. Ett föremål som släpper igenom lite ljus men sprider det kallas genomskinligt grumligt, som frostat glas. Ett ogenomskinligt föremål, som en bok, släpper inte igenom ljus alls och ger en tydlig skugga.',
          'Att ljuset går rakt fram kan du se på en ljusstråle som faller in genom en springa. Det är också därför en skugga har samma form som föremålet som kastar den. Ljuset kan ändra riktning först när det träffar en yta och reflekteras eller bryts, som när en pinne ser bruten ut i vattnet.',
        ],
      },
      {
        heading: 'Skuggor och deras storlek',
        paragraphs: [
          'En skugga uppstår där ljuset blockeras. Skuggans storlek beror på föremålets storlek, avståndet mellan ljuskällan och föremålet och avståndet till ytan där skuggan faller. Ju närmare ljuskällan föremålet är, desto större blir skuggan. Ju närmare ytan föremålet är, desto skarpare blir kanten.',
          'Om ljuskällan är stor och nära blir skuggan suddigare, eftersom ljus kommer in från flera riktningar. En punktformig ljuskälla ger en skarpare skugga. Det är därför en skugga i solljus kan ha en mjuk kant, medan en skugga från en ficklampa blir skarpare.',
          'Skuggans storlek beror på förhållandet mellan avstånden. Flyttar du föremålet halvvägs mot lampan blir skuggan ungefär dubbelt så stor, och flyttar du det närmare skärmen blir den mindre och skarpare. Samma princip används i en overheadprojektor och i en solvisare som visar tiden med hjälp av skuggans läge.',
        ],
      },
      {
        heading: 'Reflektion och speglar',
        paragraphs: [
          'När ljus träffar en slät yta studsar det tillbaka. Det kallas reflektion. I en plan spegel studsar ljuset så att infallsvinkeln är lika stor som reflektionsvinkeln, och därför ser du en bild av dig själv bakom spegeln. Bilden är lika stor som du men spegelvänd.',
          'En ojänm yta sprider ljuset åt olika håll, och då ser du ingen tydlig bild. Därför kan du se dig i en spegel men inte i en vägg. Reflektion förklarar också varför en blank metallyta kan blända och varför ljuset från solen kan studsa in i ögonen från en vattenyta.',
          'En plan spegel ger en bild som är lika stor som föremålet och lika långt bakom spegeln som föremålet är framför den. Bilden är dessutom spegelvänd, vilket gör att höger och vänster byter plats. En kupad spegel samlar ljuset och används i strålkastare, medan en välvd spegel sprider ljuset och används för att ge överblick i trafiken.',
        ],
      },
    ],
    concepts: [
      { term: 'ljus', text: 'Strålning som gör att vi kan se och som färdas i räta linjer från en ljuskälla.' },
      { term: 'skugga', text: 'Det mörka område som bildas bakom ett föremål när ljuset blockeras.' },
      { term: 'reflektion', text: 'När ljus studsar tillbaka från en yta, till exempel i en spegel.' },
      { term: 'ogenomskinlig', text: 'Ett material som inte släpper igenom ljus och därför ger en tydlig skugga.' },
      { term: 'ljuskälla', text: 'Något som sänder ut ljus, till exempel solen, en lampa eller en låga.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök skuggans storlek',
      steps: [
        { label: '1. Ställ upp', text: 'Sätt en ficklampa på ett bord och en boll framför en vit vägg.' },
        { label: '2. Utgångsläge', text: 'Markera skuggans kant på papperet bakom bollen.' },
        { label: '3. Flytta bollen', text: 'Flytta bollen närmare ficklampan och markera den nya skuggan.' },
        { label: '4. Jämför', text: 'Skuggan blev större när bollen kom närmare ljuskällan.' },
        { label: '5. Förklara', text: 'Ljuset sprids från lampan i räta linjer, och ett föremål nära källan blockerar en större vinkel av ljuset.' },
      ],
    },
    connections: [
      'Ljus hänger ihop med optik och speglar, och med väderfenomen som regnbågar. Kapitlet om ljud jämför ljusets utbredning med ljudets.',
      'Skuggor och reflektion används i konst, fotografi och arkitektur, där ljusets riktning påverkar hur rummet upplevs.',
    ],
    summary: [
      'Ljus färdas i räta linjer från en ljuskälla och blockeras av ogenomskinliga föremål, vilket ger skuggor. Skuggan blir större när föremålet är nära ljuskällan.',
      'I en slät yta reflekteras ljuset så att du kan se en bild, medan en ojämn yta sprider ljuset åt olika håll.',
    ],
    exam: [
      'Kunna förklara hur ljus utbreder sig och vad som krävs för att se något.',
      'Kunna förklara varför en skugga bildas.',
      'Kunna beskriva hur skuggans storlek påverkas av avstånd.',
      'Kunna skilja på genomskinligt, genomskinligt grumligt och ogenomskinligt.',
      'Kunna förklara vad reflektion är och ge ett exempel.',
      'Kunna förklara varför du ser din spegelbild i en spegel men inte i en vägg.',
    ],
    process: {
      title: 'Hur en skugga bildas',
      steps: [
        { label: '1. Ljuskällan sänder ut ljus', text: 'En lampa sänder ljus i många riktningar. Ljuset färdas rakt fram så länge det inte träffar något som reflekterar, bryter eller absorberar det.' },
        { label: '2. Ljuset når föremålet', text: 'När ljuset träffar ett ogenomskinligt föremål stoppas det. Materialet absorberar eller reflekterar ljuset, men släpper inte igenom det.' },
        { label: '3. Ett mörkt område uppstår', text: 'Bakom föremålet finns ett område dit ljuset inte når. Det området är skuggan, och dess form bestäms av föremålets form och ljusets riktning.' },
        { label: '4. Skuggan projiceras', text: 'Träffar skuggan en skärm syns den som ett mörkt fält. Utan skärm syns skuggan bara som frånvaro av ljus på marken eller väggen.' },
        { label: '5. Storleken ändras med avståndet', text: 'Flyttas föremålet närmare lampan blir skuggan större, eftersom ljusstrålarna sprids mer bakom föremålet. Flyttas det mot skärmen blir skuggan mindre och skarpare.' },
        { label: '6. Skuggan får en kärna och en kant', text: 'En lampa med stor yta ger en mörk kärnskugga och en ljusare halvskugga runt om. Ju mindre ljuskällan är, desto skarpare blir skuggan.' },
      ],
    },
    model: {
      title: 'Modell: ljusets rätlinjiga utbredning och reflektion',
      formula: 'infallsvinkel = reflektionsvinkel (mätt mot normalen)',
      symbols: [
        { symbol: 'normal', meaning: 'tänkt linje vinkelrät mot ytan, som vinklarna mäts mot' },
        { symbol: 'infallsvinkel', meaning: 'vinkeln mellan inkommande stråle och normalen' },
        { symbol: 'reflektionsvinkel', meaning: 'vinkeln mellan reflekterad stråle och normalen' },
        { symbol: 'ogenomskinlig', meaning: 'material som ljuset inte kan passera, ger skugga' },
      ],
      note: 'Modellen förklarar både skuggor och speglar: ljuset går rakt fram tills det träffar en yta, och då studsar det ut med samma vinkel som det kom in.',
    },
    misconceptions: [
      { myth: 'Skuggan beror på att föremålet suger upp ljuset och blir mörkt.', correction: 'Skuggan är området bakom föremålet dit ljuset inte når. Föremålets egen färg har ingen betydelse för skuggans form.' },
      { myth: 'En spegel är ljus i sig själv.', correction: 'En spegel sänder inte ut eget ljus. Den reflekterar ljuset från omgivningen, och därför syns inget i en spegel i ett helt mörkt rum.' },
      { myth: 'Skuggor finns bara i solljus.', correction: 'Skuggor bildas vid alla ljuskällor, även en lampa eller en ficklampa. Det som krävs är en ljuskälla och ett ogenomskinligt föremål.' },
      { myth: 'Ljus kan böja sig runt hörn.', correction: 'Ljus går rakt fram. Att du kan se skuggan av ett hörn beror på att ljuset kommer från en annan riktning, inte på att ljuset böjer sig runt kanten.' },
    ],

    pitfall: {
      myth: 'Att en skugga alltid är lika stor som föremålet.',
      correction: 'Skuggans storlek beror på avståndet till ljuskällan och till ytan. Ett föremål nära ljuskällan ger en större skugga.',
    },
    inquiry: 'Använd en ficklampa och en leksaksfigur. Flytta figuren mellan lampan och väggen i tre steg och mät skuggans höjd varje gång. Rita en tabell och förklara sambandet.',
    assessment: 'Du visar att du kan området när du kan förklara ljusets utbredning, skuggbildning och reflektion med egna undersökningar.',
  },

  'Ljud och vibrationer': {
    figures: ['ljudvag'],
    intro: [
      'Ljud uppstår när något vibrerar. När du slår på en gitarrsträng börjar den svänga fram och tillbaka, och svängningarna sätter luftens partiklar i rörelse. Dessa tryckvågor når örat och uppfattas som ljud. I det här kapitlet lär du dig hur ljud uppstår, hur det färdas och varför det låter olika.',
      'Du ska kunna förklara skillnaden mellan tonhöjd och ljudstyrka, varför ljud inte färdas i vakuum och varför ljud går långsammare än ljus.',
    ],
    parts: [
      {
        heading: 'Ljud är vibrationer',
        paragraphs: [
          'Allt ljud kommer från en vibration. Stämgaffeln vibrerar när den slås an, högtalarens membran vibrerar och stämbanden i halsen vibrerar när du pratar. Vibrationerna trycker ihop och drar isär luftens partiklar och bildar en våg som rör sig bort från källan.',
          'Ljud behöver ett ämne att färdas i. I luft går ljudet ungefär 340 meter per sekund, i vatten snabbare och i stål ännu snabbare. I vakuum finns inga partiklar som kan föra vibrationen vidare, och därför hörs inget ljud i rymden.',
          'Allt ljud uppstår genom att något svänger. En gitarrsträng, ett högtalarmembran och dina stämband svänger och sätter luften i rörelse. Svängningen fortplantas som en tryckvåg, och örat omvandlar den till nervsignaler. Utan svängning blir det inget ljud, hur hårt du än slår – det som hörs är då vibrationer i andra material.',
        ],
      },
      {
        heading: 'Tonhöjd och ljudstyrka',
        paragraphs: [
          'Tonhöjden bestäms av hur snabbt vibrationen sker, det vill säga frekvensen. Ju fler svängningar per sekund, desto högre ton. En kort och spänd sträng svänger snabbare och ger en högre ton än en lång och slak sträng. Det är därför en gitarr kan spelas med olika toner genom att trycka ned strängarna på olika band.',
          'Ljudstyrkan bestäms av vibrationens storlek, amplituden. En kraftigare vibration ger en starkare våg och ett starkare ljud. Ljudstyrka mäts i decibel. Långvarig exponering för starkt ljud kan skada hörseln, och därför behöver du skydda öronen vid konserter och vid högljudda maskiner.',
          'Tonhöjden bestäms av frekvensen och ljudstyrkan av amplituden. En kort sträng svänger snabbare och ger högre ton än en lång, vilket är principen bakom gitarrens greppbräda. Ljudstyrka mäts i decibel, och skalan är logaritmisk: en ökning med tio decibel betyder tio gånger starkare ljud, inte dubbelt så starkt.',
        ],
      },
      {
        heading: 'Ljudets väg och eko',
        paragraphs: [
          'Ljudet sprids åt alla håll från källan och kan böjas runt hinder, vilket är skillnaden mot ljuset som går rakt fram. Därför kan du höra någon prata bakom ett hörn men inte se personen. Ljudet kan också reflekteras mot hårda ytor, och när reflektionen kommer tillbaka efter en stund hörs den som ett eko.',
          'I ett rum med mjuka material, som gardiner och mattor, dämpas ljudet, medan hårda ytor ger efterklang. Det påverkar hur ett klassrum eller en konsertsal låter. Att förstå ljudets väg hjälper dig att förklara både hörsel och ljudmiljö.',
          'Ljudets hastighet beror på materialet. I luft går det cirka 340 meter per sekund, i vatten ungefär 1 500 och i stål omkring 5 000. Ekot uppstår när ljudet reflekteras mot en stor, hård yta och kommer tillbaka efter en fördröjning, och tiden kan användas för att mäta avstånd, som i ekolod.',
        ],
      },
    ],
    concepts: [
      { term: 'ljud', text: 'En tryckvåg som uppstår när något vibrerar och som kan uppfattas av örat.' },
      { term: 'vibration', text: 'En snabb rörelse fram och tillbaka som är källan till allt ljud.' },
      { term: 'frekvens', text: 'Antalet svängningar per sekund, som bestämmer tonhöjden. Mätt i hertz.' },
      { term: 'ljudstyrka', text: 'Hur starkt ljudet är, beroende på vibrationens amplitud, mätt i decibel.' },
      { term: 'eko', text: 'Ljud som reflekterats mot en yta och hörs igen efter en kort stund.' },
    ],
    example: {
      title: 'Genomfört exempel: undersök ljud med en stämgaffel',
      steps: [
        { label: '1. Slå an', text: 'Slå försiktigt på en stämgaffel och håll den nära örat.' },
        { label: '2. Känn', text: 'Rör vid stämgaffeln med ett finger. Du känner vibrationen.' },
        { label: '3. Dämpa', text: 'Håll i stämgaffeln med handen. Ljudet tystnar snabbt eftersom vibrationen dämpas.' },
        { label: '4. Jämför', text: 'Slå på en längre och en kortare stämgaffel och jämför tonhöjden.' },
        { label: '5. Slutsats', text: 'Den kortare stämgaffeln vibrerar snabbare och ger en högre ton.' },
      ],
    },
    connections: [
      'Ljud och ljus jämförs ofta: båda är vågor, men ljud behöver ett ämne och färdas mycket långsammare. Därför hör du åskan efter att du sett blixten.',
      'Ljud hänger också ihop med musik och hälsa: frekvens ger tonhöjd, och starkt ljud kan skada hörseln.',
    ],
    summary: [
      'Ljud uppstår av vibrationer och färdas som tryckvågor genom luft, vatten eller fasta material. Frekvensen bestämmer tonhöjden och amplituden bestämmer ljudstyrkan.',
      'Ljud kan böjas runt hinder och reflekteras som eko, men det kan inte färdas i vakuum.',
    ],
    exam: [
      'Kunna förklara hur ljud uppstår.',
      'Kunna förklara varför ljud inte hörs i rymden.',
      'Kunna skilja på tonhöjd och ljudstyrka och vad som bestämmer dem.',
      'Kunna förklara varför du hör åskan efter att du sett blixten.',
      'Kunna beskriva vad ett eko är.',
      'Kunna ge exempel på hur ljud kan dämpas i ett rum.',
    ],
    process: {
      title: 'Från stämgaffel till öra',
      steps: [
        { label: '1. Något sätts i svängning', text: 'Slår du till en stämgaffel börjar dess metalltänder svänga fram och tillbaka. Svängningen sker mycket snabbt, hundratals gånger per sekund.' },
        { label: '2. Luften pressas samman', text: 'När metallen rör sig utåt pressas luftpartiklarna närmast ihop. När den rör sig inåt blir det i stället glesare mellan partiklarna.' },
        { label: '3. En tryckvåg bildas', text: 'Områden med tätare och glesare luft bildar tillsammans en våg som rör sig bort från stämgaffeln. Luften transporteras inte med – det är störningen som färdas.' },
        { label: '4. Vågen når örat', text: 'Tryckvågen når trumhinnan och får den att svänga med samma frekvens. Trumhinnans rörelse förs vidare via hörselbenen till innerörat.' },
        { label: '5. Signalen blir en nervsignal', text: 'I hörselsnäckan omvandlas svängningarna till nervsignaler som skickas till hjärnan. Där tolkas signalen som ett ljud med bestämd tonhöjd och styrka.' },
        { label: '6. Ljudet avtar', text: 'Svängningens amplitud minskar hela tiden eftersom energi lämnar stämgaffeln till luften. Ljudet blir svagare och tystnar till slut.' },
      ],
      note: 'Ljudet färdas ungefär 340 meter per sekund i luft och cirka fyra gånger snabbare i vatten. I vakuum finns inga partiklar som kan svänga, och därför hörs inget ljud där.',
    },
    model: {
      title: 'Modell: frekvens och amplitud',
      formula: 'frekvens = antal svängningar per sekund',
      symbols: [
        { symbol: 'frekvens (f)', meaning: 'hur många svängningar som sker varje sekund, bestämmer tonhöjden', unit: 'hertz, Hz' },
        { symbol: 'amplitud', meaning: 'hur stor svängningen är, bestämmer ljudstyrkan' },
        { symbol: 'ljudhastighet', meaning: 'hur snabbt vågen färdas i ett material', unit: 'meter per sekund, m/s' },
      ],
      note: 'En ton på 440 Hz svänger 440 gånger per sekund. Människans öra hör ungefär mellan 20 och 20 000 Hz, medan hundar hör betydligt högre toner.',
    },
    misconceptions: [
      { myth: 'Ljud består av luft som rör sig från källan till örat.', correction: 'Luftpartiklarna svänger på plats och för störningen vidare. Det är vågen som färdas, inte luften själv.' },
      { myth: 'Starkare ljud har högre tonhöjd.', correction: 'Tonhöjden bestäms av frekvensen och styrkan av amplituden. En stark bas kan ha låg tonhöjd, och en svag vissling kan ha hög.' },
      { myth: 'Ljud kan färdas genom rymdens vakuum.', correction: 'Ljud behöver ett medium med partiklar. I vakuum finns inget som kan svänga, och därför är rymden tyst.' },
      { myth: 'Eko uppstår för att ljudet blir fördröjt i luften.', correction: 'Eko uppstår när ljudet reflekteras mot en yta och kommer tillbaka. Fördröjningen beror på att ljudet har en längre väg att färdas.' },
    ],

    pitfall: {
      myth: 'Att ljud och ljus färdas lika snabbt och att ljud kan gå genom rymden.',
      correction: 'Ljus är mycket snabbare än ljud, och ljud behöver ett ämne. I rymdens vakuum finns inga partiklar som kan föra ljudet vidare.',
    },
    inquiry: 'Bygg en enkel sträng av ett gummiband över en låda. Spänn bandet olika hårt och jämför tonhöjden. Förklara med frekvens och spänning.',
    assessment: 'Du visar att du kan området när du kan förklara ljudets uppkomst och utbredning, skilja på tonhöjd och styrka och ge exempel på ljudets väg.',
  },

  'Värme och temperatur': {
    figures: ['varmeledning'],
    intro: [
      'Temperatur och värme är inte samma sak. Temperaturen säger hur varmt något är, medan värme är den energi som flyttas från ett varmare föremål till ett kallare. När du håller i en kall metallsked känns den kall eftersom värme leds från din hand till skeden. I det här kapitlet lär du dig hur värme rör sig och hur material kan isolera.',
      'Du ska kunna mäta temperatur, förklara ledning, strålning och konvektion och förstå varför en termos kan hålla drycken varm.',
    ],
    parts: [
      {
        heading: 'Temperatur och termometer',
        paragraphs: [
          'Temperaturen mäts i grader Celsius och visar partiklarnas genomsnittliga rörelseenergi. Ju snabbare partiklarna rör sig, desto högre temperatur. Vid 0 grader fryser vatten och vid 100 grader kokar det vid normalt lufttryck. En termometer måste vara i kontakt med föremålet en stund innan den visar rätt värde.',
          'Två föremål kan ha samma temperatur men olika mycket värmeenergi. En hink varmt vatten innehåller mer värmeenergi än en kopp varmt vatten, trots att temperaturen är densamma. Det beror på mängden vatten och på ämnets värmekapacitet.',
          'Temperaturen mäts med en termometer som utnyttjar att ett ämne ändrar volym när det värms. I en vätsketermometer stiger vätskan i ett smalt rör, och i en digital termometer används en givare vars motstånd ändras med temperaturen. Termometern måste ha kontakt med det som ska mätas och få tid att nå samma temperatur, annars visar den fel.',
        ],
      },
      {
        heading: 'Värme rör sig på tre sätt',
        paragraphs: [
          'Värmeledning sker när värme flyttas genom ett material genom att partiklarna stöter i varandra. Metaller leder värme bra, medan trä, plast och luft leder dåligt. Därför känns en metallsked kall och en träslev mindre kall, även om de har samma temperatur.',
          'Värmeströmning, eller konvektion, sker i vätskor och gaser när varmt material stiger och kallt sjunker. Det är därför radiatorer värmer ett rum och varför rök stiger uppåt. Värmestrålning behöver inget ämne och kan färdas genom vakuum, som solens strålning till jorden.',
          'Värme sprids genom ledning i fasta material, genom strömning i vätskor och gaser och genom strålning som inte behöver något material alls. I en kastrull sker alla tre samtidigt: botten leder värme från plattan, vattnet cirkulerar och kastrullen strålar värme mot omgivningen. Att känna igen de tre sätten gör det lättare att förklara varför olika material känns olika varma.',
        ],
      },
      {
        heading: 'Isolering och energihushållning',
        paragraphs: [
          'Isolering minskar värmeöverföringen. Ett hus isoleras med material som innehåller mycket luft, eftersom stillastående luft leder värme dåligt. Fönster med flera glas och tätade dörrar minskar värmeförlusten. En termos har dubbel vägg med vakuum mellan, vilket stoppar ledning och konvektion, och en speglande yta som minskar strålningen.',
          'Att spara energi handlar om att minska onödiga värmeflöden. Att sänka inomhustemperaturen, täta fönster och använda kläder efter väder är enkla åtgärder. Samma principer gäller för kläder: luft mellan plaggen isolerar, och därför håller flera lager bättre än ett tjockt.',
          'Isolering fungerar genom att begränsa alla tre spridningssätten. Mineralull hindrar strömning genom att luften stängs in i små porer, och folieskikt kan minska strålningen. I ett hus är det också viktigt att täta springor, eftersom luftläckage kan föra bort mer värme än vad väggarna släpper igenom.',
        ],
      },
    ],
    concepts: [
      { term: 'temperatur', text: 'Ett mått på partiklarnas genomsnittliga rörelseenergi i ett ämne, mätt i grader Celsius.' },
      { term: 'värme', text: 'Energi som flyttas från ett varmare föremål till ett kallare.' },
      { term: 'värmeledning', text: 'När värme flyttas genom ett material genom att partiklarna stöter i varandra.' },
      { term: 'isolering', text: 'Ett material som minskar värmeöverföringen, ofta genom att innehålla mycket stillastående luft.' },
      { term: 'värmestrålning', text: 'Värme som färdas som strålning och kan gå genom vakuum, till exempel solens strålning.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför isolering',
      steps: [
        { label: '1. Förbered', text: 'Fyll tre muggar med lika varmt vatten.' },
        { label: '2. Isolera', text: 'Linda en mugg i en handduk, en i aluminiumfolie och låt en vara utan.' },
        { label: '3. Mät', text: 'Mät temperaturen i alla tre direkt och efter 15 minuter.' },
        { label: '4. Jämför', text: 'Muggen med handduk håller värmen bäst eftersom luften i tyget isolerar.' },
        { label: '5. Förklara', text: 'Aluminiumfolien minskar strålning men leder värme, medan den oisolerade muggen förlorar värme snabbast.' },
      ],
    },
    connections: [
      'Värme hänger ihop med energi: när något svalnar flyttas energi till omgivningen, och när något värms upp tas energi upp. Kapitlet om energi i vardagen visar hur detta används.',
      'Värme och temperatur förklarar också aggregationstillstånd i kemin, där smältning och kokning kräver energi.',
    ],
    summary: [
      'Temperatur är ett mått på partiklarnas rörelse, medan värme är energi som flyttas från varmt till kallt. Värme sprids genom ledning, konvektion och strålning.',
      'Isolering minskar värmeöverföringen genom att begränsa ledning, konvektion och strålning.',
    ],
    exam: [
      'Kunna skilja på temperatur och värme.',
      'Kunna förklara hur en termometer mäter temperatur.',
      'Kunna beskriva de tre sätten som värme sprids på.',
      'Kunna förklara varför metall känns kallare än trä vid samma temperatur.',
      'Kunna förklara hur isolering fungerar med ett exempel.',
      'Kunna ge två åtgärder som minskar värmeförlust i ett hus.',
    ],
    process: {
      title: 'Hur värme sprids i ett hus',
      steps: [
        { label: '1. Värmen alstras', text: 'Ett element, en spis eller en människa avger värme. Värmen finns som rörelseenergi i partiklarna och sprids till omgivningen.' },
        { label: '2. Värmeledning i fast material', text: 'I metall och glas leds värme genom att partiklarna vibrerar kraftigare och stöter till sina grannar. Därför blir en metallsked varm ända upp i handtaget.' },
        { label: '3. Värmeströmning i luft och vätska', text: 'Varm luft är lättare än kall och stiger uppåt, medan kall luft sjunker. Det bildar en cirkulation som fördelar värmen i rummet, och det är därför element sitter under fönster.' },
        { label: '4. Värmestrålning genom luft', text: 'Alla föremål sänder ut värmestrålning, och strålningen behöver inget material för att färdas. Solens värme når jorden genom rymdens vakuum just på det sättet.' },
        { label: '5. Isolering bromsar', text: 'Isolermaterial som mineralull och frigolit innehåller mycket instängd luft. Luften leder värme dåligt, och därför går värmen långsamt genom en isolerad vägg.' },
        { label: '6. Värmen lämnar huset', text: 'Till slut läcker värme ut genom väggar, fönster och ventilation. Energin måste ersättas av uppvärmningen, och ju bättre isolering desto mindre energi går åt.' },
      ],
      note: 'Värme går alltid från varmt till kallt. Ett kylskåp flyttar värme i motsatt riktning, men det kräver tillförd energi i form av el.',
    },
    model: {
      title: 'Modell: energi, effekt och tid',
      formula: 'energi = effekt · tid   (E = P · t)',
      symbols: [
        { symbol: 'energi (E)', meaning: 'mängden energi som används', unit: 'kilowattimme, kWh' },
        { symbol: 'effekt (P)', meaning: 'hur mycket energi som används per sekund', unit: 'watt, W eller kilowatt, kW' },
        { symbol: 'tid (t)', meaning: 'hur länge apparaten är påslagen', unit: 'timmar, h' },
      ],
      note: 'Exempel: ett element på 1 000 W som står på i 3 timmar använder 1 kW · 3 h = 3 kWh. Att sänka inomhustemperaturen en grad sparar energi varje dygn.',
    },
    misconceptions: [
      { myth: 'Värme och temperatur är samma sak.', correction: 'Temperatur är ett mått på partiklarnas genomsnittliga rörelseenergi. Värme är energi som flyttas från ett varmare till ett kallare föremål.' },
      { myth: 'En filt värmer kroppen.', correction: 'Filen alstrar ingen värme. Den isolerar och hindrar kroppens värme från att försvinna ut i luften.' },
      { myth: 'Metall känns kallare än trä vid samma temperatur.', correction: 'Båda har samma temperatur i rummet. Metallen leder värme bort från handen snabbare, och därför upplevs den som kallare.' },
      { myth: 'Kyla kan flytta sig in i ett föremål.', correction: 'Det som flyttas är värmeenergi, från varmt till kallt. Kyla är bara frånvaro av värme, och därför kan kyla inte strömma in.' },
    ],

    pitfall: {
      myth: 'Att en metall som känns kall har lägre temperatur än en träbit i samma rum.',
      correction: 'De har oftast samma temperatur. Metallen leder värme bättre och tar snabbare värme från handen, vilket känns som kyla.',
    },
    inquiry: 'Mät temperaturen i tre muggar med varmt vatten som isoleras på olika sätt. Mät var femte minut i 20 minuter och rita ett diagram. Förklara skillnaderna med ledning, konvektion och strålning.',
    assessment: 'Du visar att du kan området när du kan skilja på värme och temperatur, förklara värmeöverföring och motivera en isoleringslösning.',
  },

  'Solen, jorden och månen': {
    figures: ['manfas'],
    intro: [
      'Solen är en stjärna som ger ljus och värme till jorden. Jorden kretsar runt solen, och månen kretsar runt jorden. Rörelserna förklarar dag och natt, årstiderna och månens faser. I det här kapitlet lär du dig hur dessa rörelser hänger ihop och varför årstiderna inte beror på avståndet till solen.',
      'Du ska kunna förklara jordens rotation och lutning, månens faser och varför en solförmörkelse kan uppstå.',
    ],
    parts: [
      {
        heading: 'Dag och natt',
        paragraphs: [
          'Jorden roterar kring sin egen axel ett varv på ungefär 24 timmar. Den sida som är vänd mot solen får ljus och har dag, medan den andra sidan är i skugga och har natt. Att solen ser ut att röra sig över himlen beror på jordens rotation, inte på att solen kretsar runt jorden.',
          'Eftersom jorden roterar från väst till öst går solen upp i öster och ned i väster. Vid ekvatorn är dag och natt ungefär lika långa året runt, medan skillnaden är stor vid polerna. Under midvintersolståndet är det helt mörkt norr om polcirkeln en del av dygnet.',
          'Dag och natt beror på jordens rotation och på att solen bara kan belysa ena sidan i taget. Gränsen mellan ljus och mörker kallas terminator och rör sig västerut över jordytan. Eftersom jordaxeln lutar varierar dagens längd under året, och ju längre norrut du kommer desto större blir skillnaden mellan sommar och vinter.',
        ],
      },
      {
        heading: 'Årstiderna och jordaxelns lutning',
        paragraphs: [
          'Jordaxeln lutar ungefär 23,5 grader i förhållande till banan runt solen. Under året pekar nordpolen omväxlande mot och bort från solen. När nordpolen lutar mot solen får norra halvklotet mer direkt ljus och längre dagar, och det är sommar där.',
          'Årstiderna beror alltså på lutningen och på hur ljuset träffar jorden, inte på avståndet till solen. Jorden är faktiskt närmast solen i januari, då norra halvklotet har vinter. Det är ett vanligt missförstånd att avståndet skulle förklara årstiderna.',
          'Lutningen gör att solens strålar träffar marken olika snett under året. När strålarna faller rakt ned sprids energin över en mindre yta och marken värms mer. Samma lutning gör också att dagen blir längre på sommaren, eftersom solen står över horisonten under fler timmar.',
        ],
      },
      {
        heading: 'Månens faser och förmörkelser',
        paragraphs: [
          'Månen kretsar runt jorden på ungefär 29,5 dagar. Månen lyser inte själv utan reflekterar solljus. Beroende på var månen befinner sig i sin bana ser vi olika delar av den upplysta sidan, och det kallas månens faser: nymåne, tilltagande måne, fullmåne och avtagande måne.',
          'När månen passerar mellan solen och jorden kan en solförmörkelse uppstå, och när jorden passerar mellan solen och månen kan en månförmörkelse uppstå. Det sker inte varje månad eftersom månens bana lutar något i förhållande till jordens bana runt solen.',
          'Månen roterar kring jorden på ungefär 29,5 dygn och visar därför olika faser: nysmåne, halvmåne, fullmåne och halvmåne igen. Vid nymåne står månen mellan jorden och solen, och vid fullmåne står jorden mellan solen och månen. En solförmörkelse inträffar när månens skugga faller på jorden, och en månförmörkelse när jordens skugga faller på månen.',
        ],
      },
    ],
    concepts: [
      { term: 'solsystemet', text: 'Solen och alla himlakroppar som kretsar runt den, till exempel planeterna och deras månar.' },
      { term: 'jordaxel', text: 'Den tänkta linje genom jordens poler som jorden roterar kring, lutad ungefär 23,5 grader.' },
      { term: 'månfas', text: 'Den del av månens upplysta sida som syns från jorden, till exempel nymåne och fullmåne.' },
      { term: 'rotation', text: 'När en himlakropp snurrar runt sin egen axel, som jorden gör på ett dygn.' },
      { term: 'förmörkelse', text: 'När en himlakropp skymmer ljuset till en annan, till exempel en sol- eller månförmörkelse.' },
    ],
    example: {
      title: 'Genomfört exempel: modellera dag och natt',
      steps: [
        { label: '1. Ställ upp', text: 'Sätt en lampa i mitten av rummet och håll en jordglob framför.' },
        { label: '2. Markera', text: 'Sätt en liten klisterlapp där du bor på globen.' },
        { label: '3. Rotera', text: 'Vrid globen långsamt ett varv och se när lappen är i ljus respektive skugga.' },
        { label: '4. Lutning', text: 'Luta globens axel och upprepa. Nu blir dagens längd olika beroende på läge.' },
        { label: '5. Slutsats', text: 'Rotationen ger dag och natt, och lutningen ger årstiderna.' },
      ],
    },
    connections: [
      'Rörelserna i solsystemet knyter ihop fysiken med geografi och biologi: ljus och värme styr årstider, fotosyntes och djurs livscykler.',
      'Månens faser och förmörkelser hänger ihop med ljusets utbredning och skuggor, som du lärt dig tidigare.',
    ],
    summary: [
      'Jordens rotation ger dag och natt, och jordaxelns lutning ger årstiderna. Årstiderna beror inte på avståndet till solen.',
      'Månen reflekterar solljus, och dess faser beror på var i banan den befinner sig. Förmörkelser uppstår när en himlakropp skymmer ljuset till en annan.',
    ],
    exam: [
      'Kunna förklara varför dag och natt uppstår.',
      'Kunna förklara varför årstiderna uppstår med jordaxelns lutning.',
      'Kunna motbevisa påståendet att årstiderna beror på avståndet till solen.',
      'Kunna beskriva månens faser och varför de uppstår.',
      'Kunna förklara skillnaden mellan sol- och månförmörkelse.',
      'Kunna använda en modell för att visa jordens rotation och lutning.',
    ],
    process: {
      title: 'Dag, natt och årstider steg för steg',
      steps: [
        { label: '1. Jorden roterar', text: 'Jorden snurrar ett varv kring sin egen axel på ungefär 24 timmar. Axeln är den tänkta linjen mellan nordpolen och sydpolen.' },
        { label: '2. Halva jorden är belyst', text: 'Solen belyser alltid den sida av jorden som vetter mot den. Den belysta sidan har dag och den mörka sidan har natt.' },
        { label: '3. Rotationen ger dygn', text: 'Eftersom jorden snurrar flyttas gränsen mellan dag och natt hela tiden. En plats går från natt till dag när den vrids in i ljuset, och tillbaka när den vrids ut.' },
        { label: '4. Jorden kretsar kring solen', text: 'Ett varv runt solen tar ungefär 365 dygn, alltså ett år. Banan är nästan cirkelformig, och avståndet till solen varierar bara lite.' },
        { label: '5. Axeln är lutad', text: 'Jordaxeln lutar ungefär 23,5 grader och pekar i samma riktning hela året. Därför träffar solljuset Sverige olika snett i juni och december.' },
        { label: '6. Lutningen ger årstider', text: 'På sommaren står solen högre och dagarna är längre, så marken får mer energi. På vintern är ljuset snett och dagarna korta, och då blir det kallt.' },
      ],
      note: 'Årstiderna beror på jordaxelns lutning, inte på avståndet till solen. Sverige har sommar när norra halvklotet lutar mot solen.',
    },
    model: {
      title: 'Modell: jordens rörelser',
      formula: 'rotation 1 varv ≈ 24 timmar | kretslopp 1 varv ≈ 365 dygn | axellutning ≈ 23,5°',
      symbols: [
        { symbol: 'rotation', meaning: 'jordens snurrning kring den egna axeln, ger dag och natt' },
        { symbol: 'kretslopp', meaning: 'jordens rörelse runt solen, ger året' },
        { symbol: 'axellutning', meaning: 'vinkeln mellan jordaxeln och en linje vinkelrät mot banplanet' },
        { symbol: 'månfas', meaning: 'den del av månens belysta halva som syns från jorden' },
      ],
      note: 'Månens faser beror på månens läge i sin bana, inte på jordens skugga. Jordens skugga ger månförmörkelse, vilket är något annat och inträffar sällan.',
    },
    misconceptions: [
      { myth: 'Årstiderna beror på att jorden är närmare solen på sommaren.', correction: 'Avståndet varierar bara några procent. Det som avgör är att jordaxeln lutar, så att solljuset faller snett eller rakt under året.' },
      { myth: 'Det är varmare på sommaren för att solen är större då.', correction: 'Solen är praktiskt taget lika stor hela året. Värmen beror på hur högt solen står och hur länge den är uppe.' },
      { myth: 'Månens faser beror på jordens skugga.', correction: 'Faserna beror på vilken del av månens alltid halvt belysta yta vi ser. Jordens skugga träffar månen bara vid månförmörkelse.' },
      { myth: 'Månen syns bara på natten.', correction: 'Månen kan synas även på dagen när den står på den ljusa himlen. Hur väl den syns beror på månens läge i förhållande till solen.' },
    ],

    pitfall: {
      myth: 'Att årstiderna beror på att jorden är närmare solen på sommaren.',
      correction: 'Jordens avstånd till solen ändras bara några procent under året. Årstiderna beror på att jordaxeln lutar, så att ljuset träffar marken mer eller mindre direkt.',
    },
    inquiry: 'Använd en lampa och en glob. Visa med globen hur dag och natt uppstår och hur dagslängden ändras när du lutar axeln. Rita tre lägen och förklara skillnaderna.',
    assessment: 'Du visar att du kan området när du kan förklara dag, natt och årstider med rotation och lutning och beskriva månens faser med en modell.',
  },

  'Energi i vardagen': {
    figures: ['energikedja'],
    intro: [
      'Energi gör att saker kan hända: en lampa lyser, en bil kör och du kan röra dig. Energi kan inte skapas eller förstöras, men den kan byta form. Elektrisk energi blir ljus och värme i en lampa, och lägesenergi i en backe blir rörelseenergi när du cyklar nedför.',
      'I det här kapitlet lär du dig känna igen energiformer, följa energiomvandlingar och förklara varför energi inte försvinner trots att den känns "förbrukad". Du får också undersöka energikällor och energianvändning.',
    ],
    parts: [
      {
        heading: 'Energiformer',
        paragraphs: [
          'Rörelseenergi har ett föremål som rör sig. Lägesenergi har ett föremål som befinner sig högt upp eller är spänt, som en lyft vikt eller en spänd fjäder. Kemisk energi finns bunden i bränsle och mat. Elektrisk energi transporteras i ledningar, och strålningsenergi kommer från solen och andra ljuskällor.',
          'Värmeenergi finns i alla föremål vars partiklar rör sig. När energi omvandlas blir en del alltid värme, och den värmen sprids oftast till omgivningen. Det är därför en maskin aldrig kan bli hundra procent effektiv: en del energi lämnar alltid systemet som värme.',
          'Energi finns i flera former: rörelseenergi, lägesenergi, värmeenergi, ljusenergi, elenergi, kemisk energi och kärnenergi. Formerna kan omvandlas till varandra, men de är inte alltid lika användbara. Elenergi är lätt att transportera och omvandla, medan värme vid låg temperatur är svår att använda till arbete.',
        ],
      },
      {
        heading: 'Energiomvandlingar i vardagen',
        paragraphs: [
          'När du cyklar uppför en backe omvandlas din muskelenergi till lägesenergi. När du sedan rullar nedför blir lägesenergin rörelseenergi, och när du bromsar blir rörelseenergin värme i bromsarna. När du tänder en lampa omvandlas elektrisk energi till ljus och värme.',
          'Energikedjor kan följas steg för steg. I en mobiltelefon går elektrisk energi från batteriet till skärm och processor, där den omvandlas till ljus och värme. Att kunna följa kedjan hjälper dig att förstå var energin tar vägen och varför en apparat blir varm.',
          'I en cykel omvandlas kemisk energi i kroppen till rörelseenergi och värme. I en mobil omvandlas elenergi till ljus i skärmen och värme i batteriet. I en vattenkokare blir elenergi värme som värmer vattnet. Gemensamt är att en del av energin alltid lämnar systemet som värme, vilket är anledningen till att ingen apparat är perfekt.',
        ],
      },
      {
        heading: 'Energikällor och hushållning',
        paragraphs: [
          'Energikällor delas in i förnybara och icke-förnybara. Sol, vind, vatten och biomassa förnyas hela tiden, medan kol, olja och naturgas är ändliga och bildades under miljontals år. Användning av fossila bränslen frigör koldioxid som varit bunden länge och bidrar till växthuseffekten.',
          'Att spara energi handlar om att minska onödiga omvandlingar och förluster. Att släcka lampor, sänka temperaturen, cykla i stället för att åka bil och välja energieffektiva apparater är exempel. Energieffektivitet betyder att en större del av energin används till det vi vill, i stället för att bli spillvärme.',
          'Energikällor delas ofta in i förnybara och icke förnybara. Förnybara källor fylls på hela tiden, som sol, vind och vatten, medan fossila bränslen har bildats under miljoner år och tar slut när de används. Energihushållning handlar om att använda mindre energi för samma nytta, till exempel genom bättre isolering, effektivare apparater och att undvika onödig användning.',
        ],
      },
    ],
    concepts: [
      { term: 'energiform', text: 'En av de former energi kan ha, till exempel rörelseenergi, lägesenergi, kemisk energi eller elektrisk energi.' },
      { term: 'energikälla', text: 'Något som kan ge energi, till exempel sol, vind, vatten, kol eller olja. Källor kan vara förnybara eller icke-förnybara.' },
      { term: 'energiomvandling', text: 'När energi byter form, till exempel när elektrisk energi blir ljus och värme i en lampa.' },
      { term: 'energiprincipen', text: 'Energi kan inte skapas eller förstöras, bara omvandlas mellan olika former.' },
      { term: 'energieffektivitet', text: 'Hur stor del av energin som används till det avsedda ändamålet och hur mycket som blir spillvärme.' },
    ],
    example: {
      title: 'Genomfört exempel: följ energin i en ficklampa',
      steps: [
        { label: '1. Källa', text: 'Batteriet innehåller kemisk energi.' },
        { label: '2. Omvandling', text: 'I lampan omvandlas kemisk energi till elektrisk energi.' },
        { label: '3. Ljus', text: 'Glödlampan eller lysdioden omvandlar elektrisk energi till ljus.' },
        { label: '4. Värme', text: 'En del av energin blir värme. Känn på lampan efter en stund.' },
        { label: '5. Slutsats', text: 'All energi finns kvar, men en del har blivit värme som sprids till omgivningen.' },
      ],
    },
    connections: [
      'Energi knyter ihop alla fysikkapitel: krafter och rörelse handlar om rörelseenergi, värme om energiöverföring och elektricitet om energitransport.',
      'Energifrågor hänger också ihop med samhällskunskap och geografi, där val av energikällor påverkar klimat, ekonomi och resurser.',
    ],
    summary: [
      'Energi finns i flera former och omvandlas ständigt, men den kan inte skapas eller förstöras. Vid varje omvandling blir en del värme.',
      'Förnybara energikällor förnyas hela tiden, medan fossila bränslen är ändliga. Energieffektivitet och minskad användning minskar påverkan på miljön.',
    ],
    exam: [
      'Kunna namnge minst fem energiformer och ge exempel på dem.',
      'Kunna följa en energiomvandling i vardagen steg för steg.',
      'Kunna förklara energiprincipen med egna ord.',
      'Kunna skilja på förnybara och icke-förnybara energikällor.',
      'Kunna förklara varför en apparat blir varm när den används.',
      'Kunna ge tre exempel på hur man kan spara energi.',
    ],
    process: {
      title: 'Energins väg genom en lampa',
      steps: [
        { label: '1. Energin finns i elnätet', text: 'Elenergi kommer från kraftverk där någon annan energiform omvandlats: vattenkraft använder lägesenergi, vindkraft rörelseenergi och kärnkraft kärnenergi.' },
        { label: '2. Energin leds hem', text: 'Genom ledningarna transporteras elenergi till huset. Energin förflyttas mycket snabbt, medan laddningarna själva bara rör sig långsamt fram och tillbaka.' },
        { label: '3. Lampan omvandlar energin', text: 'I lampan omvandlas elenergi till ljusenergi och värmeenergi. En äldre glödlampa ger mest värme, medan en LED-lampa ger mer ljus per använd kilowattimme.' },
        { label: '4. En del blir värme', text: 'All energi som inte blir ljus lämnar lampan som värme till rummet. Energin försvinner inte, den byter bara form och sprids.' },
        { label: '5. Nyttan mäts som verkningsgrad', text: 'Verkningsgraden anger hur stor del av energin som blir den form vi vill ha. En LED-lampa har hög verkningsgrad eftersom en stor del blir ljus.' },
        { label: '6. Energin slutar som lågvärdig värme', text: 'Till slut sprids energin som svag värme i omgivningen. Den finns kvar men är svår att använda till något nyttigt arbete igen.' },
      ],
      note: 'Energiprincipen säger att energi aldrig kan skapas eller förstöras, bara omvandlas. Därför talar vi om energikällor som omvandlar energi, inte som producerar den.',
    },
    model: {
      title: 'Modell: energiomvandling och verkningsgrad',
      formula: 'verkningsgrad = nyttig energi / tillförd energi',
      symbols: [
        { symbol: 'tillförd energi', meaning: 'energin som går in i systemet, till exempel elenergi' },
        { symbol: 'nyttig energi', meaning: 'den del som blir den önskade formen, till exempel ljus' },
        { symbol: 'förlust', meaning: 'energi som blir värme och inte kan användas till det vi vill' },
        { symbol: 'energiprincipen', meaning: 'energi kan omvandlas men aldrig skapas eller förstöras' },
      ],
      note: 'Exempel: en lampa som får 10 kWh el och ger 4 kWh ljus har verkningsgraden 4/10 = 0,4, alltså 40 procent. Resten blir värme.',
    },
    misconceptions: [
      { myth: 'Energi förbrukas och försvinner när vi använder den.', correction: 'Energin omvandlas till andra former och sprids, oftast som värme. Mängden energi är densamma, men den blir svårare att använda.' },
      { myth: 'Förnybar energi betyder att energin inte tar slut.', correction: 'Förnybara källor fylls på hela tiden av solen, men utrustningen kräver material och kan bara ge begränsad effekt vid varje tillfälle.' },
      { myth: 'En apparat med hög effekt använder alltid mer energi.', correction: 'Energin beror på effekt och tid. En apparat med hög effekt som används kort stund kan använda mindre energi än en svag apparat som står på länge.' },
      { myth: 'Verkningsgrad kan bli 100 procent i en vanlig lampa.', correction: 'En del energi blir alltid värme i ledningar och komponenter. Hög verkningsgrad är möjlig, men aldrig utan förluster i ett verkligt system.' },
    ],

    pitfall: {
      myth: 'Att energi förbrukas och försvinner när den används.',
      correction: 'Energin omvandlas till andra former, ofta värme, och finns kvar. Det som "tar slut" är den användbara formen av energi, inte energin själv.',
    },
    inquiry: 'Följ energin i tre apparater hemma eller i skolan: en lampa, en dator och en brödrost. Skriv energikedjan från källa till användning och markera var det bildas värme.',
    assessment: 'Du visar att du kan området när du kan namnge energiformer, följa en omvandling och resonera om energikällor och energisparande.',
  },
};
