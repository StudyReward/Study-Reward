// Färdigskrivna matematikkapitel för årskurs 1–3 (Lgr22).
// Varje kapitel följer undervisningsstandarden: introduktion, fördjupad teori,
// begrepp med definitioner, formel med symbolförklaring, arbetsgång, flera
// genomräknade exempel med tolkning, begränsningar, missuppfattningar,
// sammanfattning och provkunskaper. Nyckeln är områdets titel i lgr22.mjs.

export const matematikLag = {
  1: {
    'Addition och subtraktion': {
      title: 'Addition och subtraktion',
      figures: ['tallinje-addition'],
      summary: [
        'Addition betyder att lägga ihop eller öka, och subtraktion betyder att ta bort eller minska.',
        'De två räknesätten beskriver samma situation från två håll, och tallinjen visar hur talen flyttar sig.',
      ],
      concepts: [
        { term: 'Addition', text: 'Att lägga ihop två eller flera mängder till en sammanlagd mängd. 4 + 3 = 7 betyder fyra och tre tillsammans, alltså sju.' },
        { term: 'Subtraktion', text: 'Att ta bort en mängd från en annan eller att jämföra två mängder. 9 − 4 = 5 betyder att fyra tas bort från nio och fem blir kvar.' },
        { term: 'Plustecken', text: 'Tecknet + som står mellan talen i en addition. Det säger att mängderna ska läggas ihop.' },
        { term: 'Minustecken', text: 'Tecknet − som står mellan talen i en subtraktion. Det säger att det som står efter tecknet ska tas bort.' },
        { term: 'Tallinje', text: 'En rad med tal i storleksordning. Pil åt höger betyder addition och pil åt vänster betyder subtraktion.' },
        { term: 'Differens', text: 'Svaret i en subtraktion. Skillnaden mellan 9 och 4 är 5, alltså differensen 5.' },
      ],
      intro: [
        'Du har redan lärt dig räkna föremål och känna igen tal upp till 20. Nu använder du den kunskapen när du lägger ihop och tar bort saker i lekar, i köket och i kiosken.',
        'Addition och subtraktion behövs hela dagen: när du räknar karameller, när du delar ut pennor och när du kontrollerar hur mycket som är kvar. I det här kapitlet tar vi ett steg i taget och säger högt vad vi gör.',
      ],
      parts: [
        {
          heading: '1. Vad addition betyder',
          paragraphs: [
            'Addition betyder att lägga ihop. Du har kanske 5 karameller och får 3 till. Då har du 5 och 3 tillsammans, och du skriver 5 + 3. Resultatet kallas summa.',
            'När du adderar blir talet större eller lika stort. Det blir aldrig mindre, eftersom du lägger till något. Om du lägger till noll händer ingenting: 5 + 0 = 5.',
            'Du kan räkna addition på flera sätt. Du kan lägga ut föremål och räkna dem, du kan gå åt höger på tallinjen, eller du kan börja på det största talet och räkna vidare.',
          ],
          bullets: [
            'Börja gärna på det största talet: 2 + 7 räknas lättast som 7, 8, 9.',
            'Lägg till noll förändrar ingenting: 8 + 0 = 8.',
            'Summan blir alltid större än eller lika med det största talet du adderar.',
          ],
        },
        {
          heading: '2. Vad subtraktion betyder',
          paragraphs: [
            'Subtraktion betyder att ta bort. Du har 9 kritor och ger bort 4. Då är 4 borta och du skriver 9 − 4. Svaret kallas differens.',
            'Subtraktion kan också betyda att jämföra. Om du har 9 kritor och en kamrat har 4 kan du fråga hur många fler du har. Då räknar du 9 − 4 = 5, och svaret är skillnaden mellan mängderna.',
            'När du subtraherar blir talet mindre eller lika stort. Att ta bort noll förändrar ingenting: 7 − 0 = 7.',
          ],
          bullets: [
            'Ta bort: 9 − 4 betyder att fyra försvinner.',
            'Jämför: 9 − 4 betyder hur mycket mer nio är än fyra.',
            'Räkna baklänges på tallinjen: 9, 8, 7, 6, 5.',
          ],
        },
        {
          heading: '3. Tallinjen visar riktningen',
          paragraphs: [
            'På en tallinje står talen i storleksordning från vänster till höger. Addition går åt höger, eftersom talet blir större. Subtraktion går åt vänster, eftersom talet blir mindre.',
            'För 5 + 3 börjar du på 5 och tar tre steg åt höger: 6, 7, 8. För 9 − 4 börjar du på 9 och tar fyra steg åt vänster: 8, 7, 6, 5.',
            'Tallinjen hjälper dig att kontrollera svaret. Om du skulle få 5 + 3 = 9 kan du se på tallinjen att du bara flyttade dig tre steg, inte fyra, och därför är svaret fel.',
          ],
        },
        {
          heading: '4. Sambandet mellan addition och subtraktion',
          paragraphs: [
            'Addition och subtraktion hör ihop. Om 3 + 4 = 7 är också 4 + 3 = 7, och då måste 7 − 3 = 4 och 7 − 4 = 3. Samma tre tal bildar en familj av fyra uppgifter.',
            'Sambandet gör att du kan kontrollera ett svar. Om du har räknat 7 − 3 = 4 kan du lägga tillbaka: 4 + 3 = 7. Stämmer det är svaret troligen rätt.',
            'Sambandet hjälper dig också när ett tal saknas. Om du vet att 6 + ? = 10 kan du hitta det okända talet med subtraktion: 10 − 6 = 4.',
          ],
          bullets: [
            '3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4, 7 − 4 = 3.',
            'Kontroll: lägg tillbaka det du tog bort.',
            'Saknat tal: 6 + ? = 10 ger ? = 10 − 6 = 4.',
          ],
        },
        {
          heading: '5. Kontrollera att svaret är rimligt',
          paragraphs: [
            'Ett svar ska vara rimligt. Om du adderar två positiva tal måste summan bli större än båda talen. Om du subtraherar ett positivt tal måste differensen bli mindre än talet du började på.',
            'Du kan också göra ett överslag med tiokamrater. 8 + 5 är nära 8 + 2 + 3 = 10 + 3 = 13, så svaret ska ligga nära 13.',
            'Till sist kan du berätta med egna ord vad du gjorde. Den som kan förklara varför svaret blev 13 har förstått uppgiften, inte bara skrivit en siffra.',
          ],
        },
      ],
      model: {
        title: 'Modell: addition och subtraktion',
        formula: 'a + b = c          c − b = a          c − a = b',
        symbols: [
          { symbol: 'a', meaning: 'det första talet, till exempel 5 karameller' },
          { symbol: 'b', meaning: 'det tal som läggs till eller tas bort, till exempel 3' },
          { symbol: 'c', meaning: 'summan eller differensen, alltså svaret' },
        ],
        note: 'Samma tre tal beskriver både additionen och subtraktionen. Formeln gäller när a och b är positiva tal och c är summan. Subtraktion 3 − 7 går inte i årskurs 1, eftersom svaret då skulle bli mindre än noll.',
      },
      process: {
        title: 'Så löser du en uppgift steg för steg',
        steps: [
          { label: '1. Läs uppgiften', text: 'Ta reda på vad du har och vad som händer: läggs något till eller tas något bort?' },
          { label: '2. Välj räknesätt', text: 'Lägga ihop ger addition med plustecken. Ta bort eller jämföra ger subtraktion med minustecken.' },
          { label: '3. Visa på tallinjen eller med föremål', text: 'Börja på det första talet och flytta dig åt rätt håll.' },
          { label: '4. Skriv uträkningen', text: 'Skriv hela uppgiften, till exempel 5 + 3 = 8, så att någon annan kan följa ditt arbete.' },
          { label: '5. Kontrollera', text: 'Lägg tillbaka eller ta bort igen. Stämmer det med uppgiften?' },
          { label: '6. Svara med ord', text: 'Skriv vad svaret betyder, till exempel att du har 8 karameller kvar.' },
        ],
        note: 'Det är lättare att kontrollera om du skriver hela uträkningen i stället för bara svaret.',
      },
      examples: [
        {
          title: 'Exempel 1: lägga ihop',
          prompt: 'Du har 5 karameller och får 3 till. Hur många har du då?',
          steps: [
            { label: '1. Läs uppgiften', text: 'Du har 5 och får 3 till. Något läggs till, så du ska addera.' },
            { label: '2. Skriv uträkningen', text: '5 + 3.' },
            { label: '3. Räkna på tallinjen', text: 'Börja på 5 och ta tre steg åt höger: 6, 7, 8.' },
            { label: '4. Kontrollera', text: '8 − 3 = 5, alltså tillbaka till det du började med. Svaret stämmer.' },
          ],
          answer: 'Svar: 8 karameller.',
          interpretation: 'Svaret är större än 5, vilket är rimligt eftersom du fick fler karameller. Du lade till 3 och summan ökade med 3.',
        },
        {
          title: 'Exempel 2: ta bort',
          prompt: 'Du har 9 kritor och ger bort 4. Hur många har du kvar?',
          steps: [
            { label: '1. Läs uppgiften', text: 'Du har 9 och 4 försvinner. Något tas bort, så du ska subtrahera.' },
            { label: '2. Skriv uträkningen', text: '9 − 4.' },
            { label: '3. Räkna på tallinjen', text: 'Börja på 9 och ta fyra steg åt vänster: 8, 7, 6, 5.' },
            { label: '4. Kontrollera', text: '5 + 4 = 9. Du är tillbaka på 9, så svaret stämmer.' },
          ],
          answer: 'Svar: 5 kritor.',
          interpretation: 'Svaret är mindre än 9, vilket är rimligt eftersom du gav bort kritor. Fyra kritor mindre ger 5 kvar.',
        },
        {
          title: 'Exempel 3: hitta det tal som saknas',
          prompt: 'Du har 6 kulor. Hur många kulor fattas för att du ska ha 10?',
          steps: [
            { label: '1. Skriv det du vet', text: '6 kulor och 10 kulor tillsammans betyder 6 + ? = 10.' },
            { label: '2. Välj räknesätt', text: 'När ett tal saknas i en addition kan du subtrahera: 10 − 6.' },
            { label: '3. Räkna', text: 'Börja på 10 och ta sex steg åt vänster: 9, 8, 7, 6, 5, 4. Du landar på 4.' },
            { label: '4. Kontrollera', text: '6 + 4 = 10. Det stämmer, så 4 kulor fattas.' },
          ],
          answer: 'Svar: 4 kulor.',
          interpretation: 'Det saknade talet är 4. Lägger du till 4 kulor har du 10, alltså precis så många som uppgiften frågar efter.',
        },
      ],
      example: {
        title: 'Exempel 1: lägga ihop',
        steps: [
          { label: '1. Läs uppgiften', text: 'Du har 5 och får 3 till. Något läggs till, så du ska addera.' },
          { label: '2. Skriv uträkningen', text: '5 + 3.' },
          { label: '3. Räkna på tallinjen', text: 'Börja på 5 och ta tre steg åt höger: 6, 7, 8.' },
          { label: '4. Kontrollera', text: '8 − 3 = 5, alltså tillbaka till det du började med. Svaret stämmer.' },
        ],
      },
      notes: [
        'I en subtraktion spelar ordningen roll: 9 − 4 = 5, men 4 − 9 går inte i årskurs 1 eftersom svaret skulle bli mindre än noll. Negativa tal kommer senare.',
        'Noll betyder ingen. Att lägga till eller ta bort noll förändrar inte talet: 8 + 0 = 8 och 8 − 0 = 8.',
        'Du kan bara lägga ihop eller ta bort saker av samma sort. Tre karameller plus två kritor är inte fem karameller.',
        'Likhetstecknet betyder att båda sidorna är lika mycket. Det betyder inte här kommer svaret.',
      ],
      connections: [
        'I kapitlet Mönster och sortering använder du samma steg när du hoppar på tallinjen, och i kapitlet Tid och klockan adderar och subtraherar du timmar och minuter.',
        'Senare i årskurs 2 bygger multiplikation på addition: 4 · 3 är samma sak som 3 + 3 + 3 + 3.',
      ],
      misconceptions: [
        { myth: 'Att addition och subtraktion är samma sak, bara med olika tecken.', correction: 'Addition lägger ihop och ger ett större tal. Subtraktion tar bort eller jämför och ger ett mindre tal. 5 + 3 = 8 men 5 − 3 = 2.' },
        { myth: 'Att ordningen inte spelar roll i en subtraktion.', correction: 'I addition får talen byta plats, men i subtraktion måste du börja med det största talet här: 9 − 4 = 5, medan 4 − 9 inte går i årskurs 1.' },
        { myth: 'Att man alltid måste räkna från ett.', correction: 'Du kan börja på det största talet och räkna vidare. 2 + 7 räknas snabbast som 7, 8, 9.' },
        { myth: 'Att likhetstecknet betyder räkna ut och skriv svaret.', correction: 'Likhetstecknet betyder att båda sidorna är lika mycket. Därför är 5 + 3 = 8 lika sant som 8 = 5 + 3.' },
      ],
      exam: [
        'Kunna lägga ihop två mängder och skriva en addition med plustecken.',
        'Kunna ta bort från en mängd och skriva en subtraktion med minustecken.',
        'Kunna visa addition och subtraktion på en tallinje.',
        'Kunna använda sambandet mellan addition och subtraktion för att kontrollera ett svar.',
        'Kunna hitta ett saknat tal i en enkel uppgift som 6 + ? = 10.',
        'Kunna förklara med egna ord vad svaret betyder.',
      ],
      inquiry: 'Lägg ut tio knappar och undersök hur många olika sätt du kan dela dem i två högar. Skriv en addition för varje sätt.',
      assessment: 'Du visar att du kan området när du väljer rätt räknesätt, visar uträkningen på tallinjen eller med föremål och kontrollerar svaret med det omvända räknesättet.',
    },
  },

  2: {
    'Multiplikation som upprepad addition': {
      title: 'Multiplikation som upprepad addition',
      summary: [
        'Multiplikation är ett kortare sätt att skriva upprepad addition.',
        'Faktorerna berättar hur många grupper du har och hur stora grupperna är, och produkten är det sammanlagda antalet.',
      ],
      concepts: [
        { term: 'Multiplikation', text: 'Att lägga ihop lika stora grupper flera gånger. 4 · 3 betyder fyra grupper med tre i varje, alltså 3 + 3 + 3 + 3.' },
        { term: 'Faktor', text: 'Var och ett av de två talen som multipliceras. I 4 · 3 är både 4 och 3 faktorer.' },
        { term: 'Produkt', text: 'Svaret i en multiplikation. I räkningen 4 · 3 = 12 är 12 produkten, alltså det tal som blir när grupperna läggs ihop.' },
        { term: 'Upprepad addition', text: 'Samma tal adderat flera gånger. 3 + 3 + 3 + 3 är upprepad addition och skrivs kortare som 4 · 3.' },
        { term: 'Gångertecknet', text: 'Tecknet · som står mellan faktorerna. Det kan också skrivas med ett kryss, ×.' },
      ],
      intro: [
        'Du kan redan addera och subtrahera och du har räknat många saker i grupper. Nu använder du den kunskapen när grupperna är lika stora och du vill räkna snabbt.',
        'Multiplikation behövs när du räknar klistermärken till fyra barn, benen på fem stolar eller dagar på tre veckor. I stället för att lägga ihop samma tal om och om igen skriver du en multiplikation.',
      ],
      parts: [
        {
          heading: '1. Från upprepad addition till multiplikation',
          paragraphs: [
            'Om du har fyra grupper med tre klistermärken i varje kan du addera: 3 + 3 + 3 + 3 = 12. Det fungerar, men det tar tid när grupperna är många.',
            'Därför finns multiplikation. Du skriver 4 · 3, vilket betyder fyra grupper med tre i varje. Resultatet är detsamma: 12.',
            'Multiplikation är alltså inte ett nytt räknesätt som fungerar på ett magiskt sätt. Det är en kort skrift för upprepad addition, och du kan alltid gå tillbaka till additionen om du är osäker.',
          ],
          bullets: [
            '3 + 3 + 3 + 3 = 4 · 3 = 12.',
            '2 + 2 + 2 + 2 + 2 = 5 · 2 = 10.',
            'Upprepad addition kräver att alla grupper är lika stora.',
          ],
        },
        {
          heading: '2. Faktorerna beskriver grupper och storlek',
          paragraphs: [
            'De två faktorerna har olika uppgifter i bilden. Den ena säger hur många grupper du har, den andra hur många som finns i varje grupp. I 4 · 3 är det fyra grupper med tre i varje.',
            'Samma produkt kan beskrivas med två olika bilder. 4 · 3 kan vara fyra grupper med tre, och 3 · 4 kan vara tre grupper med fyra. Båda ger 12, men bilderna ser olika ut.',
            'När du ritar en bild till en multiplikation ska grupperna vara lika stora. Om du ritar fyra grupper med tre, fyra och två blir det ingen multiplikation, utan en addition av olika tal.',
          ],
        },
        {
          heading: '3. Ordningen spelar ingen roll',
          paragraphs: [
            'I multiplikation får faktorerna byta plats. 4 · 3 = 12 och 3 · 4 = 12. Det kallas att multiplikation är kommutativ.',
            'Du kan se det i en rad med fyra högar som har tre stenar var: vänd på bilden och du har tre högar med fyra stenar. Antalet stenar är detsamma.',
            'Ordningen spelar däremot stor roll i subtraktion och division. Att multiplikation är undantaget gör att du kan välja den ordning som är lättast att räkna.',
          ],
          bullets: [
            '4 · 3 = 3 · 4 = 12.',
            '2 · 5 = 5 · 2 = 10.',
            'Välj den ordning som ger enklast addition: 3 · 10 är lättare än 10 · 3.',
          ],
        },
        {
          heading: '4. Multiplikation och division hör ihop',
          paragraphs: [
            'Om du vet att 4 · 3 = 12 vet du också att 12 delat i grupper med 3 blir 4 grupper. Multiplikation och division är omvända räknesätt.',
            'Du kan hitta en saknad faktor genom att dela. Om 3 · ? = 12 kan du räkna 12 − 3 − 3 − 3 − 3 = 0. Du kunde ta bort 3 fyra gånger, så den saknade faktorn är 4.',
            'Det här sambandet är en kontroll. När du har räknat en multiplikation kan du dela produkten med en faktor och se om du får den andra faktorn.',
          ],
        },
        {
          heading: '5. Räkna säkert med multiplikation',
          paragraphs: [
            'Du kan räkna multiplikation på flera sätt. Du kan lägga ut föremål i grupper, hoppa i lika stora steg på tallinjen eller dubbla.',
            'Att dubbla är att multiplicera med 2. Om du kan 6 · 2 = 12 kan du också räkna 6 · 4 genom att dubbla igen: 12 · 2 = 24.',
            'Kontrollera alltid att grupperna är lika stora och att du räknat antalet grupper rätt. Det vanligaste felet är att räkna en grupp för mycket eller för lite.',
          ],
          bullets: [
            'Hoppa på tallinjen: 3, 6, 9, 12 för 4 · 3.',
            'Dubbla för att komma till nästa jämna faktor.',
            'Rita grupperna och räkna dem innan du räknar innehållet.',
          ],
        },
      ],
      model: {
        title: 'Modell: multiplikation som upprepad addition',
        formula: 'a · b = b + b + ... + b   (a stycken b)          a · b = b · a',
        symbols: [
          { symbol: 'a', meaning: 'antalet lika stora grupper, till exempel 4 barn' },
          { symbol: 'b', meaning: 'antalet i varje grupp, till exempel 3 klistermärken' },
          { symbol: 'a · b', meaning: 'produkten, alltså det sammanlagda antalet' },
        ],
        note: 'Formeln kräver att alla grupper är lika stora. Om grupperna är olika stora måste du addera i stället. Noll grupper ger produkten 0, eftersom det inte finns något att räkna.',
      },
      process: {
        title: 'Så räknar du en multiplikation steg för steg',
        steps: [
          { label: '1. Läs uppgiften', text: 'Ta reda på hur många grupper det finns och hur många som är i varje grupp.' },
          { label: '2. Kontrollera att grupperna är lika stora', text: 'Multiplikation fungerar bara när varje grupp har lika många.' },
          { label: '3. Skriv multiplikationen', text: 'Skriv antalet grupper · antalet i varje grupp, till exempel 4 · 3.' },
          { label: '4. Räkna med upprepad addition eller hopp', text: '3 + 3 + 3 + 3 = 12, eller hoppa 3, 6, 9, 12 på tallinjen.' },
          { label: '5. Kontrollera', text: 'Byt plats på faktorerna och räkna igen, eller dela produkten med en faktor.' },
          { label: '6. Svara med ord', text: 'Skriv vad produkten betyder i uppgiften, till exempel 12 klistermärken.' },
        ],
        note: 'Om svaret ska ha en enhet, till exempel klistermärken, ska enheten stå i svaret och inte i själva uträkningen.',
      },
      examples: [
        {
          title: 'Exempel 1: fyra grupper med tre',
          prompt: 'Fyra barn får tre klistermärken var. Hur många klistermärken behövs?',
          steps: [
            { label: '1. Läs uppgiften', text: 'Det finns fyra barn, alltså fyra grupper. Varje barn får tre klistermärken.' },
            { label: '2. Skriv multiplikationen', text: '4 · 3, eftersom det är fyra grupper med tre i varje.' },
            { label: '3. Räkna med upprepad addition', text: '3 + 3 = 6, 6 + 3 = 9, 9 + 3 = 12. Alltså 4 · 3 = 12.' },
            { label: '4. Kontrollera', text: '3 · 4 = 4 + 4 + 4 = 12. Samma produkt, så svaret stämmer.' },
          ],
          answer: 'Svar: 12 klistermärken.',
          interpretation: 'Tolv klistermärken räcker till fyra barn med tre var. Produkten är större än både 4 och 3, vilket är rimligt eftersom du räknar flera grupper samtidigt.',
        },
        {
          title: 'Exempel 2: samma produkt i två bilder',
          prompt: 'Rita 2 · 5 och 5 · 2. Blir det samma produkt?',
          steps: [
            { label: '1. Rita 2 · 5', text: 'Två grupper med fem i varje: 5 + 5 = 10.' },
            { label: '2. Rita 5 · 2', text: 'Fem grupper med två i varje: 2 + 2 + 2 + 2 + 2 = 10.' },
            { label: '3. Jämför', text: 'Båda bilderna innehåller tio föremål, men grupperna ser olika ut.' },
            { label: '4. Skriv slutsatsen', text: '2 · 5 = 5 · 2 = 10. Faktorernas ordning ändrar inte produkten.' },
          ],
          answer: 'Svar: Ja, båda ger produkten 10.',
          interpretation: 'Produkten är densamma, men bilden skiljer sig. Därför kan du välja den ordning som är lättast att räkna i en uppgift.',
        },
        {
          title: 'Exempel 3: hitta den saknade faktorn',
          prompt: 'Du har 12 klistermärken och lägger dem i grupper med 3 i varje. Hur många grupper blir det?',
          steps: [
            { label: '1. Skriv det du vet', text: 'Antalet grupper · 3 = 12. Den första faktorn är okänd.' },
            { label: '2. Använd division som är multiplikationens motsats', text: 'Du kan ta bort 3 i taget: 12 − 3 = 9, 9 − 3 = 6, 6 − 3 = 3, 3 − 3 = 0.' },
            { label: '3. Räkna hur många gånger', text: 'Du tog bort 3 fyra gånger. Alltså är 4 · 3 = 12.' },
            { label: '4. Kontrollera', text: '4 · 3 = 3 + 3 + 3 + 3 = 12. Svaret stämmer.' },
          ],
          answer: 'Svar: 4 grupper.',
          interpretation: 'Fyra grupper med tre i varje ger tolv klistermärken. Svaret är rimligt eftersom 12 är större än 3 och delbart i fyra lika stora grupper.',
        },
      ],
      example: {
        title: 'Exempel 1: fyra grupper med tre',
        steps: [
          { label: '1. Läs uppgiften', text: 'Det finns fyra barn, alltså fyra grupper. Varje barn får tre klistermärken.' },
          { label: '2. Skriv multiplikationen', text: '4 · 3, eftersom det är fyra grupper med tre i varje.' },
          { label: '3. Räkna med upprepad addition', text: '3 + 3 = 6, 6 + 3 = 9, 9 + 3 = 12. Alltså 4 · 3 = 12.' },
          { label: '4. Kontrollera', text: '3 · 4 = 4 + 4 + 4 = 12. Samma produkt, så svaret stämmer.' },
        ],
      },
      notes: [
        'Multiplikation kräver lika stora grupper. Om grupperna är olika stora måste du addera varje grupp för sig.',
        'Noll grupper ger produkten 0: 0 · 5 = 0, eftersom det inte finns någon grupp att räkna.',
        'Att dubbla är att multiplicera med 2, inte att lägga till 2. Dubbelt av 8 är 16, inte 10.',
        'Enheterna i svaret kommer från det du räknar. Fyra barn med tre klistermärken var ger tolv klistermärken, inte tolv barn.',
      ],
      connections: [
        'Multiplikation bygger vidare på additionen från årskurs 1. I årskurs 3 använder du multiplikation när du räknar area med enhetsrutor och när du växlar mellan enheter.',
        'Sambandet med division blir viktigt i kapitlet Multiplikation och division i årskurs 3, där du delar lika och kontrollerar med multiplikation.',
      ],
      misconceptions: [
        { myth: 'Att dubbelt betyder att lägga till två.', correction: 'Dubbelt betyder två gånger så mycket. Dubbelt av 8 är 8 · 2 = 16. Att lägga till två ger 10, vilket är något annat.' },
        { myth: 'Att 3 · 4 och 4 · 3 betyder helt olika saker och ger olika svar.', correction: 'Bilderna kan se olika ut, men produkten är densamma: 3 · 4 = 12 och 4 · 3 = 12.' },
        { myth: 'Att man måste räkna föremålen ett i taget även när de ligger i grupper.', correction: 'Poängen med multiplikation är att räkna grupperna i stället. Fyra grupper med tre räknas som 4 · 3 = 12 utan att varje föremål räknas.' },
        { myth: 'Att multiplikation alltid gör talet mycket större.', correction: 'Med noll blir produkten 0, och med 1 blir produkten oförändrad. 5 · 0 = 0 och 5 · 1 = 5.' },
      ],
      exam: [
        'Kunna förklara att multiplikation är upprepad addition.',
        'Kunna skriva en multiplikation till en bild med lika stora grupper.',
        'Kunna räkna enkla multiplikationer med hjälp av addition eller hopp på tallinjen.',
        'Kunna byta plats på faktorerna och förklara att produkten blir densamma.',
        'Kunna hitta en saknad faktor i en enkel uppgift som 3 · ? = 12.',
        'Kunna svara med rätt enhet och förklara vad produkten betyder.',
      ],
      inquiry: 'Lägg ut tolv knappar i grupper med lika många i varje. Hur många olika multiplikationer kan du skriva? Skriv dem och jämför produkterna.',
      assessment: 'Du visar att du kan området när du kan växla mellan bild, upprepad addition och multiplikation, och när du kan förklara varför faktorernas ordning inte ändrar produkten.',
    },
  },

  3: {
    'Bråk som delar av helhet': {
      title: 'Bråk som delar av helhet',
      figures: ['brak-delar'],
      summary: [
        'Ett bråk beskriver hur många lika stora delar av en helhet du har.',
        'Nämnaren bestämmer hur stora delarna är och täljaren räknar hur många delar du tar.',
      ],
      concepts: [
        { term: 'Bråk', text: 'Ett tal som beskriver en del av en helhet, till exempel 3/4. Bråket läses tre fjärdedelar.' },
        { term: 'Täljaren', text: 'Talet ovanför bråkstrecket. Det räknar hur många delar du har. I 3/4 är täljaren 3.' },
        { term: 'Nämnaren', text: 'Talet under bråkstrecket. Det säger hur många lika stora delar helheten är delad i. I 3/4 är nämnaren 4.' },
        { term: 'Bråkstrecket', text: 'Strecket mellan täljaren och nämnaren. Det betyder delat med, så 3/4 kan också skrivas 3 delat med 4.' },
        { term: 'Lika stora delar', text: 'Delarna i en helhet måste vara exakt lika stora för att bråket ska beskriva dem. Två olik stora bitar av en pizza är inte två halvor.' },
        { term: 'Helhet', text: 'Det hela som delas, till exempel en pizza, en chokladkaka eller en mängd äpplen.' },
      ],
      intro: [
        'Du kan redan dela lika och räkna med multiplikation och division. Nu använder du den kunskapen när du beskriver delar av en helhet med bråk.',
        'Bråk behövs när du delar en pizza med vänner, när du läser ett recept med en halv liter mjölk och när du jämför hur stor del av klassen som har cyklat till skolan. I det här kapitlet lär du dig vad täljaren och nämnaren betyder och hur du jämför bråk.',
      ],
      parts: [
        {
          heading: '1. Delarna måste vara lika stora',
          paragraphs: [
            'Ett bråk beskriver delar av en helhet, men bara om delarna är lika stora. Om du delar en pizza i fyra bitar som är exakt lika stora är varje bit en fjärdedel.',
            'Om bitarna är olika stora kan du inte säga att en bit är en fjärdedel. Då beskriver bråket inte längre delarna, eftersom en fjärdedel alltid betyder en av fyra lika stora delar.',
            'Därför börjar varje bråkuppgift med att kontrollera helheten. Fråga dig: är det här en helhet, och är den delad i lika stora delar?',
          ],
          bullets: [
            'En helhet kan vara ett föremål, en figur eller en mängd.',
            'Lika stora delar är ett krav, inte ett önskemål.',
            'Om delarna inte är lika stora kan du inte använda bråket som beskrivning.',
          ],
        },
        {
          heading: '2. Nämnaren bestämmer storleken på delen',
          paragraphs: [
            'Nämnaren står under bråkstrecket och säger hur många lika stora delar helheten är delad i. I bråket 1/4 är nämnaren 4, alltså är helheten delad i fyra delar.',
            'Nämnaren bestämmer hur stor varje del är. Ju fler delar du delar helheten i, desto mindre blir varje del. En fjärdedel är mindre än en tredjedel, eftersom fjärdedelen delar samma helhet i fler bitar.',
            'Nämnaren får aldrig vara noll. Du kan inte dela en helhet i noll delar, och därför finns det inget bråk med nämnaren 0.',
          ],
          bullets: [
            '1/2 är en av två lika stora delar.',
            '1/3 är en av tre lika stora delar och mindre än 1/2.',
            '1/4 är en av fyra lika stora delar och mindre än 1/3.',
          ],
        },
        {
          heading: '3. Täljaren räknar antalet delar',
          paragraphs: [
            'Täljaren står ovanför bråkstrecket och räknar hur många delar du tar. I bråket 3/4 är täljaren 3, alltså tar du tre av de fyra delarna.',
            'Nämnaren talar om hur stora delarna är, och täljaren talar om hur många du har. De två talen har alltså olika uppgifter och får inte byta plats.',
            'Om täljaren är lika stor som nämnaren har du alla delar, alltså en hel. 4/4 är en hel, och 2/2 är också en hel.',
          ],
          bullets: [
            '3/4 betyder tre av fyra lika stora delar.',
            '4/4 är en hel.',
            '2/4 är två av fyra delar, alltså hälften av helheten.',
          ],
        },
        {
          heading: '4. Jämföra bråk',
          paragraphs: [
            'När två bråk har samma nämnare är det lätt att jämföra: den som har störst täljare är störst. 3/4 är större än 1/4, eftersom tre delar är fler än en del av samma storlek.',
            'När två bråk har samma täljare gäller det omvända. 1/3 är större än 1/4, eftersom tredjedelarna är större än fjärdedelarna. Ju större nämnare, desto mindre del.',
            'Du kan alltid kontrollera en jämförelse med en bild. Rita samma helhet två gånger, dela den olika och färglägg delarna. Då ser du vilket bråk som täcker mest.',
          ],
        },
        {
          heading: '5. Bråk av en mängd',
          paragraphs: [
            'Ett bråk kan också beskriva en del av ett antal, inte bara av en figur. Om du har 12 äpplen och tar 3/4 av dem tar du tre av fyra lika stora grupper.',
            'Då delar du först antalet i nämnarens antal grupper: 12 delat i 4 grupper blir 3 äpplen i varje grupp. Sedan tar du täljarens antal grupper: 3 grupper med 3 äpplen blir 9 äpplen.',
            'Samma metod fungerar för 1/2 av 10, som är 5, och för 1/3 av 9, som är 3. Dela först med nämnaren och multiplicera sedan med täljaren.',
          ],
          bullets: [
            '3/4 av 12: dela 12 i 4 grupper, 3 i varje. Ta 3 grupper: 9.',
            '1/2 av 10: dela 10 i 2 grupper, 5 i varje. Ta 1 grupp: 5.',
            '1/3 av 9: dela 9 i 3 grupper, 3 i varje. Ta 1 grupp: 3.',
          ],
        },
        {
          heading: '6. Bråk i vardagen',
          paragraphs: [
            'Bråk finns i recept, i tid och i delning. Ett recept kan säga en halv liter mjölk, och en halvtimme är 1/2 timme, alltså 30 minuter.',
            'När du delar rättvist använder du bråk. Tre personer som delar en pizza lika får 1/3 var, och fyra personer som delar samma pizza får 1/4 var.',
            'Att känna igen bråk i vardagen gör det lättare att förstå dem i matematiken. Leta efter bråk i köket, i klockan och i spelregler.',
          ],
        },
      ],
      model: {
        title: 'Modell: bråk som del av en helhet',
        formula: 'a/b = a delar av b lika stora delar          b ≠ 0',
        symbols: [
          { symbol: 'a', meaning: 'täljaren, antalet delar du tar' },
          { symbol: 'b', meaning: 'nämnaren, antalet lika stora delar som helheten är delad i' },
          { symbol: 'b ≠ 0', meaning: 'nämnaren får inte vara noll, eftersom en helhet inte kan delas i noll delar' },
        ],
        note: 'Bråket beskriver en del av en helhet. Om täljaren är lika stor som nämnaren är bråket en hel, och om täljaren är större än nämnaren är bråket större än en hel, till exempel 5/4.',
      },
      process: {
        title: 'Så läser och räknar du med bråk steg för steg',
        steps: [
          { label: '1. Bestäm helheten', text: 'Ta reda på vad det hela är: en pizza, en figur eller en mängd.' },
          { label: '2. Kontrollera delarna', text: 'Är helheten delad i lika stora delar? Annars kan du inte använda bråket.' },
          { label: '3. Läs nämnaren', text: 'Nämnaren säger hur många lika stora delar helheten är delad i.' },
          { label: '4. Läs täljaren', text: 'Täljaren säger hur många av delarna du tar eller färglägger.' },
          { label: '5. Rita eller räkna', text: 'Rita helheten och dela den, eller dela antalet med nämnaren och multiplicera med täljaren.' },
          { label: '6. Kontrollera', text: 'Är svaret rimligt? En del måste vara mindre än helheten när täljaren är mindre än nämnaren.' },
        ],
        note: 'Skriv alltid bråket med täljaren överst och nämnaren underst. Byter du plats beskriver du något annat.',
      },
      examples: [
        {
          title: 'Exempel 1: en del av en pizza',
          prompt: 'En pizza delas i fyra lika stora bitar. Du äter tre bitar. Hur stor del av pizzan har du ätit?',
          steps: [
            { label: '1. Bestäm helheten', text: 'Helheten är en pizza, och den är delad i fyra lika stora bitar.' },
            { label: '2. Läs nämnaren', text: 'Fyra bitar betyder nämnaren 4. Varje bit är 1/4 av pizzan.' },
            { label: '3. Läs täljaren', text: 'Du äter tre bitar, alltså täljaren 3. Du har ätit 3/4.' },
            { label: '4. Kontrollera', text: 'En bit finns kvar, alltså 1/4. 3/4 + 1/4 = 4/4, som är hela pizzan. Svaret stämmer.' },
          ],
          answer: 'Svar: 3/4 av pizzan.',
          interpretation: 'Du har ätit tre av fyra lika stora delar. Det är mindre än en hel pizza, eftersom 3 är mindre än 4, och det finns 1/4 kvar.',
        },
        {
          title: 'Exempel 2: jämför två bråk',
          prompt: 'Vilket bråk är störst, 1/3 eller 1/4?',
          steps: [
            { label: '1. Bestäm helheten', text: 'Båda bråken beskriver samma helhet, till exempel en lika stor chokladkaka.' },
            { label: '2. Titta på nämnaren', text: '1/3 delar helheten i tre delar och 1/4 delar den i fyra delar.' },
            { label: '3. Jämför delarna', text: 'Fler delar ger mindre delar. Tredjedelarna är alltså större än fjärdedelarna.' },
            { label: '4. Kontrollera med bild', text: 'Rita två lika stora kakor. Färglägg en tredjedel av den ena och en fjärdedel av den andra. Tredjedelen täcker mer.' },
          ],
          answer: 'Svar: 1/3 är störst.',
          interpretation: 'Samma täljare betyder att du tar en del i båda fallen. Eftersom tredjedelen är en större del än fjärdedelen är 1/3 större än 1/4.',
        },
        {
          title: 'Exempel 3: en del av ett antal',
          prompt: 'Du har 12 äpplen och tar 3/4 av dem. Hur många äpplen tar du?',
          steps: [
            { label: '1. Bestäm helheten', text: 'Helheten är 12 äpplen, alltså en mängd och inte en figur.' },
            { label: '2. Dela med nämnaren', text: 'Nämnaren är 4, så dela 12 i 4 lika stora grupper: 12 delat med 4 = 3 äpplen i varje grupp.' },
            { label: '3. Multiplicera med täljaren', text: 'Täljaren är 3, så ta 3 grupper: 3 · 3 = 9 äpplen.' },
            { label: '4. Kontrollera', text: 'En grupp blir kvar, alltså 3 äpplen. 9 + 3 = 12, som är alla äpplen. Svaret stämmer.' },
          ],
          answer: 'Svar: 9 äpplen.',
          interpretation: 'Du tar tre av fyra lika stora grupper. Nio äpplen är mindre än tolv, vilket är rimligt eftersom 3/4 är mindre än en hel.',
        },
      ],
      example: {
        title: 'Exempel 1: en del av en pizza',
        steps: [
          { label: '1. Bestäm helheten', text: 'Helheten är en pizza, och den är delad i fyra lika stora bitar.' },
          { label: '2. Läs nämnaren', text: 'Fyra bitar betyder nämnaren 4. Varje bit är 1/4 av pizzan.' },
          { label: '3. Läs täljaren', text: 'Du äter tre bitar, alltså täljaren 3. Du har ätit 3/4.' },
          { label: '4. Kontrollera', text: 'En bit finns kvar, alltså 1/4. 3/4 + 1/4 = 4/4, som är hela pizzan. Svaret stämmer.' },
        ],
      },
      notes: [
        'Nämnaren får aldrig vara 0. En helhet kan inte delas i noll delar, så bråk som 3/0 finns inte.',
        'Delarna måste vara lika stora. Två olik stora bitar av samma pizza är inte två halvor.',
        'Större nämnare betyder mindre del när täljaren är 1. 1/8 är mindre än 1/3.',
        'Ett bråk kan vara större än en hel. 5/4 betyder fem fjärdedelar, alltså en hel och en fjärdedel till.',
      ],
      connections: [
        'Bråk bygger på division från årskurs 3. Att dela 12 i 4 lika stora grupper är samma sak som 12 delat med 4.',
        'I årskurs 4–6 utvecklas bråk till decimaltal och procent, och då är det viktigt att du redan nu kan skilja på täljare och nämnare.',
      ],
      misconceptions: [
        { myth: 'Att 1/4 är större än 1/3 eftersom 4 är större än 3.', correction: 'Nämnaren säger hur många delar helheten delas i. Fler delar ger mindre delar, så 1/3 är större än 1/4.' },
        { myth: 'Att man adderar nämnarna när man lägger ihop bråk: 1/2 + 1/2 = 2/4.', correction: 'Nämnaren beskriver delens storlek och ändras inte när du lägger ihop delar av samma storlek. 1/2 + 1/2 = 2/2, alltså en hel.' },
        { myth: 'Att täljaren och nämnaren kan byta plats utan att det spelar roll.', correction: 'De har olika uppgifter. 3/4 är tre av fyra delar, medan 4/3 är fyra av tre delar, alltså mer än en hel.' },
        { myth: 'Att ett bråk alltid är mindre än 1.', correction: 'Bråket är mindre än 1 bara när täljaren är mindre än nämnaren. 5/4 är större än 1.' },
      ],
      exam: [
        'Kunna förklara vad täljaren och nämnaren betyder.',
        'Kunna skriva ett bråk till en bild med lika stora delar.',
        'Kunna avgöra om en helhet är delad i lika stora delar.',
        'Kunna jämföra enkla bråk som 1/2, 1/3, 1/4 och 3/4.',
        'Kunna beräkna en enkel del av ett antal, till exempel 3/4 av 12.',
        'Kunna förklara varför nämnaren inte får vara noll.',
      ],
      inquiry: 'Vik ett papper på olika sätt och undersök hur många lika stora delar du kan få. Skriv bråket för en av delarna och jämför delarna med varandra.',
      assessment: 'Du visar att du kan området när du kan växla mellan bild och bråk, förklara skillnaden mellan täljare och nämnare och avgöra vilket av två enkla bråk som är störst.',
    },
  },
};
