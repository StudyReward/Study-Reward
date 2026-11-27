// Räkneexempel för matematik. Varje område har ett genomräknat exempel med
// siffror, enheter och kontroll, så att lektionen visar hur kapitlet räknas och
// inte bara beskriver vad området handlar om. Nyckeln är "g<årskurs>:<titel>".

export const matematikExamples = {
  'g1:Likhetstecknet':
    '4 + 3 = 7 och 7 = 4 + 3 är båda sanna. Även 5 + 2 = 6 + 1 är sant, eftersom 7 = 7. Däremot är 4 + 3 = 8 falskt: 7 ≠ 8.',
  'g1:Lägesord i rummet':
    'Mät 20 cm under bordskivan och 30 cm ovanför golvet: 30 − 20 = 10 cm. Samma föremål beskrivs med olika lägesord beroende på vad du jämför med.',
  'g2:Obekanta tal och symboler':
    '5 + x = 8 ger x = 8 − 5 = 3, och prövning ger 5 + 3 = 8. Om 5 + x = 10 blir x = 5, för 5 + 5 = 10.',
  'g2:Slump och chans':
    'Vid 10 kast med en slant blev det 6 krona och 4 klave. Chansen för krona är 1 av 2 = 50 % varje kast, trots utfallet 6 av 10.',
  'g3:Stegvisa instruktioner':
    'Kvadrat: upprepa 4 gånger: gå 3 steg (= 3 cm) och sväng 90 grader. Fyra svängar ger 4 · 90 = 360 grader, alltså tillbaka till start.',
  'g3:Skala och förminskning':
    'En ritning i skala 1:100 visar 4 cm för en vägg. Då är väggen 4 · 100 = 400 cm = 4 m. I skala 2:1 blir 4 cm i stället 4 ÷ 2 = 2 cm i verkligheten.',
  'g3:Egna matematiska frågor':
    'Tabellen visar 4, 6, 5 och 9 lånade böcker. Frågan "hur många lånades i genomsnitt?" ger (4 + 6 + 5 + 9) ÷ 4 = 24 ÷ 4 = 6 böcker.',
  'g5:Symmetri i planet':
    'En kvadrat har 4 symmetrilinjer: 2 genom mitten och 2 längs diagonalerna, alltså 2 + 2 = 4. En likbent triangel har 1 symmetrilinje, medan en oliksidig triangel har 0.',
  'g5:Problemlösningsstrategier':
    'Problem: hur många ben har 6 bord med 4 ben? Rita: 6 · 4 = 24 ben. Tabell: 4, 8, 12, 16, 20, 24. Båda strategierna ger 24, men tabellen visar ökningen steg för steg.',
  'g6:Proportionalitet':
    '3 kg kostar 45 kr, alltså 45 ÷ 3 = 15 kr/kg. Då kostar 5 kg 5 · 15 = 75 kr. Fördubbling: 6 kg kostar 2 · 45 = 90 kr, alltså dubbelt så mycket.',
  'g6:Slump, chans och risk':
    'En tärning har 6 sidor. Chansen att få en sexa är 1 av 6 ≈ 16,7 %. Chansen att inte få sexa är 5 av 6 ≈ 83,3 %, och 16,7 + 83,3 = 100 %.',
  'g6:Formulera matematiska frågor':
    'Rea: 30 % rabatt på 400 kr. Frågan "30 % av vad?" ger 0,30 · 400 = 120 kr i rabatt, så du betalar 400 − 120 = 280 kr.',
  'g7:Reella tal':
    'Mellan 0 och 1 ligger 0,5 = 1/2, och mellan 0 och 0,5 ligger 0,25 = 1/4. Roten ur 2 ≈ 1,414 är irrationellt och ligger mellan 1 och 2, för 1² = 1 och 2² = 4.',
  'g7:Talsystemets utveckling':
    'Romerskt: XL = 40. I positionssystemet är 40 = 4 · 10 + 0 · 1, där nollan visar att det inte finns några ental. Utan noll skulle 4 och 40 lätt blandas ihop.',
  'g7:Geometriska konstruktioner':
    'Liksidig triangel: rita en cirkel med radien 3 cm och markera A och B med 3 cm avstånd. Slå cirklar med radien 3 cm kring A och B; skärningen ger tredje hörnet. Sidorna blir 3 = 3 = 3 cm, alltså lika långa.',
  'g8:Räkneregler och potenslagar':
    '2³ · 2⁴ = 8 · 16 = 128 och 2^(3+4) = 2⁷ = 128. 2⁵ ÷ 2² = 32 ÷ 4 = 8 = 2^(5−2) = 2³. (2³)² = 2^(3·2) = 2⁶ = 64.',
  'g8:Talföljder och generella mönster':
    '3, 7, 11, 15 ökar med 4, så aₙ = 4n − 1. Då är a₁ = 3 och a₁₀ = 4 · 10 − 1 = 39. Ett geometriskt mönster med n kvadrater i rad har 3n + 1 stickor.',
  'g9:Programmering i textmiljö':
    'Program för summan 1 + 2 + … + n: sätt summa = 0 och upprepa för i = 1 till n: summa = summa + i. För n = 5 blir summa 15, och formeln n(n+1)/2 ger 5 · 6 ÷ 2 = 15.',
  'g9:Kombinatoriska principer':
    'Fem elever, välj ordförande och sekreterare: 5 · 4 = 20 sätt. Välj bara två representanter: 20 ÷ 2 = 10 sätt, eftersom varje par då räknats två gånger.',
  'g9:Problemlösning och metodvärdering':
    'Ekvation: 3x + 5 = 20 ger 3x = 15 och x = 5. Graf: linjen y = 3x + 5 skär y = 20 vid x = 5. Båda ger 5; ekvationen är snabbare, grafen visar sambandet.',
  'g9:Matematiska frågeställningar':
    '20 % ökning från 50 ger 50 · 1,20 = 60, alltså 10 fler. Från 500 ger samma 20 % 600, alltså 100 fler – procenten är lika, men antalet skiljer.',
  'g1:Talsymboler och talsystem':
    'Romerska siffror: VIII = 5 + 1 + 1 + 1 = 8. V = 5 och X = 10, så XIV = 10 + 4 = 14. Vårt tal 14 skrivs alltså XIV, och siffran 1 betyder 1 oavsett var den står.',
  'g2:Dubbelt och hälften':
    'Dubbelt av 7: 7 · 2 = 14. Hälften av 14: 14 ÷ 2 = 7. Kontroll: 7 + 7 = 14, alltså är hälften av 14 lika med 7.',
  'g4:Talsystem genom historien':
    'XLV = 40 + 5 = 45, för X står före L och då subtraheras 10 från 50. I positionssystemet är 45 = 4 · 10 + 5, där 4:an är värd 40.',
  'g4:Programmering och algoritmer':
    'En algoritm för summan 1 + 2 + 3 + 4: börja med 0, addera 1 (= 1), addera 2 (= 3), addera 3 (= 6), addera 4 (= 10). Fyra entydiga steg ger svaret 10.',
  'g4:Koordinatsystem och grafer':
    'Punkten (3, 2): gå 3 steg åt höger och 2 upp. En graf genom (0, 0) och (2, 4) visar att y = 2x, eftersom 4 = 2 · 2.',
  'g4:Kombinatorik':
    'Tre tröjor och två byxor ger 3 · 2 = 6 kombinationer. Systematiskt: tröja 1 med byxa 1 och 2, tröja 2 med byxa 1 och 2, tröja 3 med byxa 1 och 2.',
  'g8:Potenser och grundpotensform':
    '10^3 = 10 · 10 · 10 = 1 000. 4 500 000 = 4,5 · 10^6 och 0,003 = 3 · 10^−3. Prefixet kilo betyder 10^3, alltså 1 kg = 1 000 g.',
  'g9:Andragradsekvationer':
    'x² = 9 ger x = 3 eller x = −3, eftersom 3² = 9 och (−3)² = 9. Ekvationen x² + 1 = 0 saknar reell lösning, för x² är aldrig negativt.',
  'g9:Kongruens':
    'Triangel A har sidorna 3, 4 och 5 cm: 3 + 4 + 5 = 12 cm omkrets. Triangel B har samma sidor och vinklar, alltså är de kongruenta. En triangel med 6, 8 och 10 cm har omkretsen 24 cm: den är likformig men inte kongruent.',
  'g9:Härledda enheter':
    '12 mil = 120 km på 1,5 h ger 120 ÷ 1,5 = 80 km/h. 80 km/h = 80 000 m ÷ 3 600 s ≈ 22,2 m/s. Densitet: 2 kg ÷ 0,5 l = 4 kg/l.',
  'g1:Taluppfattning 0–20':
    'Du har 12 kastanjer. Dela dem i två lika stora högar: 6 + 6 = 12. Lägg 3 till: 12 + 3 = 15. Räkna baklänges för att kontrollera: 15 − 3 = 12, alltså är inga kvar.',
  'g1:Addition och subtraktion':
    'Du har 5 karameller och får 3 till: 5 + 3 = 8. Du äter 2: 8 − 2 = 6. Samma sak i en följd: 5 + 3 − 2 = 6. Byt ordning på additionen: 3 + 5 − 2 = 6, samma svar.',
  'g1:Geometriska former':
    'En kvadrat har 4 lika långa sidor. Är sidan 3 cm blir omkretsen 3 + 3 + 3 + 3 = 12 cm. En rektangel med sidorna 3 cm och 5 cm har också 4 hörn men omkretsen 3 + 5 + 3 + 5 = 16 cm.',
  'g1:Mönster och sortering':
    'Pärlorna ligger röd, blå, röd, blå. Plats 1 är röd, plats 2 blå, plats 3 röd. Udda platser är röda, så plats 9 är röd. Kontroll: 9 = 4 hela par + 1, och det första i paret är rött.',
  'g1:Tid och klockan':
    'Du slutar klockan 13.00 och ska vara hemma en halvtimme senare. En halvtimme är 30 minuter: 13.00 + 0,30 = 13.30. Den långa visaren står då på 6 och den korta mellan 1 och 2.',
  'g1:Pengar och enkla tabeller':
    'Du betalar en frukt för 3 kr med en tia: 10 − 3 = 7 kr tillbaka. Tabellen visar 1 frukt = 3 kr, 2 frukter = 6 kr, 3 frukter = 9 kr. Varje rad ökar med 3 kr.',

  'g2:Taluppfattning 0–100':
    'Du har lagt 7 tiotal i burken: 7 · 10 = 70 kulor. Burken rymmer 100: 100 − 70 = 30 kulor kvar. 30 är 3 tiotal, alltså 3 tiotal och 0 ental.',
  'g2:Addition och subtraktion med tiotal':
    '34 + 20: 3 tiotal + 2 tiotal = 5 tiotal, entalen 4 står kvar. Svaret blir 54. Kontroll baklänges: 54 − 20 = 34.',
  'g2:Multiplikation som upprepad addition':
    '4 + 4 + 4 = 12, alltså 3 · 4 = 12. På samma sätt är 5 · 2 = 2 + 2 + 2 + 2 + 2 = 10. Faktorerna 5 och 2 ger produkten 10.',
  'g2:Geometri och mätning':
    'En pinne är 8 cm. Två pinnar blir 8 + 8 = 16 cm. En linjal som är 15 cm räcker inte, för 16 cm är 1 cm längre än 15 cm.',
  'g2:Symmetri och mönster':
    'Vik ett papper som är 10 cm brett på mitten. Vikningen blir symmetrilinjen, och varje halva blir 10 ÷ 2 = 5 cm bred. Viks papperet igen blir varje del 5 ÷ 2 = 2,5 cm.',
  'g2:Klockan och kalendern':
    'Klockan 9.15 till 9.45 har det gått 45 − 15 = 30 minuter. Januari har 31 dagar och februari 28: skillnaden är 31 − 28 = 3 dagar.',

  'g3:Taluppfattning 0–1000':
    '347 = 300 + 40 + 7. Lägg till 200: 347 + 200 = 547, hundratalet ökar från 3 till 5. Ta bort 40: 347 − 40 = 307, tiotalet blir 0.',
  'g3:Addition och subtraktion med uppställning':
    '47 + 28: entalen 7 + 8 = 15, skriv 5 och växla 1 tiotal. Tiotalen 4 + 2 + 1 = 7. Svaret blir 75. Kontroll: 75 − 28 = 47.',
  'g3:Multiplikation och division':
    '6 · 7 = 42. Division är motsatsen: 42 ÷ 6 = 7 eftersom 6 · 7 = 42. På samma sätt är 42 ÷ 7 = 6.',
  'g3:Bråk som delar av helhet':
    'En pizza delas i 4 lika stora bitar. En bit är 1/4, tre bitar är 3/4. Alla bitar tillsammans: 1/4 + 3/4 = 4/4 = 1 hel pizza.',
  'g3:Omkrets och area':
    'En rektangel är 4 cm lång och 3 cm bred. Omkretsen är 4 + 3 + 4 + 3 = 14 cm. Arean är 4 · 3 = 12 cm², alltså 12 kvadratcentimeter.',
  'g3:Statistik och tabeller':
    'Tabellen visar äpple 5, päron 3 och banan 2 röster. Totalt 5 + 3 + 2 = 10 röster. Vanligast är äpple med 5 röster, och skillnaden mot banan är 5 − 2 = 3 röster.',

  'g4:Positionssystemet':
    '3 472 = 3 000 + 400 + 70 + 2. Siffran 4 står på hundratalsplatsen och är värd 400. Lägg till 500: 3 472 + 500 = 3 972, hundratalet blir 9.',
  'g4:De fyra räknesätten':
    '48 + 27 = 75 och 75 − 48 = 27, så addition och subtraktion tar ut varandra. 6 · 7 = 42 och 42 ÷ 6 = 7, så multiplikation och division hör ihop på samma sätt.',
  'g4:Bråk och decimaltal':
    '1/2 = 0,5 och 1/4 = 0,25. Då är 3/4 = 0,5 + 0,25 = 0,75. Kontroll: 0,75 + 0,25 = 1,0, alltså en hel.',
  'g4:Vinklar och former':
    'En rät vinkel är 90°. I en triangel är vinklarna 40°, 60° och 80°: 40 + 60 + 80 = 180°. En fyrhörning kan delas i två trianglar, så vinkelsumman blir 2 · 180 = 360°.',
  'g4:Mätning och enheter':
    '1 m = 100 cm, så 2,5 m = 2,5 · 100 = 250 cm. 1 kg = 1 000 g, så 0,4 kg = 0,4 · 1 000 = 400 g. 1 liter = 10 dl, så 3 dl = 0,3 liter.',
  'g4:Tabeller och diagram':
    'Tabellen visar måndag 12°, tisdag 14° och onsdag 9°. Stapeldiagrammet blir högst för tisdag. Skillnaden mellan varmaste och kallaste dagen är 14 − 9 = 5 grader.',

  'g5:Stora tal och avrundning':
    '4 738 avrundat till hundratal blir 4 700, eftersom tiotalssiffran 3 är mindre än 5. Till tusental blir det 5 000. Överslag: 198 + 302 ≈ 200 + 300 = 500.',
  'g5:Bråk, decimal och procent':
    '1/4 = 0,25 = 25 %. Då är 25 % av 200 kr = 0,25 · 200 = 50 kr. Kontroll: 50 kr är en fjärdedel av 200 kr.',
  'g5:Skala och ritning':
    'Skala 1:100 betyder att 1 cm på ritningen är 100 cm i verkligheten. 3 cm på ritningen blir 3 · 100 = 300 cm = 3 m. Åt andra hållet: 5 m = 500 cm blir 500 ÷ 100 = 5 cm på ritningen.',
  'g5:Area och volym':
    'En låda är 4 dm lång, 3 dm bred och 2 dm hög. Volymen är 4 · 3 · 2 = 24 dm³, alltså 24 liter. Bottenytan är 4 · 3 = 12 dm².',
  'g5:Sannolikhet och statistik':
    'En tärning har 6 lika troliga utfall. Sannolikheten att få 4 är 1/6 ≈ 0,17, alltså ungefär 17 %. Medelvärdet av 2, 4 och 6 är (2 + 4 + 6) ÷ 3 = 12 ÷ 3 = 4.',

  'g6:Negativa tal':
    '−3 + 5 = 2, för du går 3 steg vänster och 5 steg höger från 0. 2 − 6 = −4. Temperaturen −4° stiger 7°: −4 + 7 = 3°, alltså 3 grader varmt.',
  'g6:Procent och förändring':
    '500 kr ökar med 20 %: 500 · 1,20 = 600 kr. Sedan blir det 10 % rabatt: 600 · 0,90 = 540 kr. Två förändringar i rad multipliceras, de adderas inte.',
  'g6:Geometri: area och omkrets':
    'En cirkel med radien 3 cm har omkretsen 2 · 3,14 · 3 ≈ 18,8 cm. Arean är 3,14 · 3² = 3,14 · 9 ≈ 28,3 cm². En rektangel 6 cm × 4 cm har arean 24 cm² och omkretsen 20 cm.',
  'g6:Volym':
    'En cylinder har radien 2 cm och höjden 10 cm. Volymen är 3,14 · 2² · 10 = 3,14 · 4 · 10 ≈ 125,6 cm³. Eftersom 1 000 cm³ = 1 liter är det ungefär 0,13 liter.',
  'g6:Algebra: mönster och uttryck':
    'Mönstret 3, 7, 11, 15 ökar med 4 varje steg. Steg n kan skrivas 4n − 1: n = 1 ger 3, n = 2 ger 7. För n = 10 blir värdet 4 · 10 − 1 = 39.',
  'g6:Statistik och medelvärde':
    'Värdena 5, 7, 8, 8, 12 har summan 40. Medelvärdet är 40 ÷ 5 = 8. Medianen är det mittersta värdet 8, typvärdet är 8 och variationsbredden är 12 − 5 = 7.',

  'g7:Räkna med negativa tal':
    '(−3) · (−4) = 12, för minus gånger minus blir plus. (−12) ÷ 3 = −4. −5 − (−2) = −5 + 2 = −3, eftersom att ta bort en skuld ökar värdet.',
  'g7:Bråk och decimaltal':
    '2/3 + 1/6 förlängs till 4/6 + 1/6 = 5/6 ≈ 0,83. Multiplikation: 3/4 · 2/3 = 6/12 = 1/2. Division: 1/2 ÷ 1/4 = 2, för det går två fjärdedelar i en halv.',
  'g7:Algebraiska uttryck':
    '3x + 2x = 5x eftersom termerna är av samma slag. Om x = 4 blir 5x = 20. Parenteser: 2(x + 3) = 2x + 6, och med x = 4 blir det 8 + 6 = 14.',
  'g7:Ekvationer':
    '2x + 3 = 11. Subtrahera 3 på båda sidor: 2x = 8. Dividera med 2: x = 4. Prövning: 2 · 4 + 3 = 8 + 3 = 11, så lösningen stämmer.',
  'g7:Proportionella samband och procent':
    '3 kg kostar 60 kr, alltså 60 ÷ 3 = 20 kr/kg. Då kostar 5 kg 5 · 20 = 100 kr. Procent: 15 % av 240 kr = 0,15 · 240 = 36 kr.',
  'g7:Vinklar och likformighet':
    'Triangeln med sidorna 3, 4 och 5 skalas med faktorn 2 och får sidorna 6, 8 och 10. Vinklarna ändras inte: 90° + 53° + 37° = 180°, och den räta vinkeln är kvar.',

  'g8:Algebra: förenkling och ekvationer':
    '4x + 3 − x = 3x + 3, eftersom 4x − x = 3x. Ekvationen 5x − 7 = 18 löses med 5x = 25 och x = 5. Prövning: 5 · 5 − 7 = 18.',
  'g8:Funktioner och grafer':
    'y = 2x + 1 ger y = 1 när x = 0 och y = 7 när x = 3. Grafen är en rät linje med lutningen 2 som skär y-axeln i 1. Ökningen i y är 7 − 1 = 6 när x ökar 3.',
  'g8:Procent och förändring':
    '800 kr sänks med 25 %: 800 · 0,75 = 600 kr. Ökningen från 600 kr tillbaka till 800 kr är 200 kr, och 200 ÷ 600 ≈ 0,33, alltså cirka 33 %.',
  'g8:Pythagoras sats':
    'Kateterna är 3 cm och 4 cm. Då är 3² + 4² = 9 + 16 = 25, och hypotenusan är roten ur 25 = 5 cm. Kontroll: 5² = 25, alltså stämmer satsen.',
  'g8:Statistik och sannolikhet':
    'Sannolikheten att få krona två gånger i rad är 1/2 · 1/2 = 1/4 = 25 %. Medelvärdet av 4, 6, 8 och 10 är 28 ÷ 4 = 7, och spridningen syns i att minsta och största värde skiljer 10 − 4 = 6.',
  'g8:Tal i olika former':
    '0,375 = 375/1 000 = 3/8 = 37,5 %. Potenser: 2³ = 8 och 2⁻² = 1/2² = 1/4 = 0,25. Samma tal kan alltså skrivas som bråk, decimal, procent och potens.',

  'g9:Algebra och ekvationssystem':
    'x + y = 7 och x − y = 1. Addera ekvationerna: 2x = 8, alltså x = 4. Då ger x + y = 7 att y = 3. Prövning: 4 + 3 = 7 och 4 − 3 = 1.',
  'g9:Funktioner och linjära modeller':
    'y = 3x − 2 ger y = 10 när x = 4. En linje genom (0, 2) och (2, 8) har lutningen (8 − 2) ÷ (2 − 0) = 6 ÷ 2 = 3 och skär y-axeln i 2, så modellen är y = 3x + 2.',
  'g9:Procent, ränta och lån':
    'Ett lån på 10 000 kr med 3 % ränta kostar 0,03 · 10 000 = 300 kr per år. Amorterar du 2 000 kr i månaden minskar skulden med 2 000 · 12 = 24 000 kr på ett år.',
  'g9:Pythagoras sats och trigonometri':
    'Kateterna 3 och 4 ger hypotenusan 5. Då är sin v = 3/5 = 0,6, cos v = 4/5 = 0,8 och tan v = 3/4 = 0,75. Kontroll: 0,6² + 0,8² = 0,36 + 0,64 = 1.',
  'g9:Geometri: area, volym och skala':
    'Skala 1:50 gör att 4 cm på ritningen blir 4 · 50 = 200 cm = 2 m i verkligheten. En kub med sidan 5 cm har volymen 5³ = 125 cm³ och ytan 6 · 5² = 150 cm².',
  'g9:Statistik och sannolikhet':
    'Sannolikheten att inte få sexa i ett kast är 5/6. I två kast är den (5/6)² = 25/36. Sannolikheten för minst en sexa är 1 − 25/36 = 11/36 ≈ 0,31, alltså cirka 31 %.',
  'g9:Matematiska resonemang':
    'Ett udda tal kan skrivas 2a + 1 och ett annat 2b + 1. Summan blir 2a + 2b + 2 = 2(a + b + 1), som är delbar med 2 och därför jämn. Beviset gäller alla udda tal, inte bara ett exempel.',
};
