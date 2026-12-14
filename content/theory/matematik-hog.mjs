// Färdigskrivna matematikkapitel för årskurs 7–9.
//
// Kapitlen följer den nya undervisningsstandarden: introduktion med koppling
// bakåt, fördjupad teori i flera delar, begrepp med definitioner, modell med
// formel och symbolförklaring, arbetsgång, flera genomräknade exempel med
// tolkning, gränser och undantag, samband, sammanfattning, vanliga fel och
// provpunkter. Varje exempel är kontrollerat med räknare.
//
// Nyckeln är områdets titel i Lgr22, till exempel 'Procent och förändring'.

export const matematikHog = {
  // ------------------------------------------------------------------ åk 7
  7: {
    'Proportionella samband och procent': {
      title: 'Proportionella samband och procent',
      summary: [
        'Procent, proportionella samband och förändringsfaktor hänger ihop: alla bygger på att ett värde jämförs med ett annat värde.',
        'Du lär dig avgöra när ett samband är proportionellt, räkna ut en procentuell förändring och använda förändringsfaktorn framåt och bakåt.',
      ],
      concepts: [
        {
          term: 'proportionalitet',
          text: 'Två storheter är proportionella om kvoten mellan dem är konstant. Om 3 kg äpplen kostar 45 kr är kvoten 45/3 = 15 kr/kg, och samma kvot gäller för varje mängd.',
        },
        {
          term: 'proportionalitetskonstant',
          text: 'Det konstanta värdet k i sambandet y = k · x. I äppel-exemplet är k = 15 kr/kg, alltså priset för ett kilogram.',
        },
        {
          term: 'procent',
          text: 'Procent betyder hundradelar. 1 % = 1/100 = 0,01, så 15 % = 15/100 = 0,15. Procent används när en del jämförs med en helhet.',
        },
        {
          term: 'förändringsfaktor',
          text: 'Det tal du multiplicerar ett värde med för att få det nya värdet. En ökning med 12 % ger faktorn 1,12 och en minskning med 25 % ger faktorn 0,75.',
        },
        {
          term: 'procentenhet',
          text: 'Skillnaden mellan två andelar som anges i procent. Om en andel går från 18 % till 22 % ökar den med 4 procentenheter, men den relativa ökningen är 4/18 ≈ 22 %.',
        },
        {
          term: 'enhetsmetod',
          text: 'Att först räkna ut värdet för en enhet och sedan multiplicera med antalet enheter. Metoden fungerar bara när sambandet är proportionellt.',
        },
      ],
      intro: [
        'Du har redan arbetat med bråk, decimaltal och procent i årskurs 4–6. Där bytte du mellan 1/4, 0,25 och 25 %. Nu används samma växling för att beskriva förändringar: priser som höjs, löner som sänks och mängder som fördubblas.',
        'Många vardagliga frågor handlar om hur två storheter följs åt. Kostar 5 kg exakt fem gånger så mycket som 1 kg? Blir slutpriset detsamma om priset först höjs 20 % och sedan sänks 20 %? Det här kapitlet ger verktygen för att svara säkert i stället för att gissa.',
      ],
      parts: [
        {
          heading: '1. Vad ett proportionellt samband är',
          paragraphs: [
            'Ett proportionellt samband betyder att när den ena storheten multipliceras med ett tal, multipliceras den andra storheten med samma tal. Fördubblas mängden, fördubblas kostnaden. Tredubblas mängden, tredubblas kostnaden.',
            'Matematiskt skrivs sambandet y = k · x, där k är proportionalitetskonstanten. Kvoten y/x är alltid lika stor som k, oavsett vilket x du väljer. Grafen blir en rät linje som går genom origo, eftersom 0 enheter kostar 0 kr.',
            'Ett linjärt samband behöver inte vara proportionellt. Taxan y = 45 + 15x har en fast startavgift på 45 kr. Kvoten y/x ändras när x ändras, och grafen skär y-axeln i 45 i stället för i origo. Den fasta avgiften förstör proportionaliteten.',
          ],
          bullets: [
            'Proportionellt: y = k · x och grafen går genom origo.',
            'Linjärt men inte proportionellt: y = k · x + m med m ≠ 0.',
            'Kontrollera alltid om det finns en fast avgift innan du använder enhetsmetoden.',
          ],
        },
        {
          heading: '2. Från bråk och decimaltal till procent',
          paragraphs: [
            'Procent är ett annat skrivsätt för hundradelar. 50 % = 50/100 = 0,5, 25 % = 0,25 och 7 % = 0,07. När du räknar omvandlar du procenttalet till decimalform genom att dividera med 100, alltså flytta decimaltecknet två steg åt vänster.',
            'Att beräkna en del av en helhet är en multiplikation. 15 % av 400 kr är 0,15 · 400 = 60 kr. Den kvarvarande delen är 400 − 60 = 340 kr, vilket också kan beräknas direkt som 0,85 · 400 = 340 kr.',
            'Samma tal kan beskrivas som bråk, decimaltal och procent. 3/4 = 0,75 = 75 %. Att växla mellan formerna är en förutsättning för att kunna välja den räkning som passar uppgiften.',
          ],
        },
        {
          heading: '3. Procentuell förändring och förändringsfaktor',
          paragraphs: [
            'Vid en förändring jämförs det nya värdet med det gamla. Förändringsfaktorn är kvoten f = nytt värde / gammalt värde. Faktorn 1,12 betyder att det nya värdet är 112 % av det gamla, alltså en ökning med 12 %.',
            'Faktorn är praktisk eftersom hela förändringen ryms i en enda multiplikation: nytt värde = gammalt värde · f. En höjning med 12 % av 250 kr blir 250 · 1,12 = 280 kr. En sänkning med 25 % av 800 kr blir 800 · 0,75 = 600 kr.',
            'Faktorn gör också baklängesräkning möjlig. Om det nya värdet är 480 kr efter en höjning med 20 % var det gamla värdet 480/1,20 = 400 kr. Du dividerar med faktorn i stället för att dra av 20 %, vilket är ett vanligt fel.',
          ],
        },
        {
          heading: '4. Procent och procentenheter',
          paragraphs: [
            'Procent och procentenheter beskriver två olika saker. En andel som ökar från 18 % till 22 % ökar med 4 procentenheter. Den relativa ökningen är 4/18 ≈ 0,222, alltså ungefär 22 %.',
            'Skillnaden blir stor när andelen är liten. En ökning från 2 % till 4 % är 2 procentenheter men hela 100 % i relativ ökning. Därför måste du alltid ange vilket mått du använder.',
          ],
        },
        {
          heading: '5. Rimlighet och kontroll',
          paragraphs: [
            'Kontrollera alltid om svaret är rimligt i förhållande till frågan. Ett pris som sänks med 25 % ska bli lägre, inte högre. En andel kan inte bli mer än 100 % om den beskriver en del av en helhet.',
            'Räkna gärna med överslag först. 19,5 % av 500 kr är ungefär 20 % av 500 kr = 100 kr. Sedan kan du räkna exakt och se att svaret ligger nära överslaget.',
          ],
        },
      ],
      model: {
        title: 'Modell: proportionalitet och förändringsfaktor',
        formula: 'y = k · x        f = nytt värde / gammalt värde        nytt värde = gammalt värde · f',
        symbols: [
          { symbol: 'y', meaning: 'den beroende storheten, till exempel kostnaden' },
          { symbol: 'x', meaning: 'den oberoende storheten, till exempel mängden' },
          { symbol: 'k', meaning: 'proportionalitetskonstanten, alltså kvoten y/x' },
          { symbol: 'f', meaning: 'förändringsfaktorn, 1,12 vid 12 procents ökning' },
        ],
        note: 'Proportionalitet kräver att grafen går genom origo. En fast avgift ger ett linjärt samband som inte är proportionellt.',
      },
      process: {
        title: 'Så löser du en procentuppgift',
        steps: [
          { label: '1. Bestäm helheten', text: 'Ta reda på vilket värde som är 100 %, alltså vilket värde förändringen räknas från.' },
          { label: '2. Skriv procenttalet som decimaltal', text: 'Dividera med 100: 12 % blir 0,12 och 7,5 % blir 0,075.' },
          { label: '3. Välj faktor', text: 'Ökning ger 1 + andelen, minskning ger 1 − andelen. Vid oförändrat värde är faktorn 1.' },
          { label: '4. Multiplicera eller dividera', text: 'Multiplicera med faktorn när du går framåt. Dividera med faktorn när du går baklänges till det gamla värdet.' },
          { label: '5. Tolkning och kontroll', text: 'Ange om svaret är kronor, procent eller procentenheter och kontrollera att storleken är rimlig.' },
        ],
        note: 'Skriv alltid upp vilket värde som är utgångspunkt. De flesta fel beror på att man räknar procent av fel belopp.',
      },
      examples: [
        {
          title: 'Exempel 1: proportionellt pris',
          prompt: '3 kg äpplen kostar 45 kr. Vad kostar 5 kg om priset per kilogram är detsamma?',
          steps: [
            { label: '1. Beräkna priset för ett kilogram', text: '45 kr / 3 kg = 15 kr/kg.' },
            { label: '2. Kontrollera proportionaliteten', text: 'Kvoten 45/3 = 15 är konstant. Det finns ingen fast avgift, så sambandet är proportionellt.' },
            { label: '3. Multiplicera med mängden', text: '5 kg · 15 kr/kg = 75 kr.' },
            { label: '4. Kontrollera', text: '75/45 = 5/3 ≈ 1,67. Mängden ökade från 3 till 5 kg, alltså med faktorn 5/3, och kostnaden ökade med samma faktor.' },
          ],
          answer: 'Svar: 75 kr.',
          interpretation: 'Eftersom priset per kilogram är konstant fördubblas kostnaden när mängden fördubblas. Hade det funnits en fast avgift hade sambandet inte varit proportionellt.',
        },
        {
          title: 'Exempel 2: en del av en helhet',
          prompt: 'En jacka kostar 400 kr. Den sänks med 15 %. Hur stor är sänkningen i kronor, och vad kostar jackan efter sänkningen?',
          steps: [
            { label: '1. Skriv procenttalet som decimaltal', text: '15 % = 15/100 = 0,15.' },
            { label: '2. Beräkna sänkningen', text: '0,15 · 400 kr = 60 kr.' },
            { label: '3. Beräkna det nya priset', text: '400 kr − 60 kr = 340 kr. Det kan också beräknas som 0,85 · 400 kr = 340 kr.' },
            { label: '4. Kontrollera', text: 'Sänkningen 60 kr av 400 kr är 60/400 = 0,15 = 15 %. Svaret stämmer.' },
          ],
          answer: 'Svar: sänkningen är 60 kr och jackan kostar 340 kr.',
          interpretation: 'Faktorn 0,85 betyder att du betalar 85 % av det gamla priset. Det är samma sak som att dra av 15 %.',
        },
        {
          title: 'Exempel 3: höjning med förändringsfaktor',
          prompt: 'Ett busskort kostar 250 kr. Priset höjs med 12 %. Vad kostar kortet efter höjningen?',
          steps: [
            { label: '1. Skriv ökningen som decimaltal', text: '12 % = 0,12.' },
            { label: '2. Bestäm förändringsfaktorn', text: 'Vid en ökning blir faktorn 1 + 0,12 = 1,12.' },
            { label: '3. Multiplicera', text: '250 kr · 1,12 = 280 kr.' },
            { label: '4. Kontrollera', text: 'Höjningen är 280 − 250 = 30 kr. Andelen är 30/250 = 0,12 = 12 %. Rätt.' },
          ],
          answer: 'Svar: 280 kr.',
          interpretation: 'Faktorn 1,12 säger att det nya priset är 112 % av det gamla. Själva höjningen är 12 %, alltså 12 procentenheter över 100 %.',
        },
        {
          title: 'Exempel 4: räkna baklänges',
          prompt: 'Efter en höjning med 20 % kostar en vara 480 kr. Vad kostade varan före höjningen?',
          steps: [
            { label: '1. Bestäm faktorn', text: 'En höjning med 20 % ger faktorn 1 + 0,20 = 1,20.' },
            { label: '2. Ställ upp sambandet', text: 'Gammalt pris · 1,20 = 480 kr.' },
            { label: '3. Dividera med faktorn', text: '480 kr / 1,20 = 400 kr.' },
            { label: '4. Kontrollera', text: '400 kr · 1,20 = 480 kr. Höjningen är 80 kr, och 80/400 = 0,20 = 20 %.' },
          ],
          answer: 'Svar: 400 kr.',
          interpretation: 'Det är inte korrekt att dra av 20 % från 480 kr, eftersom 20 % då räknas av ett för stort belopp. Baklängesräkning kräver division med faktorn.',
        },
      ],
      example: {
        title: 'Exempel 1: proportionellt pris',
        steps: [
          { label: '1. Beräkna priset för ett kilogram', text: '45 kr / 3 kg = 15 kr/kg.' },
          { label: '2. Kontrollera proportionaliteten', text: 'Kvoten 45/3 = 15 är konstant. Det finns ingen fast avgift, så sambandet är proportionellt.' },
          { label: '3. Multiplicera med mängden', text: '5 kg · 15 kr/kg = 75 kr.' },
          { label: '4. Kontrollera', text: '75/45 = 5/3 ≈ 1,67. Mängden ökade från 3 till 5 kg, alltså med faktorn 5/3, och kostnaden ökade med samma faktor.' },
        ],
      },
      notes: [
        'En fast avgift gör ett linjärt samband, men inte ett proportionellt samband. Då fungerar inte enhetsmetoden rakt av.',
        'Procentenheter och procent är olika mått. Ange vilket du menar, särskilt när andelen är liten.',
        'Vid baklängesräkning dividerar du med förändringsfaktorn. Att dra av samma procenttal ger fel svar.',
        'En andel av en helhet kan inte överstiga 100 %, men en relativ ökning kan vara större än 100 % när utgångsvärdet är litet.',
      ],
      connections: [
        'Kapitlet bygger vidare på bråk och decimaltal från årskurs 4–6. Samma växling mellan 1/4, 0,25 och 25 % används nu för att beskriva förändring.',
        'Förändringsfaktorn återkommer i årskurs 8 och 9, där flera förändringar kedjas och där ränta och lån beräknas.',
      ],
      misconceptions: [
        {
          myth: 'Att alla samband där något ökar är proportionella.',
          correction: 'Vid proportionalitet ska kvoten vara konstant och grafen gå genom origo. Ett abonnemang med fast avgift ökar men är inte proportionellt, eftersom den fasta delen inte ändras.',
        },
        {
          myth: 'Att en höjning med 20 % och en sänkning med 20 % tar ut varandra.',
          correction: 'Faktorerna 1,20 och 0,80 ger produkten 0,96, alltså en minskning med 4 %. Den andra förändringen räknas från ett nytt och större värde.',
        },
        {
          myth: 'Att 20 % och 20 procentenheter betyder samma sak.',
          correction: 'Procentenheter är skillnaden mellan två andelar. Procent är den relativa förändringen, som beror på vilken andel du utgår från.',
        },
        {
          myth: 'Att man kan räkna baklänges genom att dra av samma procent som höjningen.',
          correction: 'Du måste dividera med förändringsfaktorn. Efter en höjning med 20 % är 480/1,20 = 400 rätt, medan 480 − 0,20 · 480 = 384 är fel.',
        },
        {
          myth: 'Att förändringsfaktorn 1,2 betyder en förändring på 1,2 %.',
          correction: 'Faktorn 1,2 betyder 120 % av det gamla värdet, alltså en ökning med 20 %. Sambandet är förändring i procent = (f − 1) · 100 %.',
        },
      ],
      exam: [
        'Kunna avgöra om ett samband är proportionellt och beräkna proportionalitetskonstanten.',
        'Kunna växla mellan bråk, decimaltal och procent.',
        'Kunna beräkna en del av en helhet med multiplikation.',
        'Kunna använda förändringsfaktor vid ökning och minskning.',
        'Kunna räkna baklänges till ett ursprungsvärde.',
        'Kunna skilja på procent och procentenheter och förklara skillnaden.',
      ],
      inquiry:
        'Jämför priset på samma vara i två butiker där den ena har en fast avgift och den andra inte. Undersök vid vilka mängder det ena alternativet blir billigare och förklara varför sambandet inte är proportionellt i båda fallen.',
      assessment:
        'Du visar att du kan området när du kan välja rätt faktor, räkna både framåt och bakåt och förklara skillnaden mellan proportionella samband, procent och procentenheter.',
    },
  },

  // ------------------------------------------------------------------ åk 8
  8: {
    'Procent och förändring': {
      title: 'Procent och förändring',
      figures: ['procent-faktor-bar'],
      summary: [
        'Förändringsfaktorn beskriver förhållandet mellan ett nytt och ett gammalt värde och gör procentberäkningar till en enda multiplikation.',
        'Kapitlet går igenom ökning, minskning, oförändrat värde, baklängesräkning och varför upprepade förändringar måste multipliceras i stället för att adderas.',
      ],
      concepts: [
        {
          term: 'förändringsfaktor',
          text: 'Kvoten mellan det nya och det gamla värdet: f = nytt värde / gammalt värde. En ökning från 25 kr till 30 kr ger f = 30/25 = 1,2.',
        },
        {
          term: 'procentuell förändring',
          text: 'Hur stor förändringen är i förhållande till utgångsvärdet, uttryckt i procent: (f − 1) · 100 %. Faktorn 1,2 svarar mot +20 % och faktorn 0,75 mot −25 %.',
        },
        {
          term: 'procentenhet',
          text: 'Skillnaden mellan två andelar i procent. En andel som går från 40 % till 44 % ökar 4 procentenheter, men den relativa ökningen är 4/40 = 10 %.',
        },
        {
          term: 'rabatt',
          text: 'En minskning av priset, uttryckt i procent av priset före rabatten. 25 % rabatt på 800 kr ger faktorn 0,75 och priset 600 kr.',
        },
        {
          term: 'påslag',
          text: 'En ökning av ett pris, till exempel moms eller en avgift. Ett påslag med 20 % ger faktorn 1,20.',
        },
        {
          term: 'ursprungsvärde',
          text: 'Värdet före förändringen. Det beräknas genom att dividera det nya värdet med förändringsfaktorn, till exempel 480/1,20 = 400.',
        },
      ],
      intro: [
        'Du har tidigare räknat procent som del av en helhet, till exempel 15 % av 400 kr. Nu vänds frågan: hur stor är förändringen, och hur kan en enda faktor beskriva hela ändringen? Det bygger vidare på bråk och decimaltal från årskurs 4–7.',
        'Procentfel i vardagen handlar nästan aldrig om själva multiplikationen. De handlar om vilket värde som är utgångspunkt. En höjning med 20 % följd av en sänkning med 20 % ger inte tillbaka samma pris, och en rabatt på 30 % kan inte läggas ihop med en rabatt på 20 % som 50 %. Kapitlet ger en metod som håller även när flera förändringar följer på varandra.',
      ],
      parts: [
        {
          heading: '1. Procent som hundradelar och decimaltal',
          paragraphs: [
            'Procent betyder hundradelar. 1 % = 1/100 = 0,01. Därför är 20 % = 20/100 = 0,20 och 7,5 % = 7,5/100 = 0,075. När du räknar omvandlar du procenttalet till decimalform genom att dividera med 100.',
            'Omvändningen gäller också: decimaltalet 0,35 är 35 %, och 1,08 är 108 %. Att kunna växla åt båda hållen är nödvändigt för att kunna tolka en förändringsfaktor.',
            'En del av en helhet beräknas med multiplikation. 20 % av 250 kr är 0,20 · 250 = 50 kr. Det nya värdet efter en ökning med 20 % är 250 + 50 = 300 kr, vilket är samma sak som 1,20 · 250 = 300 kr.',
          ],
        },
        {
          heading: '2. Förändringsfaktorn: definition och varför den fungerar',
          paragraphs: [
            'Förändringsfaktorn beskriver förhållandet mellan det nya värdet och det gamla värdet: f = nytt värde / gammalt värde. Om priset går från 25 kr till 30 kr är f = 30/25 = 1,2.',
            'Faktorn fungerar eftersom varje procentuell förändring är en multiplikation med en andel av utgångsvärdet. Det nya värdet är det gamla värdet plus (eller minus) en andel av det gamla värdet. Faktoriserar du ut det gamla värdet får du nytt = gammalt · (1 ± andelen), och parentesen är just förändringsfaktorn.',
            'Faktorn rymmer både storlek och riktning. Är f större än 1 har värdet ökat, är f mellan 0 och 1 har det minskat, och är f = 1 har det inte ändrats. Själva förändringen i procent får du ur sambandet förändring = (f − 1) · 100 %.',
            'Att dividera med faktorn leder tillbaka till utgångsvärdet, eftersom multiplikation och division är omvända operationer. Det är därför 480/1,20 = 400 när en höjning med 20 % gav 480 kr.',
          ],
        },
        {
          heading: '3. Fall 1: ökning, faktorn är större än 1',
          paragraphs: [
            'När värdet ökar blir faktorn större än 1, eftersom det nya värdet är större än det gamla. En ökning med 20 % ger faktorn 1 + 0,20 = 1,20, en ökning med 5 % ger 1,05 och en fördubbling ger 2,00.',
            'Exempel: ett bananpris ökar från 25 kr till 30 kr. Då är f = 30/25 = 1,2. Förändringen i procent är (1,2 − 1) · 100 % = 0,2 · 100 % = 20 %. Svaret betyder att det nya priset är 120 % av det gamla, alltså 20 % högre.',
            'Kontrollen är enkel: 20 % av 25 kr är 5 kr, och 25 + 5 = 30 kr. Faktorn och den vanliga procenträkningen ger samma svar, men faktorn är snabbare när flera steg ska kedjas.',
          ],
          bullets: [
            'f > 1 betyder ökning.',
            'f = 1 + andelen i decimalform.',
            'Förändring i procent = (f − 1) · 100 %.',
          ],
        },
        {
          heading: '4. Fall 2: minskning, faktorn ligger mellan 0 och 1',
          paragraphs: [
            'När värdet minskar blir faktorn mindre än 1 men större än 0, eftersom det nya värdet är en del av det gamla. En minskning med 25 % ger faktorn 1 − 0,25 = 0,75, och en minskning med 4 % ger 0,96.',
            'Exempel: en jacka kostar 800 kr och säljs för 600 kr. Då är f = 600/800 = 0,75. Förändringen är (0,75 − 1) · 100 % = −0,25 · 100 % = −25 %. Det negativa tecknet betyder minskning, och storleken är 25 %.',
            'Kontroll: 25 % av 800 kr är 200 kr, och 800 − 200 = 600 kr. Svaret är alltså en minskning med 25 %, inte en ökning. Tecknet i uträkningen visar riktningen.',
          ],
          bullets: [
            '0 < f < 1 betyder minskning.',
            'f = 1 − andelen i decimalform.',
            'Ett negativt procentvärde i uträkningen betyder minskning.',
          ],
        },
        {
          heading: '5. Fall 3: ingen förändring, faktorn är 1',
          paragraphs: [
            'Om värdet är oförändrat är f = nytt/gammalt = 1, eftersom det nya värdet är lika stort som det gamla. Förändringen i procent blir (1 − 1) · 100 % = 0 %.',
            'Faktorn 1 är också ett användbart kontrollvärde. Om två förändringar tillsammans ger faktorn 1, till exempel 1,25 · 0,80 = 1,00, har värdet återgått till utgångsläget. Det gäller bara när faktorerna är exakt omvända, inte när två lika stora procenttal tar ut varandra i texten.',
            'Faktorn 0 är ett specialfall. Om det nya värdet är 0 kr är f = 0/800 = 0, vilket betyder att värdet har minskat med 100 %. En negativ faktor kan inte uppstå när både det gamla och det nya värdet är icke-negativa.',
          ],
        },
        {
          heading: '6. Från procenttal till faktor och tillbaka',
          paragraphs: [
            'En ökning med p procent ger faktorn 1 + p/100. En ökning med 20 % ger alltså 1 + 0,20 = 1,20, och en ökning med 7,5 % ger 1 + 0,075 = 1,075.',
            'En minskning med p procent ger faktorn 1 − p/100. En minskning med 25 % ger 1 − 0,25 = 0,75. Ett rabattpåslag på 30 % ger 1 − 0,30 = 0,70, vilket betyder att du betalar 70 % av priset.',
            'Åt andra hållet: om f = 1,35 har värdet ökat med (1,35 − 1) · 100 % = 35 %. Om f = 0,82 har värdet minskat med (1 − 0,82) · 100 % = 18 %. Tecknet på (f − 1) talar om riktningen.',
          ],
        },
        {
          heading: '7. Flera förändringar i följd',
          paragraphs: [
            'När flera förändringar följer på varandra räknas varje förändring från det värde som gäller just då. Därför multipliceras förändringsfaktorerna: slutvärdet = startvärdet · f₁ · f₂ · f₃.',
            'En höjning med 20 % följd av en sänkning med 20 % ger 1,20 · 0,80 = 0,96. Slutvärdet är 96 % av startvärdet, alltså en minskning med 4 %. Det är inte 0 %, eftersom sänkningen räknas från ett högre värde än utgångsvärdet.',
            'Samma princip gäller rabatter. Två rabatter på 20 % ger 0,80 · 0,80 = 0,64, alltså 36 % rabatt totalt och inte 40 %. Procentsatserna får aldrig adderas när de gäller olika belopp.',
          ],
          bullets: [
            'Additionsfällan: 20 % + 20 % är inte 40 % när procenttalen gäller olika värden.',
            'Multiplicera faktorerna och tolka produkten som en enda förändring.',
            'Produkten 0,96 svarar mot −4 %, inte mot oförändrat värde.',
          ],
        },
        {
          heading: '8. Räkna baklänges till ursprungsvärdet',
          paragraphs: [
            'När det nya värdet och förändringen är kända men utgångsvärdet saknas, dividerar du med faktorn: gammalt värde = nytt värde / f. Efter en höjning med 15 % till 920 kr var priset 920/1,15 = 800 kr.',
            'Felet att dra av 15 % från 920 kr ger 782 kr, vilket är för lågt. Anledningen är att 15 % då räknas av ett belopp som redan innehåller höjningen. Division med faktorn tar bort hela den multiplikation som höjningen bestod av.',
            'Kontrollera alltid baklänges genom att gå framåt igen: 800 · 1,15 = 920. Stämmer det är divisionen rätt.',
          ],
        },
      ],
      model: {
        title: 'Modell: förändringsfaktor',
        formula: 'f = nytt värde / gammalt värde        nytt värde = gammalt värde · f        förändring i procent = (f − 1) · 100 %',
        symbols: [
          { symbol: 'f', meaning: 'förändringsfaktorn, till exempel 1,20 vid 20 procents ökning' },
          { symbol: 'nytt värde', meaning: 'värdet efter förändringen' },
          { symbol: 'gammalt värde', meaning: 'utgångsvärdet före förändringen, får inte vara 0' },
          { symbol: 'p', meaning: 'förändringen i procent, där f = 1 + p/100' },
        ],
        note: 'Procentenheter beskriver skillnaden mellan två andelar. Procent beskriver den relativa förändringen. Båda behövs, men de får inte blandas ihop.',
      },
      process: {
        title: 'Så räknar du med förändringsfaktor',
        steps: [
          { label: '1. Bestäm utgångsvärdet', text: 'Ta reda på vilket värde förändringen räknas från. Det avgör vilken faktor som gäller och vilket belopp procenten gäller.' },
          { label: '2. Skriv faktorn', text: 'Ökning ger 1 + andelen, minskning ger 1 − andelen. Flera steg multipliceras i rätt ordning.' },
          { label: '3. Beräkna det nya värdet', text: 'Multiplicera utgångsvärdet med den sammanlagda faktorn.' },
          { label: '4. Räkna baklänges vid behov', text: 'Dividera det nya värdet med faktorn för att få utgångsvärdet.' },
          { label: '5. Tolka resultatet', text: 'Avgör om svaret är en andel, en förändring i procent eller en förändring i procentenheter.' },
          { label: '6. Kontrollera', text: 'Gå framåt igen eller jämför med ett överslag. Kontrollera också att tecknet stämmer med ökning eller minskning.' },
        ],
        note: 'Ett vanligt fel är att addera procentuella förändringar. Faktorerna ska multipliceras eftersom varje förändring utgår från ett nytt värde.',
      },
      examples: [
        {
          title: 'Exempel 1: faktor från gammalt och nytt värde',
          prompt: 'Ett bananpris ökar från 25 kr till 30 kr. Beräkna förändringsfaktorn och den procentuella förändringen.',
          steps: [
            { label: '1. Dela nytt värde med gammalt värde', text: 'f = 30/25 = 1,2.' },
            { label: '2. Tolka faktorn', text: 'Faktorn är större än 1, alltså har priset ökat. Det nya priset är 120 % av det gamla.' },
            { label: '3. Beräkna förändringen i procent', text: '(1,2 − 1) · 100 % = 0,2 · 100 % = 20 %.' },
            { label: '4. Kontrollera', text: '20 % av 25 kr är 0,20 · 25 = 5 kr, och 25 + 5 = 30 kr. Svaret stämmer.' },
          ],
          answer: 'Svar: f = 1,2, vilket är en ökning med 20 %.',
          interpretation: 'Faktorn 1,2 innehåller både det gamla priset (1) och ökningen (0,2). Därför är det fel att säga att priset ökade med 1,2 %.',
        },
        {
          title: 'Exempel 2: minskning med faktor',
          prompt: 'En jacka kostar 800 kr och säljs för 600 kr. Beräkna förändringsfaktorn och förklara varför minskningen är 25 %.',
          steps: [
            { label: '1. Dela nytt värde med gammalt värde', text: 'f = 600/800 = 0,75.' },
            { label: '2. Tolka faktorn', text: 'Faktorn ligger mellan 0 och 1, alltså har priset minskat. Det nya priset är 75 % av det gamla.' },
            { label: '3. Beräkna förändringen i procent', text: '(0,75 − 1) · 100 % = −0,25 · 100 % = −25 %.' },
            { label: '4. Kontrollera', text: '25 % av 800 kr är 200 kr, och 800 − 200 = 600 kr. Minskningen är alltså 25 %. Det negativa tecknet visar riktningen.' },
          ],
          answer: 'Svar: f = 0,75, vilket är en minskning med 25 %.',
          interpretation: 'Att betala 75 % av priset är samma sak som att få 25 % rabatt. Procentsatsen för rabatten och faktorn beskriver samma förändring från två håll.',
        },
        {
          title: 'Exempel 3: räkna baklänges',
          prompt: 'Efter en höjning med 15 % kostar en vara 920 kr. Vad kostade varan före höjningen?',
          steps: [
            { label: '1. Skriv faktorn', text: 'En höjning med 15 % ger f = 1 + 0,15 = 1,15.' },
            { label: '2. Ställ upp sambandet', text: 'Gammalt pris · 1,15 = 920 kr.' },
            { label: '3. Dividera med faktorn', text: '920 kr / 1,15 = 800 kr.' },
            { label: '4. Kontrollera', text: '800 kr · 1,15 = 920 kr. Höjningen är 120 kr, och 120/800 = 0,15 = 15 %.' },
          ],
          answer: 'Svar: 800 kr.',
          interpretation: 'Höjningen är 120 kr, inte 15 % av 920 kr. Det är skillnaden mellan att räkna från utgångsvärdet och att räkna från slutvärdet som gör att baklängesräkning kräver division.',
        },
        {
          title: 'Exempel 4: två förändringar i följd',
          prompt: 'En vara kostar 500 kr. Priset höjs först med 20 % och sänks sedan med 20 %. Vad blir slutpriset, och hur stor är den sammanlagda förändringen?',
          steps: [
            { label: '1. Skriv båda faktorerna', text: 'Höjningen ger 1 + 0,20 = 1,20. Sänkningen ger 1 − 0,20 = 0,80.' },
            { label: '2. Multiplicera faktorerna', text: '1,20 · 0,80 = 0,96.' },
            { label: '3. Beräkna slutpriset', text: '500 kr · 0,96 = 480 kr. Steg för steg blir det 500 · 1,20 = 600 kr och 600 · 0,80 = 480 kr.' },
            { label: '4. Tolka den sammanlagda förändringen', text: '(0,96 − 1) · 100 % = −4 %. Slutpriset är 4 % lägre än utgångspriset.' },
            { label: '5. Kontrollera', text: 'Sänkningen på 120 kr räknas från 600 kr, inte från 500 kr. Därför blir slutpriset lägre än utgångspriset.' },
          ],
          answer: 'Svar: 480 kr, vilket är en minskning med 4 %.',
          interpretation: 'De två procenttalen tar inte ut varandra. Faktorerna 1,20 och 0,80 ger produkten 0,96, och den lilla skillnaden uppstår för att den andra förändringen gäller ett annat belopp.',
        },
      ],
      example: {
        title: 'Exempel 1: faktor från gammalt och nytt värde',
        steps: [
          { label: '1. Dela nytt värde med gammalt värde', text: 'f = 30/25 = 1,2.' },
          { label: '2. Tolka faktorn', text: 'Faktorn är större än 1, alltså har priset ökat. Det nya priset är 120 % av det gamla.' },
          { label: '3. Beräkna förändringen i procent', text: '(1,2 − 1) · 100 % = 0,2 · 100 % = 20 %.' },
          { label: '4. Kontrollera', text: '20 % av 25 kr är 0,20 · 25 = 5 kr, och 25 + 5 = 30 kr. Svaret stämmer.' },
        ],
      },
      notes: [
        'Det gamla värdet får inte vara 0 när du beräknar förändringsfaktorn med division. Division med 0 är inte definierad.',
        'För icke-negativa värden kan förändringsfaktorn inte bli negativ. Om det nya värdet är 0 blir faktorn 0, vilket betyder en minskning med 100 %.',
        'Procentenheter och procent är olika mått. En ökning från 40 % till 44 % är 4 procentenheter men 10 % i relativ ökning.',
        'Upprepade förändringar ska multipliceras, inte adderas. Faktorerna gäller olika belopp.',
        'Avrundning i mellanled kan ge fel slutsumma. Behåll fler decimaler i uträkningen och avrunda först i svaret.',
      ],
      connections: [
        'Faktorn bygger på bråk och decimaltal: 0,75 är samma tal som 3/4 och 75 %. Kapitlet i årskurs 7 om proportionalitet och procent ger grunden.',
        'I årskurs 9 används faktorerna för ränta, amortering och lån, där kapitalet ändras mellan varje period.',
      ],
      misconceptions: [
        {
          myth: 'Att förändringsfaktorn 1,2 betyder en ökning med 1,2 %.',
          correction: 'Faktorn 1,2 betyder 120 % av det gamla värdet, alltså en ökning med 20 %. Sambandet är förändring = (f − 1) · 100 %.',
        },
        {
          myth: 'Att en höjning med 20 % och en sänkning med 20 % tar ut varandra.',
          correction: '1,20 · 0,80 = 0,96, alltså en minskning med 4 %. Den andra förändringen räknas från ett högre värde.',
        },
        {
          myth: 'Att man kan räkna baklänges genom att dra av samma procent från slutvärdet.',
          correction: 'Baklängesräkning kräver division med faktorn. Efter en höjning med 15 % är 920/1,15 = 800 rätt, medan 920 − 0,15 · 920 = 782 är fel.',
        },
        {
          myth: 'Att 30 % rabatt följt av 20 % rabatt ger 50 % rabatt.',
          correction: 'Faktorerna 0,70 och 0,80 ger 0,56, alltså 44 % rabatt. Procenttalen gäller olika belopp och får inte adderas.',
        },
        {
          myth: 'Att skillnaden mellan 40 % och 44 % är 4 %.',
          correction: 'Skillnaden är 4 procentenheter. Den relativa ökningen är 4/40 = 0,10 = 10 %.',
        },
      ],
      exam: [
        'Kunna beräkna förändringsfaktorn ur ett gammalt och ett nytt värde.',
        'Kunna avgöra om faktorn visar ökning, minskning eller oförändrat värde.',
        'Kunna omvandla mellan procenttal och förändringsfaktor.',
        'Kunna beräkna det nya värdet med multiplikation.',
        'Kunna räkna baklänges till ursprungsvärdet genom division.',
        'Kunna kedja flera förändringar och tolka den sammanlagda förändringen.',
        'Kunna skilja på procent och procentenheter.',
      ],
      inquiry:
        'Välj tre varor och undersök vad som händer med priset om det först höjs 20 % och sedan sänks 20 %. Jämför med en direkt sänkning på 4 % och förklara varför resultaten blir lika men vägen dit skiljer sig.',
      assessment:
        'Du visar att du kan området när du väljer rätt faktor, räknar framåt och bakåt, kedjar förändringar korrekt och förklarar skillnaden mellan procent, procentenheter och förändringsfaktor.',
    },
  },

  // ------------------------------------------------------------------ åk 9
  9: {
    'Procent, ränta och lån': {
      title: 'Procent, ränta och lån',
      summary: [
        'Ränta är en procentuell kostnad för att låna pengar och beräknas på det kapital som finns kvar under perioden.',
        'Kapitlet kopplar ihop förändringsfaktor, räntesats, amortering och lånekostnad och visar varför räntan minskar när skulden betalas av.',
      ],
      concepts: [
        {
          term: 'ränta',
          text: 'Kostnaden för att låna pengar, beräknad som en andel av kapitalet under en period. Räntan på 20 000 kr med 3,5 % räntesats i ett år är 20 000 · 0,035 = 700 kr.',
        },
        {
          term: 'räntesats',
          text: 'Den procentuella andel som räntan beräknas med, oftast per år. Räntesatsen 3,5 % skrivs som decimaltalet 0,035 i beräkningen.',
        },
        {
          term: 'kapital',
          text: 'Det belopp som räntan beräknas på. Vid ett lån är kapitalet den kvarvarande skulden, som minskar när du amorterar.',
        },
        {
          term: 'amortering',
          text: 'Den del av betalningen som minskar själva skulden. Amortering är inte en kostnad på samma sätt som räntan, eftersom skulden blir mindre.',
        },
        {
          term: 'skuld',
          text: 'Det belopp som återstår att betala. Räntan varje period beräknas på den skuld som gäller vid periodens början.',
        },
        {
          term: 'lånekostnad',
          text: 'Summan av alla räntebetalningar under lånets löptid. Avgifter som uppläggningsavgift och aviavgift tillkommer ofta och måste räknas med i den verkliga kostnaden.',
        },
        {
          term: 'ränta på ränta',
          text: 'När räntan läggs till kapitalet och nästa periods ränta beräknas på det större beloppet. Efter två år med 2 % på 5 000 kr är beloppet 5 000 · 1,02² = 5 202 kr.',
        },
      ],
      intro: [
        'I årskurs 8 beskrev förändringsfaktorn en enda förändring. Nu upprepas förändringen under flera perioder, och beloppet som räntan räknas på ändras varje gång. Det bygger vidare på procent, förändringsfaktor och proportionalitet.',
        'Lån, sparande och abonnemang påverkar privatekonomin varje månad. Att kunna skilja på ränta och amortering, och att förstå varför räntekostnaden sjunker när skulden betalas av, är grunden för att jämföra erbjudanden och bedöma sin egen ekonomi.',
      ],
      parts: [
        {
          heading: '1. Procentuell förändring som utgångspunkt',
          paragraphs: [
            'En förändringsfaktor beskriver hur ett värde ändras: nytt värde = gammalt värde · f. En ökning med 3,5 % ger faktorn 1,035 och en minskning med 3,5 % ger 0,965.',
            'Vid ränta är kapitalet utgångsvärdet och räntan är den del som tillkommer. Räntan i kronor är kapitalet multiplicerat med räntesatsen, men bara för den tid som gäller. Ett år med 3,5 % ger faktorn 1,035, medan ett halvår ger hälften av räntan om räntesatsen är en årsränta.',
            'Det är viktigt att skilja på räntesatsen, som är en procentandel, och räntan, som är ett belopp i kronor. Räntesatsen 3,5 % kan ge olika ränta beroende på hur stort kapitalet är.',
          ],
        },
        {
          heading: '2. Ränta som andel av kapital och tid',
          paragraphs: [
            'Räntan beräknas med formeln ränta = kapital · räntesats · tid, där räntesatsen skrivs i decimalform och tiden i år. Räntesatsen 3,5 % blir 0,035, och ett halvår blir 0,5 år.',
            'Exempel: 20 000 kr med räntesatsen 3,5 % i ett år ger 20 000 · 0,035 · 1 = 700 kr. Samma lån i sex månader ger 20 000 · 0,035 · 0,5 = 350 kr, eftersom räntan gäller en kortare tid.',
            'Formeln förutsätter att kapitalet inte ändras under perioden. Om du amorterar eller om räntan läggs till kapitalet måste du räkna period för period i stället.',
          ],
          bullets: [
            'räntesats i decimalform: 3,5 % = 0,035.',
            'tid i år: 6 månader = 0,5 år, 3 månader = 0,25 år.',
            'räntan anges i kronor och avrundas till öre eller krona beroende på sammanhang.',
          ],
        },
        {
          heading: '3. Amortering och kvarvarande skuld',
          paragraphs: [
            'Amortering är den del av betalningen som minskar skulden. Räntan beräknas på den skuld som finns kvar, så när du amorterar sjunker räntekostnaden för nästa period.',
            'Anta att skulden är 12 000 kr, räntesatsen 3 % per år och amorteringen 2 000 kr per år. Första året är räntan 12 000 · 0,03 = 360 kr. Efter amorteringen återstår 10 000 kr, så andra årets ränta blir 10 000 · 0,03 = 300 kr. Tredje året återstår 8 000 kr och räntan blir 240 kr.',
            'Om amorteringen fortsätter i samma takt sjunker räntan varje år: 180 kr, 120 kr och 60 kr. Den totala räntekostnaden blir 360 + 300 + 240 + 180 + 120 + 60 = 1 260 kr, och hela beloppet som betalas blir 12 000 + 1 260 = 13 260 kr.',
            'En rak amortering ger alltså sjunkande räntekostnad. Många lån har i stället en fast månadskostnad, en annuitet, där amorteringens andel ökar efterhand. Räntan beräknas ändå på kvarvarande skuld varje period.',
          ],
        },
        {
          heading: '4. Lånekostnad och jämförelse av lån',
          paragraphs: [
            'Lånekostnaden är summan av räntorna under lånets löptid. Två lån med samma räntesats kan få olika kostnad om amorteringstakten skiljer sig, eftersom skulden då minskar olika snabbt.',
            'Avgifter påverkar den verkliga kostnaden. En uppläggningsavgift på 500 kr och en aviavgift på 25 kr per månad i sex månader ger 500 + 6 · 25 = 650 kr utöver räntan. Därför kan ett lån med lägre räntesats bli dyrare totalt än ett lån med högre räntesats men lägre avgifter.',
            'Vid jämförelse är det också viktigt att titta på vilken ränta som faktiskt gäller. En rörlig ränta kan ändras under lånets gång, medan en bunden ränta är fast under en avtalad tid. Beräkningen med en fast räntesats är en förenkling när räntan är rörlig.',
          ],
        },
        {
          heading: '5. Ränta på ränta och upprepade förändringar',
          paragraphs: [
            'När räntan läggs till kapitalet ökar beloppet, och nästa periods ränta beräknas på det nya beloppet. Det kallas ränta på ränta och beskrivs med en potens: kapitalet efter n år = startkapital · (1 + räntesats)^n.',
            'Exempel: 5 000 kr på ett konto med 2 % ränta i två år. Efter ett år är beloppet 5 000 · 1,02 = 5 100 kr. Efter två år är det 5 100 · 1,02 = 5 202 kr, vilket är samma sak som 5 000 · 1,02² = 5 202 kr.',
            'Räntan totalt blir 202 kr. Med enkel ränta, där räntan inte läggs till kapitalet, hade räntan blivit 2 · 100 = 200 kr. Skillnaden på 2 kr är räntan på den första årets ränta. Ju fler år och ju högre räntesats, desto större blir skillnaden.',
          ],
        },
        {
          heading: '6. Procent, procentenheter och rimlighet i privatekonomin',
          paragraphs: [
            'Om räntesatsen går från 3 % till 4 % ökar den med 1 procentenhet, men den relativa ökningen är 1/3 ≈ 33 %. Räntekostnaden ökar med 33 %, inte med 1 %, om kapitalet är oförändrat.',
            'Kontrollera alltid rimligheten. En ränta på 700 kr för 20 000 kr och 3,5 % är rimlig, eftersom 3,5 % av 20 000 är 700. En ränta på 7 000 kr hade varit 35 % och därmed orimlig för ett vanligt banklån.',
            'Skriv upp vilket kapital som räntan gäller, vilken räntesats som används och vilken period beräkningen avser. Då går svaret att kontrollera och jämföra med andra erbjudanden.',
          ],
        },
      ],
      model: {
        title: 'Modell: ränta, skuld och lånekostnad',
        formula: 'ränta = kapital · räntesats · tid        skuld efter amortering = skuld − amortering        kapital efter n år = startkapital · (1 + räntesats)^n',
        symbols: [
          { symbol: 'kapital', meaning: 'beloppet som räntan beräknas på, alltså kvarvarande skuld eller sparat belopp' },
          { symbol: 'räntesats', meaning: 'räntan i decimalform per år, till exempel 0,035 för 3,5 %' },
          { symbol: 'tid', meaning: 'periodens längd i år, till exempel 0,5 för sex månader' },
          { symbol: 'amortering', meaning: 'den del av betalningen som minskar skulden' },
          { symbol: 'n', meaning: 'antal perioder vid upprepad ränta' },
        ],
        note: 'Formeln för ränta gäller när kapitalet är oförändrat under perioden. Vid amortering eller ränta på ränta räknar du period för period.',
      },
      process: {
        title: 'Så beräknar du ränta och lånekostnad',
        steps: [
          { label: '1. Bestäm kapitalet', text: 'Ta reda på vilket belopp räntan ska beräknas på. Vid ett lån är det kvarvarande skuld, inte det ursprungliga lånebeloppet.' },
          { label: '2. Skriv räntesatsen i decimalform', text: 'Dividera procenttalet med 100: 3,5 % blir 0,035 och 4,2 % blir 0,042.' },
          { label: '3. Bestäm tiden', text: 'Ange perioden i år. Sex månader är 0,5 år och tre månader är 0,25 år.' },
          { label: '4. Beräkna räntan', text: 'Multiplicera kapital, räntesats och tid. Avrunda först i svaret.' },
          { label: '5. Dra av amorteringen', text: 'Minska skulden med amorteringen och beräkna nästa periods ränta på den nya skulden.' },
          { label: '6. Summera och kontrollera', text: 'Lägg ihop räntorna till lånekostnaden, lägg till avgifter och kontrollera att summan är rimlig.' },
        ],
        note: 'Ränta och amortering är olika saker. Räntan är en kostnad, medan amorteringen minskar skulden och därför sänker framtida räntekostnader.',
      },
      examples: [
        {
          title: 'Exempel 1: ränta för ett år',
          prompt: 'Du lånar 20 000 kr med räntesatsen 3,5 % per år. Hur stor är räntan för ett år?',
          steps: [
            { label: '1. Skriv räntesatsen i decimalform', text: '3,5 % = 3,5/100 = 0,035.' },
            { label: '2. Bestäm tiden', text: 'Ett år motsvarar t = 1.' },
            { label: '3. Beräkna räntan', text: '20 000 kr · 0,035 · 1 = 700 kr.' },
            { label: '4. Kontrollera', text: '700/20 000 = 0,035 = 3,5 %. Räntan är alltså 3,5 % av kapitalet.' },
          ],
          answer: 'Svar: 700 kr i ränta för ett år.',
          interpretation: 'Räntesatsen är 3,5 %, men räntan är 700 kr. Räntesatsen beskriver andelen och räntan beskriver beloppet.',
        },
        {
          title: 'Exempel 2: ränta för en kortare period',
          prompt: 'Samma lån på 20 000 kr med 3,5 % årsränta betalas tillbaka efter sex månader. Hur stor är räntan?',
          steps: [
            { label: '1. Skriv räntesatsen i decimalform', text: '3,5 % = 0,035.' },
            { label: '2. Gör om tiden till år', text: 'Sex månader är 6/12 = 0,5 år.' },
            { label: '3. Beräkna räntan', text: '20 000 kr · 0,035 · 0,5 = 350 kr.' },
            { label: '4. Kontrollera', text: '350 kr är hälften av 700 kr, vilket stämmer eftersom perioden är halva året.' },
          ],
          answer: 'Svar: 350 kr i ränta.',
          interpretation: 'Räntan är proportionell mot tiden så länge kapitalet och räntesatsen är oförändrade. Därför halveras räntan när tiden halveras.',
        },
        {
          title: 'Exempel 3: amortering och sjunkande ränta',
          prompt: 'En skuld är 12 000 kr med räntesatsen 3 % per år. Du amorterar 2 000 kr per år. Beräkna räntan för varje år och den totala räntekostnaden till skulden är betald.',
          steps: [
            { label: '1. År 1', text: 'Ränta: 12 000 · 0,03 = 360 kr. Efter amorteringen återstår 12 000 − 2 000 = 10 000 kr.' },
            { label: '2. År 2', text: 'Ränta: 10 000 · 0,03 = 300 kr. Kvar: 10 000 − 2 000 = 8 000 kr.' },
            { label: '3. År 3', text: 'Ränta: 8 000 · 0,03 = 240 kr. Kvar: 6 000 kr.' },
            { label: '4. År 4–6', text: 'Ränta: 6 000 · 0,03 = 180 kr, 4 000 · 0,03 = 120 kr och 2 000 · 0,03 = 60 kr. Sedan är skulden betald.' },
            { label: '5. Summera', text: '360 + 300 + 240 + 180 + 120 + 60 = 1 260 kr i total ränta. Totalt betalas 12 000 + 1 260 = 13 260 kr.' },
            { label: '6. Kontrollera', text: 'Räntan sjunker varje år eftersom kapitalet sjunker. Summan 1 260 kr är mindre än 6 · 360 = 2 160 kr, vilket är rimligt.' },
          ],
          answer: 'Svar: räntorna är 360, 300, 240, 180, 120 och 60 kr. Total räntekostnad är 1 260 kr.',
          interpretation: 'Amorteringen minskar skulden, och därför minskar räntan varje år. Den totala kostnaden för lånet är räntan, inte amorteringen, eftersom amorteringen betalar tillbaka pengar du redan har lånat.',
        },
        {
          title: 'Exempel 4: räkna baklänges med procent',
          prompt: 'Elpriset har ökat med 25 % och är nu 1,50 kr per kWh. Vad var priset före ökningen?',
          steps: [
            { label: '1. Skriv faktorn', text: 'En ökning med 25 % ger f = 1 + 0,25 = 1,25.' },
            { label: '2. Ställ upp sambandet', text: 'Gammalt pris · 1,25 = 1,50 kr/kWh.' },
            { label: '3. Dividera med faktorn', text: '1,50 / 1,25 = 1,20 kr/kWh.' },
            { label: '4. Kontrollera', text: '1,20 · 1,25 = 1,50. Ökningen är 0,30 kr, och 0,30/1,20 = 0,25 = 25 %.' },
          ],
          answer: 'Svar: 1,20 kr per kWh.',
          interpretation: 'Höjningen är 25 % av det gamla priset, inte 25 % av det nya. Därför dividerar du med 1,25 i stället för att dra av 25 % från 1,50.',
        },
        {
          title: 'Exempel 5: ränta på ränta',
          prompt: 'Du sätter in 5 000 kr med 2 % ränta per år. Hur mycket finns på kontot efter två år om räntan får ligga kvar?',
          steps: [
            { label: '1. Skriv faktorn', text: '2 % ränta ger faktorn 1 + 0,02 = 1,02 per år.' },
            { label: '2. År 1', text: '5 000 · 1,02 = 5 100 kr. Räntan är 100 kr.' },
            { label: '3. År 2', text: '5 100 · 1,02 = 5 202 kr. Räntan är 102 kr, alltså 2 kr mer än första året.' },
            { label: '4. Kontrollera med potens', text: '5 000 · 1,02² = 5 000 · 1,0404 = 5 202 kr. Total ränta är 202 kr.' },
          ],
          answer: 'Svar: 5 202 kr, alltså 202 kr i ränta.',
          interpretation: 'Skillnaden mot enkel ränta är 2 kr. Den uppstår för att andra årets ränta också beräknas på första årets ränta.',
        },
      ],
      example: {
        title: 'Exempel 1: ränta för ett år',
        steps: [
          { label: '1. Skriv räntesatsen i decimalform', text: '3,5 % = 3,5/100 = 0,035.' },
          { label: '2. Bestäm tiden', text: 'Ett år motsvarar t = 1.' },
          { label: '3. Beräkna räntan', text: '20 000 kr · 0,035 · 1 = 700 kr.' },
          { label: '4. Kontrollera', text: '700/20 000 = 0,035 = 3,5 %. Räntan är alltså 3,5 % av kapitalet.' },
        ],
      },
      notes: [
        'Formeln ränta = kapital · räntesats · tid gäller bara när kapitalet är oförändrat under perioden. Vid amortering räknar du period för period.',
        'Räntesatsen måste skrivas i decimalform och tiden i år. Blanda inte procent och kronor i samma uträkning.',
        'Ränta och amortering är olika saker. Räntan är en kostnad, medan amorteringen minskar skulden.',
        'Avgifter som uppläggningsavgift och aviavgift ingår inte i ränteformeln men påverkar den verkliga lånekostnaden.',
        'Rörlig ränta kan ändras under lånets löptid. En beräkning med fast räntesats är då en uppskattning, inte ett löfte.',
        'Procentenheter och procent är olika mått. En räntesats som går från 3 % till 4 % ökar 1 procentenhet men ungefär 33 % relativt.',
      ],
      connections: [
        'Kapitlet bygger på förändringsfaktorn från årskurs 8. Ränta är en upprepad procentuell förändring där kapitalet ändras mellan perioderna.',
        'Sambandet mellan ränta, tid och kapital är ett exempel på proportionalitet. Räntan fördubblas när tiden fördubblas, så länge kapitalet är oförändrat.',
      ],
      misconceptions: [
        {
          myth: 'Att ränta och amortering är samma sak.',
          correction: 'Räntan är en kostnad för lånet, medan amorteringen betalar tillbaka själva skulden. Efter en betalning minskar skulden bara med amorteringens del.',
        },
        {
          myth: 'Att räntan blir densamma varje år även när du amorterar.',
          correction: 'Räntan beräknas på kvarvarande skuld. När skulden minskar blir räntan lägre nästa period, till exempel 360 kr första året och 300 kr andra året i exemplet med 12 000 kr.',
        },
        {
          myth: 'Att en räntesats som ökar från 3 % till 4 % bara ökar räntekostnaden med 1 %.',
          correction: 'Räntesatsen ökar med 1 procentenhet, men den relativa ökningen är 1/3 ≈ 33 %. Räntekostnaden ökar alltså med ungefär 33 % om kapitalet är oförändrat.',
        },
        {
          myth: 'Att man kan jämföra två lån enbart genom att jämföra räntesatserna.',
          correction: 'Avgifter, amorteringstakt och löptid påverkar den totala kostnaden. Ett lån med lägre räntesats kan bli dyrare om avgifterna är höga.',
        },
        {
          myth: 'Att ränta på ränta ger samma resultat som enkel ränta.',
          correction: 'Ränta på ränta ger ett större belopp eftersom nästa periods ränta beräknas på ett större kapital. Efter två år med 2 % på 5 000 kr blir skillnaden 2 kr.',
        },
      ],
      exam: [
        'Kunna beräkna ränta med kapital, räntesats och tid.',
        'Kunna skriva räntesats i decimalform och tid i år.',
        'Kunna förklara skillnaden mellan ränta och amortering.',
        'Kunna beräkna kvarvarande skuld och ränta period för period.',
        'Kunna summera lånekostnaden och ta hänsyn till avgifter.',
        'Kunna räkna baklänges till ett pris före en procentuell förändring.',
        'Kunna beräkna kapital med ränta på ränta och jämföra med enkel ränta.',
      ],
      inquiry:
        'Jämför två lån på 30 000 kr: ett med 3 % ränta och 5 000 kr i amortering per år, och ett med 4 % ränta och 7 500 kr i amortering per år. Beräkna total räntekostnad för båda och förklara varför det lån som amorteras snabbare kan bli billigare trots högre räntesats.',
      assessment:
        'Du visar att du kan området när du väljer rätt kapital för varje period, skiljer på ränta och amortering, summerar lånekostnaden korrekt och förklarar hur räntesats, tid och amortering påverkar resultatet.',
    },
  },
};
