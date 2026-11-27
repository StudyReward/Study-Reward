// Filosofi – nivå 1 (Gy25).
//
// Kapitlen behandlar argumentation och logik, kunskapsteori, etik samt politisk
// filosofi och människosyn.

export const filosofi1 = {
  'argumentation-och-logik': {
    title: 'Argumentation och logik',
    summary:
      'Kapitlet behandlar vad ett argument är, skillnaden mellan giltighet och hållbarhet, vanliga slutledningsfel och hur man prövar en ståndpunkt sakligt.',
    concepts: ['argument', 'premiss', 'giltighet', 'hållbarhet', 'slutledningsfel'],
    intro: [
      'Filosofi bedrivs genom argument. Ett argument är inte en åsikt utan en uppsättning skäl som ska göra en slutsats rimlig.',
      'Kapitlet ger redskap för att skilja på argument som håller och sådana som bara låter övertygande.',
    ],
    parts: [
      {
        heading: '1. Argumentets uppbyggnad',
        paragraphs: [
          'Ett argument består av premisser och en slutsats. Premisserna är skälen, slutsatsen är det som ska följa av dem.',
          'Ett argument kan vara explicit eller implicit. Ofta utelämnas premisser, och då gäller det att hitta dem för att kunna pröva argumentet.',
          'Att rekonstruera ett argument innebär att skriva ut premisser och slutsats tydligt, så att svaga led kan granskas.',
          'En invändning ska riktas mot det svagaste ledet: en premiss, slutledningen eller slutsatsens relevans för frågan.',
        ],
      },
      {
        heading: '2. Giltighet och hållbarhet',
        paragraphs: [
          'Ett deduktivt argument är giltigt om slutsatsen måste följa om premisserna är sanna. Giltighet gäller formen, inte innehållet.',
          'Ett hållbart argument har både giltig form och sanna premisser. Giltighet är alltså inte tillräckligt.',
          'Induktiva argument gör slutsatsen sannolik snarare än nödvändig. De kan vara starka eller svaga men aldrig giltiga i deduktiv mening.',
          'Abduktion är slutledning till bästa förklaring: vi väljer den hypotes som förklarar mest med minst antaganden.',
        ],
      },
      {
        heading: '3. Vanliga slutledningsfel',
        paragraphs: [
          'Personangrepp ersätter argumentet med en kritik av personen. Det säger inget om sakfrågan.',
          'Strandsargument hänvisar till att många tycker samma sak. Popularitet är inte ett belägg för sanning.',
          'Falsk dikotomi presenterar två alternativ när fler finns. Det tvingar fram ett val som inte är nödvändigt.',
          'Cirkelargument förutsätter det som ska bevisas. Det kan se ut som en förklaring men tillför ingen grund.',
        ],
      },
      {
        heading: '4. Att pröva en ståndpunkt',
        paragraphs: [
          'Börja med att formulera motståndarens argument i dess starkaste form. Att besegra en svag version bevisar ingenting.',
          'Pröva om premisserna är sanna och om de verkligen stöder slutsatsen. Skilj på vad som är belagt och vad som är antagande.',
          'Sök efter motexempel. Ett enda motexempel kan fälla en allmän slutsats.',
          'Redovisa osäkerhet. Ett argument kan vara starkt utan att ge fullständig visshet.',
        ],
      },
    ],
    model: {
      title: 'Modell: argumentets form',
      formula: 'premiss 1 + premiss 2 ⇒ slutsats',
      symbols: [
        { symbol: 'giltighet', meaning: 'slutsatsen måste följa om premisserna är sanna' },
        { symbol: 'hållbarhet', meaning: 'giltig form och sanna premisser' },
        { symbol: 'abduktion', meaning: 'slutledning till bästa förklaring' },
      ],
      note: 'Ett argument kan vara giltigt med falska premisser. Då är det logiskt korrekt men inte hållbart.',
    },
    process: {
      title: 'Analysera ett argument',
      steps: [
        { label: '1. Identifiera slutsatsen', text: 'Vad vill avsändaren övertyga om?' },
        { label: '2. Skriv ut premisserna', text: 'Vilka skäl anges, och vilka är underförstådda?' },
        { label: '3. Pröva formen', text: 'Följer slutsatsen om premisserna är sanna?' },
        { label: '4. Pröva premisserna', text: 'Finns belägg för dem, och finns motexempel?' },
        { label: '5. Bedöm', text: 'Är argumentet hållbart, och vilken invändning är starkast?' },
      ],
      note: 'Att hitta ett fel i ett argument betyder inte att slutsatsen är falsk. Det betyder att den inte är stödd här.',
    },
    example: {
      title: 'Genomfört exempel: ett argument om skärmtid',
      steps: [
        { label: '1. Slutsatsen', text: 'Skärmar bör förbjudas i skolan.' },
        { label: '2. Premisserna', text: 'Skärmar stör koncentrationen. Störd koncentration ger sämre resultat.' },
        { label: '3. Formen', text: 'Slutsatsen följer bara om inget mindre ingripande medel finns.' },
        { label: '4. Premisserna', text: 'Båda stöds av forskning, men styrkan varierar med ålder och användning.' },
        { label: '5. Bedömningen', text: 'Argumentet är delvis hållbart men hoppar över alternativ som reglerad användning.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett argument är en åsikt.', correction: 'Ett argument är skäl för en slutsats. Åsikten är slutsatsen, inte argumentet.' },
      { myth: 'Ett giltigt argument bevisar slutsatsen.', correction: 'Giltighet gäller formen. Utan sanna premisser bevisas ingenting.' },
      { myth: 'Hittar man ett fel i ett argument har man motbevisat slutsatsen.', correction: 'Man har visat att just detta argument inte stöder den. Slutsatsen kan stödjas på annat sätt.' },
      { myth: 'Många som tycker samma sak gör ståndpunkten starkare.', correction: 'Popularitet är inte ett belägg. Det är ett slutledningsfel att behandla det som ett.' },
    ],
    exam: [
      'Kunna identifiera premisser och slutsats i ett argument.',
      'Kunna skilja på giltighet och hållbarhet.',
      'Kunna förklara skillnaden mellan deduktion och induction.',
      'Kunna namnge och förklara fyra slutledningsfel.',
      'Kunna rekonstruera ett implicit argument.',
      'Kunna pröva ett argument och bemöta den starkaste invändningen.',
    ],
    inquiry: 'Välj en debattartikel och rekonstruera dess argument. Pröva premisserna och identifiera eventuella slutledningsfel.',
    assessment:
      'Du visar att du kan området när du kan skilja på form och innehåll i ett argument och pröva båda.',
  },

  'kunskapsteori': {
    title: 'Kunskapsteori',
    summary:
      'Kapitlet behandlar vad kunskap är, skepticismens utmaning, olika kunskapskällor och skillnaden mellan sanning, tro och berättigande.',
    concepts: ['kunskap', 'skepticism', 'empirism', 'rationalism', 'berättigande'],
    intro: [
      'Kunskapsteorin frågar vad det innebär att veta något, till skillnad från att tro något som råkar vara sant.',
      'Kapitlet prövar om säker kunskap är möjlig och vilka källor vi kan lita på.',
    ],
    parts: [
      {
        heading: '1. Vad kunskap är',
        paragraphs: [
          'Den klassiska kunskapsdefinitionen säger att kunskap är sann, berättigad tro. Alla tre villkoren behövs.',
          'En gissning som råkar stämma är inte kunskap, eftersom berättigandet saknas.',
          'Gettierproblem visar att definitionen inte räcker: en person kan ha sann berättigad tro som ändå inte känns som kunskap, eftersom berättigandet bygger på en tillfällighet.',
          'Debatten efter Gettier har lett till alternativa definitioner, men ingen är allmänt accepterad.',
        ],
      },
      {
        heading: '2. Skepticismen',
        paragraphs: [
          'Descartes tvivlade metodiskt på allt som kunde betvivlas för att hitta en säker grund. Kvar blev satsen att den som tvivlar måste existera.',
          'Hjärnan-i-ett-kar-scenariot kan inte uteslutas med sinnesintryck, eftersom intrycken skulle vara identiska i båda fallen.',
          'Humes problem: induction kan inte rättfärdigas genom erfarenhet, eftersom det skulle förutsätta att framtiden liknar det förflutna.',
          'Skepticismen behöver inte leda till handlingsförlamning. Frågan är vilken grad av säkerhet som krävs för olika påståenden.',
        ],
      },
      {
        heading: '3. Kunskapskällor',
        paragraphs: [
          'Empirismen hävdar att all kunskap kommer från erfarenhet. Rationalismen menar att förnuftet kan ge kunskap oberoende av erfarenhet, som i matematik.',
          'Kants lösning var att erfarenhet formas av förnuftets kategorier: tid, rum och orsak är villkor för att erfara något alls.',
          'Testimonial kunskap är kunskap vi får genom andra, som att lita på forskning eller vittnen. Den är nödvändig eftersom ingen kan undersöka allt själv.',
          'Coherentism och foundationalism skiljer sig i synen på vad som rättfärdigar en tro: ett sammanhängande system eller en säker grund.',
        ],
      },
      {
        heading: '4. Kunskap i praktiken',
        paragraphs: [
          'Vetenskaplig kunskap är provisorisk och gradvis. Den bygger på metoder som gör påståenden prövbara av andra.',
          'Källkritik är kunskapsteori i vardagen: vem säger detta, på vilken grund och vad talar emot?',
          'Att skilja på att inte veta och att förneka är centralt. Osäkerhet är inte samma sak som att alla svar är lika bra.',
          'Kunskap kräver ansvar. Att sprida ett påstående som man inte har grund för är ett etiskt problem, inte bara ett kunskapsproblem.',
        ],
      },
    ],
    model: {
      title: 'Modell: kunskap',
      formula: 'sanning + tro + berättigande ⇒ kunskap',
      symbols: [
        { symbol: 'berättigande', meaning: 'skäl som gör tron rimlig' },
        { symbol: 'empirism', meaning: 'kunskap kommer från erfarenhet' },
        { symbol: 'testimonial kunskap', meaning: 'kunskap som förmedlas av andra' },
      ],
      note: 'De tre villkoren är nödvändiga men kanske inte tillräckliga. Gettierfallen visar att definitionen är omstridd.',
    },
    process: {
      title: 'Pröva ett kunskapspåstående',
      steps: [
        { label: '1. Vad påstås', text: 'Precisera vad som hävdas och vilken typ av påstående det är.' },
        { label: '2. Vilken grund', text: 'Erfarenhet, förnuft, vittnesbörd eller auktoritet?' },
        { label: '3. Pröva grunden', text: 'Är källan tillförlitlig för just denna fråga?' },
        { label: '4. Sök motbelägg', text: 'Finns observationer som talar emot?' },
        { label: '5. Bedöm säkerheten', text: 'Hur säkert är påståendet, och vad skulle ändra bedömningen?' },
      ],
      note: 'Graden av säkerhet ska matcha grunden. Att behandla en sannolikhet som visshet är ett kunskapsfel.',
    },
    example: {
      title: 'Genomfört exempel: ett påstående i sociala medier',
      steps: [
        { label: '1. Påståendet', text: 'Forskning visar att kaffe är farligt.' },
        { label: '2. Grunden', text: 'En länk till en artikel utan angiven studie.' },
        { label: '3. Pröva grunden', text: 'Artikeln citerar en enskild studie på djur med hög dos.' },
        { label: '4. Motbelägg', text: 'Översikter visar måttliga effekter för vanliga konsumtionsnivåer.' },
        { label: '5. Bedömningen', text: 'Påståendet är grovt generaliserat. Säkerheten är låg och formuleringen missvisande.' },
      ],
    },
    misconceptions: [
      { myth: 'Kunskap är detsamma som stark övertygelse.', correction: 'Övertygelse utan berättigande är inte kunskap, även om den är stark.' },
      { myth: 'Skepticism innebär att ingenting kan vetas.', correction: 'Skepticism är en metod att pröva grunden för påståenden, inte ett svar att inget är möjligt.' },
      { myth: 'Allt är relativt och alla uppfattningar är lika giltiga.', correction: 'Relativism påstår själv något allmängiltigt och stöter därför på en självmotsägelse.' },
      { myth: 'Empirism innebär att bara det man själv sett räknas.', correction: 'Empirism betonar erfarenhet men erkänner testimonial kunskap och systematisk observation.' },
    ],
    exam: [
      'Kunna redogöra för den klassiska kunskapsdefinitionen.',
      'Kunna förklara vad Gettierproblemet visar.',
      'Kunna beskriva Descartes metodiska tvivel.',
      'Kunna skilja på empirism och rationalism.',
      'Kunna förklara vad testimonial kunskap är.',
      'Kunna pröva ett kunskapspåstående utifrån grund och motbelägg.',
    ],
    inquiry: 'Välj ett påstående du tror på och pröva vilken grund du egentligen har för det.',
    assessment:
      'Du visar att du kan området när du kan skilja på tro, berättigande och sanning och bedöma säkerheten i ett påstående.',
  },

  'etik-och-moralisk-argumentation': {
    title: 'Etik och moralisk argumentation',
    summary:
      'Kapitlet behandlar normativa teorier, moralisk relativism och objektivism samt hur man argumenterar om etiska frågor utan att hamna i tyckanden.',
    concepts: ['normativ etik', 'metaetik', 'relativism', 'objektivism', 'universalisering'],
    intro: [
      'Etikens grundfråga är hur vi bör handla. Svaren kan ges från olika teorier, och de leder ofta till olika slutsatser i samma fall.',
      'Kapitlet jämför teorierna och prövar om det finns moraliska sanningar som gäller oberoende av vad en grupp råkar tycka.',
    ],
    parts: [
      {
        heading: '1. Normativa teorier',
        paragraphs: [
          'Konsekvensetiken bedömer handlingar efter följder. Pliktetiken bedömer dem efter regeln. Dygdetiken bedömer dem efter vilken karaktär de formar.',
          'Kontraktualismen menar att moraliska regler är sådana som fria och jämlika personer skulle komma överens om.',
          'Rättighetsetiken hävdar att vissa anspråk inte får offras, oavsett hur stor nyttan skulle bli av att offra dem.',
          'Teorierna är inte helt oförenliga. I praktiken kombineras de ofta, men de ger olika svar när hänsynen krockar.',
        ],
      },
      {
        heading: '2. Moralisk relativism',
        paragraphs: [
          'Deskriptiv relativism konstaterar att moraliska uppfattningar skiljer sig mellan kulturer. Det är ett empiriskt påstående och oftast sant.',
          'Metaetisk relativism hävdar att moraliska påståenden bara är sanna i förhållande till en grupp. Då blir det svårt att kritisera förtryck i andra kulturer.',
          'Ett vanligt svar är att relativismen själv gör anspråk på allmängiltighet och därför motsäger sig själv.',
          'Skillnaden mellan att beskriva en sedvänja och att försvara den är avgörande i debatten.',
        ],
      },
      {
        heading: '3. Universalisering och dubbelstandard',
        paragraphs: [
          'Kants universaliseringsprincip prövar om en handling kan bli allmän regel. Handlingen bedöms då inte bara efter sina följder i det enskilda fallet.',
          'Gyllene regeln finns i många traditioner: behandla andra som du själv vill bli behandlad. Formuleringen har kritiserats för att inte hantera skillnader i önskemål.',
          'Dubbelstandard uppstår när man kräver av andra det man inte accepterar för sig själv. Det är ofta ett tecken på att argumentet inte håller.',
          'Universalisering är ett test, inte en lösning. Det visar inkonsekvens men avgör inte alla värdekonflikter.',
        ],
      },
      {
        heading: '4. Moralisk argumentation',
        paragraphs: [
          'En etisk argumentation ska redovisa fakta, norm och slutsats var för sig. Annars ser slutsatsen ut att följa direkt av empirin.',
          'Humes lag påpekar att man inte kan gå från beskrivande premisser till en normativ slutsats utan ett underförstått värdeantagande.',
          'Att lyssna på dem som berörs är både ett kunskapskrav och ett moraliskt krav. Deras erfarenhet kan visa vad argumentet missar.',
          'Enighet är inte ett bevis för riktighet, men en hållbar argumentation ska kunna övertyga någon som prövar den sakligt.',
        ],
      },
    ],
    model: {
      title: 'Modell: etisk argumentation',
      formula: 'fakta + norm + slutsats, prövad mot invändning',
      symbols: [
        { symbol: 'relativism', meaning: 'moraliska påståenden är sanna endast i förhållande till en grupp' },
        { symbol: 'Humes lag', meaning: 'normativa slutsatser kräver normativa premisser' },
        { symbol: 'universalisering', meaning: 'prövning om handlingen kan gälla som allmän regel' },
      ],
      note: 'Ett argument som hoppar från fakta till värde döljer sitt viktigaste antagande.',
    },
    process: {
      title: 'Argumentera i en etisk fråga',
      steps: [
        { label: '1. Klargör fakta', text: 'Vad vet vi, och vad är omstritt?' },
        { label: '2. Ange normen', text: 'Vilket värde eller vilken princip väger tyngst?' },
        { label: '3. Dra slutsatsen', text: 'Vad följer för handlingsalternativen?' },
        { label: '4. Pröva universalisering', text: 'Skulle regeln hålla om den gällde alla, även dig själv?' },
        { label: '5. Bemöt invändningen', text: 'Vilken är den starkaste invändningen, och hur svarar du på den?' },
      ],
      note: 'Redovisa varför just den normen väger tyngst. Annars är argumentet bara en beskrivning av din intuition.',
    },
    example: {
      title: 'Genomfört exempel: dödshjälp',
      steps: [
        { label: '1. Fakta', text: 'Vissa patienter har outhärdligt lidande utan möjlighet till lindring.' },
        { label: '2. Normen', text: 'Rätten till självbestämmande ställs mot skyddet av liv och risken för missbruk.' },
        { label: '3. Slutsatsen', text: 'En restriktiv reglering med starka kontroller kan försvaras från rättighetsetik.' },
        { label: '4. Universalisering', text: 'Regeln måste gälla alla i samma situation, inte särskilt utvalda.' },
        { label: '5. Invändningen', text: 'Risk för påtryckning mot svaga grupper bemöts med krav på frivillighet och oberoende prövning.' },
      ],
    },
    misconceptions: [
      { myth: 'Etik är bara personliga åsikter.', correction: 'Etiska ståndpunkter kan argumenteras för och prövas mot invändningar och konsekvenser.' },
      { myth: 'Kulturell skillnad bevisar moralisk relativism.', correction: 'Att seder skiljer sig är empiriskt sant. Det följer inte att inga moraliska påståenden kan gälla allmänt.' },
      { myth: 'Om alla är eniga är handlingen rätt.', correction: 'Enighet kan vara resultat av tradition eller påtryckning. Riktighet kräver argument, inte bara majoritet.' },
      { myth: 'Fakta avgör etiska frågor.', correction: 'Fakta behövs men räcker inte. Normativa slutsatser kräver normativa premisser.' },
    ],
    exam: [
      'Kunna jämföra tre normativa teorier.',
      'Kunna skilja på deskriptiv och metaetisk relativism.',
      'Kunna förklara invändningen att relativismen motsäger sig själv.',
      'Kunna tillämpa universaliseringsprincipen.',
      'Kunna förklara Humes lag.',
      'Kunna föra en etisk argumentation med norm, slutsats och bemött invändning.',
    ],
    inquiry: 'Välj en etisk debattfråga och argumentera för två motsatta ståndpunkter med olika teorier.',
    assessment:
      'Du visar att du kan området när du kan skilja på fakta och norm i en etisk argumentation och bemöta den starkaste invändningen.',
  },

  'politisk-filosofi-och-manniskosyn': {
    title: 'Politisk filosofi och människosyn',
    summary:
      'Kapitlet behandlar rättvisa, frihet och jämlikhet, statens legitimitet samt frågor om fri vilja, identitet och mening.',
    concepts: ['rättvisa', 'frihet', 'legitimitet', 'fri vilja', 'determinism'],
    intro: [
      'Politisk filosofi frågar hur samhället bör organiseras och vad som ger staten rätt att bestämma över individer.',
      'Kapitlet kopplar samman dessa frågor med människosynen: vad en människa är avgör vad ett samhälle kan kräva av henne.',
    ],
    parts: [
      {
        heading: '1. Rättvisa',
        paragraphs: [
          'Platon menade att rättvisa är att varje del gör sitt och håller sig inom sin uppgift. Aristoteles skilde på distributiv och korrigerande rättvisa.',
          'John Rawls föreslog att principer för rättvisa ska väljas bakom en okunnighetens slöja, utan kunskap om sin egen position i samhället.',
          'Rawls två principer: grundläggande friheter för alla, och ojämlikheter endast om de gynnar de sämst ställda.',
          'Robert Nozick argumenterade för att rättvisa handlar om historien bakom fördelningen, inte om dess mönster. Frivilliga byten är rättvisa även om de ger ojämlikhet.',
        ],
      },
      {
        heading: '2. Frihet och legitimitet',
        paragraphs: [
          'Negativ frihet är frånvaro av hinder. Positiv frihet är möjligheten att förverkliga sina mål. De kan peka i olika politiska riktningar.',
          'Socialkontraktsteorin menar att statens makt är legitim därför att medborgarna samtyckt. Hobbes, Locke och Rousseau gav olika skäl för samtycket.',
          'Hobbes beskrev livet utan stat som allas krig mot alla. Därför kan stark statsmakt försvaras som skydd mot våld.',
          'Mill begränsade statens makt till skydd mot skada på andra. Paternalism, att skydda människor mot sig själva, är svårare att försvara i hans teori.',
        ],
      },
      {
        heading: '3. Fri vilja och ansvar',
        paragraphs: [
          'Determinismen hävdar att allt som händer har orsaker. Om val är orsaksbestämda, kan vi då vara ansvariga?',
          'Kompatibilismen menar att frihet inte kräver orsakslöshet utan frånvaro av tvång. En handling är fri om den kommer från personens egna önskningar.',
          'Inkompatibilismen hävdar att determinism och moraliskt ansvar är oförenliga. Då krävs antingen fri vilja eller en omdefiniering av ansvar.',
          'Frågan har praktisk betydelse för straffrätt, moralisk kritik och synen på psykisk sjukdom.',
        ],
      },
      {
        heading: '4. Identitet och mening',
        paragraphs: [
          'Frågan om personlig identitet gäller vad som gör en person till samma person över tid: kroppen, minnet eller en berättelse om sig själv.',
          'Existentialismen, med Sartre, menar att människan inte har en förutbestämd essens utan skapar sig genom sina val och bär ansvar för dem.',
          'Nihilismen förnekar att livet har inneboende mening. Frågan är om mening måste vara given eller kan skapas.',
          'Filosofin ger inte ett slutligt svar men prövar vilka svar som håller för invändningar.',
        ],
      },
    ],
    model: {
      title: 'Modell: politisk princip',
      formula: 'människosyn + frihetsbegrepp + rättviseprincip ⇒ politisk ståndpunkt',
      symbols: [
        { symbol: 'okunnighetens slöja', meaning: 'att välja principer utan kunskap om sin egen position' },
        { symbol: 'kompatibilism', meaning: 'frihet och determinism kan förenas' },
        { symbol: 'paternalism', meaning: 'att begränsa någons frihet för dennes eget bästa' },
      ],
      note: 'Politiska ståndpunkter vilar ofta på outtalade antaganden om människans natur. Filosofin gör dem synliga.',
    },
    process: {
      title: 'Analysera en politisk princip',
      steps: [
        { label: '1. Bestäm principen', text: 'Vad föreskriver den, och vilka fall omfattas?' },
        { label: '2. Identifiera människosynen', text: 'Vilka antaganden om människors förmåga och motiv finns?' },
        { label: '3. Pröva frihetsbegreppet', text: 'Handlar det om hinder eller om möjligheter?' },
        { label: '4. Pröva rättviseanspråket', text: 'Vem gynnas, och kan principen försvaras för alla?' },
        { label: '5. Bedöm', text: 'Vilka invändningar finns, och hur starka är de?' },
      ],
      note: 'En politisk princip ska prövas mot dem den drabbar värst, inte bara mot dem den gynnar.',
    },
    example: {
      title: 'Genomfört exempel: arvsskatt',
      steps: [
        { label: '1. Principen', text: 'Arv beskattas för att minska ärvd ojämlikhet.' },
        { label: '2. Människosynen', text: 'Ska individen ansvara för egen insats, eller ska startpositioner jämnas ut?' },
        { label: '3. Friheten', text: 'Negativ frihet att förfoga över sin egendom står mot positiv frihet för dem som ärver lite.' },
        { label: '4. Rättvisan', text: 'Rawls skulle pröva om beskattningen gynnar de sämst ställda; Nozick skulle pröva om egendomen förvärvats rättvist.' },
        { label: '5. Bedömningen', text: 'Argumenten leder till olika svar beroende på vilken rättviseuppfattning som antas.' },
      ],
    },
    misconceptions: [
      { myth: 'Frihet betyder att göra vad man vill.', correction: 'Frihet definieras olika: frånvaro av hinder, möjlighet att förverkliga mål eller frånvaro av tvång.' },
      { myth: 'Determinism gör moraliskt ansvar omöjligt.', correction: 'Kompatibilister menar att ansvar kan finnas även i ett orsaksbestämt system.' },
      { myth: 'Rättvisa handlar bara om fördelningens storlek.', correction: 'Frågan gäller också processen, rättigheterna och vilka ojämlikheter som kan försvaras.' },
      { myth: 'Politisk filosofi är tyckande.', correction: 'Den prövar principer mot konsekvenser och invändningar och kräver argument, inte bara preferenser.' },
    ],
    exam: [
      'Kunna redogöra för Rawls två rättviseprinciper.',
      'Kunna skilja på negativ och positiv frihet.',
      'Kunna förklara socialkontraktsteorin.',
      'Kunna skilja på kompatibilism och inkompatibilism.',
      'Kunna diskutera paternalism med Mills skadeprincip.',
      'Kunna analysera en politisk princip utifrån människosyn och rättviseuppfattning.',
    ],
    inquiry: 'Välj en politisk reform och analysera vilken rättviseuppfattning och människosyn den vilar på.',
    assessment:
      'Du visar att du kan området när du kan koppla politiska principer till filosofiska antaganden och pröva dem mot invändningar.',
  },
};

export const filosofi1Chapters = Object.entries(filosofi1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
