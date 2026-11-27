// Områdesegna texter för fysik. Varje område öppnar i en egen mätning eller
// observation och har en egen kärnidé och en egen missuppfattning.

export const fysikAreas = {
  'g4:Krafter och rörelse': {
    open:
      'Du knuffar en boll på grus och på asfalt. Den rullar olika långt. Vad är det som bromsar, och varför stannar bollen till slut?',
    idea:
      'En kraft kan starta, stoppa eller ändra en rörelse, och friktion är en kraft som verkar mot rörelsen mellan ytor. Dag och natt uppstår genom jordens rotation, och årstiderna genom att jordaxeln lutar i förhållande till solsystemets himlakroppar.',
    pitfall: {
      myth: 'Att ett föremål stannar för att kraften tar slut.',
      correction:
        'Föremålet stannar för att en motverkande kraft, oftast friktion, bromsar det. Utan friktion skulle det fortsätta.',
    },
  },
  'g4:Ljus och ljud': {
    open:
      'Du står bakom ett hörn och hör någon prata, men du ser dem inte. Varför når ljudet dig men inte ljuset?',
    idea:
      'Ljus och ljud breder ut sig som vågor, men ljus behöver rak sikt medan ljud kan böjas runt hinder.',
    pitfall: {
      myth: 'Att ljud och ljus färdas lika snabbt.',
      correction:
        'Ljus är mycket snabbare än ljud. Därför ser du blixten före du hör åskan.',
    },
  },
  'g5:Elektricitet': {
    open:
      'Du kopplar en lampa till ett batteri med en sladd och den lyser. Vad måste vara slutet för att strömmen ska gå?',
    idea:
      'En strömkrets måste vara sluten, och ledare släpper igenom ström medan isolatorer stoppar den.',
    pitfall: {
      myth: 'Att strömmen bara behöver gå från batteriet till lampan.',
      correction:
        'Strömmen måste gå hela vägen tillbaka till batteriet. Bryts kretsen någonstans slocknar lampan.',
    },
  },
  'g5:Magnetism': {
    open:
      'Ett gem fastnar på en magnet men ett mynt i aluminium gör det inte. Vad avgör om ett material dras till en magnet?',
    idea:
      'Magnetiska material påverkas av magnetfält, och magnetens poler avgör om krafterna drar till eller stöter bort.',
    pitfall: {
      myth: 'Att magneter drar till alla metaller.',
      correction:
        'Bara vissa material, som järn, kobolt och nickel, är magnetiska. Aluminium och koppar dras inte till en magnet.',
    },
  },
  'g5:Energi i vardagen': {
    open:
      'Du cyklar uppför en backe och rullar sedan ner utan att trampa. Var fanns energin innan du började rulla?',
    idea:
      'Energi byter form men försvinner inte, och lägesenergi i en backe omvandlas till rörelseenergi nedför. Energiflödet går alltid från det varmare till det kallare, nederbörd och vindar drivs av energiflöden i atmosfären, och isolering minskar energiflödet genom en vägg.',
    pitfall: {
      myth: 'Att energi förbrukas när den används.',
      correction:
        'Energi omvandlas till andra former, som värme och ljud. Mängden energi finns kvar, men en del blir mindre användbar.',
    },
  },
  'g6:Kraft och rörelse': {
    open:
      'Du mäter hur långt en leksaksbil kommer på en sekund och sedan på två. Vad säger mätningarna om hastigheten?',
    idea:
      'Hastighet är sträcka per tid, och att mäta med enheter gör det möjligt att jämföra rörelser rättvist. Med instrument mäter du temperatur, kraft och sträcka, och en tabell med enheter gör mätvärdena jämförbara.',
    pitfall: {
      myth: 'Att hastighet och acceleration är samma sak.',
      correction:
        'Hastighet är hur snabbt något rör sig, medan acceleration är hur hastigheten ändras. Ett föremål kan röra sig snabbt utan att accelerera.',
    },
  },
  'g6:Elektriska kretsar': {
    open:
      'Du kopplar två lampor i serie och sedan parallellt. Varför lyser de olika starkt, och vad händer om en lampa går sönder?',
    idea:
      'I en seriekoppling går samma ström genom alla komponenter, medan en parallellkoppling ger varje gren egen väg. Upptäckter om elektricitet och magnetfält har förändrat vardagen, från glödlampan till elmotorn.',
    pitfall: {
      myth: 'Att lampor i serie alltid lyser starkare eftersom de får mer ström.',
      correction:
        'I serie delar lamporna på spänningen. Parallellkoppling ger varje lampa full spänning och därför starkare ljus.',
    },
  },
  'g6:Ljus och ljud': {
    open:
      'Du ser dig i en spegel och hör ett eko i en bergvägg. Vad har reflektionen gemensamt i de två fallen?',
    idea:
      'Både ljus och ljud kan reflekteras, och reflektionslagen beskriver hur vinklar förhåller sig till varandra. I ett experiment med speglar prövar du hur ljuset reflekteras, och dokumentation med bild och tabell gör att någon annan kan upprepa försöket.',
    pitfall: {
      myth: 'Att en spegelvänd bild betyder att spegeln byter höger och vänster.',
      correction:
        'Spegeln byter inte höger och vänster. Den vänder bilden i djupet, och därför ser texten spegelvänd ut.',
    },
  },
  'g6:Energi och hållbarhet': {
    open:
      'En vindkraftpark och ett kolkraftverk ger båda el. Hur kan man jämföra dem rättvist, och vad är effekt?',
    idea:
      'Effekt är energi per tid, och att jämföra energikällor kräver hänsyn till utsläpp, tillgänglighet och verkningsgrad. Det krävs kritisk granskning av påståenden om energikällor, eftersom samma siffra kan betyda olika saker beroende på vad som räknas in.',
    pitfall: {
      myth: 'Att en energikälla utan utsläpp vid drift inte påverkar miljön alls.',
      correction:
        'Tillverkning, markanvändning och avfall räknas också. Bedömningen måste omfatta hela livscykeln.',
    },
  },
  'g7:Rörelse och kraft': {
    open:
      'Du mäter en springande elevs tid på 60 meter och får 10 sekunder. Vad är hastigheten, och hur ser en rörelsegraf ut?',
    idea:
      'Rörelse beskrivs med sträcka, tid och hastighet, och en graf gör förloppet synligt som lutning och läge. Fysikaliska förklaringsmodeller har vuxit fram genom att mäta allt noggrannare, och deras föränderlighet syns i att newtonsk mekanik kompletterats med relativitetsteori.',
    pitfall: {
      myth: 'Att en brant graf alltid betyder att föremålet är långt borta.',
      correction:
        'Branthet visar hastighet, inte position. En brant linje betyder snabb förändring, även om föremålet är nära startpunkten.',
    },
  },
  'g7:Arbete och energi': {
    open:
      'Du lyfter en väska upp på en hylla och bär den sedan tvärs över rummet. När utför du arbete i fysikens mening?',
    idea:
      'Arbete utförs när en kraft flyttar något i kraftens riktning, och energi är förmågan att utföra arbete. Informationssökning och argumentation behövs när du ska bedöma om ett energisparande påstående håller.',
    pitfall: {
      myth: 'Att man utför arbete så fort man blir trött.',
      correction:
        'Att bära en väska horisontellt utför inget arbete i fysikens mening, eftersom kraften är riktad uppåt och rörelsen framåt.',
    },
  },
  'g7:Elektricitet': {
    open:
      'Du byter ut en lampa mot en med högre resistans i samma krets. Varför lyser den svagare, och vad händer med strömmen?',
    idea:
      'Ström, spänning och resistans hänger ihop enligt Ohms lag, där högre resistans ger lägre ström vid samma spänning.',
    pitfall: {
      myth: 'Att resistans är samma sak som ström.',
      correction:
        'Resistans beskriver hur svårt det är för strömmen att passera. Ström är hur mycket laddning som passerar per sekund.',
    },
  },
  'g7:Vågor och ljud': {
    open:
      'En gitarrsträng ger en hög ton och en tjockare sträng en lägre. Vad är det som skiljer sig i vågen?',
    idea:
      'En våg beskrivs av frekvens, våglängd och amplitud, och frekvensen avgör tonhöjden medan amplituden avgör styrkan.',
    pitfall: {
      myth: 'Att starkare ljud alltid har högre tonhöjd.',
      correction:
        'Tonhöjd bestäms av frekvensen och styrka av amplituden. Ett starkt ljud kan vara lågt, och ett svagt kan vara högt.',
    },
  },
  'g8:Kraft och acceleration': {
    open:
      'Du sparkar på en fotboll och på en bowlingkula med samma kraft. Varför får bollen mycket större acceleration?',
    idea:
      'Newtons andra lag säger att accelerationen är proportionell mot kraften och omvänt proportionell mot massan. En rörelseförändring kräver en kraft, och trafiksäkerhet handlar om att bromssträckan växer med hastigheten.',
    pitfall: {
      myth: 'Att en större kraft alltid ger en högre hastighet.',
      correction:
        'Kraft ger acceleration, inte hastighet direkt. Massan avgör hur stor accelerationen blir av en viss kraft.',
    },
  },
  'g8:Elektricitet och magnetism': {
    open:
      'Du lägger en kompass bredvid en strömförande ledning och nålen vrids. Vad visar det om förhållandet mellan el och magnetism?',
    idea:
      'En ström skapar ett magnetfält, och ett föränderligt magnetfält kan i sin tur skapa en ström.',
    pitfall: {
      myth: 'Att magnetism och elektricitet är helt skilda fenomen.',
      correction:
        'De är två sidor av samma elektromagnetiska kraft. Ström ger magnetfält, och rörliga magneter kan ge ström.',
    },
  },
  'g8:Energi och effekt': {
    open:
      'En vattenkokare och en lampa används lika länge, men kokaren drar mycket mer el. Vad skiljer dem?',
    idea:
      'Effekt är energi per tid, och verkningsgrad visar hur stor del av energin som blir användbar. Energins oförstörbarhet innebär att varje energikälla bara flyttar energi mellan former, och strålningsbalans och växthuseffekten förklarar hur jordens temperatur hålls.',
    pitfall: {
      myth: 'Att en apparat med hög effekt alltid använder mest energi.',
      correction:
        'Energin beror på effekt och tid. En kort stund med hög effekt kan göra av med mindre energi än en lång stund med låg.',
    },
  },
  'g8:Optik och vågor': {
    open:
      'En penna i ett glas vatten ser bruten ut vid ytan. Vad händer med ljuset när det går från vatten till luft?',
    idea:
      'Ljus bryts när det går mellan material med olika optisk täthet, och linser använder brytning för att samla ljus.',
    pitfall: {
      myth: 'Att brytning betyder att ljuset studsar.',
      correction:
        'Reflektion är studs mot en yta, medan brytning är ändrad riktning när ljuset passerar in i ett annat material.',
    },
  },
  'g9:Rörelse och krafter i två dimensioner': {
    open:
      'En båt kör rakt över en älv som strömmar åt sidan. Hur påverkas den verkliga färdriktningen, och hur räknar du ut den?',
    idea:
      'Rörelse och kraft är vektorer, och en resultant får du genom att sätta samman komposanter med riktning och storlek.',
    pitfall: {
      myth: 'Att man kan addera hastigheter som vanliga tal utan att ta hänsyn till riktning.',
      correction:
        'Hastigheter har riktning. Kör båten rakt över och strömmen går åt sidan bildar de en vinkel, och resultanten blir längre än varje del.',
    },
  },
  'g9:Elektromagnetism': {
    open:
      'Du rör en magnet genom en spole och en lampa lyser. Vad krävs för att induktionen ska uppstå, och varför räcker det inte att hålla magneten stilla?',
    idea:
      'Elektromagnetisk induktion uppstår när magnetflödet genom en spole förändras, och ändringen driver en ström.',
    pitfall: {
      myth: 'Att en magnet i närheten av en spole alltid ger ström.',
      correction:
        'Det krävs en förändring av flödet. Håller magneten stilla blir det ingen induktion, även om fältet finns där.',
    },
  },
  'g9:Energi, arbete och effekt': {
    open:
      'En hiss lyfter en person 20 meter på 10 sekunder. Hur räknar du ut effekten, och vad säger verkningsgraden?',
    idea:
      'Arbete är kraft gånger sträcka, effekt är arbete per tid, och verkningsgrad jämför nyttig energi med tillförd energi.',
    pitfall: {
      myth: 'Att en motor med hög effekt alltid har hög verkningsgrad.',
      correction:
        'Effekt och verkningsgrad är olika saker. En stark motor kan förlora mycket energi som värme och ändå ha låg verkningsgrad.',
    },
  },
  'g9:Vågor, ljus och ljud': {
    open:
      'Ett ljud får en glasflaska att vibrera och krossas av en hög ton. Varför just vid en viss frekvens?',
    idea:
      'Varje föremål har egenfrekvenser, och vid resonans förstärks svängningen eftersom energin tillförs i rätt takt.',
    pitfall: {
      myth: 'Att starkare ljud alltid krossar glas lättare.',
      correction:
        'Det är frekvensen som avgör. Ligger tonen nära glasets egenfrekvens krävs mindre energi för att svängningen ska växa.',
    },
  },
  'g9:Atom- och kärnfysik': {
    open:
      'Ett radioaktivt ämne halveras på 20 år. Hur mycket finns kvar efter 60 år, och varför avtar strålningen inte linjärt?',
    idea:
      'Radioaktivt sönderfall är slumpmässigt men följer en halveringstid, så mängden avtar exponentiellt. Universums uppkomst och utveckling förklaras med samma fysik som styr kärnpartiklarna.',
    pitfall: {
      myth: 'Att hälften av det som finns kvar försvinner varje halveringstid, så att allt är borta efter två.',
      correction:
        'Efter två halveringstider finns en fjärdedel kvar, efter tre en åttondel. Mängden närmar sig noll men tar aldrig slut exakt.',
    },
  },
  'g9:Fysikens metoder och modeller': {
    open:
      'Två mätningar av samma längd ger 12,3 cm och 12,5 cm. Vad beror skillnaden på, och hur redovisar du den?',
    idea:
      'Mätningar har osäkerhet, och en modell är en förenkling vars giltighet måste prövas mot verkligheten. En partikelmodell förklarar tryck, volym och densitet, undersökningsbara frågor styr planeringen och resultaten sammanställs i rapporter.',
    pitfall: {
      myth: 'Att ett exakt siffervärde betyder att mätningen är exakt.',
      correction:
        'Mätinstrument har begränsad noggrannhet. Du ska ange osäkerhet och inte fler siffror än mätningen kan bära.',
    },
  },
};
