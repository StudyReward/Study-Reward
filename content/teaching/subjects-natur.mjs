// Ämnesdidaktik för biologi, kemi och fysik.
// Naturvetenskap förklaras som undersökning: observera, förklara mekanismen,
// pröva förklaringen och skilja på observation, modell och slutsats.

export const naturSubjects = {
  biologi: {
    essence:
      'Biologi undersöker liv på flera nivåer: cellen, organismen, populationen och ekosystemet. Biologiska förklaringar bygger på observationer och på att nivåerna hänger samman.',
    why:
      'Biologi hjälper dig att förstå kroppen, naturen, hälsa och miljö. Den tränar också förmågan att skilja på vad som är observerat, vad som är en hypotes och vad som är en slutsats.',
    connection:
      'Biologi finns i mat, sömn, sjukdomar, jordbruk, klimat och arters överlevnad. Samma principer kan förklara varför en behandling fungerar och varför en invasiv art hotar ett ekosystem.',
    method: 'naturvetenskaplig undersökning',
    worked: ['Observera', 'Ställ en biologisk fråga', 'Förklara mekanismen', 'Pröva mot ett nytt exempel', 'Dra slutsats'],
    bands: {
      lag: {
        focus:
          'Du undersöker djur, växter och din närmiljö. Du lär dig sortera, observera och beskriva vad som händer.',
        steps: [
          'Titta noga och beskriv vad du ser utan att gissa.',
          'Ställ en fråga om varför det är så.',
          'Jämför med något annat du känner igen.',
          'Berätta vad du kom fram till och vad du fortfarande undrar.',
        ],
        check: 'Fråga dig: har jag beskrivit det jag såg, eller det jag tror?',
        realWorld: 'När du följer en myra, planterar en frö eller ser hur en katt beter sig.',
        questions: [
          'Vad behöver den här växten eller djuret för att må bra?',
          'Vad skulle hända om något av det försvann?',
        ],
        misconceptions: [
          { myth: 'Växter äter jord.', correction: 'Växter tillverkar sin näring med fotosyntes. Från marken tar de vatten och mineraler, inte färdig mat.' },
          { myth: 'Djur sover hela vintern.', correction: 'Bara vissa djur går i vinterdvala. Andra är aktiva, flyttar eller har anpassat päls och föda.' },
        ],
      },
      mellan: {
        focus:
          'Du kopplar ihop celler, organ och ekosystem. Du börjar förstå att en förändring i en del kan påverka helheten.',
        steps: [
          'Beskriv fenomenet och vilken nivå det gäller: cell, individ eller ekosystem.',
          'Rita eller förklara hur delarna hänger ihop.',
          'Koppla förklaringen till ett exempel i naturen eller kroppen.',
          'Pröva förklaringen mot en ny observation eller ett motexempel.',
        ],
        check: 'Fråga dig: vilken nivå undersöker jag, och vad påverkar vad?',
        realWorld: 'När du funderar över varför en sjö blir grön, varför du blir andfådd eller varför en art försvinner.',
        questions: [
          'Vad händer med helheten om en del förändras?',
          'Hur kan du visa sambandet utan att bara räkna upp delarna?',
        ],
        misconceptions: [
          { myth: 'En näringskedja är bara en lista med djur.', correction: 'En näringskedja visar riktningen av energi och föda. Pilarna betyder vem som äter vem, inte vem som jagar vem.' },
          { myth: 'Växter andas inte.', correction: 'Växter andas också. De använder syre i cellandningen, men på dagen bildar de mer syre än de förbrukar.' },
        ],
      },
      hog: {
        focus:
          'Du förklarar mekanismer, använder modeller och värderar evidens. Du ska kunna visa varför en förklaring håller, inte bara namnge delar.',
        steps: [
          'Avgränsa fenomenet och vilken biologisk nivå det gäller.',
          'Formulera en förklaring som bygger på en mekanism, inte bara ett namn.',
          'Pröva förklaringen mot data, ett nytt exempel eller ett motexempel.',
          'Bedöm osäkerhet och förklara vad som skulle kunna ändra slutsatsen.',
        ],
        check: 'Fråga dig: vilken mekanism påstår jag, och vilken evidens stöder den?',
        realWorld: 'När du läser om genteknik, vaccination, klimat eller evolution och ska bedöma vad som är belagt.',
        questions: [
          'Vilken del av förklaringen är observerad och vilken är en modell?',
          'Vad skulle krävas för att motbevisa din förklaring?',
        ],
        misconceptions: [
          { myth: 'Evolution är ett mål som arterna strävar mot.', correction: 'Evolution har inget mål. Urval sker när vissa ärftliga egenskaper ger fler överlevande avkommor i en viss miljö.' },
          { myth: 'Gener bestämmer allt.', correction: 'Gener samspelar med miljön. Många egenskaper påverkas av både arv och levnadsvillkor.' },
        ],
      },
    },
  },

  kemi: {
    essence:
      'Kemi förklarar vad ämnen består av och hur de förändras. Förklaringarna bygger på partikelmodeller: atomer, molekyler, joner och bindningar.',
    why:
      'Kemi hjälper dig att förstå material, mat, medicin, rengöring och miljö. Den tränar säkerhet, mätning och förmågan att skilja på observation och tolkning.',
    connection:
      'Kemin finns i matlagning, rengöring, batterier, läkemedel och återvinning. När ett ämne brinner eller löses upp förändras inte atomerna, de byter partner och ordning.',
    method: 'partikelmodell och systematisk undersökning',
    worked: ['Observera', 'Rita en partikelmodell', 'Förklara reaktionen', 'Kontrollera bevarandet', 'Dra slutsats'],
    bands: {
      lag: {
        focus:
          'Du undersöker materials egenskaper och enkla blandningar. Du lär dig sortera, beskriva och ställa frågor om varför ämnen beter sig olika.',
        steps: [
          'Beskriv vad du ser, känner och luktar försiktigt.',
          'Sortera materialen efter en egenskap i taget.',
          'Jämför två material och berätta vad som skiljer.',
          'Berätta vad du tror och vad du vill undersöka vidare.',
        ],
        check: 'Fråga dig: har jag beskrivit det jag observerade eller det jag tror?',
        realWorld: 'När du blandar saft, tvättar händer eller sorterar sopor.',
        questions: [
          'Varför beter sig två material olika?',
          'Hur kan du undersöka ett material utan att förstöra det?',
        ],
        misconceptions: [
          { myth: 'Socker försvinner när det löses i vatten.', correction: 'Sockret finns kvar som små partiklar i vattnet. Du kan smaka det, och om vattnet avdunstar blir sockret synligt igen.' },
          { myth: 'Allt som ser ut som vatten är vatten.', correction: 'Många vätskor är genomskinliga. Man behöver undersöka egenskaper och aldrig smaka på okända ämnen.' },
        ],
      },
      mellan: {
        focus:
          'Du inför partikelmodellen. Du kopplar observationer till atomer och molekyler och börjar förstå att massa bevaras vid en kemisk reaktion.',
        steps: [
          'Beskriv observationen utan att blanda in en tolkning.',
          'Rita en enkel partikelmodell av det som händer.',
          'Koppla modellen till begrepp som atom, molekyl eller blandning.',
          'Jämför med ett annat försök och bedöm om förklaringen håller.',
        ],
        check: 'Fråga dig: syns samma partiklar före och efter, och var finns de?',
        realWorld: 'När du löser socker, blandar bakpulver eller ser ett batteri ta slut.',
        questions: [
          'Vad händer på partikelnivå som du inte kan se?',
          'Hur vet du att inget ämne har försvunnit?',
        ],
        misconceptions: [
          { myth: 'Atomer försvinner när något brinner.', correction: 'Atomerna finns kvar i nya föreningar, oftast som gaser. Därför ser det ut som att materialet försvinner.' },
          { myth: 'Att lösa upp är samma sak som att smälta.', correction: 'Att lösa upp innebär att partiklarna blandas med ett lösningsmedel. Att smälta är en övergång från fast till flytande form.' },
        ],
      },
      hog: {
        focus:
          'Du arbetar med atomuppbyggnad, periodiska systemet, bindningar, reaktionsformler och energiförändringar. Du kopplar partikelförklaringar till laborationen.',
        steps: [
          'Bestäm vilka ämnen som finns före och efter reaktionen.',
          'Rita och balansera reaktionen på partikelnivå.',
          'Förklara bindningar och energiförändringar med en modell.',
          'Kontrollera massan, laddningen och rimligheten i slutsatsen.',
        ],
        check: 'Fråga dig: stämmer antalet atomer och laddningen på båda sidor?',
        realWorld: 'När du bedömer påståenden om koldioxid, batterier, rengöringsmedel eller återvinning.',
        questions: [
          'Varför räcker det inte att säga att ett ämne försvann?',
          'Vilken modell hjälper mest här, och vilka förenklingar gör den?',
        ],
        misconceptions: [
          { myth: 'Kemiska reaktioner skapar och förstör atomer.', correction: 'Atomer bevaras. De bildar nya föreningar genom att bindningar bryts och bildas.' },
          { myth: 'pH är ett mått på hur mycket syra som finns i procent.', correction: 'pH är en logaritmisk skala för koncentrationen av vätejoner. En ändring på en pH-enhet motsvarar en tiofaldig ändring.' },
        ],
      },
    },
  },

  fysik: {
    essence:
      'Fysik beskriver naturen med storheter, enheter, mätningar och modeller. En modell är en förenkling som hjälper oss förklara och förutsäga, men den har alltid gränser.',
    why:
      'Fysik hjälper dig att förstå rörelse, kraft, energi, ljus, ljud och el. Den tränar förmågan att mäta noggrant, ange enheter och bedöma om ett resultat är rimligt.',
    connection:
      'Fysiken finns i cykling, elnät, musik, väder och rymden. När du bromsar en cykel omvandlas rörelseenergi till värme, och när du tänder en lampa omvandlas elektrisk energi till ljus och värme.',
    method: 'modell, mätning och samband',
    worked: ['Bestäm storheter', 'Rita en modell', 'Mät eller beräkna', 'Bedöm osäkerhet', 'Förklara sambandet'],
    bands: {
      lag: {
        focus:
          'Du undersöker krafter, ljus, ljud och enkla maskiner med konkreta försök. Du beskriver vad som händer och använder ord som kraft, rörelse och energi.',
        steps: [
          'Gör ett försök och beskriv vad som händer.',
          'Jämför två försök där en sak ändras.',
          'Berätta vilken kraft eller vilken energi som är inblandad.',
          'Förklara varför resultatet blev som det blev.',
        ],
        check: 'Fråga dig: ändrade jag bara en sak mellan försöken?',
        realWorld: 'När du sparkar en boll, tänder en lampa eller hör ljud genom en vägg.',
        questions: [
          'Varför stannar bollen till slut?',
          'Hur kan ljud färdas genom ett bord men inte genom tomma luften lika bra?',
        ],
        misconceptions: [
          { myth: 'En boll stannar för att kraften tar slut.', correction: 'Bollen stannar eftersom friktion och luftmotstånd bromsar den. Krafter verkar hela tiden.' },
          { myth: 'Ljus behöver ingen tid för att nå oss.', correction: 'Ljus färdas mycket snabbt men inte oändligt snabbt. Från solen tar det ungefär åtta minuter.' },
        ],
      },
      mellan: {
        focus:
          'Du mäter hastighet, kraft och energi och bygger enkla kretsar. Du börjar se att en förändring i en del påverkar hela systemet.',
        steps: [
          'Bestäm vilken storhet du ska mäta och vilken enhet den har.',
          'Rita en enkel modell av systemet, till exempel en kraftbild eller krets.',
          'Genomför mätningen eller beräkningen och skriv upp värdena.',
          'Jämför med en förutsägelse och förklara avvikelsen.',
        ],
        check: 'Fråga dig: vilken enhet har svaret, och är storleksordningen rimlig?',
        realWorld: 'När du mäter hur fort du springer, kopplar en lampa eller jämför energianvändning hemma.',
        questions: [
          'Vad händer i kretsen om du tar bort en lampa?',
          'Varför blir en backe jobbigare med en tung ryggsäck?',
        ],
        misconceptions: [
          { myth: 'Energi förbrukas när den används.', correction: 'Energi försvinner inte, den omvandlas till andra former, ofta värme. Vi säger att den används, men den bevaras.' },
          { myth: 'Ström och spänning är samma sak.', correction: 'Spänning är skillnaden i elektrisk potential som driver laddningarna. Ström är hur mycket laddning som passerar per sekund.' },
        ],
      },
      hog: {
        focus:
          'Du använder formler och enheter systematiskt. Du analyserar rörelse, elektricitet, vågor och energi med modeller och förklarar varför en beräkning är rimlig.',
        steps: [
          'Bestäm storheter, enheter och systemgräns.',
          'Rita en modell, kraftbild eller krets och motivera förenklingarna.',
          'Genomför beräkningen med enheter och kontrollera dimensionerna.',
          'Bedöm mätosäkerhet och rimlighet och förklara slutsatsen.',
        ],
        check: 'Fråga dig: vilka antaganden gör modellen, och hur påverkar de svaret?',
        realWorld: 'När du bedömer elförbrukning, trafiksäkerhet, ljudnivåer eller påståenden om energi och klimat.',
        questions: [
          'Varför ger två olika modeller olika svar, och vilken passar bäst här?',
          'Hur skulle mätfelet påverka slutsatsen om det blev dubbelt så stort?',
        ],
        misconceptions: [
          { myth: 'Kraft behövs för att hålla en rörelse igång.', correction: 'Enligt Newtons första lag fortsätter en rörelse rakt fram med konstant fart om ingen resultantkraft verkar. Friktion är en kraft som bromsar.' },
          { myth: 'Tyngre föremål faller alltid snabbare.', correction: 'Utan luftmotstånd faller alla föremål med samma acceleration. I luft spelar form och luftmotstånd roll.' },
        ],
      },
    },
  },
};
