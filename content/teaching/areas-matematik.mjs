// Områdesegna texter för matematik. Varje område har en egen situation som
// lektionen öppnar i, en egen kärnidé och en egen missuppfattning. Nyckeln är
// "g<årskurs>:<områdets titel>" så att samma titel i olika årskurser får olika text.

export const matematikAreas = {
  'g1:Likhetstecknet': {
    open:
      'Du ser 4 + 3 = 7 och 7 = 4 + 3. Betyder de två skrivsätten samma sak, eller finns det en skillnad?',
    idea:
      'Likhetstecknet betyder att det som står på båda sidor är lika mycket, inte "här kommer svaret".',
    pitfall: {
      myth: 'Att likhetstecknet betyder "räkna ut och skriv svaret efter".',
      correction:
        'Likhetstecknet säger att båda sidorna är lika stora. Därför är 7 = 4 + 3 lika sant som 4 + 3 = 7, och 5 + 2 = 6 + 1 är också sant.',
    },
  },
  'g1:Lägesord i rummet': {
    open:
      'Var ligger boken? På bordet, under bordet eller bredvid bordet? Samma bok men tre olika svar – varför?',
    idea:
      'Lägesord beskriver var ett föremål finns i förhållande till något annat, och då måste man säga vad man jämför med.',
    pitfall: {
      myth: 'Att ett lägesord säger exakt var något ligger, oavsett vad det jämförs med.',
      correction:
        'Lägesord är relativa: "boken ligger under bordet" blir fel om bordet inte nämns. Läget beskrivs alltid i förhållande till ett annat föremål.',
    },
  },
  'g2:Obekanta tal och symboler': {
    open:
      'Du har 5 kulor och får några till, sedan har du 8. Hur många fick du? Du vet svaret utan att ha sett dem – hur?',
    idea:
      'Ett obekant tal kan ges en symbol, och då kan du skriva en ekvation som beskriver situationen.',
    pitfall: {
      myth: 'Att symbolen betyder ett visst tal som man bara ska komma ihåg.',
      correction:
        'Symbolen står för det tal som gör likheten sann. I 5 + x = 8 är x = 3, och i 5 + x = 10 är x = 5.',
    },
  },
  'g2:Slump och chans': {
    open:
      'Du singlar en slant tio gånger. Det blir krona sex gånger. Betyder det att slanten är "kronig", eller kan det bara bli så?',
    idea:
      'En slumpmässig händelse går inte att förutsäga säkert, men chansen för olika utfall kan jämföras.',
    pitfall: {
      myth: 'Att ett utfall som inte kommit på länge har större chans nästa gång.',
      correction:
        'Slanten minns ingenting. Varje kast har samma chans, ungefär hälften krona och hälften klave, oavsett vad som hänt tidigare.',
    },
  },
  'g3:Stegvisa instruktioner': {
    open:
      'Du skriver "gå framåt" till en robot. Roboten går rakt in i väggen. Vad måste en instruktion innehålla för att fungera?',
    idea:
      'En stegvis instruktion består av entydiga steg i rätt ordning, och den är grunden för programmering.',
    pitfall: {
      myth: 'Att det räcker att beskriva målet, till exempel "rita en kvadrat".',
      correction:
        'Datorn behöver varje steg: upprepa fyra gånger "gå 3 steg" och "sväng 90 grader". Målet i sig säger inget om vägen dit.',
    },
  },
  'g3:Skala och förminskning': {
    open:
      'En bild av en myra är större än myran själv. Är bilden förstorad eller förminskad, och hur kan du veta det?',
    idea:
      'Skala anger hur många gånger en bild är förminskad eller förstorad jämfört med verkligheten.',
    pitfall: {
      myth: 'Att skala bara handlar om att göra saker mindre.',
      correction:
        'Skala kan både förminska och förstora. Skala 1:2 betyder att bilden är hälften av verkligheten, medan 2:1 betyder dubbelt så stor.',
    },
  },
  'g3:Egna matematiska frågor': {
    open:
      'Klassen har samlat in hur många böcker varje elev lånat. Vilka frågor kan ni ställa till siffrorna, och vilka går att besvara?',
    idea:
      'En matematisk frågeställning pekar ut vad som ska undersökas och vilka data som behövs för att svara.',
    pitfall: {
      myth: 'Att alla frågor om siffror är matematiska frågor som går att besvara.',
      correction:
        'Frågan "varför läser flickor mer?" kräver andra undersökningar än tabellen. En matematisk fråga måste kunna besvaras med de data som finns, till exempel "hur många böcker lånade klassen i genomsnitt?".',
    },
  },
  'g5:Symmetri i planet': {
    open:
      'En fjäril är symmetrisk, men en hand är det inte. Vad är det som avgör om en figur har en symmetrilinje?',
    idea:
      'En figur är symmetrisk om den kan vikas längs en linje så att halvorna täcker varandra exakt.',
    pitfall: {
      myth: 'Att en figur med två likadana halvor alltid är symmetrisk.',
      correction:
        'Halvorna måste vara spegelbilder av varandra. En figur kan ha två lika stora halvor utan att vara symmetrisk, om den ena halvan inte är den andras spegelbild.',
    },
  },
  'g5:Problemlösningsstrategier': {
    open:
      'Två elever löser samma problem och får samma svar, men den ena ritade en bild och den andra gjorde en tabell. Spelar valet av strategi någon roll?',
    idea:
      'En strategi är ett medvetet angreppssätt, som att rita, göra en tabell, gissa och pröva eller räkna baklänges.',
    pitfall: {
      myth: 'Att det finns en enda rätt metod för varje problem.',
      correction:
        'Flera strategier kan leda till samma svar. Att jämföra dem visar vilken som är snabbast och lättast att kontrollera just här.',
    },
  },
  'g6:Proportionalitet': {
    open:
      '3 kg äpplen kostar 45 kr. Vad kostar 5 kg om priset per kilo är detsamma, och hur vet du att sambandet är proportionellt?',
    idea:
      'Ett proportionellt samband betyder att den ena storheten ändras lika många gånger som den andra.',
    pitfall: {
      myth: 'Att alla samband där något ökar är proportionella.',
      correction:
        'Vid proportionalitet fördubblas kostnaden när mängden fördubblas. Ett abonnemang med fast avgift ökar inte proportionellt, för den fasta delen ändras inte.',
    },
  },
  'g6:Slump, chans och risk': {
    open:
      'Det är 10 % chans att vinna i ett lotteri. Du köper tio lotter. Är du garanterad att vinna?',
    idea:
      'Chans beskriver hur troligt ett utfall är, och risk är chansen för något oönskat.',
    pitfall: {
      myth: 'Att tio lotter med 10 % chans ger 100 % chans att vinna.',
      correction:
        'Varje lott har 10 % chans. Tio lotter ger en högre chans, men inte 100 %, eftersom chanserna inte adderas så enkelt och ingen lott garanterar vinst.',
    },
  },
  'g6:Formulera matematiska frågor': {
    open:
      'En affisch säger "Spara 30 %". Vilken fråga behöver du ställa för att kunna räkna ut vad du betalar?',
    idea:
      'Att formulera en matematisk fråga är att bestämma vad som ska beräknas och vilka uppgifter som krävs.',
    pitfall: {
      myth: 'Att procenttalet räcker för att räkna ut priset.',
      correction:
        'Du behöver också veta vad varan kostade före rabatten. Frågan "30 % av vad?" avgör om uppgiften går att lösa.',
    },
  },
  'g7:Reella tal': {
    open:
      'Finns det ett tal mellan 0 och 1? Och mellan 1 och 2? Hur många tal finns det egentligen på tallinjen?',
    idea:
      'De reella talen omfattar naturliga tal, hela tal, rationella tal och irrationella tal som roten ur 2.',
    pitfall: {
      myth: 'Att det bara finns hela tal och bråk på tallinjen.',
      correction:
        'Tal som roten ur 2 och pi går inte att skriva som ett exakt bråk, men de har en bestämd plats på tallinjen. Tillsammans med de rationella talen bildar de de reella talen.',
    },
  },
  'g7:Talsystemets utveckling': {
    open:
      'Romerska siffror har inget tecken för noll. Varför behövdes noll när positionssystemet växte fram?',
    idea:
      'Talsystemen har utvecklats från att räkna naturliga tal till att beskriva bråk, negativa tal och reella tal.',
    pitfall: {
      myth: 'Att noll är en sen och onödig uppfinning.',
      correction:
        'Utan noll blir positionssystemet tvetydigt: 105 och 15 skulle skrivas nästan likadant. Noll håller platsen och gör att samma siffra kan betyda olika mycket.',
    },
  },
  'g7:Geometriska konstruktioner': {
    open:
      'Du har bara linjal och passare. Hur kan du rita en liksidig triangel utan att mäta sidorna?',
    idea:
      'En geometrisk konstruktion bygger en figur med hjälp av cirklar och linjer, där varje steg går att motivera.',
    pitfall: {
      myth: 'Att en konstruktion är samma sak som en frihandsteckning som ser rätt ut.',
      correction:
        'I en konstruktion får varje punkt och linje bestämmas av cirklar och räta linjer. Att ögat tycker att figuren ser liksidig ut räcker inte som bevis.',
    },
  },
  'g8:Räkneregler och potenslagar': {
    open:
      'Är 2³ · 2⁴ samma sak som 2⁷? Och vad händer med exponenterna när du dividerar två potenser med samma bas?',
    idea:
      'Potenslagarna är räkneregler som gör att du kan multiplicera och dividera potenser utan att räkna ut varje potens.',
    pitfall: {
      myth: 'Att 2³ · 2⁴ blir 4⁷, för att man "multiplicerar" baserna.',
      correction:
        'Basen behålls och exponenterna adderas: 2³ · 2⁴ = 2^(3+4) = 2⁷ = 128. Vid division subtraheras exponenterna.',
    },
  },
  'g8:Talföljder och generella mönster': {
    open:
      'Talföljden 3, 7, 11, 15 … fortsätter. Hur kan du beskriva vilket tal som helst i följden utan att räkna upp alla?',
    idea:
      'En talföljd följer ett mönster, och med ett generellt uttryck kan du beräkna vilket tal som helst i följden.',
    pitfall: {
      myth: 'Att det alltid räcker att se skillnaden mellan två tal för att veta mönstret.',
      correction:
        'Mönstret måste gälla hela följden. Här ökar talen med 4 varje steg, så det n:te talet är 4n − 1, vilket ger 3, 7, 11 och 15.',
    },
  },
  'g9:Programmering i textmiljö': {
    open:
      'Ett program fungerar för talet 5 men inte för 50. Vad behöver du ändra för att det ska fungera för alla tal?',
    idea:
      'I en textbaserad miljö skriver du instruktioner i kod, och algoritmen måste testas och förbättras för att fungera för alla indata.',
    pitfall: {
      myth: 'Att ett program som ger rätt svar för ett exempel är färdigt.',
      correction:
        'Ett program måste testas med flera olika indata, till exempel 0, negativa tal och stora tal. Först när alla fall fungerar är algoritmen pålitlig.',
    },
  },
  'g9:Kombinatoriska principer': {
    open:
      'Du ska välja ordförande och sekreterare bland fem elever. Spelar det roll vem som väljs först?',
    idea:
      'Kombinatoriska principer, som multiplikationsprincipen, räknar möjligheter utan att du behöver lista dem.',
    pitfall: {
      myth: 'Att ordningen alltid spelar roll när man väljer.',
      correction:
        'Om uppgiften bara frågar vilka två som valts spelar ordningen ingen roll. Ska den ena vara ordförande och den andra sekreterare blir det 5 · 4 = 20 möjligheter i stället för 10.',
    },
  },
  'g9:Problemlösning och metodvärdering': {
    open:
      'Du löste ett problem med en ekvation, din kamrat med en graf. Båda fick rätt svar. Vilken metod var bäst?',
    idea:
      'Att värdera en metod handlar om att bedöma om den är korrekt, effektiv och rimlig för just detta problem.',
    pitfall: {
      myth: 'Att den metod som ger rätt svar alltid är den bästa.',
      correction:
        'En metod kan ge rätt svar men vara långsam eller svår att kontrollera. Att jämföra noggrannhet, tid och rimlighet är en del av att värdera metoden.',
    },
  },
  'g9:Matematiska frågeställningar': {
    open:
      'En tidning skriver att "brottsligheten ökat med 20 %". Vilka frågor måste du ställa innan du tror på siffran?',
    idea:
      'En matematisk frågeställning preciserar vad som mäts, jämfört med vad och under vilken period.',
    pitfall: {
      myth: 'Att en procentuell förändring säger allt om hur stor förändringen är.',
      correction:
        '20 % av 5 är 1, medan 20 % av 500 är 100. Du måste fråga efter utgångsvärdet och perioden för att förstå vad siffran betyder.',
    },
  },

  'g1:Talsymboler och talsystem': {
    open:
      'På en gammal sten står talet VIII. Du känner igen bokstäverna men inte vad de betyder tillsammans. Hur kan du lista ut vilket tal som menas?',
    idea:
      'Olika kulturer har hittat olika tecken för att skriva tal, och tecknens värde beror på vilket system de hör till. Våra symboler för tal är siffrorna 0–9, och samma siffra får olika värde beroende på var i talet den står.',
    pitfall: {
      myth: 'Att romerska siffror betyder samma sak som våra siffror, bara med andra tecken.',
      correction:
        'I romerska siffror adderas tecknen i en viss ordning, medan våra siffror får sitt värde av sin plats. VIII är 5 + 1 + 1 + 1 = 8, inte 111.',
    },
  },
  'g2:Dubbelt och hälften': {
    open:
      'Du har 8 kulor och din vän har dubbelt så många. Sedan delar du dina kulor i två lika högar. Vilka två räknesätt har du använt?',
    idea:
      'Dubbelt och hälften är samma samband åt två håll: det ena talet är två gånger det andra.',
    pitfall: {
      myth: 'Att dubbelt betyder att lägga till två.',
      correction:
        'Dubbelt betyder två gånger så mycket: 8 · 2 = 16. Att lägga till två ger 8 + 2 = 10, vilket är något helt annat.',
    },
  },
  'g4:Talsystem genom historien': {
    open:
      'En handlare i Rom skrev priset XLV, medan en handlare i Bagdad skrev 45. Båda menade samma sak. Varför blev det ena sättet lättare att räkna med?',
    idea:
      'Ett talsystem är ett avtalat sätt att bygga tal av tecken, och positionssystemet gör att samma räkneregler fungerar för alla tal.',
    pitfall: {
      myth: 'Att äldre talsystem var felaktiga eftersom de inte liknar vårt.',
      correction:
        'De var användbara för sin tid, men saknade ofta ett tecken för noll och gav tecknen värde efter ordning i stället för plats.',
    },
  },
  'g4:Programmering och algoritmer': {
    open:
      'Du ska beskriva för en robot hur den går från dörren till katedern. Första försöket slutar med att roboten går in i en bänk. Vad saknades i instruktionen?',
    idea:
      'En algoritm är en följd av entydiga steg som löser en uppgift, och datorn gör exakt det som står – inte det du tänkte.',
    pitfall: {
      myth: 'Att datorn förstår vad man menar även om instruktionen är otydlig.',
      correction:
        'Datorn följer instruktionerna bokstavligt. Varje steg måste vara entydigt och komma i rätt ordning.',
    },
  },
  'g4:Koordinatsystem och grafer': {
    open:
      'Du ska visa en kompis var skatten ligger på en karta. Du säger "tre steg åt höger och två upp" – hur kan samma sak skrivas med två tal?',
    idea:
      'Ett koordinatsystem ger varje punkt två tal, och en graf visar hur två storheter hänger ihop.',
    pitfall: {
      myth: 'Att punkten (3, 2) och punkten (2, 3) är samma punkt.',
      correction:
        'Ordningen spelar roll: (3, 2) ligger tre steg åt höger och två upp, medan (2, 3) ligger två åt höger och tre upp.',
    },
  },
  'g4:Kombinatorik': {
    open:
      'Du har tre tröjor och två par byxor. Hur många olika klädkombinationer kan du göra, och hur vet du att du inte missat någon?',
    idea:
      'Kombinatorik handlar om att räkna möjligheter systematiskt i stället för att gissa.',
    pitfall: {
      myth: 'Att man måste prova alla kombinationer för att vara säker.',
      correction:
        'Om du väljer en av tre tröjor och en av två byxor blir det 3 · 2 = 6 kombinationer, och multiplikationen täcker alla.',
    },
  },
  'g8:Potenser och grundpotensform': {
    open:
      'En dator lagrar 1 000 000 000 byte. Hur kan du skriva det utan att räkna nollorna varje gång?',
    idea:
      'En potens är en kort skrift för upprepad multiplikation, och grundpotensform skriver ett tal som ett tal mellan 1 och 10 gånger en tiopotens.',
    pitfall: {
      myth: 'Att 10^3 betyder 10 · 3.',
      correction:
        '10^3 betyder 10 · 10 · 10 = 1 000. Exponenten anger hur många gånger basen multipliceras med sig själv.',
    },
  },
  'g9:Andragradsekvationer': {
    open:
      'En boll kastas upp och höjden kan beskrivas med en ekvation där t² ingår. Ekvationen har två lösningar – vad betyder de för bollen?',
    idea:
      'En andragradsekvation innehåller en kvadratisk term, och den kan ha två, en eller ingen reell lösning.',
    pitfall: {
      myth: 'Att en andragradsekvation alltid har exakt en lösning.',
      correction:
        'Ofta finns två lösningar: x² = 9 ger både x = 3 och x = −3, eftersom båda ger 9 när de kvadreras.',
    },
  },
  'g9:Kongruens': {
    open:
      'Två trianglar ser lika stora ut men ligger olika på papperet. Hur kan du avgöra om de är exakt lika utan att flytta dem?',
    idea:
      'Kongruenta figurer har samma form och samma storlek – de kan bara flyttas, vridas eller speglas.',
    pitfall: {
      myth: 'Att likformiga figurer alltid är kongruenta.',
      correction:
        'Likformiga figurer har samma form men kan vara olika stora. Kongruens kräver dessutom att alla sidor och vinklar är lika stora.',
    },
  },
  'g9:Härledda enheter': {
    open:
      'Du kör 12 mil på 1,5 timmar. Hur fort går det, och vilken enhet ska svaret ha?',
    idea:
      'En härledd enhet byggs av grundenheter, som km/h av längd och tid, och den visar vilken storhet som mäts.',
    pitfall: {
      myth: 'Att km/h och m/s är samma sak eftersom båda mäter hastighet.',
      correction:
        'De mäter samma storhet men i olika enheter: 36 km/h är 10 m/s, eftersom 36 000 m ÷ 3 600 s = 10 m/s.',
    },
  },

  'g1:Taluppfattning 0–20': {
    open:
      'Du har tolv kastanjer framför dig och ska lägga dem i två högar som är lika stora. Hur många blir det i varje hög, och hur vet du att inga är kvar?',
    idea:
      'Tal upp till 20 blir lättare att förstå när du ser dem som mängder som kan delas och sättas ihop på flera sätt. Talen 0, 1, 2, 3 och så vidare kallas naturliga tal, och du använder dem när du räknar föremål i elevnära situationer som leken, köket och kiosken.',
    pitfall: {
      myth: 'Att man måste räkna från ett varje gång man ska veta hur många det är.',
      correction:
        'Du kan börja i vilket tal som helst och räkna vidare, och du kan känna igen ett antal utan att räkna om det.',
    },
  },
  'g1:Addition och subtraktion': {
    open:
      'Du har fem karameller och får tre till. Sedan äter du två. Hur många har du kvar, och vilken ordning kan du räkna i?',
    idea:
      'Addition och subtraktion beskriver samma situation från två håll: det som läggs till och det som tas bort. Mycket av detta räknar du i huvudet, och huvudräkning tränas genom att du förklarar vilken strategi du valde.',
    pitfall: {
      myth: 'Att 3 + 4 och 4 + 3 måste räknas som två helt olika uppgifter.',
      correction:
        'Ordningen spelar ingen roll när du adderar, men den spelar stor roll när du subtraherar: 7 − 3 är inte samma sak som 3 − 7.',
    },
  },
  'g1:Geometriska former': {
    open:
      'Titta på fönstret, tallriken och trafikskylten i klassrummet. Vilka former hittar du, och vad skiljer dem åt?',
    idea:
      'Former beskrivs med sidor, hörn och kanter, och samma form kan se olika stor ut utan att byta namn.',
    pitfall: {
      myth: 'Att en kvadrat och en rektangel är samma form.',
      correction:
        'En kvadrat har fyra lika långa sidor och fyra räta hörn. En rektangel har också räta hörn, men sidorna behöver inte vara lika långa.',
    },
  },
  'g1:Mönster och sortering': {
    open:
      'Du lägger pärlor i ordningen röd, blå, röd, blå. Vilken färg kommer på plats nio, och hur vet du det utan att lägga ut alla pärlor?',
    idea:
      'Ett mönster är en regel som upprepas, och när du hittar regeln kan du förutsäga det som kommer.',
    pitfall: {
      myth: 'Att ett mönster måste upprepas exakt likadant hela tiden.',
      correction:
        'Mönster kan växa eller ändra sig steg för steg, till exempel 1, 2, 4, 8. Det viktiga är att det finns en regel som förklarar nästa steg.',
    },
  },
  'g1:Tid och klockan': {
    open:
      'Du slutar klockan 13 och ska vara hemma en halvtimme senare. Vad visar klockan då, och hur ser du det på urtavlan?',
    idea:
      'Klockan visar tid som en cirkel där visarna rör sig i en bestämd ordning, och en halvtimme delar timmen i två lika stora delar.',
    pitfall: {
      myth: 'Att den långa visaren visar timmen.',
      correction:
        'Den korta visaren visar timmen och den långa visar minuterna. När den långa visaren står på 6 är det en halvtimme.',
    },
  },
  'g1:Pengar och enkla tabeller': {
    open:
      'Du har en tia och ska köpa en frukt för tre kronor. Hur mycket får du tillbaka, och hur kan en tabell visa det?',
    idea:
      'Pengar och tabeller hjälper dig att hålla ordning på vad något kostar och hur mycket som blir kvar.',
    pitfall: {
      myth: 'Att en tabell och ett diagram alltid visar samma sak.',
      correction:
        'En tabell listar värden i rader och kolumner, medan ett diagram visar dem som staplar eller bilder. Innehållet kan vara detsamma, men du läser dem på olika sätt.',
    },
  },
  'g2:Taluppfattning 0–100': {
    open:
      'Du ska fylla en burk med 100 kulor och har redan lagt i 7 tiotal. Hur många kulor saknas, och hur många ental är det?',
    idea:
      'Tal mellan 0 och 100 är uppbyggda av tiotal och ental, och den uppdelningen gör det möjligt att räkna i större steg.',
    pitfall: {
      myth: 'Att 5 tiotal och 12 ental skrivs som 512.',
      correction:
        'Tolv ental är ett tiotal och två ental, så 5 tiotal + 12 ental = 62. Du måste växla innan du skriver talet.',
    },
  },
  'g2:Addition och subtraktion med tiotal': {
    open:
      'Du ska räkna 30 + 40 och sedan 80 − 50. Hur kan tiokamraterna hjälpa dig att göra det utan att räkna ett i taget?',
    idea:
      'Hela tiotal kan adderas och subtraheras som enheter, och tiokamrater gör överslag snabba.',
    pitfall: {
      myth: 'Att 30 + 40 alltid blir 7.',
      correction:
        '30 + 40 är 3 tiotal + 4 tiotal = 7 tiotal, alltså 70. Du räknar tiotalen och behåller nollan.',
    },
  },
  'g2:Multiplikation som upprepad addition': {
    open:
      'Fyra barn får tre klistermärken var. Hur många klistermärken behövs, och hur kan du räkna utan att lägga ihop dem ett i taget?',
    idea:
      'Multiplikation är ett kortare sätt att skriva upprepad addition, och faktorerna berättar hur många grupper du har och hur stora de är.',
    pitfall: {
      myth: 'Att 3 · 4 och 4 · 3 betyder helt olika saker.',
      correction:
        'Produkten blir densamma, 12, men bilden kan se olika ut: tre grupper med fyra eller fyra grupper med tre.',
    },
  },
  'g2:Geometri och mätning': {
    open:
      'Du mäter din penna med en linjal och får 14 cm. Hur kan du kontrollera måttet utan att mäta om?',
    idea:
      'Längd mäts genom att jämföra med en enhet, och en linjal gör jämförelsen exakt. Du mäter med en måttenhet som centimeter, och bland tredimensionella föremål beskriver du klot, kon och cylinder med ord som yta, kant och hörn.',
    pitfall: {
      myth: 'Att man börjar mäta vid linjalens kant.',
      correction:
        'Du mäter från nollmarkeringen. Om du börjar vid kanten blir måttet fel, eftersom kanten inte är noll.',
    },
  },
  'g2:Symmetri och mönster': {
    open:
      'Du viker ett papper och klipper ut en figur. Varför blir figuren likadan på båda sidor om vecket?',
    idea:
      'Symmetri betyder att en halva är en spegelbild av den andra, och symmetrilinjen är den linje som spegelbilden viks kring.',
    pitfall: {
      myth: 'Att alla figurer har en symmetrilinje.',
      correction:
        'Många figurer har ingen symmetrilinje alls, och några har flera. En kvadrat har fyra och en cirkel har oändligt många.',
    },
  },
  'g2:Klockan och kalendern': {
    open:
      'Du fyller år i mars och undrar hur många månader det är kvar till sommarlovet i juni. Hur hjälper kalendern dig att hålla ordning?',
    idea:
      'Tid delas in i minuter, timmar, dygn, veckor, månader och år, och kalendern håller ordning på ordningen.',
    pitfall: {
      myth: 'Att alla månader har 30 dagar.',
      correction:
        'Månaderna har olika många dagar, och februari växlar mellan 28 och 29 dagar beroende på om det är skottår.',
    },
  },
  'g3:Taluppfattning 0–1000': {
    open:
      'Du har 4 hundratal, 3 tiotal och 7 ental. Vilket tal beskriver det, och vad händer om du byter plats på siffrorna?',
    idea:
      'I positionssystemet bestämmer siffrans plats värdet, och växling mellan hundratal, tiotal och ental gör stora tal hanterbara.',
    pitfall: {
      myth: 'Att 307 och 370 är nästan samma tal.',
      correction:
        'Skillnaden är 63. Nollan på tiotalens plats betyder att det inte finns några tiotal, medan 7 på tiotalens plats betyder 70.',
    },
  },
  'g3:Addition och subtraktion med uppställning': {
    open:
      'Du ska räkna 68 + 57. Hur kan en uppställning hjälpa dig att hålla reda på tiotal och ental när summan blir större än 9?',
    idea:
      'Uppställning fungerar för att talsorterna räknas var för sig, och växling flyttar tio ental till ett tiotal.',
    pitfall: {
      myth: 'Att man alltid ska börja med tiotalen när man ställer upp.',
      correction:
        'Du börjar med entalen, eftersom en växling där påverkar tiotalen. Ordningen är en del av metoden, inte en slump.',
    },
  },
  'g3:Multiplikation och division': {
    open:
      'Du har 24 kakor som ska delas lika mellan 6 personer. Hur många får varje, och vilken multiplikation kontrollerar svaret?',
    idea:
      'Division och multiplikation är omvända operationer: 24 / 6 = 4 just därför att 6 · 4 = 24.',
    pitfall: {
      myth: 'Att division och multiplikation är helt olika räknesätt.',
      correction:
        'De hör ihop. Varje division kan prövas med en multiplikation: 24 / 6 = 4 kontrolleras med 6 · 4 = 24.',
    },
  },
  'g3:Bråk som delar av helhet': {
    open:
      'Du och två kompisar delar en pizza lika. Hur stor del får var och en, och varför måste bitarna vara lika stora?',
    idea:
      'Ett bråk beskriver hur många lika stora delar av en helhet du har, och nämnaren bestämmer hur stora delarna är. Att skriva en del i bråkform, som 1/4 eller 3/4, visar hur många lika stora delar du menar.',
    pitfall: {
      myth: 'Att 1/3 är mindre än 1/4 eftersom 3 är mindre än 4.',
      correction:
        'Ju fler delar helheten delas i, desto mindre blir varje del. Därför är 1/3 större än 1/4.',
    },
  },
  'g3:Omkrets och area': {
    open:
      'Du ska sätta staket runt en trädgård och lägga grus på gräsmattan. Vilket mått behöver du till staketet, och vilket till gruset?',
    idea:
      'Omkrets mäter längden runt en figur, medan area mäter hur stor yta figuren täcker – två olika frågor om samma form.',
    pitfall: {
      myth: 'Att större omkrets alltid ger större area.',
      correction:
        'En långsmal rektangel kan ha större omkrets men mindre area än en nästan kvadratisk. Måtten svarar på olika frågor.',
    },
  },
  'g3:Statistik och tabeller': {
    open:
      'Du frågar klassen vilken frukt de gillar bäst och får 20 svar. Hur gör du för att svaren ska gå att jämföra snabbt?',
    idea:
      'Statistik börjar med insamling och blir begriplig först när svaren sorteras i en tabell eller ett diagram.',
    pitfall: {
      myth: 'Att en stapel som är dubbelt så hög betyder dubbelt så många svar, även om axeln inte börjar på noll.',
      correction:
        'Om axeln är avklippt blir jämförelsen missvisande. Kontrollera alltid var skalan börjar.',
    },
  },
  'g4:Positionssystemet': {
    open:
      'Siffran 5 kan betyda 5, 50 eller 500. Vad är det som avgör vilket värde den har i talet 3 504?',
    idea:
      'Platsvärdet gör att samma siffra kan betyda olika mycket, och decimaltecknet markerar var hela tal slutar.',
    pitfall: {
      myth: 'Att decimaltecknet bara är ett skiljetecken utan betydelse.',
      correction:
        'Decimaltecknet avgör värdet: 3,5 är tre och en halv, medan 35 är trettiofem. Tecknet flyttar siffrorna till tiondelar.',
    },
  },
  'g4:De fyra räknesätten': {
    open:
      'Du ska köpa 3 förpackningar för 24 kronor styck och betala med 100 kronor. Vilka räknesätt behöver du, och i vilken ordning?',
    idea:
      'De fyra räknesätten beskriver olika slags förändringar, och att välja rätt räknesätt är en del av att förstå uppgiften. En del beräkningar gör du som huvudräkning, medan andra kräver uppställning eller miniräknare.',
    pitfall: {
      myth: 'Att man alltid räknar från vänster till höger.',
      correction:
        'Multiplikation och division räknas före addition och subtraktion om det inte finns parenteser. Ordningen ändrar resultatet.',
    },
  },
  'g4:Bråk och decimaltal': {
    open:
      'Du har ätit 0,75 av en chokladkaka. Hur mycket är det som bråk, och hur många rutor av 20 är kvar?',
    idea:
      'Bråk och decimaltal är två sätt att skriva samma del av en helhet, och tiondelar är bron mellan dem. Båda skriver rationella tal, och decimalform är det skrivsätt som använder tiondelar, hundradelar och tusendelar.',
    pitfall: {
      myth: 'Att 0,5 och 1/5 är samma sak.',
      correction:
        '0,5 är en halv, alltså 1/2. 1/5 är en femtedel, som är 0,2.',
    },
  },
  'g4:Vinklar och former': {
    open:
      'Du ska lägga ett golv och kontrollera att ett hörn verkligen är rätvinkligt. Hur kan en gradskiva avgöra det?',
    idea:
      'Vinklar mäts i grader och beskriver hur mycket två strålar vrider sig från varandra, och formernas egenskaper bygger på vinklarna.',
    pitfall: {
      myth: 'Att en triangel alltid har en rät vinkel.',
      correction:
        'En triangel kan ha tre spetsiga vinklar, en rät eller en trubbig. Det är bara den rätvinkliga triangeln som har en vinkel på 90 grader.',
    },
  },
  'g4:Mätning och enheter': {
    open:
      'Ett recept säger 2,5 dl mjölk men du har bara ett mått i milliliter. Hur mycket ska du hälla upp?',
    idea:
      'Enheter är överenskomna storlekar, och att byta enhet är att skriva samma mängd på ett annat sätt. När du går från meter till centimeter gör du ett enhetsbyte, och värdet är detsamma även om talet ändras.',
    pitfall: {
      myth: 'Att 1 kg och 1 liter alltid beskriver samma mängd, oavsett ämne.',
      correction:
        'Kilogram mäter massa och liter mäter volym. En liter honung väger mer än en liter vatten eftersom ämnena har olika densitet.',
    },
  },
  'g4:Tabeller och diagram': {
    open:
      'Två klasser jämför sina resultat i ett linjediagram. Den ena linjen ser brantare ut – betyder det automatiskt en större förbättring?',
    idea:
      'Ett diagram är en bild av data, och skalan avgör hur stor en förändring ser ut att vara.',
    pitfall: {
      myth: 'Att den brantaste linjen alltid visar den största förändringen.',
      correction:
        'Brantheten beror på skalorna på axlarna. Läs av värdena innan du jämför.',
    },
  },
  'g5:Stora tal och avrundning': {
    open:
      'Sveriges befolkning är ungefär 10 500 000. Varför är det ofta bättre att säga 10,5 miljoner än att räkna upp varje person?',
    idea:
      'Avrundning ersätter ett exakt tal med ett tal som är lättare att använda, och noggrannheten ska passa frågan.',
    pitfall: {
      myth: 'Att avrundning alltid ska göras till heltal.',
      correction:
        'Du väljer noggrannhet efter sammanhanget. I ett överslag kan miljoner räcka, medan en mätning kan behöva tiondelar.',
    },
  },
  'g5:Bråk, decimal och procent': {
    open:
      'En affisch säger 25 % rabatt. Hur mycket är det i bråk och decimal, och vad betalar du för en vara som kostar 400 kronor?',
    idea:
      'Procent, bråk och decimaltal är tre skrivsätt för samma förhållande, och växlingen gör beräkningar enklare.',
    pitfall: {
      myth: 'Att procent alltid handlar om 100 kronor.',
      correction:
        'Procent betyder hundradelar av något. 25 % av 400 kronor är 100 kronor, men 25 % av 80 kronor är 20 kronor.',
    },
  },
  'g5:Skala och ritning': {
    open:
      'En karta är ritad i skala 1:50 000. Hur långt är det i verkligheten mellan två platser som ligger 4 cm från varandra på kartan?',
    idea:
      'Skala är ett förhållande mellan bild och verklighet, och samma skala gäller alla mått i ritningen.',
    pitfall: {
      myth: 'Att en stor ritning alltid betyder ett stort föremål.',
      correction:
        'Skalan avgör förhållandet. En liten ritning i skala 1:1 kan visa ett litet föremål, och en förstoring visar något som är mindre än bilden.',
    },
  },
  'g5:Area och volym': {
    open:
      'Du ska fylla en låda med sand och klä dess botten med papper. Vilket mått behöver du till pappret, och vilket till sanden?',
    idea:
      'Area mäter yta i två dimensioner och volym mäter rum i tre, och enheterna visar skillnaden.',
    pitfall: {
      myth: 'Att area och volym mäts i samma enheter.',
      correction:
        'Area mäts i kvadratenheter som cm² och volym i kubikenheter som cm³. De beskriver olika saker.',
    },
  },
  'g5:Sannolikhet och statistik': {
    open:
      'Du kastar en tärning tio gånger och får sex fem gånger. Betyder det att tärningen är orättvis?',
    idea:
      'Sannolikhet beskriver chansen i det långa loppet, medan ett enskilt utfall kan avvika kraftigt.',
    pitfall: {
      myth: 'Att fem sexor på tio kast bevisar att tärningen är laddad.',
      correction:
        'Tio kast är ett litet underlag. Slumpen kan ge sådana serier, och en slutsats kräver fler kast.',
    },
  },
  'g6:Negativa tal': {
    open:
      'Det är 3 grader ute och temperaturen sjunker 7 grader under natten. Vad visar termometern på morgonen, och var ligger talet på tallinjen?',
    idea:
      'Negativa tal ligger till vänster om noll på tallinjen och beskriver värden under en utgångspunkt.',
    pitfall: {
      myth: 'Att −5 är större än −2 eftersom 5 är större än 2.',
      correction:
        'På tallinjen ligger −5 längre till vänster och är därför mindre än −2. Minustecknet vänder ordningen.',
    },
  },
  'g6:Procent och förändring': {
    open:
      'En jacka kostar 800 kronor och sänks med 20 %. Sedan höjs priset med 20 % igen. Är jackan tillbaka på 800 kronor?',
    idea:
      'Procentuell förändring räknas på det aktuella värdet, och därför tar en höjning och en sänkning med samma procent inte alltid ut varandra.',
    pitfall: {
      myth: 'Att en sänkning med 20 % följd av en höjning med 20 % ger samma pris.',
      correction:
        'Sänkningen räknas på 800 och höjningen på 640. Priset blir 768 kronor, alltså 32 kronor lägre.',
    },
  },
  'g6:Geometri: area och omkrets': {
    open:
      'En L-formad balkong ska få nytt golv. Hur kan du dela figuren så att arean går att räkna?',
    idea:
      'Sammansatta figurer kan delas i enkla rektanglar, och arean blir summan av delarna medan omkretsen följer ytterkanten. En geometrisk konstruktion med passare och linjal visar varför en figur får de egenskaper den har.',
    pitfall: {
      myth: 'Att omkretsen av en sammansatt figur är summan av delarnas omkretsar.',
      correction:
        'Delarnas gemensamma kanter ligger inuti figuren och räknas inte. Mät bara längs ytterkanten.',
    },
  },
  'g6:Volym': {
    open:
      'Ett akvarium är 60 cm långt, 30 cm brett och 40 cm högt. Hur många liter vatten ryms, och varför blir svaret inte 60 · 30 · 40 liter?',
    idea:
      'Volym beräknas som längd gånger bredd gånger höjd, och enheten måste bytas från cm³ till liter.',
    pitfall: {
      myth: 'Att 1 cm³ är samma sak som 1 liter.',
      correction:
        '1 liter är 1 000 cm³. Akvariet rymmer 72 000 cm³, alltså 72 liter.',
    },
  },
  'g6:Algebra: mönster och uttryck': {
    open:
      'Du bygger figurer av tändstickor: figur 1 har 4 stickor, figur 2 har 7 och figur 3 har 10. Hur många behövs till figur 10?',
    idea:
      'Ett uttryck med variabel beskriver en regel för alla figurer på en gång, inte bara nästa steg. När två uttryck sätts lika bildas en ekvation, och en talföljd är en följd av tal där du kan beskriva steget mellan talen.',
    pitfall: {
      myth: 'Att en variabel alltid är ett okänt tal man ska lösa ut.',
      correction:
        'En variabel kan vara vilket värde som helst i ett uttryck, till exempel antalet figurer. Den blir ett okänt tal först i en ekvation.',
    },
  },
  'g6:Statistik och medelvärde': {
    open:
      'Fem elever har läst 2, 3, 3, 4 och 18 böcker. Vilket lägesmått beskriver gruppen bäst, och varför skiljer sig medelvärdet så mycket?',
    idea:
      'Medelvärde, median och typvärde svarar på olika frågor, och extrema värden påverkar medelvärdet mest.',
    pitfall: {
      myth: 'Att medelvärdet alltid är det typiska värdet.',
      correction:
        'Ett enda extremvärde kan dra upp medelvärdet. Medianen ligger i mitten och påverkas inte lika lätt.',
    },
  },
  'g7:Räkna med negativa tal': {
    open:
      'Du har −120 kronor på kontot och sätter in 200. Sedan dras 90. Hur ser saldot ut, och hur kan tallinjen visa mellanleden?',
    idea:
      'Räkning med negativa tal följer tallinjens riktning, och teckenreglerna beskriver vad som händer när riktningar kombineras.',
    pitfall: {
      myth: 'Att två minustecken alltid ger plus, oavsett vilket räknesätt du använder.',
      correction:
        'Regeln gäller vid subtraktion och multiplikation av negativa tal, men −5 + (−3) är −8. Tecknet beror på operationen, inte bara på antalet minustecken.',
    },
  },
  'g7:Bråk och decimaltal': {
    open:
      'Du ska jämföra 3/4 och 0,7 utan miniräknare. Hur kan du avgöra vilket som är störst?',
    idea:
      'Bråk och decimaltal kan jämföras när de skrivs i samma form, och förkortning eller förlängning ändrar inte värdet. Ofta räcker ett överslag i huvudet, och huvudräkning kan avgöra vilket tal som är störst.',
    pitfall: {
      myth: 'Att ett bråk med större nämnare alltid är större.',
      correction:
        '3/4 är 0,75 och 7/10 är 0,7. Nämnaren säger hur många delar helheten delats i, inte hur stor andelen är.',
    },
  },
  'g7:Algebraiska uttryck': {
    open:
      'Du hyr en cykel för 50 kronor plus 20 kronor per timme. Hur skriver du kostnaden för vilket antal timmar som helst?',
    idea:
      'Ett algebraiskt uttryck samlar en regel i en form som går att räkna med för alla värden.',
    pitfall: {
      myth: 'Att 3x betyder 3 + x.',
      correction:
        '3x betyder 3 gånger x. Om x = 4 är 3x = 12, inte 7.',
    },
  },
  'g7:Ekvationer': {
    open:
      'Du tänker på ett tal, multiplicerar det med 4 och lägger till 7. Resultatet är 35. Vilket var talet, och hur kan du arbeta baklänges?',
    idea:
      'Att lösa en ekvation är att hitta det värde som gör likheten sann, och balansmetoden bevarar likheten genom att göra samma sak på båda sidor. Ett likhetstecken betyder att båda sidorna har samma värde, och därför måste varje operation göras på båda sidor.',
    pitfall: {
      myth: 'Att man bara behöver ändra ena sidan när man löser en ekvation.',
      correction:
        'Likheten håller bara om du gör samma operation på båda sidor. Annars jämför du två olika värden.',
    },
  },
  'g7:Proportionella samband och procent': {
    open:
      'Tre meter tyg kostar 240 kronor. Vad kostar 5 meter, och vad händer med priset om du i stället får 20 % rabatt?',
    idea:
      'Proportionalitet betyder att förhållandet är konstant, och förändringsfaktorn gör procentberäkningar till en enda multiplikation.',
    pitfall: {
      myth: 'Att man kan addera procent rakt av, så att 20 % + 30 % alltid ger 50 % av ursprungsvärdet.',
      correction:
        'Procenten räknas på olika baser när de kommer efter varandra. 20 % följt av 30 % ger 56 % ökning, inte 50 %.',
    },
  },
  'g7:Vinklar och likformighet': {
    open:
      'Du vill mäta höjden på ett träd med hjälp av dess skugga. Hur kan likformiga trianglar ge svaret utan att du klättrar?',
    idea:
      'Likformiga figurer har samma form men olika storlek, och förhållandet mellan sidorna är detsamma.',
    pitfall: {
      myth: 'Att likformiga figurer måste vara lika stora.',
      correction:
        'Likformighet handlar om form och vinklar, inte storlek. En liten och en stor triangel kan vara likformiga.',
    },
  },
  'g8:Algebra: förenkling och ekvationer': {
    open:
      'Du har uttrycket 5x + 3 − 2x + 8 och ska visa att det är samma sak som 3x + 11. Vilka steg är tillåtna?',
    idea:
      'Förenkling bygger på att lika termer kan slås ihop, och prövning visar att den förenklade formen ger samma värde.',
    pitfall: {
      myth: 'Att 5x + 3 kan förenklas till 8x.',
      correction:
        '5x och 3 är inte lika termer. Bara termer med samma variabel kan slås ihop, så uttrycket står kvar som 5x + 3.',
    },
  },
  'g8:Funktioner och grafer': {
    open:
      'En taxi kostar 50 kronor i startavgift och 15 kronor per kilometer. Hur ser grafen ut, och vad betyder skärningspunkten med y-axeln?',
    idea:
      'En funktion beskriver hur ett värde beror av ett annat, och grafen gör sambandet synligt som en linje.',
    pitfall: {
      myth: 'Att en graf alltid måste gå genom origo.',
      correction:
        'Om det finns en startkostnad skär linjen y-axeln ovanför noll. Skärningspunkten visar värdet när x = 0.',
    },
  },
  'g8:Procent och förändring': {
    open:
      'Lönen höjs från 25 000 till 27 000 kronor. Hur många procent är höjningen, och hur många procentenheter skiljer sig två räntor på 3 % och 5 %?',
    idea:
      'Procentuell förändring jämför med utgångsvärdet, medan procentenheter jämför två procentsatser direkt.',
    pitfall: {
      myth: 'Att en höjning från 3 % till 5 % är en höjning med 2 %.',
      correction:
        'Det är 2 procentenheter, men en ökning med cirka 67 % eftersom 2/3 ≈ 0,67.',
    },
  },
  'g8:Pythagoras sats': {
    open:
      'En stege lutar mot en vägg. Stegen är 5 meter och står 3 meter från väggen. Hur högt når den, och varför fungerar satsen bara i rätvinkliga trianglar?',
    idea:
      'Pythagoras sats säger att kvadraten på hypotenusan är summan av kvadraterna på kateterna, och den bygger på att vinkeln är rät.',
    pitfall: {
      myth: 'Att man alltid kan använda a² + b² = c² så snart man känner två sidor.',
      correction:
        'Satsen kräver en rät vinkel, och c måste vara hypotenusan. I en annan triangel behövs andra metoder.',
    },
  },
  'g8:Statistik och sannolikhet': {
    open:
      'Du drar en kula ur en påse med 3 röda och 5 blå. Hur stor är chansen att få röd, och hur ändras den om du inte lägger tillbaka kulan?',
    idea:
      'Sannolikhet är antalet gynnsamma utfall delat med antalet möjliga, och utan återläggning ändras förutsättningarna. Resultat kan sammanställas i ett diagram, till exempel ett stapeldiagram, som gör skillnader synliga.',
    pitfall: {
      myth: 'Att sannolikheten för två oberoende händelser adderas när båda ska inträffa.',
      correction:
        'För att båda ska inträffa multiplicerar du sannolikheterna. Addition används när du vill veta chansen för det ena eller det andra.',
    },
  },
  'g8:Tal i olika former': {
    open:
      'Du ska jämföra 2⁻³, 0,125 och 1/8. Är det samma tal, och hur kan du avgöra det utan räknare?',
    idea:
      'Potenser, bråk och decimaltal kan beskriva samma värde, och negativa exponenter betyder invertering.',
    pitfall: {
      myth: 'Att en negativ exponent ger ett negativt tal.',
      correction:
        '2⁻³ betyder 1/2³ = 1/8 = 0,125. Exponenten beskriver invertering, inte ett minustecken framför värdet.',
    },
  },
  'g9:Algebra och ekvationssystem': {
    open:
      'Två vänner köper olika mycket frukt och betalar olika summor. Hur kan två ekvationer tillsammans avslöja priset per äpple och per päron?',
    idea:
      'Ett ekvationssystem löses genom att kombinera ekvationerna så att en variabel försvinner, och lösningen är den punkt som uppfyller båda.',
    pitfall: {
      myth: 'Att en lösning som stämmer i en av ekvationerna automatiskt löser systemet.',
      correction:
        'Lösningen måste uppfylla båda ekvationerna samtidigt. Pröva alltid i den andra ekvationen också.',
    },
  },
  'g9:Funktioner och linjära modeller': {
    open:
      'Ett abonnemang kostar 99 kronor i månaden plus 2 kronor per samtalsminut. Hur kan en linjär modell förutsäga kostnaden för 200 minuter?',
    idea:
      'En linjär funktion har konstant förändringstakt, och lutningen beskriver hur mycket y ändras när x ökar med 1. Grafen är en rät linje, och räta linjens ekvation y = kx + m visar både lutning och startvärde.',
    pitfall: {
      myth: 'Att lutningen är detsamma som funktionens värde.',
      correction:
        'Lutningen beskriver förändringen per steg, medan värdet är höjden vid en viss punkt. En brant linje kan ligga lågt.',
    },
  },
  'g9:Procent, ränta och lån': {
    open:
      'Du lånar 20 000 kronor till 5 % ränta och amorterar 500 kronor i månaden. Hur förändras skulden och räntekostnaden över tid?',
    idea:
      'Ränta beräknas på den kvarvarande skulden, och amortering minskar skulden så att räntan blir lägre varje period.',
    pitfall: {
      myth: 'Att räntan är en fast summa under hela lånetiden.',
      correction:
        'Räntan räknas på aktuell skuld. När du amorterar minskar skulden och därmed räntekostnaden.',
    },
  },
  'g9:Pythagoras sats och trigonometri': {
    open:
      'Du känner en vinkel på 35 grader och sidan intill den. Hur kan sinus, cosinus och tangens hjälpa dig att beräkna de övriga sidorna?',
    idea:
      'Trigonometriska förhållanden kopplar vinklar till sidförhållanden i rätvinkliga trianglar, och valet av förhållande beror på vilka sidor du känner.',
    pitfall: {
      myth: 'Att sinus, cosinus och tangens ger vinkeln direkt.',
      correction:
        'De ger ett förhållande mellan sidor. Vill du ha vinkeln använder du den inversa funktionen, till exempel sin⁻¹.',
    },
  },
  'g9:Geometri: area, volym och skala': {
    open:
      'En modell av ett hus är byggd i skala 1:50. Hur många gånger större är husets volym än modellens?',
    idea:
      'Vid skalning ändras längder med skalan, areor med skalans kvadrat och volymer med skalans kub.',
    pitfall: {
      myth: 'Att volymen blir 50 gånger större när längden är 50 gånger större.',
      correction:
        'Längdskalan 1:50 ger area 2 500 gånger och volym 125 000 gånger. Varje dimension skalas separat.',
    },
  },
  'g9:Statistik och sannolikhet': {
    open:
      'Två klasser har samma medelvärde på ett prov, men spridningen skiljer sig. Vad kan spridningen berätta som medelvärdet döljer?',
    idea:
      'Lägesmått visar mitten av data medan spridningsmått visar hur utspridda värdena är.',
    pitfall: {
      myth: 'Att två grupper med samma medelvärde är lika.',
      correction:
        'Medelvärdet säger inget om spridningen. Standardavvikelse eller variationsbredd kan visa att grupperna skiljer sig kraftigt.',
    },
  },
  'g9:Matematiska resonemang': {
    open:
      'Någon påstår att summan av tre udda tal alltid är udda. Hur kan du avgöra om påståendet gäller för alla tal, inte bara de du prövat?',
    idea:
      'Ett bevis visar att ett påstående måste gälla, medan ett motexempel räcker för att visa att det är falskt.',
    pitfall: {
      myth: 'Att ett påstående är bevisat när det stämmer i flera exempel.',
      correction:
        'Exempel kan bara stödja ett påstående. Bevis kräver ett resonemang som täcker alla fall, och ett enda motexempel räcker för att fälla det.',
    },
  },
};
