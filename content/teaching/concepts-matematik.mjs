// Begreppsförklaringar för matematik. Varje post förklarar vad begreppet är,
// hur det används och ger ett konkret exempel som lektionerna kan bygga vidare på.

export const matematikConcepts = {
  likhetstecken:
    'Tecknet = som betyder att det är lika mycket på båda sidor. Exempel: 4 + 3 = 7 och 7 = 4 + 3 är båda sanna.',
  lägesord:
    'Ord som beskriver var något finns i förhållande till något annat. Exempel: boken ligger under, på eller bredvid bordet.',
  ovanför:
    'Ett lägesord som betyder högre upp än något annat. Exempel: lampan hänger ovanför bordet.',
  bredvid:
    'Ett lägesord som betyder intill, vid sidan av. Exempel: stolen står bredvid bordet.',
  obekant:
    'Det tal i en ekvation som du inte känner och ska ta reda på. Exempel: i 5 + x = 8 är x det obekanta talet.',
  symbol:
    'Ett tecken som står i stället för något annat, till exempel ett tal. Exempel: x och ? kan båda betyda det obekanta talet i 5 + x = 8.',
  slump:
    'Något som inträffar utan att du kan förutsäga det säkert. Exempel: vilken sida slanten visar vid ett kast är slumpmässigt.',
  frågeställning:
    'En preciserad fråga som går att undersöka och besvara. Exempel: "Hur många böcker lånade klassen i genomsnitt?" är en matematisk frågeställning.',
  strategi:
    'Ett medvetet sätt att angripa ett problem. Exempel: att rita en bild, göra en tabell eller räkna baklänges.',
  'reella tal':
    'Alla tal på tallinjen: naturliga, hela, rationella och irrationella tal. Exempel: 0, −3, 1/2 och roten ur 2 är reella tal.',
  'rationella tal':
    'Tal som kan skrivas som en kvot av två heltal. Exempel: 3/4 och 0,25 är rationella tal, medan roten ur 2 inte är det.',
  konstruktion:
    'Att bygga en geometrisk figur med linjal och passare så att varje steg går att motivera. Exempel: en liksidig triangel konstrueras med två cirklar med samma radie.',
  potenslag:
    'En räkneregel för potenser med samma bas. Exempel: 2³ · 2⁴ = 2^(3+4) = 2⁷ och 2⁵ ÷ 2² = 2³.',
  räkneregel:
    'En regel som säger hur en beräkning får göras. Exempel: a · b = b · a och a(b + c) = ab + ac.',
  talföljd:
    'En ordnad följd av tal som följer ett mönster. Exempel: 3, 7, 11, 15 är en talföljd där varje tal ökar med 4.',
  'generellt uttryck':
    'En formel som beskriver vilket tal som helst i en talföljd. Exempel: aₙ = 4n − 1 ger 3, 7, 11, 15 och så vidare.',
  värdering:
    'Att bedöma hur bra en metod eller ett resultat är. Exempel: att jämföra en ekvationslösning med en graf med avseende på noggrannhet och tid.',
  talsystem:
    'Ett bestämt sätt att skriva tal med tecken och regler. Exempel: vårt talsystem är ett positionssystem med tio siffror där platsen bestämmer värdet.',
  'romerska siffror':
    'Ett talsystem med bokstäverna I, V, X, L, C, D och M. Exempel: XIV = 10 + 4 = 14 och VIII = 5 + 3 = 8.',
  dubbelt:
    'Två gånger så mycket som ett tal. Exempel: dubbelt av 7 är 7 · 2 = 14.',
  hälften:
    'Det tal du får när du delar ett tal i två lika stora delar. Exempel: hälften av 14 är 14 ÷ 2 = 7.',
  'proportionellt samband':
    'Ett samband där den ena storheten ändras lika många gånger som den andra. Exempel: 3 kg ris kostar dubbelt så mycket som 1,5 kg.',
  algoritm:
    'En entydig följd av steg som löser en uppgift. Exempel: för att hitta det största talet jämför du talen två och två tills ett återstår.',
  programmering:
    'Att skriva instruktioner som en dator kan följa. Exempel: i en visuell miljö kan ett program bestå av blocken "gå 2 steg" och "sväng 90 grader".',
  instruktion:
    'Ett steg som beskriver vad som ska göras. Exempel: "lyft pennan" är en instruktion, medan "rita något fint" inte är det.',
  kombinatorik:
    'Läran om att räkna hur många möjligheter som finns. Exempel: tre tröjor och två byxor ger 3 · 2 = 6 kombinationer.',
  'systematiskt räknande':
    'Att räkna möjligheter i en fast ordning så att ingen glöms eller räknas två gånger. Exempel: paren av A, B och C blir AB, AC och BC.',
  möjlighet:
    'Ett av de utfall som kan inträffa i en situation. Exempel: med två mynt finns fyra möjligheter: krona-krona, krona-klave, klave-krona och klave-klave.',
  grundpotensform:
    'Att skriva ett tal som a · 10^n, där 1 ≤ a < 10 och n är ett heltal. Exempel: 4 500 000 = 4,5 · 10^6.',
  prefix:
    'En stavelse före en enhet som anger en tiopotens. Exempel: kilo betyder 10^3, så 1 km = 1 000 m.',
  andragradsekvation:
    'En ekvation där den högsta potensen av det obekanta talet är 2. Exempel: x² = 9 och x² + 2x = 8 är andragradsekvationer.',
  kvadratrot:
    'Det tal som multiplicerat med sig självt ger det givna talet. Exempel: kvadratroten ur 9 är 3, eftersom 3 · 3 = 9.',
  kongruens:
    'Två figurer är kongruenta om de har samma form och samma storlek. Exempel: två trianglar med sidorna 3, 4 och 5 cm är kongruenta även om den ena är vriden.',
  'motsvarande sidor':
    'Sidor som ligger på samma plats i två likformiga eller kongruenta figurer. Exempel: den längsta sidan i den ena triangeln svarar mot den längsta i den andra.',
  'härledd enhet':
    'En enhet som byggs av grundenheter, till exempel km/h av längd och tid. Exempel: 80 km/h anger hur många kilometer som körs på en timme.',
  densitet:
    'Hur mycket massa en viss volym har, oftast i kg/l eller g/cm³. Exempel: 2 kg på 0,5 l ger densiteten 4 kg/l.',
  hastighet:
    'Hur långt något rör sig per tidsenhet. Exempel: 80 km/h betyder 80 km på en timme, vilket är ungefär 22,2 m/s.',
  graf:
    'En bild av hur två storheter hänger ihop, ritad i ett koordinatsystem. Exempel: grafen y = 2x går genom punkterna (0, 0) och (2, 4).',
  additionsmetoden:
    'Att lösa ett ekvationssystem genom att addera ekvationerna så att en variabel försvinner. Exempel: x + y = 7 och x − y = 1 ger 2x = 8, alltså x = 4 och y = 3.',
  amortering:
    'Den del av en lånebetalning som minskar själva skulden, till skillnad från räntan. Exempel: 2 000 kr i amortering per månad minskar ett lån med 24 000 kr på ett år.',
  area:
    'Hur stor yta en figur täcker, mätt i kvadratenheter. Exempel: en rektangel med sidorna 3 cm och 5 cm har arean 15 cm².',
  avrundning:
    'Att ersätta ett tal med ett närmevärde som är enklare att räkna med. Exempel: 4,7 avrundas till 5 och 4,2 till 4 när vi avrundar till heltal.',
  axel:
    'En tallinje i ett diagram som visar vilka värden som mäts. Exempel: i ett stapeldiagram över favoritfrukter visar den vågräta axeln frukterna och den lodräta antalet röster.',
  balansmetod:
    'Att lösa en ekvation genom att göra samma sak på båda sidor så att likheten behålls. Exempel: 2x + 3 = 11 blir 2x = 8 när vi subtraherar 3 på båda sidor.',
  bevis:
    'En logisk kedja av steg som visar att ett påstående måste vara sant, inte bara stämmer i ett exempel. Exempel: att vinkelsumman i en triangel alltid är 180 grader bevisas med en parallell linje.',
  bilddiagram:
    'Ett diagram där bilder eller symboler visar antal. Exempel: tre äpplen på bilden kan betyda att tre elever valde äpple.',
  bråk:
    'Ett tal som beskriver en del av en helhet, skrivet som täljare över nämnare. Exempel: 3/4 betyder tre av fyra lika stora delar.',
  bråkräkning:
    'Att addera, subtrahera, multiplicera och dividera bråk enligt regler som bygger på lika stora delar. Exempel: 1/4 + 2/4 = 3/4 eftersom delarna är lika stora.',
  bråkstreck:
    'Streket mellan täljare och nämnare i ett bråk. Det betyder division: 3/4 är samma sak som 3 delat med 4.',
  centimeter:
    'En längdenhet som är en hundradels meter. Exempel: en linjal är ofta 30 cm lång.',
  cirkel:
    'En sluten kurva där alla punkter ligger lika långt från medelpunkten. Exempel: en tallrik är formad som en cirkel.',
  cosinus:
    'Ett trigonometriskt förhållande mellan närliggande katet och hypotenusa i en rätvinklig triangel. Exempel: om närliggande katet är 4 och hypotenusan 5 är cosinus för vinkeln 4/5 = 0,8.',
  decimaltal:
    'Ett tal som skrivs med decimaltecken och beskriver delar av en helhet. Exempel: 2,5 är två hela och en halv.',
  decimaltecken:
    'Tecknet som skiljer hela tal från decimaler, i svenska skrivs det som komma. Exempel: i 3,75 är 3 hela och 75 hundradelar.',
  del:
    'En bit av en helhet. Exempel: om en pizza delas i 8 lika stora bitar är varje bit 1/8 av pizzan.',
  diagram:
    'En bild som visar data med staplar, linjer eller cirklar. Exempel: ett stapeldiagram visar hur många elever som valde varje frukt.',
  division:
    'Att dela upp ett tal i lika stora delar eller ta reda på hur många gånger ett tal ryms i ett annat. Exempel: 12 ÷ 3 = 4 eftersom 3 · 4 = 12.',
  ekvation:
    'Ett påstående att två uttryck är lika stora, ofta med en obekant variabel. Exempel: x + 5 = 12 har lösningen x = 7.',
  ekvationssystem:
    'Flera ekvationer som ska gälla samtidigt. Exempel: x + y = 10 och x − y = 2 har lösningen x = 6 och y = 4.',
  enhet:
    'Den storhet ett tal mäts i, till exempel meter, kilogram eller liter. Exempel: 5 m och 5 cm är samma tal men olika längd eftersom enheterna skiljer.',
  enhetsruta:
    'En kvadrat som används för att mäta area. Exempel: en rektangel som täcks av 12 enhetsrutor har arean 12 areaenheter.',
  ental:
    'Den siffra i ett tal som anger antalet ettor. Exempel: i 347 är entalet 7.',
  faktor:
    'Ett tal som multipliceras med ett annat i en multiplikation. Exempel: i 4 · 6 är både 4 och 6 faktorer och 24 är produkten.',
  figur:
    'En geometrisk form som kan beskrivas med sidor, hörn och vinklar. Exempel: en rektangel är en figur med fyra räta vinklar.',
  funktion:
    'Ett samband där varje invärde ger exakt ett utvärde. Exempel: f(x) = 2x + 1 ger f(3) = 7.',
  förenkling:
    'Att skriva ett uttryck eller bråk i enklare form utan att ändra dess värde. Exempel: 2x + 3x förenklas till 5x.',
  förkortning:
    'Att dividera täljare och nämnare med samma tal så att bråket blir enklare. Exempel: 6/8 förkortas till 3/4.',
  förminskning:
    'Att göra en bild mindre med en bestämd skala. Exempel: skala 1:100 betyder att 1 cm på ritningen är 100 cm i verkligheten.',
  förstoring:
    'Att göra en bild större med en bestämd skala. Exempel: skala 2:1 betyder att bilden är dubbelt så stor som originalet.',
  förändring:
    'Hur mycket ett värde ökar eller minskar. Exempel: om priset går från 80 kr till 100 kr är förändringen 20 kr.',
  förändringsfaktor:
    'Det tal du multiplicerar ett värde med för att få det nya värdet. Exempel: en ökning med 25 procent ger förändringsfaktorn 1,25.',
  gradskiva:
    'Ett verktyg för att mäta och rita vinklar i grader. Exempel: en rät vinkel mäts till 90 grader med gradskiva.',
  graf:
    'En bild av ett samband i ett koordinatsystem. Exempel: grafen till y = 2x blir en rät linje som går genom origo.',
  halvtimme:
    '30 minuter, alltså en halv timme. Exempel: klockan 8.30 är en halvtimme efter 8.00.',
  hel:
    'En fullständig enhet som delar kan jämföras med. Exempel: 4/4 är en hel, precis som 1.',
  hundratal:
    'Den siffra i ett tal som anger antalet hundra. Exempel: i 347 är hundratalet 3, vilket betyder 300.',
  hypotenusa:
    'Den längsta sidan i en rätvinklig triangel, mitt emot den räta vinkeln. Exempel: i en triangel med kateterna 3 och 4 är hypotenusan 5.',
  insamling:
    'Att samla in data till en undersökning. Exempel: att fråga alla i klassen vilket djur de gillar bäst är en insamling.',
  insättning:
    'Att byta ut en variabel mot ett tal och räkna ut värdet. Exempel: om x = 4 blir 3x + 2 lika med 14.',
  'jämföra tal':
    'Att avgöra vilket av två tal som är större eller mindre. Exempel: 0,7 är större än 0,65 eftersom 70 hundradelar är mer än 65.',
  katet:
    'En av de två kortare sidorna i en rätvinklig triangel. Exempel: i en triangel med sidorna 3, 4 och 5 är 3 och 4 kateter.',
  kilogram:
    'En massenhet som är 1 000 gram. Exempel: en liter vatten väger ungefär 1 kg.',
  klockslag:
    'En tidpunkt angiven i timmar och minuter. Exempel: 14.45 är kvart i tre på eftermiddagen.',
  koordinatsystem:
    'Ett system med en vågrät och en lodrät axel där punkter anges med två tal. Exempel: punkten (2, 3) ligger två steg åt höger och tre steg upp.',
  kubikmeter:
    'En volymenhet som motsvarar en kub med sidan 1 meter. Exempel: 1 m³ är 1 000 liter.',
  kvadrat:
    'En figur med fyra lika långa sidor och fyra räta vinklar. Exempel: en kvadrat med sidan 4 cm har arean 16 cm².',
  likformighet:
    'Att två figurer har samma form men olika storlek, så att alla sidor skalas med samma faktor. Exempel: en triangel med sidorna 2, 3, 4 är likformig med en med sidorna 4, 6, 8.',
  linjal:
    'Ett verktyg för att mäta och rita raka linjer. Exempel: du mäter ett suddgummi till 4 cm med linjal.',
  'linjär funktion':
    'En funktion vars graf är en rät linje, skriven y = kx + m. Exempel: y = 3x − 1 har lutningen 3 och skär y-axeln i −1.',
  liter:
    'En volymenhet som är 1 000 milliliter. Exempel: en mjölkförpackning rymmer ofta 1 liter.',
  lutning:
    'Hur brant en linje är, alltså hur mycket y ändras när x ökar med 1. Exempel: en linje genom (0,0) och (2,6) har lutningen 3.',
  lägesmått:
    'Ett tal som beskriver var data ligger, till exempel medelvärde, median eller typvärde. Exempel: medianen av 2, 4, 9 är 4.',
  längd:
    'Hur långt något är från ände till ände. Exempel: ett bord kan vara 120 cm långt.',
  lösning:
    'Det värde på variabeln som gör att en ekvation stämmer. Exempel: lösningen till x + 4 = 9 är x = 5.',
  medelvärde:
    'Summan av alla värden delat med antalet värden. Exempel: medelvärdet av 2, 4 och 6 är (2 + 4 + 6) / 3 = 4.',
  median:
    'Det mittersta värdet när talen sorteras i storleksordning. Exempel: medianen av 1, 3, 8 är 3.',
  meter:
    'Grundenhet för längd, förkortas m. Exempel: ett klassrum kan vara 8 meter långt.',
  miljon:
    'Ett tal som är 1 000 000, alltså tusen tusen. Exempel: en kommun med 1,2 miljoner invånare har 1 200 000 invånare.',
  minustecken:
    'Tecknet som betyder subtraktion eller ett negativt tal. Exempel: 9 − 4 = 5 och −3 är ett negativt tal.',
  modell:
    'En förenklad beskrivning av ett verkligt samband, till exempel en formel eller graf. Exempel: en linjär modell kan beskriva hur en kostnad ökar med antalet timmar.',
  multiplikationstabell:
    'En tabell över produkter av små tal som hjälper dig räkna snabbt och se mönster. Exempel: 7 · 8 = 56 finns i tabellen.',
  mynt:
    'Pengar i metall med ett bestämt värde. Exempel: 1 kr, 5 kr och 10 kr är svenska mynt.',
  månader:
    'Årets tolv delar, från januari till december. Exempel: februari har 28 eller 29 dagar.',
  mönster:
    'Något som upprepas eller följer en regel. Exempel: 2, 4, 6, 8 är ett mönster där varje tal ökar med 2.',
  'negativa tal':
    'Tal som är mindre än noll och skrivs med minustecken. Exempel: −5 ligger fem steg till vänster om noll på tallinjen.',
  'negativt tal':
    'Ett tal mindre än noll, till exempel −2. Det används för temperatur under noll och skulder.',
  omkrets:
    'Längden runt en figur. Exempel: en rektangel med sidorna 3 cm och 5 cm har omkretsen 16 cm.',
  platsvärde:
    'Det värde en siffra har beroende på var i talet den står. Exempel: i 347 är 4 värt 40 eftersom den står på tiotalets plats.',
  plustecken:
    'Tecknet som betyder addition. Exempel: 6 + 2 = 8.',
  polygon:
    'En sluten figur med raka sidor. Exempel: en femhörning är en polygon med fem sidor.',
  positionssystem:
    'Ett talsystem där siffrans plats bestämmer dess värde, med basen tio. Exempel: 347 betyder 3 hundra + 4 tio + 7 ett.',
  potens:
    'En produkt av lika faktorer skriven med bas och exponent. Exempel: 2⁵ betyder 2 · 2 · 2 · 2 · 2 = 32.',
  pris:
    'Vad något kostar. Exempel: om tre pennor kostar 18 kr är priset per penna 6 kr.',
  procent:
    'En andel av hundra. Exempel: 25 procent av 200 kr är 50 kr eftersom 200 · 0,25 = 50.',
  procentenheter:
    'Skillnaden mellan två procenttal, uttryckt i procentenheter. Exempel: en ökning från 20 procent till 25 procent är 5 procentenheter.',
  produkt:
    'Resultatet av en multiplikation. Exempel: i 4 · 6 = 24 är 24 produkten.',
  proportionalitet:
    'Ett samband där den ena storheten ökar lika mycket som den andra, med ett fast förhållande. Exempel: 3 kg kostar 60 kr om 1 kg kostar 20 kr.',
  prövning:
    'Att sätta in sin lösning i ekvationen för att kontrollera att den stämmer. Exempel: x = 5 i x + 4 = 9 ger 5 + 4 = 9, alltså stämmer det.',
  rabatt:
    'Ett avdrag på priset, ofta angivet i procent. Exempel: 20 procent rabatt på 500 kr ger 100 kr billigare.',
  resonemang:
    'En kedja av argument som förklarar varför ett påstående är sant. Exempel: du visar att 2x + 2x = 4x genom att hänvisa till att fyra lika stora termer summeras.',
  rimlighet:
    'Att bedöma om ett svar är troligt utifrån uppgiften och enheterna. Exempel: ett svar på 2 000 km för en promenad är orimligt.',
  'roten ur':
    'Det tal som multiplicerat med sig själv ger talet under rottecknet. Exempel: roten ur 49 är 7 eftersom 7 · 7 = 49.',
  räknestrategier:
    'Metoder som gör räkningen enklare, till exempel att dela upp tal eller använda tiokamrater. Exempel: 8 + 7 räknas som 8 + 2 + 5 = 15.',
  räknesätt:
    'De fyra grundläggande operationerna addition, subtraktion, multiplikation och division. Exempel: 6 · 3 är multiplikation.',
  ränta:
    'Betalning för att låna pengar, oftast en procent av skulden per år. Exempel: 3 procent ränta på 10 000 kr är 300 kr per år.',
  'rät vinkel':
    'En vinkel på 90 grader, som hörnet i en kvadrat. Exempel: en triangel med en rät vinkel kallas rätvinklig.',
  samband:
    'Ett förhållande där en förändring i en storhet påverkar en annan. Exempel: tiden och sträckan hänger ihop om farten är konstant.',
  sannolikhet:
    'Hur troligt ett utfall är, mellan 0 och 1. Exempel: sannolikheten att få krona med ett mynt är 1/2.',
  siffra:
    'En symbol för ett tal, 0 till 9. Exempel: talet 347 består av siffrorna 3, 4 och 7.',
  siffror:
    'Symbolerna 0–9 som används för att skriva tal. Exempel: 2024 skrivs med fyra siffror.',
  sinus:
    'Ett trigonometriskt förhållande mellan motstående katet och hypotenusa. Exempel: om motstående katet är 3 och hypotenusan 5 är sinus för vinkeln 3/5 = 0,6.',
  skala:
    'Förhållandet mellan en bild och verkligheten. Exempel: skala 1:50 betyder att 1 cm på kartan är 50 cm i verkligheten.',
  sortering:
    'Att ordna föremål eller tal efter en egenskap. Exempel: att sortera talen 7, 2, 9 i storleksordning ger 2, 7, 9.',
  spegelbild:
    'En bild som är vänd som i en spegel. Exempel: en symmetrisk figur kan delas med en spegelbild på varje sida.',
  spridning:
    'Hur mycket värdena i data skiljer sig från varandra. Exempel: 1, 2, 3 har liten spridning medan 1, 50, 99 har stor.',
  stapeldiagram:
    'Ett diagram där staplar visar antal eller storlek. Exempel: en stapel för varje frukt visar hur många som valde den.',
  storleksordning:
    'Ordningen mellan tal från minst till störst. Exempel: 3, 7, 12 är ordnade i stigande storleksordning.',
  substitution:
    'Att lösa ett ekvationssystem genom att ersätta en variabel med ett uttryck från den andra ekvationen. Exempel: y = x + 1 insatt i x + y = 7 ger 2x + 1 = 7.',
  symmetri:
    'Att en figur kan delas så att delarna är spegelbilder av varandra. Exempel: en fjäril är symmetrisk kring sin mittlinje.',
  tabell:
    'En översikt där data ordnas i rader och kolumner. Exempel: en tabell kan visa antal elever per klass.',
  tallinje:
    'En rak linje där talen placeras i storleksordning. Exempel: på en tallinje ligger −2 till vänster om 0 och 3 till höger.',
  talsorter:
    'Delarna i ett tal: hundratal, tiotal, ental och decimaler. Exempel: i 347 är talsorterna 300, 40 och 7.',
  tangens:
    'Ett trigonometriskt förhållande mellan motstående och närliggande katet. Exempel: om motstående är 3 och närliggande 4 är tangens 3/4 = 0,75.',
  tecken:
    'Plus eller minus som visar om ett tal är positivt eller negativt, eller vilken operation som ska göras. Exempel: −7 har ett negativt tecken.',
  teckenregler:
    'Regler för hur tecken påverkar resultatet vid räkning. Exempel: minus gånger minus blir plus, så (−3) · (−4) = 12.',
  timme:
    '60 minuter. Exempel: mellan 13.00 och 14.00 har en timme gått.',
  tiokamrater:
    'Två tal som tillsammans blir 10. Exempel: 7 och 3 är tiokamrater, och 8 och 2 är det också.',
  tiondel:
    'En av tio lika stora delar, 0,1. Exempel: 3 tiondelar skrivs 0,3 eller 3/10.',
  tiotal:
    'Den siffra i ett tal som anger antalet tior. Exempel: i 347 är tiotalet 4, vilket betyder 40.',
  triangel:
    'En figur med tre sidor och tre hörn. Exempel: en triangel med sidorna 3, 4 och 5 är rätvinklig.',
  typvärde:
    'Det värde som förekommer flest gånger i en datamängd. Exempel: i 2, 3, 3, 5 är typvärdet 3.',
  'upprepad addition':
    'Att addera samma tal flera gånger, vilket är grunden för multiplikation. Exempel: 4 + 4 + 4 = 3 · 4 = 12.',
  upprepning:
    'Att samma sak återkommer, till exempel i ett mönster. Exempel: 5, 10, 15, 20 upprepas med steget 5.',
  uppställning:
    'En metod där du räknar siffra för siffra och växlar mellan talsorter. Exempel: 47 + 28 räknas ental för sig och tiotal för sig med växling.',
  uttryck:
    'En matematisk kombination av tal, variabler och operationer utan likhetstecken. Exempel: 3x + 5 är ett uttryck.',
  variabel:
    'En bokstav som står för ett okänt eller föränderligt tal. Exempel: i 4x är x en variabel.',
  veckodagar:
    'Veckans sju dagar från måndag till söndag. Exempel: om idag är torsdag är imorgon fredag.',
  vinkelsumma:
    'Summan av vinklarna i en figur. Exempel: vinkelsumman i en triangel är alltid 180 grader.',
  volym:
    'Hur mycket en kropp rymmer, mätt i kubikenheter. Exempel: en låda med måtten 2, 3 och 4 dm har volymen 24 dm³.',
  växling:
    'Att byta tio enheter av en talsort mot en enhet av nästa, till exempel tio ental mot ett tiotal. Exempel: 27 + 15 = 42 eftersom 7 + 5 = 12 växlas till 1 tiotal och 2 ental.',
  årstider:
    'Årets fyra perioder som beror på jordens lutning och rörelse runt solen. Exempel: i Sverige är det sommar när norra halvklotet lutar mot solen.',
  överslag:
    'Ett ungefärligt svar som du räknar fram för att kontrollera rimligheten. Exempel: 19 · 21 är ungefär 20 · 20 = 400.',
  överslagsräkning:
    'Att räkna med avrundade tal för att snabbt få en uppskattning. Exempel: 198 + 302 är ungefär 200 + 300 = 500.',
};
