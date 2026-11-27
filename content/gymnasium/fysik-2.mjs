// Fysik – nivå 2 (Gy25) med färdigskrivna kapitel.
//
// Kapitel 1 behandlar elektriska fält och potential. Därefter följer magnetfält,
// induktion, vågor, optik, kvantfysik och relativitetsteori.

export const fysik2 = {
  'elektriska-falt-och-potential': {
    title: 'Elektriska fält och potential',
    summary:
      'Kapitlet behandlar Coulombs lag, elektriskt fält, potential och spänning, kondensatorn samt laddade partiklars rörelse i fält.',
    concepts: ['laddning', 'Coulombs lag', 'fältstyrka', 'potential', 'kapacitans'],
    intro: [
      'Elektriska krafter verkar mellan laddningar utan att de rör vid varandra. Fältbegreppet beskriver den påverkan som finns i rummet kring en laddning.',
      'Kapitlet bygger upp sambanden mellan kraft, fält, potential och energi och visar hur de används i kondensatorer och partikelrörelse.',
    ],
    parts: [
      {
        heading: '1. Laddning och Coulombs lag',
        paragraphs: [
          'Elektrisk laddning mäts i coulomb och förekommer i positiva och negativa former. Lika laddningar stöter bort varandra, olika attraherar varandra.',
          'Coulombs lag ger kraften mellan två punktladdningar: F = k · q₁ · q₂ / r², där k ≈ 8,99 · 10⁹ N·m²/C².',
          'Kraften avtar med kvadraten på avståndet. Fördubblas avståndet blir kraften en fjärdedel så stor. Kraften verkar längs linjen mellan laddningarna.',
        ],
      },
      {
        heading: '2. Elektriskt fält och fältlinjer',
        paragraphs: [
          'Ett elektriskt fält anger kraften per laddning i en punkt: E = F/q. Enheten är newton per coulomb, vilket också kan skrivas volt per meter.',
          'Fältlinjer ritas från positiv laddning mot negativ och visar fältets riktning. Tätheten mellan linjerna anger fältstyrkan.',
          'Inuti en ledare i elektrostatisk jämvikt är fältet noll. Laddningarna fördelar sig på ytan så att fältet inuti släcks ut.',
        ],
      },
      {
        heading: '3. Potential och spänning',
        paragraphs: [
          'Elektrisk potential anger energi per laddning i en punkt och mäts i volt. Potentialen från en punktladdning är V = k · Q / r.',
          'Spänning är skillnaden i potential mellan två punkter. Att flytta laddningen q mellan punkterna kräver eller frigör energin W = q · U.',
          'I ett homogent fält mellan två plattor gäller U = E · d, där d är avståndet mellan plattorna. Fältet är då konstant och riktat från plus till minus.',
        ],
      },
      {
        heading: '4. Kondensatorn',
        paragraphs: [
          'En kondensator lagrar laddning på två ledande plattor separerade av ett dielektrikum. Kapacitansen är C = Q/U och mäts i farad.',
          'För en plattkondensator gäller C = ε₀ · εr · A / d. Stor area, litet avstånd och ett dielektrikum med hög permittivitet ger större kapacitans.',
          'Energin som lagras är E = ½ · C · U². Kondensatorer används för att lagra energi, filtrera signaler och jämna ut spänningar.',
        ],
      },
      {
        heading: '5. Laddade partiklar i fält',
        paragraphs: [
          'En laddad partikel i ett elektriskt fält påverkas av kraften F = q · E. Kraften ger acceleration enligt Newtons andra lag.',
          'Arbetet som fältet utför ändrar partikelns rörelseenergi. Accelerationen över en spänning U ger q · U = ΔE_k, vilket används i acceleratorer och elektronkanoner.',
          'I ett homogent fält rör sig partikeln likformigt accelererat längs fältet. Rörelse vinkelrätt mot fältet ger en parabelbana, som i en katodstrålerör.',
        ],
      },
    ],
    model: {
      title: 'Modell: fält och potential',
      formula: 'F = k·q₁q₂/r²        E = F/q        V = k·Q/r        U = E·d        C = Q/U',
      symbols: [
        { symbol: 'E', meaning: 'elektrisk fältstyrka i N/C' },
        { symbol: 'V', meaning: 'potential i volt' },
        { symbol: 'U', meaning: 'spänning, potentialskillnad i volt' },
        { symbol: 'C', meaning: 'kapacitans i farad' },
      ],
      note: 'Fält och potential är olika storheter. Fältet anger kraft per laddning, potentialen anger energi per laddning.',
    },
    process: {
      title: 'Lös ett fältproblem',
      steps: [
        { label: '1. Rita upp situationen', text: 'Markera laddningarna, avstånden och vilken punkt som undersöks.' },
        { label: '2. Bestäm storheten', text: 'Söks kraft, fältstyrka, potential eller energi?' },
        { label: '3. Välj formel', text: 'Använd Coulombs lag, E = F/q eller potentialformeln beroende på frågan.' },
        { label: '4. Sätt in värden', text: 'Gör om laddningar till coulomb och avstånd till meter.' },
        { label: '5. Kontrollera', text: 'Jämför storleksordning med kända värden och kontrollera enheten.' },
      ],
      note: 'Tecknet på laddningen påverkar kraftens riktning. Räkna storlek och riktning för sig när flera laddningar ingår.',
    },
    example: {
      title: 'Genomräknat exempel: fält mellan två plattor',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'Två plattor ligger 2,0 cm från varandra med spänningen 400 V.' },
        { label: '2. Beräkna fältet', text: 'E = U/d = 400/0,020 = 2,0 · 10⁴ V/m.' },
        { label: '3. Beräkna kraften på en elektron', text: 'F = q · E = 1,6 · 10⁻¹⁹ · 2,0 · 10⁴ = 3,2 · 10⁻¹⁵ N.' },
        { label: '4. Kontroll', text: 'Fältet är rimligt för en labbkondensator och kraften är liten men ger stor acceleration eftersom elektronens massa är mycket liten.' },
      ],
    },
    misconceptions: [
      { myth: 'Fält och potential är samma sak.', correction: 'Fältet är kraft per laddning, potentialen är energi per laddning. De har olika enheter och betydelse.' },
      { myth: 'Spänning är en kraft.', correction: 'Spänning är potentialskillnad i volt. Kraften beror på spänningen och laddningen, men är inte samma storhet.' },
      { myth: 'Det finns ett elektriskt fält inuti en ledare i jämvikt.', correction: 'Laddningarna fördelar sig så att fältet inuti ledaren blir noll i elektrostatisk jämvikt.' },
      { myth: 'Potentialen är alltid noll där fältet är noll.', correction: 'Fältet kan vara noll i en punkt utan att potentialen är noll. Potentialen har en vald nollnivå.' },
    ],
    exam: [
      'Kunna beräkna kraften mellan två laddningar med Coulombs lag.',
      'Kunna beräkna elektrisk fältstyrka.',
      'Kunna förklara skillnaden mellan fält och potential.',
      'Kunna beräkna spänning i ett homogent fält.',
      'Kunna beräkna kapacitans och lagrad energi.',
      'Kunna analysera en laddad partikels rörelse i ett fält.',
    ],
    inquiry: 'Mät spänningen över en kondensator vid olika avstånd mellan plattorna och undersök sambandet U = Ed.',
    assessment:
      'Du visar att du kan området när du kan välja rätt fält- eller potentialsamband, hantera laddningstecken och kontrollera enheterna.',
  },

  'magnetfalt-och-laddade-partiklar': {
    title: 'Magnetfält och laddade partiklars rörelse',
    summary:
      'Kapitlet behandlar magnetfält, kraften på laddade partiklar och strömförande ledare samt cirkelbanor och masspektrometri.',
    concepts: ['magnetfält', 'Lorentzkraft', 'högerhandsregel', 'cirkelbana', 'masspektrometri'],
    intro: [
      'Magnetfält uppstår kring magneter och strömförande ledare. De påverkar laddningar som rör sig, vilket är grunden för elmotorer och partikelacceleratorer.',
      'Kapitlet visar hur kraftens riktning och storlek bestäms och hur magnetfält kan användas för att separera partiklar.',
    ],
    parts: [
      {
        heading: '1. Magnetfält och fältlinjer',
        paragraphs: [
          'Ett magnetfält beskrivs med fältlinjer som går från nordpol till sydpol utanför magneten och slutar i sig själva. Fältstyrkan B mäts i tesla.',
          'Kring en rak ledare bildar fältlinjerna cirklar. Riktningen bestäms med högerhandsregeln: tummen längs strömmen, fingrarna i fältets riktning.',
          'Ett magnetfält utövar ingen kraft på en laddning i vila. Kraften uppstår först när laddningen rör sig relativt fältet.',
        ],
      },
      {
        heading: '2. Kraften på en rörlig laddning',
        paragraphs: [
          'Kraften på en laddning i ett magnetfält är F = q · v · B · sin θ, där θ är vinkeln mellan hastigheten och fältet.',
          'Kraften är vinkelrät mot både hastigheten och fältet. Riktningen ges av högerhandsregeln, med omvänt tecken för negativa laddningar.',
          'Eftersom kraften alltid är vinkelrät mot rörelsen utför magnetfältet inget arbete. Rörelseenergin ändras därför inte, bara riktningen.',
        ],
      },
      {
        heading: '3. Cirkelbana och masspektrometri',
        paragraphs: [
          'När hastigheten är vinkelrät mot fältet blir rörelsen cirkulär. Radien ges av r = m · v / (q · B).',
          'Lätta partiklar med hög laddning får liten radie, medan tunga partiklar får större. Det utnyttjas i masspektrometrar för att separera isotoper och molekyler.',
          'Periodtiden för cirkelrörelsen beror inte på hastigheten, vilket används i cyklotroner för att accelerera partiklar i takt med en växlande spänning.',
        ],
      },
      {
        heading: '4. Kraften på en strömförande ledare',
        paragraphs: [
          'En rak ledare med ström i ett magnetfält påverkas av kraften F = B · I · l · sin θ, där l är ledarens längd i fältet.',
          'Kraften är vinkelrät mot både ledaren och fältet. Det är principen bakom elmotorn, där en spole i ett magnetfält får ett vridmoment.',
          'Två parallella ledare med ström i samma riktning attraherar varandra, medan motsatt riktning ger repulsion. Det följer av att varje ledare skapar ett fält som påverkar den andra.',
        ],
      },
    ],
    model: {
      title: 'Modell: magnetisk kraft',
      formula: 'F = q·v·B·sin θ        r = m·v/(q·B)        F = B·I·l·sin θ',
      symbols: [
        { symbol: 'B', meaning: 'magnetisk flödestäthet i tesla' },
        { symbol: 'v', meaning: 'partikelns hastighet' },
        { symbol: 'θ', meaning: 'vinkeln mellan hastighet och fält' },
        { symbol: 'r', meaning: 'cirkelbanans radie' },
      ],
      note: 'Kraften är störst när hastigheten är vinkelrät mot fältet och noll när de är parallella.',
    },
    process: {
      title: 'Bestäm magnetkraftens verkan',
      steps: [
        { label: '1. Bestäm fältets riktning', text: 'Rita fältlinjer eller använd högerhandsregeln kring ledaren.' },
        { label: '2. Bestäm laddningens rörelse', text: 'Markera hastighetens riktning och laddningens tecken.' },
        { label: '3. Beräkna storleken', text: 'Använd F = qvB sin θ eller F = BIl sin θ.' },
        { label: '4. Bestäm riktningen', text: 'Använd högerhandsregeln och vänd riktningen för negativ laddning.' },
        { label: '5. Bedöm rörelsen', text: 'Cirkelbana, spiral eller rak bana beroende på vinkel och andra fält.' },
      ],
      note: 'Magnetfältet ändrar inte partikelns fart, bara riktningen. Det skiljer magnetisk kraft från elektrisk kraft.',
    },
    example: {
      title: 'Genomräknat exempel: elektron i magnetfält',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'En elektron rör sig med 2,0 · 10⁶ m/s vinkelrätt mot ett fält på 0,50 T.' },
        { label: '2. Beräkna kraften', text: 'F = 1,6 · 10⁻¹⁹ · 2,0 · 10⁶ · 0,50 = 1,6 · 10⁻¹³ N.' },
        { label: '3. Beräkna radien', text: 'r = m·v/(q·B) = 9,1 · 10⁻³¹ · 2,0 · 10⁶ / (1,6 · 10⁻¹⁹ · 0,50) ≈ 2,3 · 10⁻⁵ m.' },
        { label: '4. Kontroll', text: 'Radien är några hundradels millimeter, vilket är rimligt för en elektron i ett sådant fält.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett magnetfält påverkar laddningar i vila.', correction: 'Kraften kräver att laddningen rör sig relativt fältet. I vila är magnetkraften noll.' },
      { myth: 'Magnetfältet ökar partikelns hastighet.', correction: 'Kraften är vinkelrät mot rörelsen och utför inget arbete. Farten är oförändrad.' },
      { myth: 'Kraftens riktning är densamma för positiva och negativa laddningar.', correction: 'Riktningen vänds för negativa laddningar eftersom kraften beror på laddningens tecken.' },
      { myth: 'En strömförande ledare påverkas alltid maximalt av ett magnetfält.', correction: 'Kraften beror på vinkeln. Är ledaren parallell med fältet blir kraften noll.' },
    ],
    exam: [
      'Kunna beskriva magnetfältets egenskaper.',
      'Kunna beräkna kraften på en rörlig laddning.',
      'Kunna bestämma kraftens riktning.',
      'Kunna beräkna cirkelbanans radie.',
      'Kunna förklara principen för masspektrometri.',
      'Kunna beräkna kraften på en strömförande ledare.',
    ],
    inquiry: 'Undersök hur en magnet påverkar en elektronstråle och förklara banans krökning.',
    assessment:
      'Du visar att du kan området när du kan bestämma både storlek och riktning på magnetkraften och förklara dess effekt på rörelsen.',
  },

  'induktion-och-vaxelstrom': {
    title: 'Elektromagnetisk induktion och växelström',
    summary:
      'Kapitlet behandlar magnetiskt flöde, Faradays induktionslag, Lenz lag, generatorer, växelström och transformatorer.',
    concepts: ['magnetiskt flöde', 'induktionslag', 'Lenz lag', 'växelström', 'transformator'],
    intro: [
      'Induktion innebär att en spänning uppstår när ett magnetiskt flöde genom en krets ändras. Det är principen bakom generatorer, transformatorer och många sensorer.',
      'Kapitlet visar hur inducerad spänning beräknas och hur växelström kan transporteras och transformeras.',
    ],
    parts: [
      {
        heading: '1. Magnetiskt flöde och Faradays lag',
        paragraphs: [
          'Magnetiskt flöde Φ är produkten av fältstyrka, area och cosinus för vinkeln mellan fältet och areans normal: Φ = B · A · cos θ.',
          'Faradays induktionslag säger att den inducerade spänningen är lika med ändringen i flöde per tidsenhet, multiplicerat med antalet varv i spolen.',
          'En spänning induceras bara när flödet ändras. Ett konstant fält genom en stilla spole ger ingen induktion, hur starkt fältet än är.',
        ],
      },
      {
        heading: '2. Lenz lag',
        paragraphs: [
          'Lenz lag säger att den inducerade strömmen har en riktning som motverkar den flödesändring som orsakade den.',
          'Lagen är en följd av energiprincipen. Om strömmen förstärkte ändringen skulle energi skapas utan arbete.',
          'Lenz lag förklarar varför en magnet som förs in i en spole bromsas, och varför virvelströmmar ger dämpning i metallskivor.',
        ],
      },
      {
        heading: '3. Generator och växelström',
        paragraphs: [
          'I en generator roterar en spole i ett magnetfält. Flödet ändras periodiskt och ger en växelspänning som varierar sinusformat.',
          'Växelströmmen har en frekvens och ett toppvärde. Det effektiva värdet är toppvärdet delat med √2 och används vid effektberäkningar.',
          'I Sverige är nätfrekvensen 50 Hz och den effektiva spänningen 230 V i hushåll. Toppvärdet är då cirka 325 V.',
        ],
      },
      {
        heading: '4. Transformator och elnät',
        paragraphs: [
          'En transformator består av två spolar kring en gemensam järnkärna. Spänningen förändras i proportion till varvtalet: U₁/U₂ = N₁/N₂.',
          'Vid ideal transformator är effekten densamma på båda sidor, så strömmen ändras omvänt mot spänningen. Vid högre spänning blir strömmen lägre.',
          'Hög spänning i elnätet minskar strömmen och därmed energiförlusterna i ledningarna, eftersom förlusten är proportionell mot strömmens kvadrat.',
        ],
      },
    ],
    model: {
      title: 'Modell: induktion och transformator',
      formula: 'e = −N · ΔΦ/Δt        U₁/U₂ = N₁/N₂        U_eff = U_topp/√2',
      symbols: [
        { symbol: 'Φ', meaning: 'magnetiskt flöde i weber' },
        { symbol: 'N', meaning: 'antal varv i spolen' },
        { symbol: 'e', meaning: 'inducerad spänning' },
        { symbol: 'U_eff', meaning: 'effektivvärde för växelspänning' },
      ],
      note: 'Minustecknet i Faradays lag uttrycker Lenz lag: induktionen motverkar ändringen.',
    },
    process: {
      title: 'Analysera ett induktionsförlopp',
      steps: [
        { label: '1. Bestäm flödet', text: 'Beräkna Φ = BA cos θ före och efter ändringen.' },
        { label: '2. Bestäm ändringen', text: 'Ändras fältet, arean eller vinkeln? Beräkna ΔΦ.' },
        { label: '3. Beräkna spänningen', text: 'Använd e = N · ΔΦ/Δt och håll reda på enheterna.' },
        { label: '4. Bestäm riktningen', text: 'Använd Lenz lag för att avgöra strömriktningen.' },
        { label: '5. Bedöm tillämpningen', text: 'Generator, transformator eller bromsverkan?' },
      ],
      note: 'Ändringen per tidsenhet är avgörande. En snabb ändring ger högre inducerad spänning än en långsam.',
    },
    example: {
      title: 'Genomräknat exempel: transformator',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'En transformator har 500 varv i primärspolen och 50 varv i sekundärspolen. Primärspänningen är 230 V.' },
        { label: '2. Använd sambandet', text: 'U₂ = U₁ · N₂/N₁.' },
        { label: '3. Beräkna', text: 'U₂ = 230 · 50/500 = 23 V.' },
        { label: '4. Kontroll', text: 'Spänningen sänks tio gånger eftersom varvtalet sänks tio gånger. Strömmen blir i stället cirka tio gånger högre vid samma effekt.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett starkt magnetfält ger alltid induktion.', correction: 'Induktion kräver en ändring av flödet. Ett konstant fält ger ingen spänning.' },
      { myth: 'Lenz lag innebär att induktionen förstärker ändringen.', correction: 'Induktionen motverkar ändringen. Det följer av energiprincipen.' },
      { myth: 'En transformator fungerar med likström.', correction: 'Transformatorn kräver ett ändrat flöde. Med konstant likström uppstår ingen inducerad spänning i sekundären.' },
      { myth: 'Effektivvärdet är samma som toppvärdet.', correction: 'Effektivvärdet är toppvärdet delat med √2, cirka 0,71 gånger toppvärdet.' },
    ],
    exam: [
      'Kunna beräkna magnetiskt flöde.',
      'Kunna använda Faradays induktionslag.',
      'Kunna förklara Lenz lag med exempel.',
      'Kunna redogöra för hur en generator fungerar.',
      'Kunna beräkna effektivvärde för växelspänning.',
      'Kunna använda transformatorns varvtalsförhållande.',
    ],
    inquiry: 'Inducera en spänning med en magnet och en spole och undersök hur hastigheten påverkar spänningen.',
    assessment:
      'Du visar att du kan området när du kan förklara varför induktion uppstår, beräkna spänningen och motivera riktningen med Lenz lag.',
  },

  'mekaniska-vagor-och-ljud': {
    title: 'Mekaniska vågor, ljud och dopplereffekt',
    summary:
      'Kapitlet behandlar vågekvationen, ljudets egenskaper, stående vågor, resonans och dopplereffekten.',
    concepts: ['våglängd', 'ljudintensitet', 'stående våg', 'resonans', 'dopplereffekt'],
    intro: [
      'Mekaniska vågor transporterar energi genom ett medium. Ljud är en tryckvåg, och dess egenskaper beror på mediet och på källans rörelse.',
      'Kapitlet fördjupar vågbegreppet och visar hur stående vågor och dopplereffekten kan beskrivas matematiskt.',
    ],
    parts: [
      {
        heading: '1. Vågor och vågekvationen',
        paragraphs: [
          'En våg kännetecknas av amplitud, frekvens, period och våglängd. Sambandet v = f · λ gäller för alla vågor, men hastigheten bestäms av mediet.',
          'I en transversalvåg svänger partiklarna vinkelrätt mot utbredningen, som i en sträng. I en longitudinell våg svänger de längs utbredningen, som i ljud.',
          'Vågor kan överlagras. Vid konstruktiv interferens förstärks de, vid destruktiv interferens släcks de ut. Villkoret är att vågorna är koherenta.',
        ],
      },
      {
        heading: '2. Ljudets egenskaper',
        paragraphs: [
          'Ljudhastigheten beror på mediets elasticitet och densitet. I luft är den cirka 343 m/s vid 20 grader, i vatten cirka 1 500 m/s och i stål cirka 5 000 m/s.',
          'Ljudintensiteten mäts i W/m² och avtar med kvadraten på avståndet från en punktkälla. Ljudnivån i decibel är en logaritmisk skala relativt en referensintensitet.',
          'Hörseln uppfattar frekvens som tonhöjd och intensitet som styrka. Frekvensområdet för människan är ungefär 20 Hz till 20 kHz.',
        ],
      },
      {
        heading: '3. Stående vågor och resonans',
        paragraphs: [
          'En stående våg uppstår när två vågor med samma frekvens rör sig i motsatta riktningar. Noder är punkter som står stilla, bukar är punkter med maximal svängning.',
          'I en sträng med båda ändar fästa krävs att ändarna är noder. Det ger våglängderna λ = 2L/n, där n är ett heltal.',
          'Resonans uppstår när en yttre påverkan har samma frekvens som ett egenvärde hos systemet. Då blir amplituden stor, vilket kan vara önskvärt i instrument men skadligt i konstruktioner.',
        ],
      },
      {
        heading: '4. Dopplereffekten',
        paragraphs: [
          'Dopplereffekten innebär att den uppfattade frekvensen ändras när källa och observatör rör sig relativt varandra.',
          'Närmar sig källan uppfattas en högre frekvens, eftersom vågorna pressas samman. Avlägsnar den sig blir frekvensen lägre.',
          'Effekten används i väderradar, medicinsk ultraljudsdiagnostik och för att mäta hastigheter i universum genom rödförskjutning.',
        ],
      },
    ],
    model: {
      title: 'Modell: vågor och resonans',
      formula: 'v = f · λ        λ = 2L/n        f_observerad = f_källa · (v ± v_o)/(v ∓ v_k)',
      symbols: [
        { symbol: 'L', meaning: 'strängens eller rörets längd' },
        { symbol: 'n', meaning: 'antal halva våglängder som ryms' },
        { symbol: 'v_o', meaning: 'observatörens hastighet' },
        { symbol: 'v_k', meaning: 'källans hastighet' },
      ],
      note: 'Tecknen i dopplerformeln beror på rörelseriktningen. Rita en skiss och avgör om avståndet minskar eller ökar.',
    },
    process: {
      title: 'Analysera en våg- eller ljuduppgift',
      steps: [
        { label: '1. Rita vågen', text: 'Markera utbredningsriktning, noder och bukar vid stående vågor.' },
        { label: '2. Bestäm kända storheter', text: 'Frekvens, våglängd, hastighet eller längd.' },
        { label: '3. Välj samband', text: 'v = fλ, resonansvillkor eller dopplerformel.' },
        { label: '4. Beräkna', text: 'Sätt in värden med enheter i meter och sekunder.' },
        { label: '5. Kontrollera', text: 'Jämför med kända värden och kontrollera om frekvensen ska öka eller minska.' },
      ],
      note: 'Frekvensen bestäms av källan, medan våglängden anpassas till mediet. Det förklarar varför ljudets våglängd ändras men inte tonhöjden.',
    },
    example: {
      title: 'Genomräknat exempel: stående våg i en sträng',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'En sträng är 0,80 m lång och har grundtonen 220 Hz.' },
        { label: '2. Bestäm våglängden', text: 'För grundtonen gäller λ = 2L = 1,6 m.' },
        { label: '3. Beräkna våghastigheten', text: 'v = f · λ = 220 · 1,6 = 352 m/s.' },
        { label: '4. Kontroll', text: 'Hastigheten är rimlig för en spänd sträng och ger en hörbar ton i musikområdet.' },
      ],
    },
    misconceptions: [
      { myth: 'Ljudets frekvens ändras när det går från luft till vatten.', correction: 'Frekvensen är konstant. Hastigheten och våglängden ändras, vilket påverkar utbredningen.' },
      { myth: 'Decibel är en linjär skala.', correction: 'Decibel är logaritmisk. En ökning med 10 dB motsvarar cirka tio gånger högre intensitet.' },
      { myth: 'Resonans kan bara ge positiva effekter.', correction: 'Resonans kan förstöra konstruktioner, som broar och byggnader, om svängningarna blir för stora.' },
      { myth: 'Dopplereffekten gäller bara ljud.', correction: 'Den gäller alla vågor, inklusive ljus, där den visar sig som röd- eller blåförskjutning.' },
    ],
    exam: [
      'Kunna använda v = f · λ.',
      'Kunna skilja på transversella och longitudinella vågor.',
      'Kunna förklara ljudintensitet och decibelskalan.',
      'Kunna beräkna våglängder för stående vågor i en sträng.',
      'Kunna förklara resonans med exempel.',
      'Kunna resonera om dopplereffekten.',
    ],
    inquiry: 'Mät grundtonen i en sträng med olika längd och jämför med teorin.',
    assessment:
      'Du visar att du kan området när du kan använda vågekvationen, förklara stående vågor och tillämpa dopplereffekten.',
  },

  'ljus-som-vag-och-partikel': {
    title: 'Ljus som våg och partikel',
    summary:
      'Kapitlet behandlar brytning, totalreflektion, interferens, diffraktion, gitter och polarisation samt ljusets duala natur.',
    concepts: ['brytningsindex', 'interferens', 'diffraktion', 'gitter', 'polarisation'],
    intro: [
      'Ljus kan beskrivas både som våg och som partiklar. Vågegenskaperna förklarar interferens och diffraktion, medan partikelegenskaperna behövs för att förklara fotoelektrisk effekt.',
      'Kapitlet bygger upp vågmodellen och visar hur den kan användas för att mäta våglängder och förklara optiska fenomen.',
    ],
    parts: [
      {
        heading: '1. Brytning och totalreflektion',
        paragraphs: [
          'Brytningsindex anger hur mycket ljusets hastighet minskar i ett medium: n = c/v. I vakuum är n = 1, i vatten ungefär 1,33 och i glas cirka 1,5.',
          'Vid brytning gäller n₁ · sin i = n₂ · sin b. Går ljuset från ett tätare till ett tunnare medium böjs det bort från normalen.',
          'Vid tillräckligt stor infallsvinkel sker totalreflektion och ljuset stannar kvar i mediet. Fenomenet används i fiberoptik och prismor.',
        ],
      },
      {
        heading: '2. Interferens och dubbelspalt',
        paragraphs: [
          'När koherent ljus passerar två nära spalter bildas ett interferensmönster av ljusa och mörka band på en skärm.',
          'Konstruktiv interferens uppstår när vägskillnaden är ett helt antal våglängder. Destruktiv interferens uppstår vid ett udda antal halva våglängder.',
          'För små vinklar gäller d · sin θ = n · λ, där d är avståndet mellan spalterna. Mönstret gör det möjligt att beräkna ljusets våglängd.',
        ],
      },
      {
        heading: '3. Diffraktion och gitter',
        paragraphs: [
          'Diffraktion innebär att ljus böjs av kring kanter och sprickor. Ju mindre öppning i förhållande till våglängden, desto tydligare spridning.',
          'Ett gitter har många parallella spalter och ger skarpa maxima. Gitterekvationen d · sin θ = n · λ används för att bestämma våglängder.',
          'Ett prisma sprider ljus genom olika brytning för olika våglängder, medan ett gitter sprider genom interferens. Båda ger ett spektrum men på olika sätt.',
        ],
      },
      {
        heading: '4. Polarisation och ljusets natur',
        paragraphs: [
          'Ljus är en transversalvåg där det elektriska fältet svänger vinkelrätt mot utbredningen. Polarisation innebär att svängningsriktningen är begränsad.',
          'Polarisatorer släpper igenom ljus med en viss svängningsriktning. Reflekterat ljus från en yta är ofta delvis polariserat, vilket kan minskas med polariserande solglasögon.',
          'Ljusets duala natur innebär att det uppvisar både våg- och partikelegenskaper. Vilken modell som är lämplig beror på vilket fenomen som studeras.',
        ],
      },
    ],
    model: {
      title: 'Modell: brytning och gitter',
      formula: 'n₁·sin i = n₂·sin b        d·sin θ = n·λ        n = c/v',
      symbols: [
        { symbol: 'n', meaning: 'brytningsindex' },
        { symbol: 'i, b', meaning: 'infalls- och brytningsvinkel mot normalen' },
        { symbol: 'd', meaning: 'avstånd mellan spalter eller gitterlinjer' },
        { symbol: 'λ', meaning: 'våglängd' },
      ],
      note: 'Vinklarna mäts alltid mot normalen, inte mot ytan. Det är det vanligaste felet vid brytningsberäkningar.',
    },
    process: {
      title: 'Lös ett optikproblem',
      steps: [
        { label: '1. Rita strålgången', text: 'Markera normal, infallsvinkel och brytningsvinkel.' },
        { label: '2. Bestäm medierna', text: 'Slå upp brytningsindex för båda medierna.' },
        { label: '3. Välj samband', text: 'Brytningslagen, gitterekvationen eller interferensvillkoret.' },
        { label: '4. Beräkna', text: 'Gör om vinklar och längder till rätt enheter och lös ut den sökta storheten.' },
        { label: '5. Kontrollera', text: 'Jämför med förväntat våglängdsområde, till exempel 400–700 nm för synligt ljus.' },
      ],
      note: 'Vid totalreflektion finns ingen brytningsvinkel. Då måste infallsvinkeln vara större än gränsvinkeln.',
    },
    example: {
      title: 'Genomräknat exempel: gitter',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'Ett gitter har 500 linjer per millimeter. Första ordningens maximum ligger vid 17 grader.' },
        { label: '2. Beräkna gitteravståndet', text: 'd = 1/500 mm = 2,0 · 10⁻⁶ m.' },
        { label: '3. Använd gitterekvationen', text: 'λ = d · sin θ = 2,0 · 10⁻⁶ · sin 17° ≈ 5,8 · 10⁻⁷ m.' },
        { label: '4. Kontroll', text: '580 nm ligger i det gulgröna området och är rimligt för synligt ljus.' },
      ],
    },
    misconceptions: [
      { myth: 'Ljusets hastighet är densamma i alla medier.', correction: 'Hastigheten minskar i ett medium med högre brytningsindex. Det är orsaken till brytning.' },
      { myth: 'Vid totalreflektion bryts ljuset ut i luften.', correction: 'Vid totalreflektion lämnar ljuset inte mediet. All energi reflekteras tillbaka.' },
      { myth: 'Ett prisma och ett gitter ger spektrum av samma orsak.', correction: 'Prismat sprider genom olika brytning, gittret genom interferens. Förloppen är olika.' },
      { myth: 'Ljus är antingen våg eller partikel.', correction: 'Ljus uppvisar båda egenskaperna. Modellvalet beror på det fenomen som undersöks.' },
    ],
    exam: [
      'Kunna använda brytningslagen.',
      'Kunna förklara totalreflektion och gränsvinkel.',
      'Kunna beräkna våglängd med gitterekvationen.',
      'Kunna förklara konstruktiv och destruktiv interferens.',
      'Kunna redogöra för polarisation.',
      'Kunna resonera om ljusets duala natur.',
    ],
    inquiry: 'Mät våglängden för en laser med ett gitter och jämför med tillverkarens uppgift.',
    assessment:
      'Du visar att du kan området när du kan analysera strålgångar, beräkna våglängder och förklara vågfenomen med rätt modell.',
  },

  'kvantfysik-och-atomfysik': {
    title: 'Kvantfysik och atomfysik',
    summary:
      'Kapitlet behandlar fotoner, fotoelektrisk effekt, atomens energinivåer, spektra och våg-partikeldualitet.',
    concepts: ['foton', 'Plancks konstant', 'utträdesarbete', 'energinivå', 'spektrallinje'],
    intro: [
      'Kvantfysiken visar att energi inte kan överföras i godtyckligt små mängder. Ljusets energi är kvantiserad i fotoner, och atomer har bestämda energinivåer.',
      'Kapitlet förklarar fotoelektrisk effekt, atomspektra och varför klassisk fysik inte räcker för att beskriva mikrovärlden.',
    ],
    parts: [
      {
        heading: '1. Fotoner och Plancks konstant',
        paragraphs: [
          'En foton är en energikvantum för ljus. Energin ges av E = h · f, där h är Plancks konstant, cirka 6,63 · 10⁻³⁴ J·s.',
          'Fotonens energi beror bara på frekvensen, inte på intensiteten. Starkare ljus innehåller fler fotoner, men varje foton har samma energi.',
          'Sambandet c = f · λ gör det möjligt att räkna om mellan våglängd och energi. Kort våglängd betyder hög fotonenergi.',
        ],
      },
      {
        heading: '2. Fotoelektrisk effekt',
        paragraphs: [
          'När ljus träffar en metallyta kan elektroner slås ut. Fenomenet kallas fotoelektrisk effekt och kan inte förklaras med enbart vågmodellen.',
          'En elektron frigörs bara om fotonens energi överstiger metallens utträdesarbete. Den kinetiska energin blir E_k = h·f − W.',
          'Ökas intensiteten blir det fler elektroner, men deras maximala energi ändras inte. Ökas frekvensen blir varje elektron mer energirik.',
        ],
      },
      {
        heading: '3. Atomens energinivåer och spektra',
        paragraphs: [
          'En atom kan bara anta bestämda energinivåer. När en elektron byter nivå absorberas eller emitteras en foton med energi som motsvarar skillnaden.',
          'Emissionsspektra visar ljusa linjer vid bestämda våglängder, medan absorptionsspektra visar mörka linjer vid samma våglängder.',
          'Eftersom varje grundämne har unika energinivåer fungerar spektra som ett fingeravtryck. Det används för att bestämma sammansättningen av stjärnor och prover.',
        ],
      },
      {
        heading: '4. Våg-partikeldualitet',
        paragraphs: [
          'Partiklar kan beskrivas med våglängd enligt de Broglie: λ = h/(m·v). För makroskopiska föremål blir våglängden omätbart liten.',
          'Heisenbergs osäkerhetsrelation säger att position och rörelsemängd inte kan bestämmas exakt samtidigt. Osäkerheten är en egenskap hos naturen, inte ett mätfel.',
          'Kvantmekaniken beskriver tillstånd med sannolikheter. Modellen har prövats med stor precision och ligger bakom halvledare, laser och magnetkamera.',
        ],
      },
    ],
    model: {
      title: 'Modell: fotonenergi',
      formula: 'E = h·f        E_k = h·f − W        λ = h/(m·v)',
      symbols: [
        { symbol: 'h', meaning: 'Plancks konstant, 6,63 · 10⁻³⁴ J·s' },
        { symbol: 'f', meaning: 'frekvens i hertz' },
        { symbol: 'W', meaning: 'utträdesarbete för materialet' },
        { symbol: 'E_k', meaning: 'frisatt elektrons kinetiska energi' },
      ],
      note: 'Energier i kvantfysik anges ofta i elektronvolt. 1 eV = 1,60 · 10⁻¹⁹ J.',
    },
    process: {
      title: 'Räkna på ett kvantfenomen',
      steps: [
        { label: '1. Bestäm given storhet', text: 'Våglängd, frekvens eller energi?' },
        { label: '2. Omvandla', text: 'Använd c = fλ och gör om till SI-enheter.' },
        { label: '3. Beräkna fotonenergi', text: 'E = hf ger energin för en foton.' },
        { label: '4. Jämför med tröskel', text: 'Vid fotoemission måste hf vara större än utträdesarbetet.' },
        { label: '5. Tolka resultatet', text: 'Rita gärna ett energinivådiagram för att kontrollera rimligheten.' },
      ],
      note: 'Energinivådiagram gör det lättare att se vilka övergångar som är möjliga och vilka fotonenergier de ger.',
    },
    example: {
      title: 'Genomräknat exempel: fotoelektrisk effekt',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'Ljus med våglängden 400 nm träffar en metallyta med utträdesarbetet 2,0 eV.' },
        { label: '2. Beräkna fotonenergin', text: 'E = hc/λ = 6,63 · 10⁻³⁴ · 3,0 · 10⁸ / 4,0 · 10⁻⁷ ≈ 5,0 · 10⁻¹⁹ J ≈ 3,1 eV.' },
        { label: '3. Beräkna överskottet', text: 'E_k = 3,1 − 2,0 = 1,1 eV.' },
        { label: '4. Kontroll', text: 'Fotonenergin är större än utträdesarbetet, så elektroner frigörs med överskottsenergi 1,1 eV.' },
      ],
    },
    misconceptions: [
      { myth: 'Starkare ljus ger snabbare elektroner vid fotoelektrisk effekt.', correction: 'Intensiteten ger fler elektroner. Den maximala kinetiska energin bestäms av fotonens frekvens.' },
      { myth: 'En atom kan anta vilken energi som helst.', correction: 'Atomen har bestämda energinivåer. Endast övergångar mellan dessa nivåer ger emission eller absorption.' },
      { myth: 'Osäkerhetsrelationen beror på dåliga instrument.', correction: 'Osäkerheten är en grundläggande egenskap i kvantmekaniken, inte ett mättekniskt fel.' },
      { myth: 'Fotoner har massa.', correction: 'Fotoner saknar vilomassa men har energi och rörelsemängd, vilket förklarar deras effekter.' },
    ],
    exam: [
      'Kunna beräkna fotonenergi ur frekvens eller våglängd.',
      'Kunna förklara fotoelektrisk effekt.',
      'Kunna beräkna maximal kinetisk energi för en fotoelektron.',
      'Kunna förklara atomspektra med energinivåer.',
      'Kunna använda de Broglies våglängd.',
      'Kunna resonera om osäkerhetsrelationen.',
    ],
    inquiry: 'Mät emissionsspektrum från en gasurladdningslampa och identifiera linjerna.',
    assessment:
      'Du visar att du kan området när du kan räkna på fotoner och energinivåer och förklara varför kvantmodellen behövs.',
  },

  'relativitetsteori-och-modern-fysik': {
    title: 'Relativitetsteori och modern fysik',
    summary:
      'Kapitlet behandlar relativitetens postulat, tidsdilatation, längdkontraktion, relativistisk energi och moderna tillämpningar.',
    concepts: ['relativitetspostulat', 'tidsdilatation', 'längdkontraktion', 'vilomassa', 'rödförskjutning'],
    intro: [
      'Relativitetsteorin ändrar vår bild av tid och rum. Vid hastigheter nära ljusets beter sig tid och längd annorlunda än i vardagen.',
      'Kapitlet bygger upp de viktigaste sambanden och visar varför teorin behövs för att förklara acceleratorer, GPS och kosmologi.',
    ],
    parts: [
      {
        heading: '1. Relativitetens postulat',
        paragraphs: [
          'Den speciella relativitetsteorin vilar på två postulat: fysikens lagar är lika i alla inertialsystem, och ljusets hastighet i vakuum är densamma för alla observatörer.',
          'Det andra postulatet strider mot vardaglig intuition. Om ljusets hastighet är konstant måste i stället tid och längd vara relativa.',
          'För att beskriva skillnaden mellan system används Lorentzfaktorn γ, som är 1 vid låga hastigheter och växer snabbt nära ljusets hastighet.',
        ],
      },
      {
        heading: '2. Tidsdilatation och längdkontraktion',
        paragraphs: [
          'Tidsdilatation innebär att en klocka som rör sig relativt en observatör går långsammare. Sambandet är t = γ · t₀, där t₀ är egentiden.',
          'Längdkontraktion innebär att ett föremål som rör sig uppmäts kortare i rörelseriktningen: L = L₀/γ.',
          'Effekterna är ömsesidiga. Varje observatör ser den andra klockan gå långsammare, vilket är möjligt just för att tid och rum är relativa.',
        ],
      },
      {
        heading: '3. Relativistisk energi',
        paragraphs: [
          'Massa och energi är ekvivalenta: E = m · c². Även ett föremål i vila har vilomassa som motsvarar en mycket stor energi.',
          'Rörelseenergin vid höga hastigheter är E_k = (γ − 1) · m · c², vilket skiljer sig från den klassiska formeln ½mv².',
          'Eftersom γ går mot oändligheten när hastigheten närmar sig c krävs oändligt mycket energi för att accelerera ett föremål med massa till ljusets hastighet. Därför kan inget sådant föremål nå c.',
        ],
      },
      {
        heading: '4. Tillämpningar och gränser',
        paragraphs: [
          'GPS-satelliter rör sig snabbt och befinner sig högre upp i gravitationsfältet. Både den speciella och den allmänna relativitetsteorin måste beaktas för att positioneringen ska stämma.',
          'I partikelacceleratorer som LHC används relativistiska samband för att beräkna energier och banor. Massa och energi omvandlas vid kollisioner.',
          'Rödförskjutning av ljus från avlägsna galaxer är ett observationellt stöd för att universum expanderar. Teorin gäller inom sitt område och har prövats med hög precision.',
        ],
      },
    ],
    model: {
      title: 'Modell: Lorentzfaktorn',
      formula: 'γ = 1/√(1 − v²/c²)        t = γ·t₀        L = L₀/γ        E = m·c²',
      symbols: [
        { symbol: 'γ', meaning: 'Lorentzfaktor, alltid ≥ 1' },
        { symbol: 't₀', meaning: 'egentid, uppmätt i vilosystemet' },
        { symbol: 'L₀', meaning: 'egendens längd i vilosystemet' },
        { symbol: 'c', meaning: 'ljusets hastighet, 3,0 · 10⁸ m/s' },
      ],
      note: 'Vid v = 0,1c är γ ungefär 1,005. Relativistiska effekter blir märkbara först vid hastigheter över ungefär en tiondel av ljusets hastighet.',
    },
    process: {
      title: 'Lös ett relativitetsproblem',
      steps: [
        { label: '1. Bestäm v/c', text: 'Uttryck hastigheten som bråkdel av ljusets hastighet.' },
        { label: '2. Beräkna γ', text: 'Använd γ = 1/√(1 − v²/c²) och kontrollera att γ ≥ 1.' },
        { label: '3. Välj samband', text: 'Tid, längd eller energi beroende på frågan.' },
        { label: '4. Beräkna', text: 'Sätt in värden och håll reda på vilket system som är vilosystem.' },
        { label: '5. Bedöm', text: 'Vid låga hastigheter ska resultatet ligga nära det klassiska värdet.' },
      ],
      note: 'Bestäm alltid vilket system som är vilosystem innan du sätter in t₀ eller L₀. Det avgör om storheten ska multipliceras eller divideras med γ.',
    },
    example: {
      title: 'Genomräknat exempel: tidsdilatation',
      steps: [
        { label: '1. Utgå från uppgiften', text: 'Ett rymdskepp färdas med 0,80c. Ombord går 1,0 år.' },
        { label: '2. Beräkna γ', text: 'γ = 1/√(1 − 0,64) = 1/√0,36 = 1/0,60 ≈ 1,67.' },
        { label: '3. Beräkna tiden på jorden', text: 't = 1,67 · 1,0 ≈ 1,7 år.' },
        { label: '4. Kontroll', text: 'Tiden på jorden är längre, vilket stämmer med att den rörliga klockan går långsammare.' },
      ],
    },
    misconceptions: [
      { myth: 'Relativitetsteorin säger att allt är relativt.', correction: 'Ljusets hastighet och fysikens lagar är invarianta. Det är tid, längd och samtidighet som är relativa.' },
      { myth: 'Tidsdilatation är bara en synvilla.', correction: 'Effekten är verklig och mätbar, till exempel i GPS-system och partikelstrålar.' },
      { myth: 'Ett föremål kan accelereras till ljusets hastighet med tillräckligt mycket energi.', correction: 'Energin som krävs går mot oändligheten för föremål med vilomassa. Hastigheten c kan inte nås.' },
      { myth: 'E = mc² gäller bara vid kärnkraft.', correction: 'Sambandet gäller all massa och energi, även kemiska reaktioner, men effekten är då mycket liten.' },
    ],
    exam: [
      'Kunna redogöra för relativitetens två postulat.',
      'Kunna beräkna Lorentzfaktorn.',
      'Kunna beräkna tidsdilatation.',
      'Kunna beräkna längdkontraktion.',
      'Kunna använda E = mc².',
      'Kunna ge exempel på tillämpningar av relativitetsteorin.',
    ],
    inquiry: 'Jämför mätt livslängd för myoner i vila och i rörelse och diskutera resultatet med tidsdilatation.',
    assessment:
      'Du visar att du kan området när du kan beräkna γ och relaterade storheter samt motivera varför effekterna behövs i moderna tillämpningar.',
  },
};

export const fysik2Chapters = Object.entries(fysik2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
