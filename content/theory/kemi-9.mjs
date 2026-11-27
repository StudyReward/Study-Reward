/**
 * Kemi åk 9 – kapitel med färdigskriven teori enligt Lgr22.
 * Samma struktur som åk 4–8: introduktion, tre delområden, begrepp,
 * genomfört exempel, samband, sammanfattning, provpunkter,
 * missuppfattning, undersökning och bedömning.
 */
export const kemi9 = {
  'Organisk kemi: alkoholer, syror och estrar': {
    figures: ['funktionella-grupper'],
    intro: [
      'Funktionella grupper ger organiska molekyler sina egenskaper. Alkoholer, karboxylsyror och estrar är centrala grupper som förekommer i bränslen, livsmedel och läkemedel.',
      'I det här kapitlet lär du dig känna igen grupperna, förklara deras egenskaper och skriva enkla reaktioner där de bildas.',
    ],
    parts: [
      {
        heading: 'Alkoholer',
        paragraphs: [
          'Kolatomens fyra bindningar ger organiska molekyler möjlighet att bilda kedjor och ringar. Alkoholer har en hydroxigrupp som ger vätebindningar och därmed högre kokpunkt än motsvarande kolväte. Etanol och metanol är blandbara med vatten eftersom de är polära.',
          'Metanol är giftigt eftersom det bryts ned till myrsyra i kroppen, medan etanol påverkar nervsystemet. Skillnaden visar att små strukturella skillnader kan ge helt olika biologiska effekter.',
          'Alkoholer delas in efter hur många kolgrammar som sitter på den kolatom som bär hydroxylgruppen. Primära alkoholer oxideras lättast, tertiära nästan inte alls under samma betingelser.',
          'Hydroxylgruppen ger vätebindningar mellan molekylerna, vilket höjer kokpunkten jämfört med kolväten av samma storlek. Därför är etanol en vätska medan etan är en gas.',
          'Metanol och etanol är blandbara med vatten, medan butanol bara löser sig delvis och längre alkoholer knappt alls. Lösligheten styrs av förhållandet mellan den polära gruppen och den opolära kedjan.',
          'Etanol framställs genom jäsning av socker med jäst eller industriellt genom addition av vatten till eten. Vid jäsning avstannar processen när alkoholhalten blir för hög för jästen.',
        ],
      },
      {
        heading: 'Karboxylsyror och estrar',
        paragraphs: [
          'Karboxylsyror har en sur grupp som avger en vätejon. Ättiksyra är en svag syra som ger sur smak, och fettsyror bygger upp fetter i kroppen och i livsmedel.',
          'När en karboxylsyra reagerar med en alkohol bildas en ester och vatten. Reaktionen kallas esterbildning och katalyseras av syra, och estrarna ger ofta fruktiga dofter.',
          'Karboxylsyror är svaga syror eftersom bara en liten del av molekylerna avger sin proton i vatten. Vid samma koncentration får de därför högre pH än saltsyra.',
          'Fetter är estrar av glycerol och långa fettsyror, och deras egenskaper beror på om fettsyrorna är mättade eller omättade. Omättade fetter är oftast flytande vid rumstemperatur.',
          'En ester bildas när karboxylsyra och alkohol reagerar under avspaltning av vatten. Namnet byggs av alkoholens stam följt av syrans ändelse -oat, som etylacetat.',
          'Estrar kan hydrolyseras tillbaka till syra och alkohol. I basisk miljö drivs hydrolysen till fullo, vilket är förklaringen till att fett kan förtvålas med natriumhydroxid.',
        ],
      },
      {
        heading: 'Reaktioner och tillämpningar',
        paragraphs: [
          'Alkoholer kan oxideras till aldehyder och vidare till karboxylsyror. Det förklarar varför vin som står öppet kan smaka surt, eftersom etanol oxideras till ättiksyra.',
          'Estrar används som smakämnen, lösningsmedel och mjukgörare i plaster. Kunskap om grupperna gör det möjligt att förutsäga egenskaper och förstå innehållsförteckningar.',
          'Vid oxidation av etanol bildas först acetaldehyd och därefter ättiksyra. Det är samma förlopp som när vin blir surt, men där sker det med hjälp av bakterier.',
          'Förtvålning är en hydrolys av fett i basisk miljö och ger tvål och glycerol. Tvålen fungerar eftersom molekylen har en vattenlöslig och en fettlöslig ände.',
          'Esters används som lösningsmedel, smakämnen och mjukgörare i plaster. Många fruktdofter är estrar, som etylbutanoat med ananassmak.',
          'I industrin utnyttjas jämvikten vid esterbildning genom att vattnet avlägsnas kontinuerligt. Då förskjuts jämvikten mot ester och utbytet blir högre.',
        ],
      },
    ],
    concepts: [
      { term: 'alkohol', text: 'Organisk förening med hydroxigrupp, som etanol.' },
      { term: 'karboxylsyra', text: 'Organisk syra med karboxylgrupp, som ättiksyra.' },
      { term: 'ester', text: 'Förening som bildas av en syra och en alkohol och ofta doftar fruktigt.' },
      { term: 'esterbildning', text: 'Reaktion där karboxylsyra och alkohol bildar ester och vatten.' },
      { term: 'oxidation', text: 'När ett ämne avger elektroner, till exempel när en alkohol blir en syra.' },
    ],
    example: {
      title: 'Genomfört exempel: skriv en esterbildning',
      steps: [
        { label: '1. Välj syra', text: 'Ättiksyra och etanol används.' },
        { label: '2. Bestäm produkter', text: 'Etylacetat och vatten bildas.' },
        { label: '3. Skriv formeln', text: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.' },
        { label: '4. Förklara katalys', text: 'Ett syratillskott påskyndar reaktionen.' },
        { label: '5. Slutsats', text: 'Esterbildning är en jämviktsreaktion som avger vatten.' },
      ],
    },
    connections: [
      'Organisk kemi knyter ihop bränslen, livsmedel och läkemedel och förklarar hur struktur styr egenskaper.',
      'Kapitlet förbereder arbetet med biokemi, polymerer och läkemedelskemi senare i åk 9.',
    ],
    summary: [
      'Alkoholer och karboxylsyror är polära och reagerar med varandra till estrar och vatten. Hydroxigruppen ger vätebindningar och högre kokpunkt.',
      'Alkoholer kan oxideras till syror, och estrar används som smak- och lösningsmedel i vardagen.',
    ],
    exam: [
      'Kunna känna igen alkohol, karboxylsyra och ester.',
      'Kunna förklara varför etanol är blandbar med vatten.',
      'Kunna skriva en esterbildning.',
      'Kunna förklara varför vin kan bli surt.',
      'Kunna ge tre användningsområden för estrar.',
      'Kunna resonera om varför metanol är farligare än etanol.',
    ],
    process: {
      title: 'Identifiera och omvandla en syreinnehållande förening',
      steps: [
        { label: '1. Bestäm kolkedjan', text: 'Räkna kolatomerna i längsta kedjan och avgör om den är mättad eller omättad. Kedjan ger ämnet dess löslighet och kokpunkt.' },
        { label: '2. Läs den funktionella gruppen', text: '–OH ger alkohol, –COOH ger karboxylsyra och –COO– ger ester. Gruppen bestämmer vilka reaktioner ämnet kan delta i.' },
        { label: '3. Bestäm alkoholens klass', text: 'Sitter hydroxylgruppen på en kolatom med en, två eller tre kolgrammar? Primär, sekundär och tertiär alkohol oxideras olika lätt.' },
        { label: '4. Välj reaktion', text: 'Oxidation av en alkohol ger aldehyd eller karboxylsyra, medan syra och alkohol tillsammans ger ester. Reaktionen avgör vilken produkt som bildas.' },
        { label: '5. Kontrollera reaktionsvillkoren', text: 'Esterbildning kräver värme och katalysator, medan oxidation av etanol kan ske med syre och enzym. Villkoren styr om reaktionen blir praktiskt genomförbar.' },
        { label: '6. Bedöm produkten', text: 'Jämför produktens egenskaper med utgångsämnet, som lukt, löslighet och surhet. Ändringen ska följa av den grupp som bildats.' },
      ],
      note: 'Samma kolkedja kan ge helt olika ämnen beroende på grupp och oxidationsgrad. Därför måste både kedja och grupp anges när en förening beskrivs.',
    },
    model: {
      title: 'Modell: funktionella grupper och oxidation',
      formula: 'primär alkohol → aldehyd → karboxylsyra      syra + alkohol ⇌ ester + vatten',
      symbols: [
        { symbol: '–OH', meaning: 'hydroxylgrupp som ger alkoholer och vätebindningar' },
        { symbol: '–COOH', meaning: 'karboxylgrupp som avger proton och ger sura egenskaper' },
        { symbol: '–COO–', meaning: 'estergrupp som bildas under vattenavspaltning' },
        { symbol: 'oxidation', meaning: 'att alkoholen avger elektroner och får fler syrebindningar' },
      ],
      note: 'Esterbildning är en jämviktsreaktion: vattnet måste avlägsnas för att jämvikten ska förskjutas mot ester. Därför används ofta vattenfria betingelser eller överskott av en reaktant.',
    },
    misconceptions: [
      { myth: 'Alla alkoholer är lösliga i vatten i alla proportioner.', correction: 'Bara korta alkoholer blandar sig helt med vatten. När kolkedjan blir längre dominerar den opolära delen och lösligheten minskar kraftigt.' },
      { myth: 'En alkohol kan inte oxideras vid rumstemperatur.', correction: 'Etanol oxideras sakta av syre i luften och snabbt av bakterier i vinäger. Oxidationen kräver alltså inte hög temperatur, bara rätt förutsättningar.' },
      { myth: 'Estrar är salter.', correction: 'En ester är en kovalent förening, inte en jonförening. Den bildas av en syra och en alkohol och innehåller ingen metalljon.' },
      { myth: 'Tvål bildas av fett och saltsyra.', correction: 'Tvål bildas när fett kokas med natriumhydroxid, en bas. Då spjälkas fettet till glycerol och fettsyrasalter, som är tvål.' },
    ],

    pitfall: {
      myth: 'Att alla alkoholer är drickbara och att estrar är samma sak som syror.',
      correction: 'Metanol är giftigt, och estrar är en egen ämnesgrupp som bildas av syra och alkohol.',
    },
    inquiry: 'Framställ en ester och beskriv doften. Jämför med en kontroll utan syrakatalys.',
    assessment: 'Du visar att du kan området när du kan identifiera grupperna och förklara deras reaktioner.',
  },

  'Fetter, kolhydrater och proteiner': {
    figures: ['naringsamnen'],
    intro: [
      'Kroppens viktigaste näringsämnen är kolhydrater, fetter och proteiner. De byggs upp av mindre enheter och bryts ned i matsmältningen genom hydrolys.',
      'I det här kapitlet lär du dig om näringsämnenas struktur och hur kemin förklarar deras funktion i kroppen.',
    ],
    parts: [
      {
        heading: 'Kolhydrater',
        paragraphs: [
          'Sockerarter är små kolhydrater, medan stärkelse och cellulosa är polymerer av glukos. Cellulosa kan vi inte bryta ned eftersom vår amylas inte känner igen bindningstypen, men den är viktig som fiber.',
          'Vid hydrolys bryts stärkelse ned till glukos som tas upp i blodet. Därför ger snabba kolhydrater ett snabbt blodsockerlyft.',
          'Kolhydrater byggs av sockerarter och delas in efter antalet enheter. Glukos är en monosackarid, sackaros en disackarid och stärkelse en polysackarid med tusentals enheter.',
          'Stärkelse och cellulosa består båda av glukos men binds samman på olika sätt. Människor kan bryta ned stärkelse men inte cellulosa, eftersom vi saknar rätt enzym.',
          'Blodsockret regleras av hormoner som insulin, vilket gör kolhydraternas nedbrytningshastighet viktig. Långsamma kolhydrater ger en jämnare höjning än snabba sockerarter.',
          'Vid fullständig förbränning av kolhydrater bildas koldioxid och vatten. Energimängden per gram är lägre än för fett, eftersom kolhydraterna redan innehåller syre.',
          'Kostfibrer är kolhydrater som inte bryts ned i tunntarmen men som ändå påverkar matsmältningen. De ger tarmbakterierna substrat och bromsar upptaget av socker.',
          'Vid mjölksyrajäsning omvandlas glukos till mjölksyra, vilket används vid tillverkning av yoghurt. Även surdeg bygger på samma typ av bakteriell omvandling.',
        ],
      },
      {
        heading: 'Fetter',
        paragraphs: [
          'Fetter är estrar av glycerol och fettsyror. Mättade fettsyror har bara enkelbindningar och är fastare, medan omättade har dubbelbindningar och är mer flytande.',
          'Fett lagrar energi effektivt och bygger cellmembran. Transfetter bildas vid industriell härdning och har visat sig öka risken för hjärt-kärlsjukdom.',
          'Ett fett är en triglycerid, alltså glycerol förenad med tre fettsyror genom esterbindningar. Fettsyrornas längd och mättnad avgör fetets konsistens.',
          'Mättade fettsyror har bara enkelbindningar och ger fasta fetter, medan omättade har dubbelbindningar och ger flytande oljor. Dubbelbindningen gör kedjan böjd så att molekylerna inte packas tätt.',
          'Fetter lagrar energi effektivt och skyddar organ, men de är också råvara för hormoner och cellmembran. Kroppen kan bilda fett ur överskott av kolhydrater.',
          'Härdning av olja sker genom att väte adderas över dubbelbindningarna, vilket gör oljan fastare. Vid ofullständig härdning kan transfetter bildas, som är ogynnsamma för hälsan.',
        ],
      },
      {
        heading: 'Proteiner',
        paragraphs: [
          'Proteiner byggs av aminosyror i långa kedjor som viks till bestämda former. Formen avgör funktionen, och en liten förändring kan göra proteinet overksamt.',
          'Kroppen behöver aminosyror för att bygga enzymer, hormoner och strukturer. Vissa aminosyror måste komma från maten och kallas essentiella.',
          'Proteiner är kedjor av aminosyror som binds samman med peptidbindningar. Ordningen av aminosyror bestäms av DNA och ger proteinet dess form och funktion.',
          'Formen är avgörande: ett enzym passar bara sitt substrat om ytan har rätt struktur. Vid denaturering förstörs formen och funktionen går förlorad.',
          'Nio aminosyror måste tillföras via maten eftersom kroppen inte kan bilda dem själv. Proteinkvaliteten beror därför på om alla dessa finns i tillräcklig mängd.',
          'Proteiner fungerar som enzymer, transportmolekyler och byggmaterial i kroppen. De kan också användas som energi om kolhydrater och fett inte räcker till.',
          'Varje aminosyra har en aminogrupp och en karboxylgrupp, vilket gör att den kan kopplas ihop med nästa. Sidokedjan varierar och ger aminosyran dess egenskaper.',
          'Enzymer sänker aktiveringsenergin för reaktioner i kroppen och kan återanvändas. Därför räcker en liten mängd enzym för att omvandla stora mängder substrat.',
        ],
      },
    ],
    concepts: [
      { term: 'polymer', text: 'Stor molekyl uppbyggd av många mindre enheter.' },
      { term: 'hydrolys', text: 'Nedbrytning av en stor molekyl med hjälp av vatten.' },
      { term: 'fettsyra', text: 'Lång kolkedja med syragrupp som bygger upp fetter.' },
      { term: 'aminosyra', text: 'Byggsten i proteiner.' },
      { term: 'essentiell aminosyra', text: 'Aminosyra som kroppen inte kan bilda själv och måste få via maten.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför näringsämnen',
      steps: [
        { label: '1. Bestäm byggstenar', text: 'Stärkelse byggs av glukos, protein av aminosyror.' },
        { label: '2. Undersök nedbrytning', text: 'Båda bryts ned genom hydrolys med enzymer.' },
        { label: '3. Jämför energi', text: 'Fett ger mer energi per gram än kolhydrater.' },
        { label: '4. Koppla till funktion', text: 'Protein bygger struktur, fett lagrar energi.' },
        { label: '5. Slutsats', text: 'Struktur och funktion hänger samman.' },
      ],
    },
    connections: [
      'Biokemi knyter ihop organisk kemi med näringslära och förklarar kostråd och sjukdomar.',
      'Kapitlet förbereder arbetet med ämnesomsättning och läkemedelskemi.',
    ],
    summary: [
      'Kolhydrater, fetter och proteiner är polymerer eller estrar som bryts ned genom hydrolys. Cellulosa kan människan inte smälta men fungerar som fiber.',
      'Mättade och omättade fettsyror har olika egenskaper, och proteiners form avgör deras funktion. Essentiella aminosyror måste komma från maten.',
    ],
    exam: [
      'Kunna ge byggstenarna i kolhydrater, fetter och proteiner.',
      'Kunna förklara vad hydrolys innebär.',
      'Kunna förklara varför cellulosa inte smälts.',
      'Kunna skilja på mättade och omättade fettsyror.',
      'Kunna förklara vad en essentiell aminosyra är.',
      'Kunna resonera om varför proteinets form är viktig.',
    ],
    process: {
      title: 'Analysera ett livsmedel ur kemisk synvinkel',
      steps: [
        { label: '1. Bestäm näringsämnena', text: 'Ta reda på vilka kolhydrater, fetter och proteiner som ingår. Varje grupp har egen struktur och eget energivärde.' },
        { label: '2. Läs kolhydraternas storlek', text: 'Skilj på enkla sockerarter, disackarider och polysackarider. Storleken avgör hur snabbt ämnet tas upp i kroppen.' },
        { label: '3. Bedöm fetternas mättnad', text: 'Undersök om fettsyrorna är mättade eller omättade. Mättnadsgraden påverkar både smältpunkt och hälsoeffekter.' },
        { label: '4. Kontrollera proteinets byggstenar', text: 'Se vilka aminosyror proteinet innehåller och om alla essentiella finns. Kroppen kan inte bilda alla aminosyror själv.' },
        { label: '5. Koppla struktur till egenskap', text: 'Förklara varför stärkelse klibbar, varför olja flyter och varför äggvita stelnar vid uppvärmning. Egenskaperna följer av molekylernas form.' },
        { label: '6. Värdera näringsinnehållet', text: 'Jämför energimängd och sammansättning med behovet. Bedömningen ska bygga på helheten, inte på ett enskilt näringsämne.' },
      ],
      note: 'Alla tre näringsgrupperna är polymerer eller byggda av upprepade enheter. Det är därför de kan brytas ned till mindre delar i matsmältningen och tas upp i blodet.',
    },
    model: {
      title: 'Modell: näringsämnenas byggstenar',
      formula: 'kolhydrat → monosackarid   fett → glycerol + fettsyror   protein → aminosyror',
      symbols: [
        { symbol: 'monosackarid', meaning: 'enkel sockerart som glukos, byggsten i kolhydrater' },
        { symbol: 'triglycerid', meaning: 'fettmolekyl av glycerol och tre fettsyror' },
        { symbol: 'peptidbindning', meaning: 'bindningen mellan två aminosyror i ett protein' },
        { symbol: 'denaturering', meaning: 'att proteinets form förstörs av värme, syra eller salt' },
      ],
      note: 'Peptidbindningen bildas under avspaltning av vatten, precis som vid kondensationspolymerisation. Proteinet är alltså en kondensationspolymer av aminosyror.',
    },
    misconceptions: [
      { myth: 'Allt fett är skadligt.', correction: 'Fett behövs för att kroppen ska kunna ta upp fettlösliga vitaminer och bygga cellmembran. Det är mängden och typen av fett som spelar roll.' },
      { myth: 'Protein i pulver är kemiskt annorlunda än protein i mat.', correction: 'Proteinet är uppbyggt av samma aminosyror oavsett källa. Skillnaden ligger i sammansättning och i vad som följer med i produkten.' },
      { myth: 'Socker är alltid enkla kolhydrater.', correction: 'Socker som livsmedelsbeteckning omfattar även disackarider som sackaros. I kemisk mening är socker ett samlingsnamn för flera olika föreningar.' },
      { myth: 'Ett protein förstörs helt när mjölk kokas.', correction: 'Proteinets form ändras vid denaturering, men aminosyrorna finns kvar. Därför är kokt mjölk fortfarande näringsrik.' },
    ],

    pitfall: {
      myth: 'Att fett alltid är skadligt och att alla kolhydrater ger snabbt blodsockerlyft.',
      correction: 'Omättade fetter behövs i kroppen, och komplexa kolhydrater ger långsammare upptag.',
    },
    inquiry: 'Testa nedbrytning av stärkelse med amylas och jämför med cellulosa. Förklara skillnaden.',
    assessment: 'Du visar att du kan området när du kan förklara näringsämnenas struktur och funktion.',
  },

  'Kemiska beräkningar: lösningar och titrering': {
    figures: ['titrering'],
    intro: [
      'Kemiska beräkningar kräver ordning: enheter, mol och reaktionsförhållanden. Vid titrering används dessa beräkningar för att bestämma en okänd koncentration.',
      'I det här kapitlet lär du dig genomföra beräkningar med lösningar och titrerdata och bedöma resultatets säkerhet.',
    ],
    parts: [
      {
        heading: 'Från massa till koncentration',
        paragraphs: [
          'Beräkningen går från vägd massa via molmassa till mol och vidare till koncentration med volymen. Enheterna måste vara konsekventa, oftast mol och kubikdecimeter.',
          'Vid beredning av en lösning är mätkolvens volym avgörande. Noggrannheten i koncentrationen beror på både våg och volymmätning.',
          'Vid beredning av en lösning med känd halt vägs ämnet upp och löses i mätkolv till bestämd volym. Koncentrationen beräknas ur massan, molmassan och volymen.',
          'Mätkolvens volym är kalibrerad vid en bestämd temperatur, oftast tjugo grader. Vid avvikande temperatur ändras volymen något och därmed koncentrationen marginellt.',
          'Stammlösningar med hög halt späds för att ge lösningar med lägre koncentration. Vid spädning är mängden ämne oförändrad, vilket ger sambandet c₁V₁ = c₂V₂.',
          'Koncentrationen anges i mol per liter, men i praktiken används också massa per volym. Omräkningen kräver molmassan och är densamma som vid all stökiometri.',
          'Vid invägning av ett ämne som innehåller kristallvatten måste vattnet räknas in i molmassan. Annars blir den verkliga halten i lösningen lägre än den beräknade.',
          'Hygroskopiska ämnen tar upp fukt från luften och måste vägas i sluten behållare. Ett sådant ämne ger annars för hög massa och därmed för hög beräknad koncentration.',
        ],
      },
      {
        heading: 'Titrering',
        paragraphs: [
          'Vid titrering tillsätts en lösning med känd koncentration tills reaktionen är fullständig. Volymen som gått åt ger mängden, och med reaktionsformelns molförhållande beräknas den okända koncentrationen.',
          'Indikatorn visar när ekvivalenspunkten nås genom färgomslag. För noggrannhet görs flera titreringar och medelvärdet används.',
          'Titrering används för att bestämma halten av ett ämne genom att tillsätta en lösning med känd koncentration tills reaktionen är fullständig. Metoden kräver att reaktionen går snabbt och har en tydlig slutpunkt.',
          'Byretten ger noggrann volymmätning, medan pipetten ger en exakt provvolym. Båda måste vara rena och avläsas på ögonhöjd för att resultatet ska bli tillförlitligt.',
          'Indikatorn väljs efter reaktionens ekvivalenspunkt. För en stark syra mot stark bas passar fenolftalein, medan andra kombinationer kräver annan indikator.',
          'Resultatet beräknas genom att gå från volym och koncentration till mol, sedan via molförhållandet till provets mängd. Först därefter beräknas provets koncentration.',
        ],
      },
      {
        heading: 'Felkällor och rimlighet',
        paragraphs: [
          'Felkällor är luftblåsor i byretten, avläsningsfel och droppar på byrettens kant. Systematiska fel ger avvikelse åt samma håll, slumpmässiga varierar mellan försöken.',
          'Rimlighetsbedömning innebär att jämföra resultatet med förväntat värde och kontrollera storleksordningen. Ett orimligt svar tyder på fel i enheter eller molförhållande.',
          'Felkällor vid titrering är avläsningsfel, droppstorlek vid omslaget och föroreningar i lösningarna. Även indikatorns eget omslag bidrar till en liten systematisk avvikelse.',
          'Systematiska fel förskjuter alla resultat åt samma håll, medan slumpfel ger spridning mellan upprepade försök. Båda typerna ska redovisas separat.',
          'Rimlighetsbedömning innebär att jämföra resultatet med förväntad storleksordning. Ett pH-värde på 12 från en utspädd syra avslöjar direkt att något gått fel.',
          'Vid rapportering anges medelvärde, spridning och antal mätningar. Utan den informationen går det inte att bedöma om skillnader mellan prover är verkliga.',
          'Provet kan innehålla flera syror, vilket gör att den första omslagspunkten inte motsvarar den totala mängden. Då behövs flera indikatorer eller en pH-kurva för att tolka resultatet.',
          'Vid utvärdering av en titrering jämförs resultatet med en kontroll av känd halt. Stämmer kontrollen kan metoden användas på okända prover med samma noggrannhet.',
        ],
      },
    ],
    concepts: [
      { term: 'molaritet', text: 'Koncentration i mol löst ämne per liter lösning.' },
      { term: 'titrering', text: 'Metod där en lösning med känd koncentration används för att bestämma en okänd halt.' },
      { term: 'ekvivalenspunkt', text: 'Den punkt där mängderna reagerat fullständigt.' },
      { term: 'indikator', text: 'Ämne som byter färg vid en bestämd pH-nivå.' },
      { term: 'molförhållande', text: 'Förhållandet mellan mängderna i en balanserad reaktionsformel.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna okänd halt',
      steps: [
        { label: '1. Läs data', text: '20,0 cm³ syra titreras med 0,100 mol/dm³ bas.' },
        { label: '2. Beräkna basmängd', text: '0,100 · 0,0150 = 0,00150 mol.' },
        { label: '3. Använd förhållandet', text: 'Reaktionen är ett till ett, så syran är 0,00150 mol.' },
        { label: '4. Beräkna koncentration', text: '0,00150 / 0,0200 = 0,0750 mol/dm³.' },
        { label: '5. Bedöm', text: 'Värdet kontrolleras mot förväntad halt och felkällor diskuteras.' },
      ],
    },
    connections: [
      'Beräkningarna används i all kemisk analys och knyter ihop laborationer med industriell kvalitetskontroll.',
      'Kapitlet förbereder arbetet med jämvikter och analytiska metoder.',
    ],
    summary: [
      'Beräkningar kräver konsekventa enheter och omvandling via mol. Titrering använder molförhållandet för att bestämma okänd koncentration.',
      'Flera titreringar och rimlighetsbedömning minskar risken för felaktiga slutsatser.',
    ],
    exam: [
      'Kunna beräkna koncentration från massa och volym.',
      'Kunna beskriva en titrering.',
      'Kunna förklara vad ekvivalenspunkten är.',
      'Kunna beräkna okänd koncentration från titrerdata.',
      'Kunna ge tre felkällor vid titrering.',
      'Kunna bedöma om ett resultat är rimligt.',
    ],
    process: {
      title: 'Utför en titrering och beräkna halten',
      steps: [
        { label: '1. Bered lösningarna', text: 'Väg upp och lös det fasta ämnet i mätkolv så att koncentrationen blir känd. Titrantens halt måste vara noggrant bestämd.' },
        { label: '2. Mät upp provet', text: 'Pipettera en exakt volym av provet till en mätkolv. Volymen ska vara känd med samma noggrannhet som byrettens avläsning.' },
        { label: '3. Tillsätt indikator', text: 'Några droppar indikator visar när reaktionen är fullständig. Indikatorn ska ha omslag i det pH-intervall som motsvarar ekvivalenspunkten.' },
        { label: '4. Titrera droppvis', text: 'Låt titranten rinna ned under ständig omrörning och minska takten nära omslaget. Färgen ska hålla i sig i minst trettio sekunder.' },
        { label: '5. Läs av volymen', text: 'Läs av byretten på ögonhöjd med menisken som referens. Skillnaden mot startvärdet är den förbrukade volymen.' },
        { label: '6. Beräkna halten', text: 'Räkna mol titrant med n = c · V och använd molförhållandet för att få mol prov. Dividera med provets volym för att få koncentrationen.' },
      ],
      note: 'Ekvivalenspunkten är den teoretiska punkten där mängderna precis motsvarar varandra. Omslagspunkten är den volym där indikatorn synligt byter färg och ligger nära men inte exakt på ekvivalenspunkten.',
    },
    model: {
      title: 'Modell: titreringsberäkning',
      formula: 'n(titrant) = c · V        n(prov) = n(titrant) / molförhållande        c(prov) = n(prov) / V(prov)',
      symbols: [
        { symbol: 'c', meaning: 'koncentration i mol per liter för titrant eller prov' },
        { symbol: 'V', meaning: 'volym i liter, avläst i byrett respektive pipetterad' },
        { symbol: 'molförhållande', meaning: 'förhållandet mellan titrant och prov i reaktionsformeln' },
        { symbol: 'ekvivalenspunkt', meaning: 'den volym där mängderna av titrant och prov precis motsvarar varandra' },
      ],
      note: 'Vid enprotoniga syror och baser är molförhållandet 1:1, men för svavelsyra går det åt två mol hydroxid per mol syra. Formeln måste alltid balanseras först.',
    },
    misconceptions: [
      { myth: 'Omslagspunkten och ekvivalenspunkten är alltid identiska.', correction: 'Indikatorn byter färg strax före eller efter den teoretiska punkten. Skillnaden är liten men bidrar till mätosäkerheten i resultatet.' },
      { myth: 'Det går lika bra att titrera snabbt mot slutet.', correction: 'Nära omslaget förbrukas mycket små volymer för stora pH-ändringar. Därför måste titreringen ske droppvis för att inte passera punkten.' },
      { myth: 'Volymen kan anges i milliliter direkt i formeln.', correction: 'Koncentrationen är mol per liter, så volymen måste räknas om till liter. Annars blir resultatet tusen gånger fel.' },
      { myth: 'Ett titreringsresultat är exakt eftersom byretten är graderad.', correction: 'Resultatet påverkas av avläsningsfel, indikatorns omslag och renheten i lösningarna. Därför anges resultatet med en osäkerhet.' },
    ],

    pitfall: {
      myth: 'Att man kan använda massor direkt i molförhållandet och att en titrering räcker för ett säkert svar.',
      correction: 'Molförhållandet gäller mol, och upprepade titreringar behövs för tillförlitlighet.',
    },
    inquiry: 'Titrera ättiksyra i ättika och jämför resultatet med innehållsförteckningen.',
    assessment: 'Du visar att du kan området när du kan genomföra och bedöma kemiska beräkningar i laboration.',
  },

  'Gaser och gaslagen': {
    figures: ['gaslagen'],
    intro: [
      'Gaser beskrivs med tryck, volym, temperatur och mängd. Sambanden mellan storheterna förklarar varför en ballong sväller i värme och varför en behållare kan sprängas vid uppvärmning.',
      'I det här kapitlet lär du dig använda gaslagen och förklara gasers beteende med partikelmodellen.',
    ],
    parts: [
      {
        heading: 'Partikelmodellen för gaser',
        paragraphs: [
          'Gaspartiklar rör sig snabbt och fyller hela behållaren. Trycket uppstår genom kollisioner med väggarna, och högre temperatur ger snabbare partiklar och högre tryck.',
          'Vid konstant temperatur ger halverad volym dubbelt tryck, eftersom kollisionerna blir tätare. Det är grunden för att en spruta kan komprimeras men inte en vätska.',
          'I en gas rör sig molekylerna fritt och fyller hela behållaren. Avståndet mellan molekylerna är stort jämfört med deras egen storlek, vilket förklarar att gaser är lätta att komprimera.',
          'Trycket uppstår när molekylerna kolliderar med behållarens väggar. Fler kollisioner per yta och större rörelseenergi ger högre tryck.',
          'Temperaturen är ett mått på molekylernas genomsnittliga rörelseenergi. Vid absolut nollpunkt upphör rörelsen i modellen, vilket är skälet till att skalan börjar där.',
          'Gasmolekyler blandar sig spontant med varandra genom diffusion. Därför sprids en doft i ett rum utan att någon rör om i luften.',
        ],
      },
      {
        heading: 'Allmänna gaslagen',
        paragraphs: [
          'Gaslagen kopplar tryck, volym, mängd och absolut temperatur. Temperaturen måste anges i kelvin, eftersom skalan börjar vid absolut nollpunkt.',
          'Med gaslagen kan du beräkna hur volymen ändras vid tryck- eller temperaturförändring, eller hur många mol en gasmängd innehåller vid givna betingelser.',
          'Allmänna gaslagen knyter ihop tryck, volym, substansmängd och temperatur i en enda ekvation. Den gäller för ideala gaser, alltså gaser där molekylernas egen volym försummas.',
          'Vid konstant temperatur är tryck och volym omvänt proportionella, vilket kallas Boyles lag. Halveras volymen fördubblas trycket om temperaturen hålls oförändrad.',
          'Vid konstant tryck ökar volymen proportionellt mot temperaturen i kelvin, vilket kallas Charles lag. En ballong som värms expanderar därför.',
          'Gaskonstanten R gör att enheterna hänger ihop. Används tryck i pascal ska volymen anges i kubikmeter, medan liter passar med kilopascal.',
        ],
      },
      {
        heading: 'Gaser i vardag och teknik',
        paragraphs: [
          'Gaslagar används vid andning, dykning och i förbränningsmotorer. Vid dykning ökar trycket med djupet, vilket påverkar hur gaser löses i blodet.',
          'Säker hantering av gasflaskor kräver kunskap om tryck och temperatur. Uppvärmning av en sluten behållare kan ge farligt högt tryck.',
          'Lufttrycket minskar med höjden eftersom färre luftmolekyler finns ovanför. Därför måste flygplanets kabin trycksättas och vandrare på hög höjd använda syrgas.',
          'Gasflaskor innehåller komprimerad gas under högt tryck, vilket gör att mycket gas ryms i liten volym. Vid uppvärmning ökar trycket ytterligare, vilket är skälet till särskilda förvaringsregler.',
          'I förbränningsmotorer expanderar heta gaser och driver kolven. Sambandet mellan temperatur, tryck och volym är grunden för motorns arbete.',
          'Gaslager och gasnät kräver noggrann tryckreglering, eftersom både för lågt och för högt tryck kan ge driftstopp. Regleringen bygger på samma lagar som i laboratoriet.',
          'Dykare måste ta hänsyn till att trycket ökar snabbt nedåt och att gaser löser sig bättre i blodet vid högt tryck. Därför används särskilda gasblandningar på stora djup.',
          'I andningsapparater regleras luftflödet så att användaren får rätt mängd oavsett djup. Regleringen bygger på att gastrycket förändras med omgivningens tryck.',
        ],
      },
    ],
    concepts: [
      { term: 'tryck', text: 'Kraft per area från gaspartiklars kollisioner med behållaren.' },
      { term: 'absolut temperatur', text: 'Temperatur i kelvin, räknat från absolut nollpunkt.' },
      { term: 'allmänna gaslagen', text: 'Sambandet mellan tryck, volym, mängd och temperatur för en gas.' },
      { term: 'partialtryck', text: 'En gas andel av det totala trycket i en blandning.' },
      { term: 'molvolym', text: 'Volymen av ett mol gas vid givna betingelser.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna ny volym',
      steps: [
        { label: '1. Läs startvärden', text: '2,0 dm³ gas vid 300 K värms till 450 K.' },
        { label: '2. Anta konstant tryck', text: 'Då är volymen proportionell mot temperaturen.' },
        { label: '3. Beräkna', text: 'V₂ = 2,0 · 450 / 300 = 3,0 dm³.' },
        { label: '4. Kontrollera', text: 'Temperaturen ökar 1,5 gånger och volymen likaså.' },
        { label: '5. Slutsats', text: 'Gasen utvidgas vid uppvärmning om trycket är konstant.' },
      ],
    },
    connections: [
      'Gaslagar knyter ihop partikelmodellen med teknik, medicin och säkerhet.',
      'Kapitlet förbereder arbetet med termokemi och jämvikter där gaser ingår.',
    ],
    summary: [
      'Gasers tryck beror på partiklarnas kollisioner, och högre temperatur ger högre tryck. Allmänna gaslagen binder samman tryck, volym, mängd och temperatur i kelvin.',
      'Gaslagar förklarar ballonger, dykning och varför slutna behållare kan sprängas vid uppvärmning.',
    ],
    exam: [
      'Kunna förklara tryck med partikelmodellen.',
      'Kunna förklara varför temperaturen anges i kelvin.',
      'Kunna beräkna volymförändring vid temperaturändring.',
      'Kunna förklara vad partialtryck är.',
      'Kunna ge exempel på gasers betydelse i tekniken.',
      'Kunna resonera om risker med uppvärmda gasbehållare.',
    ],
    process: {
      title: 'Räkna med gaser enligt allmänna gaslagen',
      steps: [
        { label: '1. Lista storheterna', text: 'Skriv upp tryck, volym, substansmängd och temperatur med enheter. Alla fyra behövs för att gaslagen ska kunna användas.' },
        { label: '2. Räkna om temperaturen', text: 'Omvandla grader celsius till kelvin genom att addera 273. Gaslagen bygger på absolut temperatur och ger fel svar annars.' },
        { label: '3. Räkna om volymen', text: 'Ange volymen i liter och trycket i pascal eller kilopascal konsekvent. Enheterna måste stämma med gaskonstanten.' },
        { label: '4. Välj formelform', text: 'Lös ut den storhet som efterfrågas ur p · V = n · R · T. Vid jämförelse mellan två tillstånd kan storheterna som är konstanta strykas.' },
        { label: '5. Sätt in värdena', text: 'Beräkna med gaskonstanten 8,31 J per mol och kelvin. Håll ordning på tiopotenserna, eftersom felen annars blir stora.' },
        { label: '6. Kontrollera rimligheten', text: 'Jämför svaret med ett mol gas vid rumstemperatur, som upptar omkring 24 liter. Avviker svaret kraftigt har någon enhet tolkats fel.' },
      ],
      note: 'Allmänna gaslagen gäller bäst vid lågt tryck och måttlig temperatur, där gasmolekylerna är långt ifrån varandra. Vid högt tryck börjar molekylernas egen volym spela roll och modellen blir sämre.',
    },
    model: {
      title: 'Modell: allmänna gaslagen',
      formula: 'p · V = n · R · T        R = 8,31 J/(mol · K)',
      symbols: [
        { symbol: 'p', meaning: 'tryck i pascal, där 1 atmosfär är ungefär 101 kPa' },
        { symbol: 'V', meaning: 'volym i liter, eller i kubikmeter om trycket anges i pascal' },
        { symbol: 'n', meaning: 'substansmängd gas i mol' },
        { symbol: 'T', meaning: 'absolut temperatur i kelvin, alltså grader celsius plus 273' },
      ],
      note: 'Vid konstant temperatur gäller p₁V₁ = p₂V₂, och vid konstant tryck gäller V₁/T₁ = V₂/T₂. Dessa specialfall är gaslagen med en storhet bortförhandlad.',
    },
    misconceptions: [
      { myth: 'Temperaturen kan anges i grader celsius i gaslagen.', correction: 'Gaslagen kräver absolut temperatur i kelvin. Med celsius blir kvoten fel, och vid noll grader skulle volymen bli noll.' },
      { myth: 'En gas försvinner när den lämnar behållaren.', correction: 'Gasen sprids i omgivningen men molekylerna finns kvar. Massan bevaras, även om koncentrationen blir mycket låg.' },
      { myth: 'Alla gaser väger ingenting.', correction: 'Gas har massa, men densiteten är låg. Ett mol koldioxid väger 44 gram, vilket märks när gasen samlas i en behållare.' },
      { myth: 'Gaslagen gäller exakt vid alla tryck.', correction: 'Vid höga tryck och låga temperaturer avviker verkliga gaser från modellen. Då måste molekylernas storlek och krafter dem emellan beaktas.' },
    ],

    pitfall: {
      myth: 'Att gaslagen kan användas med temperaturen i grader Celsius och att gasmängden alltid är konstant i en öppen behållare.',
      correction: 'Temperaturen måste anges i kelvin, och i en öppen behållare kan mängden gas ändras.',
    },
    inquiry: 'Mät hur en ballongs omkrets ändras vid olika temperaturer och jämför med gaslagen.',
    assessment: 'Du visar att du kan området när du kan förklara och beräkna gasers beteende.',
  },

  'Termokemi: entalpi och energidiagram': {
    figures: ['energidiagram'],
    intro: [
      'Termokemi handlar om energi som tas upp eller avges i kemiska reaktioner. Med entalpi kan energiförändringen anges som ett tal och jämföras mellan reaktioner.',
      'I det här kapitlet lär du dig tolka energidiagram och beräkna värmemängder och entalpiförändringar.',
    ],
    parts: [
      {
        heading: 'Entalpi och tecken',
        paragraphs: [
          'Entalpi är ett mått på systemets energiinnehåll. Vid exoterm reaktion minskar entalpin och entalpiförändringen är negativ, eftersom energi avges till omgivningen.',
          'Vid endoterm reaktion ökar entalpin och entalpiförändringen är positiv. Tecknet är alltså avgörande: minus betyder avgiven energi, plus betyder upptagen energi.',
          'Entalpi är ett mått på systemets energiinnehåll vid konstant tryck. Ändringen ΔH anger hur mycket energi som avges eller tas upp när reaktanter blir produkter.',
          'Ett negativt ΔH betyder att produkterna har lägre entalpi än reaktanterna och att energi lämnar systemet. Reaktionen kallas då exoterm och omgivningen värms.',
          'Entalpi mäts i kilojoule per mol och avser en bestämd reaktion med angivna aggregationstillstånd. Utan formel och tillstånd är värdet inte entydigt.',
          'Eftersom entalpi är en tillståndsfunktion kan delreaktioner adderas. Det gör att entalpier kan beräknas för reaktioner som är svåra att mäta direkt.',
        ],
      },
      {
        heading: 'Kalorimetri',
        paragraphs: [
          'Vid kalorimetri mäts temperaturändringen i en känd mängd vatten för att beräkna avgiven eller upptagen värme. Resultatet jämförs med tabellvärden för att bedöma förluster.',
          'Värmeförluster till omgivningen gör att uppmätta värden ofta är lägre än teoretiska. Därför behövs isolering och rimlighetsbedömning av resultatet.',
          'Kalorimetri innebär att värmeutbytet vid en reaktion mäts i en isolerad behållare. Ur temperaturändringen och vätskans massa beräknas värmemängden.',
          'Vattnets värmekapacitet på 4,18 joule per gram och kelvin används ofta som referens. Värdet anger hur mycket energi som behövs för att höja temperaturen ett gram en grad.',
          'Behållarens egen värmekapacitet påverkar resultatet och kan bestämmas genom kalibrering. Utan kalibrering blir det beräknade värdet systematiskt för lågt.',
          'Noggrannheten begränsas av värmeläckage och av att reaktionen kanske inte går till fullo. Därför anges resultatet med osäkerhet och jämförs med tabellvärde.',
        ],
      },
      {
        heading: 'Bindningsenergi',
        paragraphs: [
          'En reaktion är exoterm om de nya bindningarna är starkare än de gamla sammanlagt. Energin som frigörs när nya bindningar bildas är då större än energin som krävs för att bryta de gamla.',
          'Bindningsenergier förklarar varför förbränning av kolväten ger mycket energi: starka bindningar i koldioxid och vatten bildas. Kunskapen används vid val av bränsle och vid energiberäkningar.',
          'Bindningsenergi är den energi som krävs för att bryta en bindning i gasfas. Starkare bindningar ger högre bindningsenergi och mer energi frigörs när de bildas.',
          'Vid en reaktion bryts bindningar i reaktanterna och nya bildas i produkterna. Är energin som frigörs större än den som tillförs blir reaktionen exoterm.',
          'Bindningsenergier kan användas för att uppskatta ΔH utan att göra försök. Uppskattningen blir ungefärlig eftersom bindningsenergier varierar mellan molekyler.',
          'Skillnaden mellan beräknad och uppmätt entalpi visar hur mycket modellen förenklar. Det är ett exempel på att en modell har ett giltighetsområde.',
          'Vid beräkning av entalpi från bindningsenergier antas att alla bindningar av samma slag har samma energi. Det gör svaret ungefärligt men användbart för att jämföra reaktioner.',
          'Förbränningsvärme anges ofta per kilogram bränsle i tekniska sammanhang. Då kan bränslen med olika molmassa jämföras rättvist.',
        ],
      },
    ],
    concepts: [
      { term: 'entalpi', text: 'Mått på ett systems energiinnehåll vid konstant tryck.' },
      { term: 'entalpiförändring', text: 'Skillnaden i entalpi mellan produkter och reaktanter.' },
      { term: 'kalorimetri', text: 'Mätning av värmemängder vid kemiska reaktioner.' },
      { term: 'bindningsenergi', text: 'Den energi som krävs för att bryta en bindning.' },
      { term: 'exoterm', text: 'Reaktion som avger energi, med negativ entalpiförändring.' },
    ],
    example: {
      title: 'Genomfört exempel: beräkna entalpiförändring',
      steps: [
        { label: '1. Väg bränslet', text: '0,20 g metanol förbränns.' },
        { label: '2. Mät vattnet', text: '200 g vatten värms 12 grader.' },
        { label: '3. Beräkna värme', text: '4,18 · 200 · 12 ≈ 10 kJ.' },
        { label: '4. Per mol', text: '0,20 g metanol är 0,00625 mol, vilket ger cirka 1600 kJ per mol.' },
        { label: '5. Jämför', text: 'Avvikelsen från tabellvärdet förklaras av värmeförluster.' },
      ],
    },
    connections: [
      'Termokemi knyter ihop kemiska reaktioner med energi och förklarar bränslens energiinnehåll och samhällets energival.',
      'Kapitlet förbereder arbetet med jämvikt och energifrågor i kemisk industri.',
    ],
    summary: [
      'Entalpi anger energiinnehåll, och tecknet på entalpiförändringen visar om reaktionen är exoterm eller endoterm.',
      'Kalorimetri mäter värmemängder, och bindningsenergier förklarar varför vissa reaktioner avger mycket energi.',
    ],
    exam: [
      'Kunna förklara vad entalpi är.',
      'Kunna tolka tecknet på en entalpiförändring.',
      'Kunna beskriva en kalorimetrisk mätning.',
      'Kunna beräkna värmemängd från temperaturändring.',
      'Kunna förklara varför förbränning är exoterm.',
      'Kunna resonera om felkällor i en energimätning.',
    ],
    process: {
      title: 'Bestäm en reaktions entalpi experimentellt',
      steps: [
        { label: '1. Välj reaktion och mängd', text: 'Bestäm vilken reaktion som ska undersökas och hur mycket av varje ämne som ska användas. Mängderna styr vilken entalpi som kan beräknas.' },
        { label: '2. Isolera systemet', text: 'Använd en kalorimeter som minskar värmeutbytet med omgivningen. Utan isolering blir den uppmätta värmemängden för låg.' },
        { label: '3. Mät temperaturen före', text: 'Låt temperaturen stabiliseras och läs av noggrant. Startvärdet är referens för hela beräkningen.' },
        { label: '4. Blanda och följa förloppet', text: 'Sätt igång reaktionen och rör om. Läs av den högsta eller lägsta temperaturen innan systemet börjar närma sig rumstemperatur.' },
        { label: '5. Beräkna värmemängden', text: 'Använd q = c · m · ΔT för lösningen och dela med antalet mol reaktant. Då fås entalpin i kilojoule per mol.' },
        { label: '6. Jämför med tabellvärde', text: 'Jämför resultatet med litteraturvärdet och förklara avvikelsen. Värmeförluster och förenklade antaganden ger oftast ett lägre värde.' },
      ],
      note: 'Entalpin anges per mol och beror på vilken reaktion som avses. Därför måste reaktionsformeln och aggregationstillstånden anges tillsammans med värdet.',
    },
    model: {
      title: 'Modell: entalpi och bindningsenergi',
      formula: 'ΔH = ΣH(bindningar brutna) − ΣH(bindningar bildade)',
      symbols: [
        { symbol: 'ΔH', meaning: 'entalpiändring i kJ per mol, negativ för exoterma reaktioner' },
        { symbol: 'H', meaning: 'entalpi, ett mått på systemets energiinnehåll vid konstant tryck' },
        { symbol: 'bindningsenergi', meaning: 'energin som krävs för att bryta en bestämd bindning i gasfas' },
        { symbol: 'kalorimeter', meaning: 'isolerad behållare där värmeutbytet vid en reaktion mäts' },
      ],
      note: 'Entalpin är en tillståndsfunktion: den beror bara på start- och sluttillstånd, inte på vägen dit. Därför kan reaktioner kombineras och deras entalpier adderas.',
    },
    misconceptions: [
      { myth: 'Entalpin beror på hur snabbt reaktionen sker.', correction: 'Entalpin beskriver skillnaden mellan start- och sluttillstånd. Två försök med samma reaktion ger samma ΔH även om hastigheten skiljer sig.' },
      { myth: 'Ett negativt ΔH betyder att reaktionen är farlig.', correction: 'Tecknet anger bara att energi avges till omgivningen. Många ofarliga reaktioner, som att släcka törst med sockerlösning, är exoterma.' },
      { myth: 'Bindningsenergi kan mätas för bindningar i vätska direkt.', correction: 'Bindningsenergier anges för gasfas, eftersom vätskans mellanmolekylära krafter annars blandas in. Därför krävs korrigeringar vid beräkningar på vätskor.' },
      { myth: 'En kalorimeter ger exakt samma värde som tabellen.', correction: 'Värmeförluster, behållarens värmekapacitet och ofullständig reaktion gör att det uppmätta värdet avviker. Avvikelsen ska diskuteras, inte döljas.' },
    ],

    pitfall: {
      myth: 'Att positiv entalpiförändring betyder att reaktionen ger värme och att katalysatorer ändrar entalpin.',
      correction: 'Positiv entalpiförändring betyder att energi tas upp, och katalysatorer ändrar inte entalpin.',
    },
    inquiry: 'Bestäm energiinnehållet i ett bränsle med kalorimeter och jämför med tabellvärde.',
    assessment: 'Du visar att du kan området när du kan tolka och beräkna energiförändringar i reaktioner.',
  },

  'Syra-bas-jämvikt och buffrar': {
    figures: ['ph-skala'],
    intro: [
      'Syror och baser bildar jämvikter i vatten, och styrkan anges med syrakonstant. Buffrar håller pH stabilt eftersom de innehåller både en svag syra och dess bas.',
      'I det här kapitlet lär du dig om jämvikter i syra-bas-system och vad som avgör en lösnings buffertförmåga.',
    ],
    parts: [
      {
        heading: 'Svag syra och jämvikt',
        paragraphs: [
          'En svag syra avger bara en del av sina vätejoner. Vid jämvikt finns både syran och dess bas kvar i lösningen, och förhållandet bestämmer pH.',
          'Syrakonstanten beskriver hur stark syran är. Ju högre värde, desto mer av syran är protolyserad och desto lägre pH ger samma koncentration.',
          'En svag syra avger bara en del av sina protoner, och i lösningen ställer sig en jämvikt in mellan syran och dess rest. Jämvikten förklarar varför pH blir högre än för en stark syra av samma koncentration.',
          'Syrastyrkan anges med pKa, där lågt värde betyder starkare syra. Ättiksyra har pKa omkring 4,8 och är därför betydligt svagare än saltsyra.',
          'I en lösning av en svag syra gäller att halten vätejoner är mycket lägre än syrans formella koncentration. Därför kan koncentrationen inte användas direkt i pH-beräkningen.',
          'Tillsätts saltet av samma syra ökar halten av syraresten, vilket förskjuter jämvikten. Det är grunden för buffertverkan och för att pH kan styras i en lösning.',
        ],
      },
      {
        heading: 'Buffertar',
        paragraphs: [
          'En buffert motstår pH-förändringar eftersom tillsatt syra tas upp av buffertens bas och tillsatt bas neutraliseras av buffertens syra. Kapaciteten beror på mängden buffertämne.',
          'Blodet buffras av koldioxid-bikarbonat-systemet och av proteiner. Vid kraftig rubbning kan kroppen inte kompensera, vilket kan vara livshotande.',
          'En buffert består av en svag syra och dess korresponderande bas i ungefär lika stora mängder. Tillsätts syra tar basen upp protonerna, och tillsätts bas avger syran protoner.',
          'Buffertkapaciteten är störst när förhållandet mellan syra och bas är nära ett. Ju längre från detta förhållande lösningen ligger, desto mindre tillsats krävs för att pH ska skifta.',
          'Blodet buffras av kolsyra och bikarbonat och hålls nära pH 7,4. Även äggviteämnen och fosfat bidrar till att stabilisera pH i celler och vävnader.',
          'Buffertar används i läkemedel, odlingsmedier och livsmedel där pH måste vara stabilt. Valet av buffert beror på vilket pH som ska hållas och vilka ämnen som får finnas i produkten.',
        ],
      },
      {
        heading: 'Mätning och tillämpning',
        paragraphs: [
          'pH mäts med indikator eller pH-meter, och vid titrering kan buffertområdet ses som en flack del av titrerkurvan. Kurvans form visar var bufferten är verksam.',
          'Buffrar används i läkemedel, livsmedel och laboratorier för att hålla stabila betingelser. Därför är kunskap om jämvikter avgörande för reproducerbara resultat.',
          'pH mäts med en elektrod som ger en spänning proportionell mot vätejonaktiviteten. Mätaren måste kalibreras mot buffertar med kända pH-värden före användning.',
          'Vid mätning i buffertar är det viktigt att elektroden är ren och att lösningen rörs om. Föroreningar och stillastående vätska ger långsamma och felaktiga svar.',
          'I akvarier och pooler overvakas pH eftersom djuren och desinfektionen är känsliga för skiftningar. Buffertar i vattnet dämpar förändringar men måste kontrolleras regelbundet.',
          'Vid jämförelse av mätningar anges både värde och osäkerhet. En skillnad på några hundradelar är ofta mindre än mätarens egen osäkerhet.',
        ],
      },
    ],
    concepts: [
      { term: 'syrakonstant', text: 'Ett mått på hur stark en syra är.' },
      { term: 'protolys', text: 'När en syra avger en vätejon till vatten.' },
      { term: 'buffert', text: 'Lösning av svag syra och dess bas som motstår pH-förändringar.' },
      { term: 'buffertkapacitet', text: 'Hur mycket syra eller bas en buffert kan ta upp utan stor pH-ändring.' },
      { term: 'titrerkurva', text: 'Graf över pH som funktion av tillsatt volym vid titrering.' },
    ],
    example: {
      title: 'Genomfört exempel: tolka en titrerkurva',
      steps: [
        { label: '1. Läs start', text: 'Kurvan börjar vid lågt pH, alltså en syra.' },
        { label: '2. Hitta flack del', text: 'Ett område där pH ändras långsamt visar buffert.' },
        { label: '3. Hitta omslag', text: 'En brant del visar ekvivalenspunkten.' },
        { label: '4. Bestäm volym', text: 'Volymen vid omslaget ger mängden bas.' },
        { label: '5. Slutsats', text: 'Kurvans form ger information om syrans styrka och buffert.' },
      ],
    },
    connections: [
      'Syra-bas-jämvikt knyter ihop jämviktslära med kroppens reglering och laborativ noggrannhet.',
      'Kapitlet förbereder arbetet med analytisk kemi och läkemedelsformulering.',
    ],
    summary: [
      'Svag syra jämviktas med sin bas, och syrakonstanten anger styrkan. Buffrar innehåller både syra och bas och motstår pH-ändringar.',
      'Blodet buffras av karbonatsystemet, och titrerkurvor visar buffertområde och ekvivalenspunkt.',
    ],
    exam: [
      'Kunna förklara vad en svag syra är.',
      'Kunna förklara vad syrakonstanten beskriver.',
      'Kunna förklara hur en buffert fungerar.',
      'Kunna ge exempel på en buffert i kroppen.',
      'Kunna tolka en titrerkurva.',
      'Kunna resonera om buffertkapacitet.',
    ],
    process: {
      title: 'Analysera en buffertlösning',
      steps: [
        { label: '1. Identifiera syra-bas-paret', text: 'Bestäm vilken svag syra och vilken bas som ingår i bufferten. Paret måste höra ihop, som ättiksyra och acetatjon.' },
        { label: '2. Jämför mängderna', text: 'Kontrollera förhållandet mellan syra och bas i lösningen. Buffertkapaciteten blir bäst när mängderna är ungefär lika stora.' },
        { label: '3. Mät pH före tillsats', text: 'Läs av pH med kalibrerad mätare. Utgångsvärdet ska ligga nära syrans pKa-värde för att bufferten ska fungera.' },
        { label: '4. Tillsätt syra eller bas', text: 'Tillsätt en liten mängd stark syra eller bas och mät pH igen. Förändringen ska vara mycket mindre än i en obuffrad lösning.' },
        { label: '5. Beräkna förändringen', text: 'Jämför pH-skiftet med det som skulle uppstå utan buffert. Skillnaden visar buffertens förmåga att dämpa förändringen.' },
        { label: '6. Bedöm kapaciteten', text: 'Överbelasta bufferten genom att tillsätta mer syra eller bas. När pH skiftar kraftigt är kapaciteten förbrukad.' },
      ],
      note: 'En buffert fungerar bara inom ungefär en pH-enhet från syrans pKa-värde. Utanför det intervallet ändras pH nästan som i en obuffrad lösning.',
    },
    model: {
      title: 'Modell: svag syra och buffert',
      formula: 'HA ⇌ H⁺ + A⁻        pH ≈ pKa + lg([A⁻]/[HA])',
      symbols: [
        { symbol: 'HA', meaning: 'den svaga syran som bara delvis avger protoner' },
        { symbol: 'A⁻', meaning: 'syran rest, som kan ta upp protoner och därför verkar som bas' },
        { symbol: 'pKa', meaning: 'ett mått på syrans styrka, där lågt värde betyder starkare syra' },
        { symbol: 'buffertkapacitet', meaning: 'hur mycket syra eller bas en buffert kan ta emot innan pH ändras kraftigt' },
      ],
      note: 'Förhållandet mellan A⁻ och HA bestämmer pH, inte koncentrationerna var för sig. Därför kan en buffert spädas utan att pH ändras nämnvärt.',
    },
    misconceptions: [
      { myth: 'En buffert håller pH exakt konstant.', correction: 'Bufferten dämpar förändringen men kan inte stoppa den helt. Vid tillräckligt stor tillsats ändras pH ändå, och kapaciteten är förbrukad.' },
      { myth: 'Utspädning ändrar pH i en buffert kraftigt.', correction: 'Vid utspädning minskar både syra och bas lika mycket, så förhållandet dem emellan är nästan oförändrat. Därför ändras pH bara lite.' },
      { myth: 'En stark syra kan användas som buffertkomponent.', correction: 'Buffertar byggs av svaga syror och deras salter, eftersom de kan ta upp och avge protoner. En stark syra avger alla protoner och kan inte dämpa förändringar.' },
      { myth: 'pH 7 är alltid neutralt oavsett temperatur.', correction: 'Neutralt pH beror på vattnets jonprodukt, som ändras med temperaturen. Vid andra temperaturer än 25 grader är neutralpunkten inte exakt 7.' },
    ],

    pitfall: {
      myth: 'Att en buffert håller pH exakt konstant oavsett hur mycket syra som tillsätts.',
      correction: 'En buffert motstår förändringar men har begränsad kapacitet och kan överbelastas.',
    },
    inquiry: 'Jämför pH-förändring i vatten och i en buffertlösning när syra tillsätts droppvis.',
    assessment: 'Du visar att du kan området när du kan förklara syra-bas-jämvikt och buffrars funktion.',
  },

  'Elektrokemi: batterier och korrosion': {
    figures: ['galvanisk-cell', 'rost'],
    intro: [
      'Elektrokemi kopplar samman kemiska reaktioner med elektrisk ström. Batterier omvandlar kemisk energi till el, medan korrosion är en oönskad elektrokemisk process som bryter ned metaller.',
      'I det här kapitlet lär du dig om celler, spänning och hur metaller kan skyddas mot korrosion.',
    ],
    parts: [
      {
        heading: 'Batteriets uppbyggnad',
        paragraphs: [
          'Ett batteri har två elektroder i elektrolyt. Vid anoden sker oxidation och vid katoden reduktion, och elektronerna går genom den yttre kretsen medan joner vandrar i elektrolyten.',
          'Spänningen beror på skillnaden i reaktivitet mellan elektroderna. När reaktanterna förbrukas minskar spänningen och batteriet är urladdat.',
          'Ett batteri består av två elektroder i en elektrolyt, där en oxidation sker vid anoden och en reduktion vid katoden. Elektronerna tvingas genom den yttre kretsen eftersom elektrolyten leder joner men inte elektroner.',
          'Spänningen bestäms av skillnaden i elektrodernas benägenhet att avge elektroner. Ju längre ifrån varandra materialen ligger, desto högre cellspänning.',
          'Elektrolyten kan vara en vattenlösning eller ett fast material, beroende på batterityp. I litiumjonbatterier vandrar litiumjoner mellan elektroderna vid laddning och urladdning.',
          'Batteriets inre resistans begränsar hur stor ström som kan tas ut. Därför sjunker spänningen när belastningen ökar, och en del energi blir värme i stället för arbete.',
        ],
      },
      {
        heading: 'Laddning och livslängd',
        paragraphs: [
          'I ett laddningsbart batteri kan reaktionen drivas bakåt med yttre spänning. Verkningsgraden är lägre än 100 procent eftersom en del energi blir värme.',
          'Livslängden påverkas av temperatur, laddningsmönster och antal cykler. Därför är hantering och återvinning viktiga för både prestanda och miljö.',
          'Vid laddning tillförs elektrisk energi och reaktionen drivs baklänges. Jonerna förflyttas tillbaka till den elektrod de kom ifrån, och batteriet kan användas igen.',
          'Varje cykel sliter på materialen genom sidoreaktioner och förändringar i strukturen. Kapaciteten minskar därför gradvis och batteriet får till slut för kort räckvidd.',
          'Djup urladdning och hög temperatur påskyndar åldrandet. Därför håller batterier längre om de förvaras svalt och inte laddas ur helt varje gång.',
          'Snabbladdning ger mer värme, vilket kräver kylning och noggrann styrning. Utan kontroll kan cellen skadas eller i värsta fall börja brinna.',
          'Temperaturen påverkar både kapaciteten och åldrandet: i kyla sjunker den tillgängliga energin tillfälligt, medan värme påskyndar den permanenta nedbrytningen.',
          'Vid återvinning av batterier separeras metallerna och kan användas i nya celler. Processen kräver energi men minskar behovet av nytt uttag av litium och kobolt.',
        ],
      },
      {
        heading: 'Korrosion och skydd',
        paragraphs: [
          'Järn rostar när det oxideras i närvaro av syre och vatten. Salt påskyndar processen eftersom det ökar ledningsförmågan i vattenfilmen.',
          'Skydd kan ske med målning, förzinkning eller genom att koppla järnet till en oädlare metall som oxideras först. Det senare kallas katodiskt skydd och används i rör och fartyg.',
          'Korrosion är en redoxreaktion där metallen oxideras av syre och vatten. Vid rost bildas järnoxid, som har större volym än metallen och därför spränger ytbeläggningar.',
          'Salt påskyndar korrosionen eftersom det ökar ledningsförmågan i vattnet på ytan. Därför rostar bilar snabbare i kustmiljö och på saltade vintervägar.',
          'Skydd kan ske med färg, som hindrar syre från att nå metallen, eller med ett offerskydd som zink. Zink oxideras före järnet och skyddar även där skiktet är skadat.',
          'Rostfritt stål innehåller krom som bildar ett tunt oxideskikt på ytan. Skiktet gör materialet betydligt mer beständigt, men det kan skadas av kloridrika miljöer.',
        ],
      },
    ],
    concepts: [
      { term: 'elektrod', text: 'Ledare i ett batteri där oxidation eller reduktion sker.' },
      { term: 'elektrolyt', text: 'Jonledande vätska eller gel i ett batteri.' },
      { term: 'korrosion', text: 'Nedbrytning av metall genom elektrokemiska reaktioner.' },
      { term: 'förzinkning', text: 'Beläggning av zink som skyddar stål mot rost.' },
      { term: 'katodiskt skydd', text: 'Skydd där en oädlare metall oxideras i stället för konstruktionsmaterialet.' },
    ],
    example: {
      title: 'Genomfört exempel: förklara rostskydd',
      steps: [
        { label: '1. Problem', text: 'En stålplåt rostar i fuktig miljö.' },
        { label: '2. Välj åtgärd', text: 'Plåten förzinkas.' },
        { label: '3. Förklara', text: 'Zink är oädlare och oxideras före järnet.' },
        { label: '4. Bedöm', text: 'Skyddet håller tills zinklagret förbrukats.' },
        { label: '5. Slutsats', text: 'Materialval och skikt skyddar genom elektrokemiska principer.' },
      ],
    },
    connections: [
      'Elektrokemi knyter ihop redox med energilagring, materialteknik och resursfrågor.',
      'Kapitlet förbereder arbetet med hållbar energilagring och återvinning.',
    ],
    summary: [
      'Batterier bygger på oxidation vid anoden och reduktion vid katoden, och spänningen beror på elektrodernas reaktivitet.',
      'Korrosion är en elektrokemisk nedbrytning som kan bromsas med målning, förzinkning eller katodiskt skydd.',
    ],
    exam: [
      'Kunna beskriva ett batteris uppbyggnad.',
      'Kunna förklara var oxidation och reduktion sker.',
      'Kunna förklara varför spänningen avtar vid urladdning.',
      'Kunna förklara varför salt påskyndar rost.',
      'Kunna ge tre metoder för rostskydd.',
      'Kunna resonera om batteriers miljöpåverkan.',
    ],
    process: {
      title: 'Analysera ett batteri och bedöm dess begränsningar',
      steps: [
        { label: '1. Identifiera halvcellerna', text: 'Ta reda på vilka material som används i anoden och katoden. Skillnaden i ädelhet ger cellens spänning.' },
        { label: '2. Bestäm vilken reaktion som sker', text: 'Vid anoden sker oxidation och vid katoden reduktion. Elektronerna går genom den yttre kretsen medan jonerna vandrar i elektrolyten.' },
        { label: '3. Kontrollera elektrolyten', text: 'Se vilken jonledande vätska som används och vilka joner som kan vandra. Elektrolyten måste tillåta jontransport men hindra kortslutning.' },
        { label: '4. Mät spänningen', text: 'Mät cellspänningen med voltmeter utan belastning och under belastning. Skillnaden visar batteriets inre resistans.' },
        { label: '5. Bedöm kapaciteten', text: 'Följ hur länge batteriet kan leverera en given ström. Kapaciteten anges i amperetimmar och minskar med antalet cykler.' },
        { label: '6. Värdera livscykeln', text: 'Jämför energimängd, livslängd och materialåtgång. Bedömningen ska omfatta både användning och återvinning.' },
      ],
      note: 'Ett laddningsbart batteri är en galvanisk cell som kan drivas baklänges. Vid laddning fungerar anoden som katod och reaktionen återställs delvis, men aldrig helt.',
    },
    model: {
      title: 'Modell: batteri och korrosion',
      formula: 'cell: anod oxideras, katod reduceras        korrosion: Fe → Fe²⁺ + 2e⁻',
      symbols: [
        { symbol: 'anod', meaning: 'elektrod där oxidation sker, negativ pol i en galvanisk cell' },
        { symbol: 'katod', meaning: 'elektrod där reduktion sker, positiv pol i en galvanisk cell' },
        { symbol: 'elektrolyt', meaning: 'jonledande vätska som sluter kretsen inuti batteriet' },
        { symbol: 'offerskydd', meaning: 'metall som oxideras i stället för konstruktionsmetallen' },
      ],
      note: 'Korrosion kräver både syre och vatten för att gå snabbt. Därför rostar järn långsamt i torr luft men snabbt i fuktig miljö med salt, som på vintervägar.',
    },
    misconceptions: [
      { myth: 'Ett batteri lagrar elektroner.', correction: 'Batteriet lagrar kemisk energi som omvandlas till elektrisk när kretsen sluts. Antalet elektroner i metallen är i stort sett oförändrat.' },
      { myth: 'Ett urladdat batteri väger mindre än ett laddat.', correction: 'Massan ändras bara marginellt, eftersom reaktionen sker inom batteriet. Energin lagras i kemiska bindningar, inte som förbrukat material.' },
      { myth: 'Rost är ett skyddande lager.', correction: 'Rost bildar ett poröst lager som släpper igenom syre och vatten. Därför fortsätter korrosionen under rostskiktet tills metallen är genomfrätt.' },
      { myth: 'Galvanisering fungerar genom att zink är hårdare än järn.', correction: 'Zink skyddar genom att oxideras före järnet, alltså som offerskydd. Även repor i skiktet skyddas så länge zink finns kvar i närheten.' },
    ],

    pitfall: {
      myth: 'Att ett batteri lagrar el som sådan och att rost bara beror på syre.',
      correction: 'Batteriet lagrar kemisk energi, och rost kräver både syre, vatten och ledande miljö.',
    },
    inquiry: 'Undersök rostbildning på järnspikar i vatten, saltlösning och torr miljö. Förklara skillnaderna.',
    assessment: 'Du visar att du kan området när du kan förklara batterier och korrosion med redox.',
  },

  'Kemiska material och hållbar utveckling': {
    figures: ['atervinning'],
    intro: [
      'Material valjs efter egenskaper som hållfasthet, vikt, ledningsförmåga och beständighet. Samtidigt påverkar utvinning, tillverkning och avfall miljö och resurser.',
      'I det här kapitlet lär du dig jämföra material och resonera om hållbar materialanvändning.',
    ],
    parts: [
      {
        heading: 'Materialgrupper',
        paragraphs: [
          'Metaller, keramer, polymerer och kompositer har olika egenskaper. Kompositer kombinerar material för att få fördelar från flera, som lätt vikt och hög hållfasthet.',
          'Valet påverkar konstruktionens livslängd och möjlighet till reparation. Därför är materialval en central del av produktutveckling.',
          'Metaller kännetecknas av metallbindning, leder ström och kan formas. Keramer är spröda och värmetåliga, medan polymerer består av långa kedjor och ofta är lätta och formbara.',
          'Kompositer kombinerar två material för att få egenskaper som ingen av delarna har ensam. Kolfiber i plast ger hög styrka vid låg vikt.',
          'Bindningstypen förklarar materialens beteende: metaller deformeras, keramer spricker och polymerer mjuknar vid uppvärmning. Därför väljs material efter belastning och temperatur.',
          'Materialens täthet påverkar användningen i fordon och flyg, där låg vikt sparar energi. Samtidigt kan lätta material vara svårare att återvinna.',
        ],
      },
      {
        heading: 'Resurser och återvinning',
        paragraphs: [
          'Metaller kan ofta återvinnas utan kvalitetsförlust, medan plaster ofta får lägre kvalitet vid mekanisk återvinning. Energiåtgången skiljer sig stort mellan att återvinna och att utvinna nytt material.', 'Blandade material är svåra att separera och försvårar återvinning. Därför är design för demontering och tydlig märkning avgörande för cirkulära flöden.',
          'Metaller kan smältas om och användas igen utan större kvalitetsförlust. Därför är insamling av metall ur elektronik en viktig källa till råvara.',
          'Glas kan återvinnas många gånger, medan papper bara tål ett begränsat antal varv eftersom fibrerna blir kortare. Plast återvinns ofta mekaniskt men kan också brytas ned kemiskt.',
          'Blandade material är svåra att separera och ger sämre återvinning. Därför utformas produkter allt oftare så att delarna enkelt kan tas isär.',
          'Materialförluster uppstår vid insamling, sortering och omsmältning. Ju högre andel som återvinns, desto mindre behöver tas ut som ny råvara.',
          'Insamling av elektronik innehåller ofta både värdefulla och farliga metaller. Därför är sortering viktig både för att ta till vara råvaran och för att undvika spridning.',
          'Textilier av blandade fibrer är svåra att återvinna eftersom materialen sitter ihop. Nya metoder för att separera bomull och polyester är därför ett aktivt forskningsområde.',
        ],
      },
      {
        heading: 'Hållbarhet i praktiken',
        paragraphs: [
          'Livscykelanalys används för att jämföra material från råvara till avfall. Analysen kan visa att ett material med hög påverkan i produktionen ändå är bättre över tid om det håller längre.',
          'Reparation, delning och återbruk minskar resursuttaget mer än återvinning i efterhand. Därför behövs både teknisk utveckling och förändrade konsumtionsmönster.',
          'Livscykelanalys används för att jämföra produkters miljöpåverkan från råvara till avfall. Metoden synliggör vilka steg som bidrar mest till utsläppen.',
          'Längre livslängd är ofta den mest effektiva åtgärden, eftersom behovet av nyproduktion minskar. Reparation och återanvändning kan därför väga tyngre än återvinning.',
          'Design för återvinning innebär att material väljs så att de kan separeras och smältas om. Då blir kretsloppet möjligt redan när produkten konstrueras.',
          'Mål för hållbar utveckling styr både företag och lagstiftning. Uppföljning kräver mätbara indikatorer, som andel återvunnet material och koldioxidutsläpp per produkt.',
        ],
      },
    ],
    concepts: [
      { term: 'komposit', text: 'Material som kombinerar två eller flera material för bättre egenskaper.' },
      { term: 'livscykelanalys', text: 'Bedömning av miljöpåverkan från råvara till avfall.' },
      { term: 'mekanisk återvinning', text: 'Återvinning där materialet mals och formas om.' },
      { term: 'cirkulär ekonomi', text: 'System där material återanvänds i stället för att bli avfall.' },
      { term: 'demontering', text: 'Att kunna ta isär en produkt så att material kan separeras.' },
    ],
    example: {
      title: 'Genomfört exempel: jämför två material',
      steps: [
        { label: '1. Bestäm krav', text: 'Lätt, starkt och återvinningsbart.' },
        { label: '2. Jämför egenskaper', text: 'Aluminium är lätt och återvinningsbart.' },
        { label: '3. Bedöm tillverkning', text: 'Utvinning kräver mycket energi.' },
        { label: '4. Väg livslängd', text: 'Lång livstid minskar påverkan per år.' },
        { label: '5. Slutsats', text: 'Materialvalet bedöms över hela livscykeln.' },
      ],
    },
    connections: [
      'Materialkemi knyter ihop kemiska egenskaper med teknik, ekonomi och miljö.',
      'Kapitlet förbereder arbetet med grön kemi och cirkulära flöden.',
      'Materialval påverkar både teknikens prestanda och samhällets resursanvändning under lång tid framöver.',
    ],
    summary: [
      'Materialets livscykler från utvinning till återvinning avgör den samlade påverkan. Material väljs efter egenskaper, och kompositer kombinerar fördelar från flera material. Återvinning och livslängd påverkar resursbehovet.',
      'Blandade material försvårar återvinning, och cirkulära flöden kräver design för demontering och lång livslängd.',
      'Blandade material försvårar återvinning, och cirkulära flöden kräver design för demontering.',
    ],
    exam: [
      'Kunna ge fyra materialgrupper.',
      'Kunna förklara vad en komposit är.',
      'Kunna förklara varför blandade material är svåra att återvinna.',
      'Kunna beskriva vad en livscykelanalys visar.',
      'Kunna ge exempel på cirkulära principer.',
      'Kunna resonera om materialval ur hållbarhetsperspektiv.',
    ],
    process: {
      title: 'Bedöm ett materials hållbarhet ur kemisk synvinkel',
      steps: [
        { label: '1. Bestäm materialgruppen', text: 'Avgör om materialet är en metall, keram, polymer eller komposit. Gruppen ger en första bild av egenskaper och återvinningsmöjligheter.' },
        { label: '2. Undersök råvaran', text: 'Ta reda på om råvaran är fossil, mineralisk eller förnybar. Råvarans ursprung påverkar både utsläpp och resurstillgång.' },
        { label: '3. Bedöm livslängden', text: 'Uppskatta hur länge materialet håller i sin användning. Ett långlivat material kan vara bättre trots högre tillverkningsbelastning.' },
        { label: '4. Granska återvinningen', text: 'Se om materialet kan sorteras och återvinnas utan att kvaliteten blir för låg. Metaller återvinns oftast med god kvalitet, medan blandade plaster är svårare.' },
        { label: '5. Jämför alternativen', text: 'Ställ materialen mot varandra över hela livscykeln. Jämförelsen ska omfatta råvara, produktion, användning och avfall.' },
        { label: '6. Föreslå förbättring', text: 'Välj åtgärd som ger störst effekt, som längre livslängd, bättre sortering eller byte av material. Åtgärden ska vara genomförbar i praktiken.' },
      ],
      note: 'Materialval är alltid en avvägning mellan funktion, kostnad och miljöpåverkan. Det finns sällan ett material som är bäst i alla avseenden.',
    },
    model: {
      title: 'Modell: materialgrupper och kretslopp',
      formula: 'metall: gitter av joner i elektronmoln   keram: jon- eller kovalent nätverk   polymer: kedjor',
      symbols: [
        { symbol: 'komposit', meaning: 'material av två eller flera beståndsdelar med olika egenskaper' },
        { symbol: 'materialåtervinning', meaning: 'att materialet används igen som material, inte bara som energi' },
        { symbol: 'energiåtervinning', meaning: 'att materialet förbränns och energin tas till vara' },
        { symbol: 'livscykelanalys', meaning: 'systematisk bedömning av miljöpåverkan under hela livscykeln' },
      ],
      note: 'Ett materials kemiska bindningstyp förklarar både dess egenskaper och dess återvinningsbarhet. Metaller kan smältas om, medan härdplaster och keramer oftast inte kan.',
    },
    misconceptions: [
      { myth: 'Återvinning ger alltid material av samma kvalitet.', correction: 'Varje återvinningsvarv kan sänka kvaliteten genom föroreningar och nedbrutna kedjor. Därför används återvunnen plast ofta till enklare produkter.' },
      { myth: 'Ett material som kan komposteras är alltid miljövänligt.', correction: 'Kompostering kräver rätt förhållanden och fungerar inte i vanlig deponi. Dessutom kan odlingen av råvaran belasta miljön.' },
      { myth: 'Metaller tar slut eftersom de förbrukas.', correction: 'Metaller förstörs inte utan sprids eller blir kvar i produkter. Problemet är uttaget av ny råvara och förluster i kretsloppet, inte att atomerna försvinner.' },
      { myth: 'Lättare material är alltid mer hållbart.', correction: 'Låg vikt sparar energi i transporter men kan kräva mer energi vid tillverkning. Bedömningen måste göras över hela livscykeln.' },
    ],

    pitfall: {
      myth: 'Att återvinning alltid är bättre än att använda materialet längre och att alla material kan återvinnas lika många gånger.',
      correction: 'Längre livslängd minskar ofta påverkan mest, och plaster försämras vid upprepad mekanisk återvinning.',
    },
    inquiry: 'Jämför två förpackningsmaterial med avseende på vikt, hållbarhet och återvinning.',
    assessment: 'Du visar att du kan området när du kan jämföra material och resonera om hållbar användning.',
  },

  'Läkemedelskemi och läkemedelsutveckling': {
    figures: ['dos-respons'],
    intro: [
      'Läkemedel är kemiska ämnen som påverkar biologiska processer. Utvecklingen går från idé och målmolekyl till tester, godkännande och uppföljning.',
      'I det här kapitlet lär du dig hur ett läkemedel tas fram, hur dosering fungerar och varför biverkningar måste följas.',
    ],
    parts: [
      {
        heading: 'Från molekyl till läkemedel',
        paragraphs: [
          'Utvecklingen börjar med en målmolekyl i kroppen, till exempel ett enzym eller en receptor. Forskare söker ämnen som binder till målet och ändrar dess funktion.',
          'Kandidater testas först i celler och djur, sedan i kliniska studier med människor i flera faser. Först efter granskning kan ett läkemedel godkännas.',
          'Läkemedelsutveckling börjar med en målmolekyl i kroppen, oftast ett protein eller enzym. Molekyler som påverkar målet testas sedan i stora serier.',
          'Genom att ändra små delar av molekylen kan verkan öka och biverkningarna minska. Processen kallas struktur-aktivitetssamband och bygger på att formen styr hur väl ämnet binder.',
          'Innan ett ämne testas på människor prövas det i celler och djur för att bedöma upptag, nedbrytning och toxicitet. Många ämnen faller bort redan här.',
          'Kliniska studier genomförs i flera faser med allt fler deltagare. Först prövas säkerhet, sedan verkan och till slut jämförelse med befintlig behandling.',
        ],
      },
      {
        heading: 'Dosering och farmakokinetik',
        paragraphs: [
          'Ett läkemedel måste tas upp, transporteras, omvandlas och lämna kroppen. Hur snabbt detta sker avgör dosintervall och om läkemedlet ska ges som tablett eller injektion.',
          'Levern bryter ofta ned läkemedel med enzymer, och njurarna skiljer ut restprodukterna. Om ett annat ämne hämmar samma enzym kan koncentrationen bli farligt hög.',
          'Farmakokinetik beskriver vad kroppen gör med läkemedlet: upptag, fördelning, nedbrytning och utsöndring. Varje steg påverkar halten vid målet.',
          'Halveringstiden avgör hur ofta läkemedlet behöver tas. Kort halveringstid kräver tätare dosering, medan lång halveringstid ger jämnare halt men långsammare utsöndring.',
          'Tabletter måste passera magsäcken innan de tas upp, medan injektioner ger snabbare effekt. Därför väljs beredningsform efter hur snabbt verkan behövs.',
          'Lever och njurar bryter ned och skickar ut läkemedlet. Vid nedsatt funktion kan halten bli för hög, vilket kräver justerad dos.',
          'För att hålla en jämn halt vid upprepad dosering används doseringsintervall som motsvarar halveringstiden. Tas doserna för glest hinner halten sjunka under verksam nivå.',
          'Mat och samtidig medicinering kan påverka upptaget, ibland kraftigt. Därför anges i bipacksedeln om tabletten ska tas med eller utan mat.',
        ],
      },
      {
        heading: 'Biverkningar och etik',
        paragraphs: [
          'Biverkningar uppstår när ett läkemedel även påverkar andra organ än målet. Därför vägs nytta mot risk, och allvarliga biverkningar måste rapporteras och följas upp.',
          'Kliniska studier kräver informerat samtycke och etisk granskning. Frågor om tillgång, pris och prioriteringar gör läkemedelsfrågan både medicinsk och samhällelig.',
          'Biverkningar uppstår när läkemedlet även påverkar andra mål än det avsedda. De kan vara dosberoende eller bero på överkänslighet.',
          'Interaktioner mellan läkemedel kan göra att nedbrytningen går snabbare eller långsammare. Därför måste all medicin redovisas vid förskrivning.',
          'Forskning på människor kräver informerat samtycke och etisk granskning. Deltagare ska kunna avbryta utan att påverka sin vård.',
          'Antibiotikaresistens är ett exempel på hur användning påverkar samhället. Ju mer antibiotika som används, desto större blir urvalet av motståndskraftiga bakterier.',
          'Läkemedel som tas som tablett måste tåla magsäckens sura miljö för att nå tarmen. Därför kapslas vissa preparat in så att de först öppnas längre ned i tarmkanalen.',
          'För barn anpassas dosen efter vikt, eftersom kroppens förmåga att bryta ned läkemedel inte är färdigutvecklad. Samma dos som för en vuxen kan därför bli för hög.',
        ],
      },
    ],
    concepts: [
      { term: 'målmolekyl', text: 'Den molekyl i kroppen som ett läkemedel riktas mot.' },
      { term: 'klinisk studie', text: 'Undersökning där ett läkemedel prövas på människor.' },
      { term: 'farmakokinetik', text: 'Hur kroppen tar upp, omvandlar och skiljer ut ett läkemedel.' },
      { term: 'biverkning', text: 'Oönskad effekt av ett läkemedel.' },
      { term: 'informerat samtycke', text: 'Att delta i en studie efter att ha fått och förstått information.' },
    ],
    example: {
      title: 'Genomfört exempel: följ ett läkemedels väg',
      steps: [
        { label: '1. Intag', text: 'En tablett sväljs och löses upp i magen.' },
        { label: '2. Upptag', text: 'Ämnet tas upp över tarmväggen till blodet.' },
        { label: '3. Verkan', text: 'Det binder till målmolekylen och ändrar funktionen.' },
        { label: '4. Nedbrytning', text: 'Levern omvandlar ämnet till metaboliter.' },
        { label: '5. Utsöndring', text: 'Restprodukterna lämnar kroppen via njurarna.' },
      ],
    },
    connections: [
      'Läkemedelskemi knyter ihop organisk kemi, biologi och etik och visar hur kemisk kunskap används i vården.',
      'Kapitlet förbereder arbetet med källkritik, riskbedömning och samhällsdebatt om prioriteringar.',
    ],
    summary: [
      'Läkemedel utvecklas från målmolekyl via tester till godkännande, och farmakokinetiken avgör dosering.',
      'Biverkningar måste följas upp, och kliniska studier kräver samtycke och etisk granskning.',
    ],
    exam: [
      'Kunna beskriva läkemedelsutvecklingens huvudsakliga steg.',
      'Kunna förklara vad en målmolekyl är.',
      'Kunna förklara varför dosering varierar mellan läkemedel.',
      'Kunna ge exempel på organ som omvandlar och skiljer ut läkemedel.',
      'Kunna förklara varför biverkningar uppstår.',
      'Kunna resonera om etiska krav i kliniska studier.',
    ],
    process: {
      title: 'Följ ett läkemedel från molekyl till patient',
      steps: [
        { label: '1. Hitta en målmolekyl', text: 'Bestäm vilket protein eller enzym i kroppen som ska påverkas. Målet styr vilken typ av molekyl som kan bli verksam.' },
        { label: '2. Sök och optimera', text: 'Testa många ämnen och förändra strukturen steg för steg. Målet är hög verkan och låg påverkan på andra funktioner.' },
        { label: '3. Pröva i celler och djur', text: 'Undersök om ämnet tas upp, bryts ned och ger önskad effekt. Samtidigt kontrolleras vilka skador som uppstår vid olika halter.' },
        { label: '4. Genomför kliniska studier', text: 'Testa säkerhet och dos i allt större grupper av människor. Studierna ska visa både nytta och risker jämfört med befintlig behandling.' },
        { label: '5. Godkänn och dosera', text: 'Myndigheten granskar underlaget och godkänner preparatet med dosering. Doseringen bygger på hur ämnet tas upp och bryts ned i kroppen.' },
        { label: '6. Följ upp långsiktigt', text: 'Biverkningar som är sällsynta upptäcks först när många använt läkemedlet. Därför fortsätter rapporteringen efter godkännandet.' },
      ],
      note: 'Utveckling av ett nytt läkemedel tar oftast mer än tio år och kostar stora summor. De flesta ämnen som testas i laboratorium når aldrig fram till godkännande.',
    },
    model: {
      title: 'Modell: dos, halt och effekt',
      formula: 'effekt beror på halt vid målet        halt beror på dos, upptag och nedbrytning',
      symbols: [
        { symbol: 'dos', meaning: 'mängd läkemedel som tillförs, ofta per kilogram kroppsvikt' },
        { symbol: 'upptag', meaning: 'hur mycket av dosen som når blodet och målet i kroppen' },
        { symbol: 'halveringstid', meaning: 'tiden det tar innan halten i blodet halverats' },
        { symbol: 'terapeutiskt fönster', meaning: 'dosområdet där verkan är god och biverkningarna hanterbara' },
      ],
      note: 'Två personer kan få olika halt av samma dos, eftersom upptag och nedbrytning varierar med ålder, leverfunktion och andra läkemedel.',
    },
    misconceptions: [
      { myth: 'Mer läkemedel ger alltid bättre effekt.', correction: 'Effekten planar ut vid högre dos medan biverkningarna ökar. Därför finns ett terapeutiskt fönster där nyttan är som störst.' },
      { myth: 'Naturläkemedel behöver inte doseras.', correction: 'Även naturliga ämnen har verkan och biverkningar, och halten i produkter varierar. Därför krävs dosering och kontroll även här.' },
      { myth: 'Ett godkänt läkemedel är helt riskfritt.', correction: 'Godkännandet innebär att nyttan bedömts vara större än risken för avsedd användning. Biverkningar kan ändå förekomma.' },
      { myth: 'Antibiotika fungerar mot förkylning.', correction: 'Förkylning orsakas av virus, som antibiotika inte påverkar. Onödig användning bidrar i stället till resistens.' },
    ],

    pitfall: {
      myth: 'Att ett godkänt läkemedel är helt riskfritt och att naturläkemedel inte kan påverka andra läkemedel.',
      correction: 'Alla läkemedel har risker, och även växtbaserade medel kan påverka nedbrytningen av läkemedel.',
    },
    inquiry: 'Läs två bipacksedlar och jämför dosering, biverkningar och varningar. Diskutera vad informationen betyder.',
    assessment: 'Du visar att du kan området när du kan förklara läkemedelsutveckling och bedöma nytta mot risk.',
  },

  'Kemikalier i vardagen: risker och märkning': {
    figures: ['faropiktogram'],
    intro: [
      'Vardagen innehåller många kemiska produkter, från rengöringsmedel till lösningsmedel. Märkning och säkerhetsdatablad ger information om hur de ska hanteras.',
      'I det här kapitlet lär du dig läsa faropiktogram, bedöma risker och hantera kemikalier säkert.',
    ],
    parts: [
      {
        heading: 'Faropiktogram och märkning',
        paragraphs: [
          'Faropiktogram visar om en produkt är frätande, brandfarlig, giftig eller miljöfarlig. Signalordet fara eller varning anger allvarlighetsgrad.',
          'Säkerhetsdatabladet beskriver innehåll, risker, skyddsåtgärder och åtgärder vid olycka. Därför ska det alltid finnas tillgängligt på arbetsplatser.',
          'Faropiktogram är röda romber med svart symbol och visar vilken typ av fara en produkt har. De finns för brandfarligt, frätande, giftigt, hälsofarligt och miljöfarligt.',
          'Signalordet anger allvarlighetsgraden, medan faroangivelserna beskriver faran i text. Skyddsangivelserna talar om vad användaren ska göra.',
          'Säkerhetsdatabladet innehåller mer information än etiketten, som sammansättning, förstahjälpen och avfallshantering. Det ska finnas tillgängligt där produkten används.',
          'Märkningen är reglerad och ser likadan ut inom EU. Därför kan samma piktogram tolkas på samma sätt oavsett språk på förpackningen.',
          'Produkter för yrkesbruk har samma märkningssystem som konsumentprodukter men kan innehålla högre halter. Därför krävs särskild utbildning innan de hanteras.',
          'Märkningen påverkas av hur produkten är förpackad och hur den används. Ett ämne kan klassas olika beroende på koncentration och beredningsform.',
        ],
      },
      {
        heading: 'Risk och exponering',
        paragraphs: [
          'Risk beror både på ämnets farlighet och på hur mycket man exponeras. God ventilation, skyddshandskar och rätt dosering minskar risken betydligt.',
          'Att blanda rengöringsmedel kan ge farliga gaser, som när klorhaltiga medel blandas med syra. Därför ska produkter aldrig blandas utan kunskap.',
          'Fara och risk är inte samma sak: faran är ämnets egenskap, medan risken beror på hur mycket och hur ofta någon utsätts. Därför kan ett farligt ämne hanteras säkert i små mängder.',
          'Exponering sker genom inandning, hudkontakt eller förtäring. Vilken väg som dominerar avgör vilka skyddsåtgärder som är viktigast.',
          'Ventilation är ofta den mest effektiva åtgärden eftersom den tar bort ämnet vid källan. Skyddsutrustning används när exponeringen inte kan undvikas på annat sätt.',
          'Barn och gravida är känsligare för många ämnen, eftersom kroppen utvecklas och ämnen kan påverka på annat sätt. Därför ställs högre krav på produkter som används nära dem.',
        ],
      },
      {
        heading: 'Miljö och avfall',
        paragraphs: [
          'Källkritik omfattar informationssökning och argumentation om kemikalier, precis som i andra samhällsfrågor. Kemikalier kan hamna i avlopp och påverka vattenlevande organismer. Restprodukter ska lämnas till miljöstation och aldrig hällas i avloppet.',
          'Minskad användning är ofta den effektivaste åtgärden. Att välja rätt dos och undvika onödiga produkter minskar både risk och miljöpåverkan.',
          'Miljöfarliga ämnen kan spridas via avlopp, mark eller luft och påverka organismer långt från utsläppet. Långsamt nedbrytbara ämnen är särskilt problematiska.',
          'Farligt avfall ska lämnas till kommunens insamling och får inte blandas med hushållssopor. Förpackningen ska vara stängd och märkt vid lämning.',
          'Läkemedelsrester lämnas till apotek, eftersom reningsverken inte kan avlägsna alla aktiva ämnen. Rester i avloppsvatten kan påverka vattenlevande djur.',
          'Genom att välja produkt med mindre farliga ämnen minskar både risken i hemmet och belastningen på reningsverk. Det är ofta en enklare åtgärd än att rena i efterhand.',
        ],
      },
    ],
    concepts: [
      { term: 'faropiktogram', text: 'Symbol på förpackning som visar en kemikalies farlighet.' },
      { term: 'säkerhetsdatablad', text: 'Dokument med information om risker och hantering av en kemikalie.' },
      { term: 'exponering', text: 'Hur mycket en person utsätts för av ett ämne.' },
      { term: 'signalord', text: 'Ordet fara eller varning som anger allvarlighetsgrad på märkningen.' },
      { term: 'miljöstation', text: 'Plats där farligt avfall lämnas för omhändertagande.' },
    ],
    example: {
      title: 'Genomfört exempel: bedöm en produkt',
      steps: [
        { label: '1. Läs märkningen', text: 'Produkten är frätande och brandfarlig.' },
        { label: '2. Läs databladet', text: 'Skyddshandskar och god ventilation krävs.' },
        { label: '3. Bedöm exponering', text: 'Liten mängd och kort tid minskar risken.' },
        { label: '4. Planera avfall', text: 'Resten lämnas till miljöstation.' },
        { label: '5. Slutsats', text: 'Säker hantering bygger på kunskap om både fara och exponering.' },
      ],
    },
    connections: [
      'Kemikaliekunskap knyter ihop laborativt arbete med arbetsmiljö, konsumentfrågor och miljöskydd.',
      'Kapitlet förbereder arbetet med grön kemi och hållbar kemikalieanvändning.',
    ],
    summary: [
      'Faropiktogram och säkerhetsdatablad beskriver risker och skyddsåtgärder. Risken beror på både farlighet och exponering.',
      'Kemikalier ska aldrig blandas utan kunskap, och farligt avfall lämnas till miljöstation.',
    ],
    exam: [
      'Kunna tolka fyra faropiktogram.',
      'Kunna förklara vad ett säkerhetsdatablad innehåller.',
      'Kunna skilja på fara och risk.',
      'Kunna ge tre sätt att minska exponering.',
      'Kunna förklara varför rengöringsmedel inte ska blandas.',
      'Kunna resonera om kemikalier i avlopp.',
    ],
    process: {
      title: 'Bedöm risken med en kemisk produkt hemma',
      steps: [
        { label: '1. Läs märkningen', text: 'Börja med faropiktogram och signalord på förpackningen. De anger vilken typ av fara produkten innebär.' },
        { label: '2. Läs faroangivelserna', text: 'H- och P-fraserna beskriver faror och skyddsåtgärder. Kombinationen ger en bild av hur produkten ska hanteras.' },
        { label: '3. Bedöm mängden', text: 'Uppskatta hur mycket som används vid varje tillfälle. Risken beror både på ämnets farlighet och på mängden som hanteras.' },
        { label: '4. Bedöm exponeringen', text: 'Fråga hur ämnet kan komma in i kroppen: genom inandning, hud eller mun. Exponeringen avgör vilka skyddsåtgärder som behövs.' },
        { label: '5. Välj åtgärd', text: 'Välj helst att byta produkt, annars ventilation och skyddsutrustning. Åtgärderna ska riktas mot den viktigaste exponeringsvägen.' },
        { label: '6. Hantera resten', text: 'Lämna rester och förpackningar till rätt insamling. Häll aldrig farligt avfall i avloppet.' },
      ],
      note: 'Faropiktogrammen ersätter inte kunskap om dosen. Ett ämne som är märkt giftigt kan hanteras säkert i mycket liten mängd med rätt ventilation, medan ett mindre farligt ämne kan ge skada i stor mängd.',
    },
    model: {
      title: 'Modell: fara, exponering och risk',
      formula: 'risk = fara × exponering        exponering = mängd × tid × kontaktväg',
      symbols: [
        { symbol: 'fara', meaning: 'ämnets inneboende egenskap, som giftighet eller frätande verkan' },
        { symbol: 'exponering', meaning: 'hur mycket av ämnet som når kroppen under en viss tid' },
        { symbol: 'H-fras', meaning: 'farokod på etiketten som beskriver vilken typ av fara som gäller' },
        { symbol: 'P-fras', meaning: 'skyddskod som beskriver hur produkten ska hanteras och förvaras' },
      ],
      note: 'Signalordet varning används för mindre allvarliga faror och fara för allvarligare. Signalordet är en sammanfattning av hela märkningen, inte en egen bedömning.',
    },
    misconceptions: [
      { myth: 'En produkt utan faropiktogram är helt ofarlig.', correction: 'Frånvaro av piktogram betyder att produkten inte klassats som farlig enligt reglerna, inte att den är riskfri. Även vanliga ämnen kan ge skada i stor mängd.' },
      { myth: 'Ekologiska eller naturliga produkter behöver ingen varning.', correction: 'Märkningen bygger på ämnenas egenskaper, inte på råvarans ursprung. Ättiksyra och kaustiksoda är exempel på naturliga ämnen som är frätande.' },
      { myth: 'Utspädning gör ett farligt ämne ofarligt.', correction: 'Utspädning sänker halten men ändrar inte ämnets egenskaper. Vid stora mängder kan den totala belastningen på miljön ändå bli betydande.' },
      { myth: 'Alla kemikalier ska hällas ut i avloppet för att spädas.', correction: 'Avloppet är inte gjort för farligt avfall, och reningsverket kan inte ta hand om alla ämnen. Rester ska lämnas till insamling enligt märkningen.' },
    ],

    pitfall: {
      myth: 'Att ett ämne som är farligt alltid ger skada oavsett mängd och att spädning gör avfall ofarligt att hälla ut.',
      correction: 'Risken beror på exponeringen, och utspätt farligt avfall ska ändå lämnas till miljöstation.',
    },
    inquiry: 'Granska fem produkter i hemmet och jämför deras märkning och rekommenderade skyddsåtgärder.',
    assessment: 'Du visar att du kan området när du kan bedöma kemikalierisker och hantera kemikalier säkert.',
  },

  'Grön kemi och cirkulära materialflöden': {
    figures: ['materialflode'],
    intro: [
      'Grön kemi handlar om att utforma kemiska processer så att farliga ämnen, energiåtgång och avfall minskar. Cirkulära flöden gör att material används om och om igen.',
      'I det här kapitlet lär du dig principerna för grön kemi och hur de kan tillämpas i praktiken.',
    ],
    parts: [
      {
        heading: 'Principer för grön kemi',
        paragraphs: [
          'Viktiga principer är att förebygga avfall, använda mindre farliga ämnen, spara energi och välja förnybara råvaror. Katalys används för att minska energi- och materialbehov.',
          'Utsläpp av växthusgaser och växthuseffekten är centrala skäl till omställning. Principerna är vägledande snarare än absoluta. I praktiken vägs de mot kostnad, funktion och tillgänglig teknik.', 'Därför är grön kemi ett arbetssätt för ständiga förbättringar, inte en enskild metod.',
          'Grön kemi bygger på att förebygga avfall, använda säkrare ämnen och utnyttja råvarorna effektivt. Principerna är riktlinjer som vägs samman i varje process.',
          'Atomutbyte är ett mått på hur mycket av reaktanterna som blir produkt. Lågt utbyte innebär att stora mängder blir biprodukter som måste tas om hand.',
          'Katalys är centralt eftersom det gör att reaktioner kan ske vid lägre temperatur och tryck. Därmed minskar både energibehov och utsläpp.',
          'Att undvika skyddsgrupper och onödiga processteg minskar förbrukningen av reagens. Varje steg innebär förluster och kräver energi och utrustning.',
        ],
      },
      {
        heading: 'Cirkulära flöden',
        paragraphs: [
          'I ett cirkulärt system designas produkter för reparation, återbruk och materialåtervinning. Det kräver att material är kända, separerbara och inte innehåller problematiska ämnen.',
          'Kemisk återvinning kan bryta ned plaster till byggstenar som används igen. Tekniken är energikrävande men kan hantera blandade plaster som mekanisk återvinning inte klarar.',
          'I ett cirkulärt flöde återförs material till produktionen efter användning. Det minskar behovet av ny råvara och mängden avfall som måste hanteras.',
          'Cirkulation kräver att produkter är utformade så att materialen kan separeras. Limmade kompositer och blandade plaster är svåra att återvinna.',
          'Industriell symbios innebär att en anläggnings restprodukt blir råvara för en annan. Då minskar både avfallsmängden och behovet av transporter.',
          'Även cirkulära flöden kräver energi för insamling och behandling. Därför är minskad materialanvändning och längre livslängd alltid första steget.',
        ],
      },
      {
        heading: 'Uppföljning och mål',
        paragraphs: [
          'Miljömål behöver mätbara indikatorer som utsläpp per producerad enhet och andel återvunnet material. Utan uppföljning går det inte att veta om en förändring gav effekt.',
          'Livscykelanalys används för att undvika att ett problem flyttas till ett annat steg. Ett material kan ge lägre utsläpp men högre vattenförbrukning, vilket måste vägas in.',
          'Företag följer upp andelen återvunnet material, energianvändning och utsläpp per produkt. Indikatorerna gör det möjligt att se om åtgärderna ger effekt.',
          'Livscykelanalys används för att undvika att en förbättring i ett steg skapar ett problem i ett annat. Till exempel kan lättare material ge högre utsläpp vid tillverkningen.',
          'De globala hållbarhetsmålen styr både lagstiftning och företagens strategier. Kemins bidrag handlar om material, rening och effektivare processer.',
          'Rapportering ska bygga på mätbara data och redovisa antaganden. Utan transparens går det inte att jämföra produkter eller följa utvecklingen över tid.',
        ],
      },
    ],
    concepts: [
      { term: 'grön kemi', text: 'Principer för att minska kemins påverkan på hälsa och miljö.' },
      { term: 'katalys', text: 'Att påskynda en reaktion med ett ämne som inte förbrukas.' },
      { term: 'cirkulärt flöde', text: 'Kretslopp där material återanvänds i stället för att bli avfall.' },
      { term: 'kemisk återvinning', text: 'Nedbrytning av material till kemiska byggstenar för ny produktion.' },
      { term: 'indikator', text: 'Mätbart mått som följer utvecklingen mot ett mål.' },
    ],
    example: {
      title: 'Genomfört exempel: förbättra en process',
      steps: [
        { label: '1. Kartlägg', text: 'Notera råvaror, energi och avfall i processen.' },
        { label: '2. Prioritera', text: 'Avfallet står för största miljöpåverkan.' },
        { label: '3. Ändra', text: 'Inför katalysator och återför restflödet.' },
        { label: '4. Mät', text: 'Jämför utsläpp och utbyte före och efter.' },
        { label: '5. Slutsats', text: 'Förbättringen ska vara mätbar och bestående.' },
      ],
    },
    connections: [
      'Grön kemi knyter ihop kemiska processer med miljömål, ekonomi och produktdesign.',
      'Kapitlet förbereder arbetet med hållbar utveckling och kemins yrkesroller.',
    ],
    summary: [
      'Grön kemi minskar farliga ämnen, energiåtgång och avfall genom att förebygga och katalysera.',
      'Cirkulära flöden kräver design för återvinning, och uppföljning med indikatorer visar om målen nås.',
    ],
    exam: [
      'Kunna ge fyra principer för grön kemi.',
      'Kunna förklara varför katalys sparar resurser.',
      'Kunna beskriva vad ett cirkulärt flöde innebär.',
      'Kunna skilja på mekanisk och kemisk återvinning.',
      'Kunna ge exempel på indikatorer för miljömål.',
      'Kunna resonera om målkonflikter i miljöarbete.',
    ],
    process: {
      title: 'Utvärdera en process enligt grön kemi',
      steps: [
        { label: '1. Kartlägg råvaror', text: 'Lista alla råvaror och bedöm om de är förnybara och hur farliga de är. Råvaruvalet avgör en stor del av processens påverkan.' },
        { label: '2. Räkna atomutbyte', text: 'Jämför massan av produkten med massan av alla ingående reaktanter. Lågt atomutbyte betyder att mycket blir avfall.' },
        { label: '3. Granska lösningsmedel', text: 'Se om lösningsmedlet behövs och om det kan bytas mot vatten eller ersättas helt. Lösningsmedel står ofta för en stor del av avfallet.' },
        { label: '4. Bedöm energibehovet', text: 'Undersök om temperaturen kan sänkas eller om reaktionen kan ske vid rumstemperatur med katalysator. Lägre energi ger mindre utsläpp.' },
        { label: '5. Minska antalet steg', text: 'Färre processteg ger mindre förluster och mindre avfall. Skyddsgrupper som tillfälligt sätts dit bör undvikas.' },
        { label: '6. Välj säkrare alternativ', text: 'Byt ut farliga ämnen mot mindre farliga där det är möjligt. Säkrare processer minskar risken för olyckor i hela kedjan.' },
      ],
      note: 'Grön kemi handlar om att undvika problemet redan i konstruktionen, inte att rena utsläpp i efterhand. Därför vägs principerna in tidigt i processutvecklingen.',
    },
    model: {
      title: 'Modell: grön kemi och cirkulation',
      formula: 'atomutbyte = m(produkt) / m(reaktanter) × 100 %',
      symbols: [
        { symbol: 'atomutbyte', meaning: 'hur stor del av reaktanternas atomer som hamnar i den önskade produkten' },
        { symbol: 'katalys', meaning: 'att sänka aktiveringsenergin så att processen kan ske vid mildare villkor' },
        { symbol: 'cirkulärt flöde', meaning: 'att material återförs till produktionen i stället för att bli avfall' },
        { symbol: 'substitution', meaning: 'att ett farligt ämne byts mot ett mindre farligt' },
      ],
      note: 'Ett högt atomutbyte är inte samma sak som låg miljöpåverkan. Energi, lösningsmedel och råvarans ursprung måste bedömas samtidigt.',
    },
    misconceptions: [
      { myth: 'Grön kemi betyder att allt ska vara naturligt.', correction: 'Grön kemi handlar om att minska fara och resursanvändning, oavsett om ämnena är naturliga. Syntetiska ämnen kan vara både säkrare och mer resurseffektiva.' },
      { myth: 'Återvinning är alltid bättre än att undvika avfall.', correction: 'Det bästa avfallet är det som aldrig uppstår. Att designa processen så att mindre avfall bildas slår oftast återvinning i efterhand.' },
      { myth: 'En katalysator gör processen miljövänlig automatiskt.', correction: 'Katalysatorn sänker energibehovet men löser inte problem med farliga råvaror eller avfall. Effekten måste bedömas över hela processen.' },
      { myth: 'Cirkulär ekonomi innebär att allt material återvinns till hundra procent.', correction: 'En del material förloras alltid vid insamling och behandling. Därför behövs även minskad användning och längre livslängd.' },
    ],

    pitfall: {
      myth: 'Att grön kemi alltid är dyrare och att återvinning löser resursproblemen utan minskat materialbruk.',
      correction: 'Grön kemi kan sänka kostnader genom effektivare processer, och minskat materialbruk behövs också.',
    },
    inquiry: 'Jämför två processer för samma produkt med avseende på energi, avfall och utbyte.',
    assessment: 'Du visar att du kan området när du kan tillämpa grön kemi och bedöma cirkulära lösningar.',
  },

  'Analysmetoder och mätosäkerhet i kemin': {
    figures: ['analysmetoder', 'matning-osakerhet'],
    intro: [
      'Kemisk analys kräver metoder som ger svar med känd säkerhet. Instrument, kalibrering och provhantering påverkar resultatet lika mycket som beräkningarna.',
      'I det här kapitlet lär du dig välja analysmetod, bedöma mätosäkerhet och rapportera resultat.',
    ],
    parts: [
      {
        heading: 'Metoder',
        paragraphs: [
          'I kvalitativ analys är identifikation av okända ämnen huvudmålet. Titrering ger halt via volym, spektrofotometri via ljusabsorption och kromatografi genom separation av ämnen. Valet beror på provet och vilken halt som ska bestämmas.',
          'Spår av ämnen kräver känsligare metoder, medan höga halter kan mätas enklare. Därför anpassas metoden efter frågan och provets egenskaper.',
          'Analysmetoderna delas in i kvalitativa, som identifierar ämnen, och kvantitativa, som bestämmer halter. Valet beror på frågan och på provets sammansättning.',
          'Titrering ger god precision för lösningar med måttliga halter, medan spektrofotometri kan användas vid låga halter. Kromatografi används när provet innehåller många likartade ämnen.',
          'Masspektrometri ger både identifiering och halt, ofta kopplad till kromatografi. Metoden är känslig men kräver avancerad utrustning och noggrann kalibrering.',
          'Metodens mätområde och detektionsgräns avgör om den kan användas för ett visst prov. Prover utanför området måste spädas eller analyseras med annan metod.',
        ],
      },
      {
        heading: 'Kalibrering och kontroll',
        paragraphs: [
          'Instrument kalibreras med lösningar av känd koncentration. En kalibreringskurva gör det möjligt att omvandla ett mätvärde till en halt.',
          'Blankprov och kontrollprov används för att upptäcka föroreningar och systematiskt fel. Utan kontroller går det inte att avgöra om avvikelsen kommer från provet eller metoden.',
          'Kalibrering innebär att instrumentets signal kopplas till kända halter med hjälp av standarder. Utan kalibrering kan signalen inte omvandlas till ett haltvärde.',
          'Kalibreringskurvan ska vara linjär inom mätområdet, annars måste fler standarder användas. Avvikelser från linjäritet visar att metoden inte är lämplig där.',
          'Kontrollprov med känd halt analyseras tillsammans med proverna för att upptäcka systematiska fel. Ett kontrollprov som ligger utanför gränserna stoppar analysen.',
          'Blindprov används för att kontrollera att reagens och utrustning inte bidrar med den signal som mäts. Det är särskilt viktigt vid låga halter.',
        ],
      },
      {
        heading: 'Osäkerhet och rapport',
        paragraphs: [
          'Mätosäkerheten anges med spridning mellan upprepade mätningar och med instrumentets noggrannhet. Resultatet ska avrundas så att antalet siffror motsvarar osäkerheten.',
          'Undersökningsbara frågor ska formuleras innan metoden väljs, så att analysen svarar mot syftet. En rapport ska beskriva fråga, metod, resultat och slutsats så att analysen kan upprepas. Kritisk granskning av felkällor och jämförelse med referensvärden ingår alltid.',
          'Mätosäkerheten byggs upp av många bidrag, som avläsning, kalibrering och provberedning. Den sammanvägda osäkerheten anges som ett intervall kring resultatet.',
          'Signifikanta siffror visar hur många siffror som är meningsfulla. Resultatet avrundas efter den minst noggranna mätningen i beräkningen.',
          'Rapporten ska beskriva metod, utrustning, resultat och slutsats så att arbetet kan upprepas. Felkällor och avvikelser ska diskuteras öppet.',
          'Slutsatsen ska svara på den ursprungliga frågan och redovisa begränsningar. Om resultatet inte kan skiljas från noll ska det sägas, inte formuleras som ett fynd.',
          'Provtagningen bidrar ofta mer till osäkerheten än själva instrumentet. Ett dåligt taget prov kan inte räddas av en noggrann mätning.',
          'Vid jämförelse mellan två prover beräknas skillnaden och jämförs med den sammanlagda osäkerheten. Är skillnaden mindre kan proverna inte sägas skilja sig åt.',
        ],
      },
    ],
    concepts: [
      { term: 'spektrofotometri', text: 'Analysmetod som mäter hur mycket ljus ett prov absorberar.' },
      { term: 'kalibreringskurva', text: 'Graf som kopplar ett mätvärde till en känd koncentration.' },
      { term: 'blankprov', text: 'Prov utan analyten som används för att upptäcka föroreningar.' },
      { term: 'mätosäkerhet', text: 'Den osäkerhet som finns i varje mätvärde.' },
      { term: 'referensvärde', text: 'Känt värde som används för att kontrollera ett resultat.' },
    ],
    example: {
      title: 'Genomfört exempel: bestäm en halt',
      steps: [
        { label: '1. Kalibrera', text: 'Mät tre standardlösningar och rita kurva.' },
        { label: '2. Mät provet', text: 'Provet ger absorption 0,42.' },
        { label: '3. Läs av', text: 'Kurvan ger halten 0,18 mol/dm³.' },
        { label: '4. Upprepa', text: 'Tre mätningar ger medelvärde och spridning.' },
        { label: '5. Bedöm', text: 'Resultatet avrundas och jämförs med förväntat värde.' },
      ],
    },
    connections: [
      'Analysmetoder knyter ihop laborationer med miljöövervakning, livsmedelskontroll och medicinsk diagnostik.',
      'Kapitlet sammanfattar åk 9:s arbete med mätningar, modeller och källkritik.',
    ],
    summary: [
      'Analysmetoder väljs efter prov och halt, och kalibrering med kända lösningar krävs för tillförlitliga svar.',
      'Blankprov och kontrollprov avslöjar systematiska fel, och rapporten ska redovisa osäkerhet och felkällor.',
    ],
    exam: [
      'Kunna ge tre analysmetoder och deras princip.',
      'Kunna förklara varför kalibrering behövs.',
      'Kunna förklara vad ett blankprov används till.',
      'Kunna ange resultat med rimligt antal siffror.',
      'Kunna ge exempel på felkällor i en analys.',
      'Kunna granska en analysrapport kritiskt.',
    ],
    process: {
      title: 'Välj analysmetod och bedöm resultatets tillförlitlighet',
      steps: [
        { label: '1. Formulera frågan', text: 'Bestäm om analysen ska identifiera ett ämne eller bestämma en halt. Frågan avgör vilken metod som är lämplig.' },
        { label: '2. Välj metod efter provet', text: 'Ta hänsyn till provets aggregationstillstånd, haltnivå och störande ämnen. Spårämnen kräver känsligare metoder än huvudkomponenter.' },
        { label: '3. Kalibrera instrumentet', text: 'Mät kända standarder och kontrollera att signalen följer halten. Kalibreringen är grunden för att kunna omvandla signal till halt.' },
        { label: '4. Analysera kontrollprov', text: 'Kör ett prov med känd halt tillsammans med proverna. Stämmer kontrollen är metoden under kontroll för stunden.' },
        { label: '5. Beräkna med osäkerhet', text: 'Redovisa medelvärde, spridning och antal mätningar. Osäkerheten ska spegla metodens och utrustningens begränsningar.' },
        { label: '6. Värdera resultatet', text: 'Jämför med förväntat värde och bedöm om skillnaden är större än osäkerheten. Slutsatsen får inte gå längre än underlaget medger.' },
      ],
      note: 'En metod har ett mätområde där den fungerar bra. Under området går signalen inte att skilja från brus, och över området mättas instrumentet.',
    },
    model: {
      title: 'Modell: kalibrering och mätosäkerhet',
      formula: 'signal = k · halt + m        resultat = medelvärde ± osäkerhet',
      symbols: [
        { symbol: 'kalibreringskurva', meaning: 'sambandet mellan instrumentets signal och känd halt' },
        { symbol: 'detektionsgräns', meaning: 'den lägsta halt som säkert kan skiljas från noll' },
        { symbol: 'systematiskt fel', meaning: 'fel som förskjuter alla värden åt samma håll' },
        { symbol: 'slumpfel', meaning: 'fel som varierar mellan mätningarna och minskar vid upprepning' },
      ],
      note: 'Noggrannhet och precision är olika saker: precision beskriver spridningen mellan mätningarna, noggrannhet hur nära det sanna värdet resultatet ligger.',
    },
    misconceptions: [
      { myth: 'Ett instrument som visar många decimaler är noggrant.', correction: 'Antalet decimaler säger inget om riktigheten. Utan kalibrering kan ett mycket exakt visat värde ändå vara fel.' },
      { myth: 'Kalibrering behöver bara göras en gång.', correction: 'Instrumentet kan drifta med tiden och påverkas av temperatur och smuts. Därför kalibreras det med jämna mellanrum.' },
      { myth: 'Ett prov kan analyseras utan att ta hänsyn till störande ämnen.', correction: 'Störande ämnen kan ge signal som inte kommer från det sökta ämnet. Därför krävs separation eller en metod som är specifik.' },
      { myth: 'Två mätvärden som skiljer sig åt visar en verklig skillnad.', correction: 'Skillnaden måste vara större än mätosäkerheten för att kunna tolkas. Annars kan den bero på slumpen.' },
    ],

    pitfall: {
      myth: 'Att ett instrument alltid ger rätt svar och att fler decimaler gör resultatet säkrare.',
      correction: 'Instrument måste kalibreras, och antalet siffror ska spegla mätosäkerheten.',
    },
    inquiry: 'Gör en kalibreringskurva för en färgad lösning och bestäm halten i ett okänt prov.',
    assessment: 'Du visar att du kan området när du kan välja metod, bedöma osäkerhet och rapportera en analys.',
  },
};
