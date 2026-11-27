// Ämnesdidaktik för matematik, svenska och engelska.
// Varje ämne har ett eget sätt att tänka, egna arbetssteg och egna
// missuppfattningar per årskursband. Texterna är skrivna för att förklara
// varför och hur, inte bara vad.

export const sprakSubjects = {
  matematik: {
    essence:
      'Matematik är ett språk för mönster, storlekar, förändring och logiska samband. Du lär dig inte bara räkna rätt, utan också välja metod, förklara varför den fungerar och bedöma om svaret är rimligt.',
    why:
      'Matematiken behövs när du jämför priser, mäter, planerar tid, läser statistik och löser problem där svaret inte är givet från början.',
    connection:
      'Samma matematik återkommer i privatekonomin, byggandet, kartor, spel och samhällsstatistik. En procenträkning kan förklara en rea, en ränta och en befolkningsförändring.',
    method: 'problemlösning med representationer',
    worked: ['Förstå problemet', 'Välj representation', 'Genomför metoden', 'Kontrollera rimligheten', 'Förklara slutsatsen'],
    bands: {
      lag: {
        focus:
          'Du arbetar med konkret material, tallinje och samtal. Målet är att se vad talen betyder, inte att räkna fort.',
        steps: [
          'Läs uppgiften och berätta med egna ord vad den frågar efter.',
          'Visa med föremål, bild eller tallinje.',
          'Räkna steg för steg och säg högt vad du gör.',
          'Kontrollera med ett annat sätt eller ett överslag.',
        ],
        check: 'Fråga dig: stämmer svaret med det jag visade med föremålen?',
        realWorld: 'I affären, när du delar godis eller mäter hur långt du hoppar.',
        questions: [
          'Varför blir svaret större när du adderar?',
          'Hur kan du visa samma tal på två olika sätt?',
        ],
        misconceptions: [
          { myth: 'Att räkna snabbt är samma sak som att förstå.', correction: 'Du kan förstå även om du räknar långsamt. Det är förklaringen och kontrollen som visar att du förstått.' },
          { myth: 'Man måste alltid räkna i huvudet.', correction: 'Material, tallinje och uppställning är hjälpmedel som hjälper dig att se sambanden. De är en del av att lära sig.' },
        ],
      },
      mellan: {
        focus:
          'Du växlar mellan bild, tabell, uttryck och text. Metoden ska fungera även när talen ändras, och du ska kunna förklara varför den gör det.',
        steps: [
          'Skriv ned vad du vet och vad som efterfrågas.',
          'Välj en representation som synliggör sambandet: bild, tabell eller uttryck.',
          'Genomför metoden steg för steg och håll ordning på enheterna.',
          'Kontrollera med överslag eller en annan metod och förklara slutsatsen.',
        ],
        check: 'Fråga dig: vilken metod valde jag, och varför passar den här uppgiften?',
        realWorld: 'När du jämför mobilabonnemang, räknar ut rea eller planerar hur länge du kan spara.',
        questions: [
          'Vad händer med svaret om en förutsättning ändras?',
          'Vilken metod är enklast här, och varför?',
        ],
        misconceptions: [
          { myth: 'Det finns bara ett rätt sätt att räkna.', correction: 'Flera metoder kan ge samma svar. Det viktiga är att metoden är giltig och att du kan förklara varför.' },
          { myth: 'Om svaret står i facit behöver jag inte förklara.', correction: 'Ett svar utan motivering visar inte om du förstått. Förklaringen är en del av lösningen.' },
        ],
      },
      hog: {
        focus:
          'Du motiverar varje steg, prövar om modellen håller och skiljer på det du vet, det du antar och det som är osäkert.',
        steps: [
          'Bestäm vilken storhet eller vilket samband som undersöks.',
          'Välj modell och representation, till exempel formel, graf eller tabell.',
          'Genomför beräkningen med enheter och motivera varje steg.',
          'Pröva resultatet mot ett motexempel eller en annan metod och bedöm rimligheten.',
        ],
        check: 'Fråga dig: vilka antaganden vilar lösningen på, och vad händer om de inte stämmer?',
        realWorld: 'I privatekonomi, statistik i nyheter, tekniska system och beslut som bygger på mätdata.',
        questions: [
          'Varför är det här svaret rimligt, och vilket fel skulle vara lätt att göra?',
          'Hur skulle du övertyga någon som fått ett annat svar?',
        ],
        misconceptions: [
          { myth: 'Ett svar utan motivering är en färdig lösning.', correction: 'En lösning består av svar, metod och motivering. Utan motivering går det inte att avgöra om den håller.' },
          { myth: 'Matematik handlar om att komma ihåg regler.', correction: 'Regler är verktyg. Du behöver förstå varför de gäller för att kunna välja rätt regel i en ny situation.' },
        ],
      },
    },
  },

  svenska: {
    essence:
      'Svenska är både ett redskap för att förstå och ett sätt att göra sig förstådd. Språkliga val påverkar vad läsaren uppfattar, vilket perspektiv som syns och vilken känsla texten förmedlar.',
    why:
      'Språket finns i allt du läser och skriver: meddelanden, nyheter, instruktioner, dikter och diskussioner. Att förstå hur en text fungerar gör det lättare att både lära sig och påverka.',
    connection:
      'Läsning, skrivande och samtal hänger ihop. När du ser hur en text är byggd kan du använda samma grepp i din egen text, och när du skriver märker du hur mottagaren påverkar dina val.',
    method: 'läsning, analys och medvetna språkval',
    worked: ['Läs och iaktta', 'Ställ en fråga', 'Hitta belägg', 'Tolka', 'Pröva och skriv'],
    bands: {
      lag: {
        focus:
          'Du lyssnar, berättar och skriver korta texter. Ljud, bilder och samtal hjälper dig att förstå vad orden betyder.',
        steps: [
          'Lyssna eller läs hela texten och berätta vad den handlar om.',
          'Leta efter ledtrådar i bilder, rubriker och ord.',
          'Berätta vad du tror och peka på det i texten som gör att du tror det.',
          'Läs igen och rätta det som är otydligt.',
        ],
        check: 'Fråga dig: kan en klasskamrat förstå vad jag menar?',
        realWorld: 'När du läser en saga, skriver en hälsning eller berättar vad som hände på rasten.',
        questions: [
          'Vilket ord hjälpte dig mest att förstå texten?',
          'Hur skulle du berätta samma sak för en yngre elev?',
        ],
        misconceptions: [
          { myth: 'Man måste kunna alla ord för att förstå en text.', correction: 'Du kan förstå helheten även om några ord är nya. Bilder, rubriker och sammanhanget hjälper dig.' },
          { myth: 'En mening blir bättre av att vara lång.', correction: 'En mening blir tydlig när den har ett tydligt innehåll. Korta meningar kan vara nog så bra.' },
        ],
      },
      mellan: {
        focus:
          'Du undersöker texters syfte, struktur och mottagare. Du lär dig skillnaden mellan att berätta, beskriva, förklara och argumentera.',
        steps: [
          'Läs hela texten och sammanfatta innehållet med egna ord.',
          'Bestäm textens syfte och vem den är skriven för.',
          'Markera hur texten är uppbyggd: rubrik, stycken, exempel och slutsats.',
          'Pröva om din tolkning stöds av texten och skriv den tydligt.',
        ],
        check: 'Fråga dig: vad vill texten göra med mig, och vilka spår i texten visar det?',
        realWorld: 'När du läser recensioner, skriver meddelanden till lärare eller argumenterar i en diskussion.',
        questions: [
          'Varför är texten skriven just så här, och inte på ett annat sätt?',
          'Vilken information saknas, och varför kan det spela roll?',
        ],
        misconceptions: [
          { myth: 'Att läsa fort är samma sak som att läsa bra.', correction: 'God läsning handlar om att stanna vid sådant som är viktigt och förstå hur texten hänger ihop, inte om tempo.' },
          { myth: 'Allt som står i en text är fakta.', correction: 'Texter kan innehålla åsikter, tolkningar och överdrifter. Du behöver skilja på vad som sägs och vad som är belagt.' },
        ],
      },
      hog: {
        focus:
          'Du analyserar hur texter byggs upp, vilka perspektiv som väljs och hur språk kan påverka. Du skiljer på belägg, tolkning och slutsats.',
        steps: [
          'Läs hela texten och skriv en kort sammanfattning med egna ord.',
          'Markera mönster, kontraster, upprepningar och viktiga språkliga val.',
          'Koppla varje iakttagelse till ett belägg och formulera en tolkning.',
          'Pröva tolkningen mot en annan möjlig läsning och skriv en tydlig slutsats.',
        ],
        check: 'Fråga dig: vilket belägg stöder min tolkning, och vilket belägg talar emot den?',
        realWorld: 'När du granskar nyheter och reklam, analyserar film och litteratur eller skriver egna argumenterande texter.',
        questions: [
          'Vems perspektiv får vi, och vems perspektiv saknas?',
          'Hur skulle texten förändras om mottagaren var en annan?',
        ],
        misconceptions: [
          { myth: 'Att analysera är att sammanfatta handlingen.', correction: 'En sammanfattning återger vad som händer. En analys förklarar hur texten skapar betydelse och vilka belägg som stöder tolkningen.' },
          { myth: 'Författarens avsikt är alltid känd.', correction: 'Du kan bara analysera texten. Formuleringar som texten antyder är mer precisa än påståenden om författarens privata tankar.' },
        ],
      },
    },
  },

  engelska: {
    essence:
      'Engelska är ett språk för kommunikation mellan människor med olika bakgrund. Du lär dig förstå sammanhang, använda ord och mönster och kommunicera även när allt inte är perfekt.',
    why:
      'Engelska gör det möjligt att ta del av texter, samtal, film, musik och information som inte finns på svenska. Det tränar också förmågan att anpassa språket efter mottagare och situation.',
    connection:
      'Engelska används i spel, sociala medier, vetenskap, resor och arbetsliv. Samma ord kan betyda olika saker i olika sammanhang, så kontexten är lika viktig som ordboken.',
    method: 'språkinlärning genom input, mönster och egen användning',
    worked: ['Förstå sammanhanget', 'Hitta mönstret', 'Använd det själv', 'Kontrollera', 'Förklara valet'],
    bands: {
      lag: {
        focus:
          'Du lär dig ljud, ord och enkla fraser genom sånger, bilder och upprepning. Det viktigaste är att våga säga något och förstå enkla instruktioner.',
        steps: [
          'Lyssna och härma ljuden i ordet.',
          'Koppla ordet till en bild eller en rörelse.',
          'Säg eller skriv ordet i en kort mening.',
          'Lyssna igen och jämför ditt uttal med förebilden.',
        ],
        check: 'Fråga dig: förstår en kamrat vilket ord eller vilken fras jag menar?',
        realWorld: 'När du sjunger en engelsk sång, spelar ett spel eller hälsar på någon.',
        questions: [
          'Vilka ord låter nästan likadana, och hur skiljer du dem?',
          'Hur kan du visa vad ett ord betyder utan att översätta?',
        ],
        misconceptions: [
          { myth: 'Engelska ord uttalas som de stavas.', correction: 'Engelsk stavning och uttal stämmer ofta inte överens. Du behöver lyssna på ordet, inte bara läsa det.' },
          { myth: 'Man måste säga helt rätt för att våga prata.', correction: 'Du lär dig genom att använda språket. Små fel hindrar inte kommunikationen och blir färre med träning.' },
        ],
      },
      mellan: {
        focus:
          'Du bygger ut ordförrådet och använder grundläggande grammatik för att beskriva, berätta och ställa frågor. Du tränar på att förstå huvudinnehållet även när du inte kan varje ord.',
        steps: [
          'Läs eller lyssna på helheten först och gissa okända ord ur sammanhanget.',
          'Leta efter återkommande mönster, till exempel verbformer och ordföljd.',
          'Använd mönstret i egna meningar om dig själv eller din vardag.',
          'Jämför med en modell och rätta det som är otydligt.',
        ],
        check: 'Fråga dig: vilket mönster följer meningen, och passar mitt ord in i det?',
        realWorld: 'När du chattar, ser film utan text eller skriver ett meddelande till en vän.',
        questions: [
          'Varför låter samma mening artig i en situation men kort i en annan?',
          'Vilket ord kan du byta ut för att meningen ska betyda något annat?',
        ],
        misconceptions: [
          { myth: 'Man översätter ord för ord från svenska.', correction: 'Språk har olika ordföljd och uttryck. Översätt meningen, inte varje ord för sig.' },
          { myth: 'Grammatik är det viktigaste.', correction: 'Grammatik hjälper mottagaren att förstå, men budskapet och sammanhanget är lika viktiga.' },
        ],
      },
      hog: {
        focus:
          'Du arbetar med sammanhängande texter, olika tempus, formellt och informellt språk samt analys av innehåll. Du argumenterar och presenterar med tydlig struktur.',
        steps: [
          'Läs eller lyssna och sammanfatta helheten med egna ord.',
          'Analysera syfte, mottagare och ton: formell eller informell?',
          'Bygg en egen text eller ett samtal med tydlig struktur och passande ordval.',
          'Jämför med en modell och förklara varför du valt dina formuleringar.',
        ],
        check: 'Fråga dig: passar tonen och strukturen för mottagaren och syftet?',
        realWorld: 'När du skriver e-post till en myndighet, läser nyheter på engelska eller presenterar ett ämne.',
        questions: [
          'Hur förändras budskapet om du byter från formellt till informellt språk?',
          'Vilka ord bär mest betydelse i texten, och varför?',
        ],
        misconceptions: [
          { myth: 'Ett större ordförråd är alltid bättre.', correction: 'Ett passande ord är bättre än ett svårt ord som inte passar i sammanhanget.' },
          { myth: 'Engelska kan översättas rakt av från svenska.', correction: 'Uttryck, artighet och ordföljd skiljer sig. Du behöver lära dig hur engelska används i situationen.' },
        ],
      },
    },
  },
};
