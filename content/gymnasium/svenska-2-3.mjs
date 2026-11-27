// Svenska – nivå 2 och 3 (Gy25).
//
// Nivå 2: litteraturhistoria, textanalys, utredande och argumenterande skrivande,
// språklig variation samt muntlig presentation.
// Nivå 3: litteraturvetenskaplig analys, retorisk analys, vetenskapligt skrivande,
// källkritik, språk och identitet samt muntlig framställning på akademisk nivå.

export const svenska2 = {
  'litteraturhistoria-och-textanalys': {
    title: 'Litteraturhistoria och textanalys',
    summary:
      'Kapitlet behandlar litteraturhistoriska epoker från fornnordisk tid till samtiden och hur texter analyseras i sin historiska och kulturella kontext.',
    concepts: ['epok', 'romantik', 'realism', 'modernism', 'kontext'],
    intro: [
      'Litteraturhistoria handlar inte om att memorera årtal, utan om att förstå hur texter svarar på frågor i sin tid. Epokerna är verktyg för att se mönster.',
      'Kapitlet ger en översikt över svensk och västerländsk litteraturhistoria och visar hur historisk kontext används i en textanalys.',
    ],
    parts: [
      {
        heading: '1. Varför litteraturhistoria',
        paragraphs: [
          'Litterära epoker är inte skarpa gränser utan sammanfattande namn på perioder med liknande ideal, teman och former. De hjälper läsaren att se vad som är typiskt för en tid.',
          'En text förstås bättre om man känner till vad den svarar mot. Upplysningens förnuftstro får till exempel sin motrörelse i romantikens betoning av känsla och fantasi.',
          'Litteraturhistoria är också en historia om makt: vem som fick publicera sig, vilka erfarenheter som ansågs litterära och vilka röster som förbisågs.',
        ],
      },
      {
        heading: '2. Från fornnordiskt till upplysning',
        paragraphs: [
          'Den fornnordiska litteraturen förmedlades muntligt och nedtecknades senare, med isländska sagor och eddadikter som viktiga exempel.',
          'Under renässansen återupptäcktes antikens texter, och under barocken blev livets förgänglighet ett centralt tema, ofta uttryckt i starka bilder.',
          'Upplysningen betonade förnuft, kunskap och samhällskritik. Texter från perioden argumenterar ofta för tolerans, bildning och samhällsförändring.',
        ],
      },
      {
        heading: '3. 1800-talet: romantik och realism',
        paragraphs: [
          'Romantiken vände sig mot upplysningens rationalism och betonade känsla, natur, individ och det sublima. Naturen blev en spegel för själslivet.',
          'Realismen och naturalismen ville beskriva verkligheten utan försköning. Sociala villkor, klass och arbetarliv blev litterära ämnen, ofta med samhällskritisk udd.',
          'Mot slutet av seklet utvecklades olika former av symbolism och dekadens, där inre tillstånd och språkets möjligheter stod i centrum.',
        ],
      },
      {
        heading: '4. 1900-talet: modernism och efterkrigstid',
        paragraphs: [
          'Modernismen bröt med kronologisk berättarteknik och linjära handlingar. Inre monolog, fragment och experiment med form blev vanliga.',
          'Efter andra världskriget skrevs mycket litteratur om skuld, trauma och moral. Frågan om vad människan är kapabel till återkommer i flera genrer.',
          'Under seklets senare del blev frågor om kön, klass, etnicitet och identitet alltmer framträdande, och nya röster tog plats i litteraturen.',
        ],
      },
      {
        heading: '5. Samtida litteratur och historisk läsning',
        paragraphs: [
          'Samtida litteratur blandar genrer och medier. Serieromaner, autofiktion och digitalt publicerade texter utmanar gränsen mellan fiktion och verklighet.',
          'Att läsa historiskt innebär att fråga vad texten gjorde i sin tid, inte att döma den efter dagens normer. Frågan om vad texten gjorde då är mer fruktbar än om den är "rätt" idag.',
          'Historiskt sammanhang ska användas som stöd för tolkningen, inte som ersättning för den. Analysen måste fortfarande bygga på textens egna formuleringar.',
        ],
      },
    ],
    model: {
      title: 'Modell: epok, text och kontext',
      formula: 'text + epok + samhälle ⇒ tolkning',
      symbols: [
        { symbol: 'epok', meaning: 'period med gemensamma litterära ideal' },
        { symbol: 'kontext', meaning: 'historiskt, socialt och kulturellt sammanhang' },
        { symbol: 'motiv', meaning: 'återkommande inslag i en text' },
        { symbol: 'gestaltning', meaning: 'hur innehållet förmedlas genom form och språk' },
      ],
      note: 'Ett epokdrag ska beläggas i texten. Det räcker inte att texten är skriven under en epok för att den ska vara typisk för den.',
    },
    process: {
      title: 'Analysera en text historiskt',
      steps: [
        { label: '1. Bestäm textens tid', text: 'När skrevs den och i vilket sammanhang publicerades den?' },
        { label: '2. Läs nära', text: 'Markera formuleringar som bär textens teman och konflikter.' },
        { label: '3. Koppla till epok', text: 'Vilka drag stämmer med tiden och vilka avviker?' },
        { label: '4. Pröva tolkningen', text: 'Stödjer texten din läsning, eller bygger den på antaganden?' },
        { label: '5. Diskutera', text: 'Vad gör texten begriplig eller utmanande i sin tid – och i vår?' },
      ],
      note: 'Akta dig för att läsa in moderna föreställningar i äldre texter. Utgå från textens egna ord och villkor.',
    },
    example: {
      title: 'Genomräknat exempel: romantisk naturbild',
      steps: [
        { label: '1. Texten', text: 'Ett diktslut där jaget står ensamt vid havet och känner sig delaktigt i något oändligt.' },
        { label: '2. Epokdrag', text: 'Naturen speglar själslivet och individen söker det oändliga, vilket är typiskt för romantiken.' },
        { label: '3. Belägg', text: 'Ensamheten, havet som gränslöst och känslan av uppgående i naturen är konkreta belägg i texten.' },
        { label: '4. Tolkning', text: 'Dikten gestaltar romantikens ideal där känslan och naturen ger tillgång till en djupare sanning än förnuftet.' },
        { label: '5. Nyansering', text: 'Samtidigt är jaget ensamt, vilket kan läsas som en kritik av det romantiska idealet.' },
      ],
    },
    misconceptions: [
      { myth: 'Epoker har exakta start- och slutår.', correction: 'Epokbegrepp är sammanfattande och ungefärliga. Texter kan bära drag från flera perioder.' },
      { myth: 'En text som är skriven under en epok är typisk för den.', correction: 'Typiska drag måste beläggas i texten. Mycket litteratur bryter mot sin tids ideal.' },
      { myth: 'Litteraturhistoria är en lista av författare och årtal.', correction: 'Det handlar om samband mellan texter, samhälle och idéer, inte om memorering.' },
      { myth: 'Äldre texter ska dömas efter dagens värderingar.', correction: 'Historisk läsning frågar vad texten gjorde i sin tid. Värderingar kan diskuteras, men ska skiljas från analysen.' },
    ],
    exam: [
      'Kunna placera en text i en litterär epok med belägg.',
      'Kunna beskriva centrala drag i romantik, realism och modernism.',
      'Kunna använda historisk kontext i en analys.',
      'Kunna skilja på textens tid och vår tid.',
      'Kunna diskutera vilka röster som fått plats i litteraturhistorien.',
      'Kunna skriva en kort historisk textanalys.',
    ],
    inquiry: 'Jämför en romantisk dikt och en realistisk novell och beskriv hur naturen gestaltas olika.',
    assessment:
      'Du visar att du kan området när du kan koppla textens form och innehåll till epok och samhälle med belägg i texten.',
  },

  'textanalys-och-tolkning': {
    title: 'Textanalys och tolkning',
    summary:
      'Kapitlet behandlar närläsning, stilistiska val, berättarteknik och komparativ analys, samt hur en tolkning beläggs.',
    concepts: ['närläsning', 'stilistik', 'berättarteknik', 'intertextualitet', 'tolkning'],
    intro: [
      'Textanalys undersöker hur en text är byggd och vilka effekter dess val får. Målet är inte att hitta en enda rätt betydelse utan att bygga en välgrundad tolkning.',
      'Kapitlet ger begrepp och arbetssätt för att gå från ett första intryck till en underbyggd analys.',
    ],
    parts: [
      {
        heading: '1. Närläsning',
        paragraphs: [
          'Närläsning innebär att stanna vid textens formuleringar: ordval, meningsbyggnad, upprepningar och bildspråk.',
          'Ett bra belägg är kort och precist. Ett citat på en rad kan bära mer än ett långt återgivande av handlingen.',
          'Närläsningen ska leda till en iakttagelse, inte bara till en lista av citat. Varje belägg ska användas för att säga något om textens verkan.',
        ],
      },
      {
        heading: '2. Stilistik och språkliga val',
        paragraphs: [
          'Stilistiska val omfattar bildspråk, upprepning, meningslängd, tempo och ordval. De påverkar hur läsaren upplever texten.',
          'En metafor kan göra något abstrakt konkret, medan en upprepning kan skapa rytm eller understryka något som inte får sägas rakt ut.',
          'Analysen ska koppla stildraget till en effekt. Att bara namnge ett stilmedel säger inget om varför det används.',
        ],
      },
      {
        heading: '3. Berättarteknik',
        paragraphs: [
          'Berättartekniken avgör vad läsaren får veta och när. Berättarens kunskap, synvinkel och förhållande till händelserna styr läsupplevelsen.',
          'Tidsförskjutningar, tillbakablickar och luckor i berättandet skapar spänning och kräver att läsaren själv fyller i.',
          'Dialog och gestaltning visar snarare än berättar. Det ger läsaren ett större tolkningsutrymme än en uttalad förklaring.',
        ],
      },
      {
        heading: '4. Komparativ analys',
        paragraphs: [
          'En komparativ analys jämför två texter kring en gemensam fråga, till exempel hur ensamhet gestaltas. Likheter och skillnader ska beläggas i båda texterna.',
          'Jämförelsen ska vara strukturerad: en aspekt i taget, med belägg från båda texterna och en slutsats om vad skillnaden innebär.',
          'Intertextualitet innebär att en text förhåller sig till andra texter genom allusion, parodi eller citat. Det kan vara ett medvetet drag som fördjupar tolkningen.',
        ],
      },
    ],
    model: {
      title: 'Modell: analysens kedja',
      formula: 'iakttagelse + belägg + effekt ⇒ tolkning',
      symbols: [
        { symbol: 'iakttagelse', meaning: 'vad du ser i texten' },
        { symbol: 'belägg', meaning: 'citat eller konkret exempel' },
        { symbol: 'effekt', meaning: 'vilken verkan draget har på läsaren' },
        { symbol: 'tolkning', meaning: 'slutsats som knyter ihop iakttagelse och effekt' },
      ],
      note: 'Om ett led saknas blir analysen antingen en sammanfattning eller ett påstående utan stöd.',
    },
    process: {
      title: 'Skriv en textanalys',
      steps: [
        { label: '1. Läs två gånger', text: 'Första läsningen för helheten, andra för detaljer och formuleringar.' },
        { label: '2. Välj fokus', text: 'Bestäm en fråga, till exempel hur miljön gestaltas.' },
        { label: '3. Samla belägg', text: 'Markera tre till fem citat som belyser frågan.' },
        { label: '4. Bygg resonemanget', text: 'Koppla varje belägg till en effekt och en tolkning.' },
        { label: '5. Pröva slutsatsen', text: 'Håller tolkningen om man läser mottexten, alltså det som talar emot?' },
      ],
      note: 'En stark analys tar upp det som motsäger tolkningen. Det visar att läsningen är genomtänkt och inte bara letar bekräftelse.',
    },
    example: {
      title: 'Genomräknat exempel: analys av en miljöbeskrivning',
      steps: [
        { label: '1. Iakttagelse', text: 'Rummet beskrivs med stängda fönster och damm på möblerna.' },
        { label: '2. Belägg', text: '"Dammet låg som ett tunt lager över allt hon rört vid."' },
        { label: '3. Effekt', text: 'Bilden av stillhet och frånvaro skapar en känsla av att tiden stannat.' },
        { label: '4. Tolkning', text: 'Miljön speglar personens oförmåga att gå vidare efter förlusten.' },
        { label: '5. Nyansering', text: 'Mot slutet öppnas ett fönster, vilket kan läsas som en antydan om förändring.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett stilmedel ska bara namnges.', correction: 'Analysen måste förklara vilken effekt stilmedlet har och varför det används.' },
      { myth: 'Det finns en enda korrekt tolkning.', correction: 'Flera tolkningar kan vara möjliga, men de måste vara underbyggda med belägg i texten.' },
      { myth: 'En analys ska återge handlingen.', correction: 'Handlingen används som stöd. Analysen undersöker hur texten fungerar.' },
      { myth: 'Ju fler citat, desto bättre analys.', correction: 'Få och väl valda citat som används aktivt är starkare än många lösa citat.' },
    ],
    exam: [
      'Kunna göra en närläsning med precisa belägg.',
      'Kunna koppla stilistiska val till effekt.',
      'Kunna analysera berättarteknik.',
      'Kunna genomföra en komparativ analys.',
      'Kunna pröva en tolkning mot mottext.',
      'Kunna skriva en sammanhängande analys.',
    ],
    inquiry: 'Analysera hur samma känsla gestaltas i en dikt och en novell och jämför greppen.',
    assessment:
      'Du visar att du kan området när varje påstående i din analys är knutet till ett belägg och en förklaring av effekten.',
  },

  'utredande-skrivande': {
    title: 'Utredande skrivande',
    summary:
      'Kapitlet behandlar hur en utredande text byggs upp, från fråga till tes, med referat, citat, källhänvisning och saklig bearbetning.',
    concepts: ['frågeställning', 'utredande struktur', 'referat', 'citatteknik', 'källhänvisning'],
    intro: [
      'En utredande text undersöker en fråga och redovisar vad som är känt, utan att författaren driver en egen ståndpunkt som i en debattartikel.',
      'Kapitlet visar hur texten byggs upp kring en fråga och hur källor används på ett korrekt och läsbart sätt.',
    ],
    parts: [
      {
        heading: '1. Från fråga till avgränsning',
        paragraphs: [
          'En utredande text utgår från en fråga som går att besvara inom ramen för texten. För breda frågor ger ytliga svar.',
          'Avgränsningen anger vad texten inte behandlar. Den gör arbetet genomförbart och visar läsaren vad som kan förväntas.',
          'Syftet formuleras som en avsikt: att undersöka, jämföra eller förklara. Det skiljer sig från en tes, som är en ståndpunkt att försvara.',
        ],
      },
      {
        heading: '2. Struktur i en utredande text',
        paragraphs: [
          'Inledningen presenterar ämnet, frågan och avgränsningen. Läsaren ska direkt förstå vad texten handlar om och varför.',
          'Mittdelen är uppdelad efter aspekter, inte efter källor. Varje stycke behandlar en aspekt och sammanfattas i en egen slutsats.',
          'Avslutningen sammanfattar vad undersökningen visat och kan peka på vad som återstår att undersöka. Ny information ska inte dyka upp där.',
        ],
      },
      {
        heading: '3. Referat, citat och källor',
        paragraphs: [
          'Ett referat återger en källas innehåll med egna ord. Det ska vara korrekt och tydligt visa vad som är källans uppgift, inte författarens egen analys.',
          'Citat används när formuleringen i sig är viktig. Korta citat markeras med citattecken, längre citat kan sättas som blockcitat.',
          'Källhänvisningar visar var en uppgift kommer ifrån. Utan dem kan läsaren inte kontrollera påståendet, och texten riskerar att framstå som plagiat.',
        ],
      },
      {
        heading: '4. Bearbetning och sakligt språk',
        paragraphs: [
          'Utredande text kräver sakligt språk. Värderande ord som hemskt eller fantastiskt hör till argumenterande text, inte till redovisning av kunskap.',
          'Kontrollera att varje stycke har en tydlig funktion. Stycken som bara upprepar det föregående kan strykas.',
          'Läs texten ur mottagarens perspektiv: framgår det vilken fråga som besvaras, vad som är källornas uppgifter och vad som är författarens slutsats?',
        ],
      },
    ],
    model: {
      title: 'Modell: utredande text',
      formula: 'fråga + avgränsning + aspekter + källor ⇒ underbyggd slutsats',
      symbols: [
        { symbol: 'fråga', meaning: 'det som texten ska undersöka' },
        { symbol: 'aspekt', meaning: 'en avgränsad del av frågan' },
        { symbol: 'referat', meaning: 'källas innehåll återgivet med egna ord' },
        { symbol: 'källhänvisning', meaning: 'uppgift om var informationen kommer från' },
      ],
      note: 'Strukturera efter aspekter, inte efter källor. Då blir texten ett resonemang och inte en rad referat.',
    },
    process: {
      title: 'Skriv en utredande text',
      steps: [
        { label: '1. Formulera frågan', text: 'Skriv en fråga som går att besvara och avgränsa den.' },
        { label: '2. Sök och välj källor', text: 'Välj källor med olika perspektiv och bedöm deras trovärdighet.' },
        { label: '3. Sortera i aspekter', text: 'Dela in materialet efter aspekter i stället för efter källor.' },
        { label: '4. Skriv med referat', text: 'Återge källorna korrekt och markera vad som är ditt eget.' },
        { label: '5. Bearbeta', text: 'Kontrollera struktur, källhänvisningar och sakligt språk.' },
      ],
      note: 'Blanda inte referat och egna slutsatser utan markering. Läsaren måste kunna se vem som säger vad.',
    },
    example: {
      title: 'Genomräknat exempel: från fråga till stycke',
      steps: [
        { label: '1. Frågan', text: 'Hur påverkar skärmtid sömn hos ungdomar?' },
        { label: '2. Avgränsning', text: 'Texten behandlar sömnlängd och insomning, inte allmän hälsa.' },
        { label: '3. Aspekt', text: 'Första aspekten är forskning om insomningstid och ljus från skärmar.' },
        { label: '4. Referat med källa', text: 'En studie visar att ljus från skärmar fördröjer insomningen, enligt en rapport från Folkhälsomyndigheten.' },
        { label: '5. Slutsats', text: 'Aspekten pekar mot att sena skärmvanor påverkar insomningen, men underlaget skiljer sig mellan studier.' },
      ],
    },
    misconceptions: [
      { myth: 'En utredande text ska driva en tes.', correction: 'Den undersöker en fråga och redovisar kunskap. Tesen hör till den argumenterande texten.' },
      { myth: 'Referat får skrivas av med källans formuleringar.', correction: 'Referat skrivs med egna ord. Direkta formuleringar ska markeras som citat.' },
      { myth: 'Källor kan sorteras en i taget i texten.', correction: 'Texten struktureras efter aspekter. Källor används som stöd inom varje aspekt.' },
      { myth: 'Källhänvisning behövs bara vid direkta citat.', correction: 'Även referat och uppgifter som bygger på en källa ska hänvisas.' },
    ],
    exam: [
      'Kunna formulera och avgränsa en utredande fråga.',
      'Kunna bygga en text efter aspekter.',
      'Kunna referera en källa korrekt.',
      'Kunna använda citat och citattecken rätt.',
      'Kunna hänvisa till källor.',
      'Kunna bearbeta texten till sakligt språk.',
    ],
    inquiry: 'Skriv en kort utredning om ett aktuellt ämne med minst tre källor och redovisa källorna.',
    assessment:
      'Du visar att du kan området när texten har en tydlig fråga, en strukturerad mittdel och korrekta källhänvisningar.',
  },

  'argumenterande-text-och-debatt': {
    title: 'Argumenterande text och debatt',
    summary:
      'Kapitlet behandlar hur en debattartikel byggs upp, retoriska grepp i argumentation, bemötande av invändningar och hur man deltar i en debatt.',
    concepts: ['debattartikel', 'retoriskt grepp', 'invändning', 'rubrik', 'mottagaranpassning'],
    intro: [
      'En debattartikel vill förändra något. Den behöver en tydlig ståndpunkt, hållbara skäl och en form som får läsaren att vilja läsa vidare.',
      'Kapitlet visar hur en argumenterande text byggs upp och hur retoriska grepp används utan att trovärdigheten går förlorad.',
    ],
    parts: [
      {
        heading: '1. Tes och rubrik',
        paragraphs: [
          'Debattartikelns tes ska vara tydlig redan i rubriken eller ingressen. Läsaren ska veta vilken ståndpunkt som försvaras och varför den är relevant nu.',
          'En stark rubrik är konkret och kan gärna innehålla en spänning, men den får inte lova mer än texten håller.',
          'Tesen ska vara avgränsad. Ett krav på en specifik förändring är lättare att argumentera för än en allmän uppmaning att samhället borde bli bättre.',
        ],
      },
      {
        heading: '2. Retoriska grepp i text',
        paragraphs: [
          'Retoriska frågor, upprepning och trefaldig uppräkning skapar rytm och betonar det viktiga. Greppen ska användas medvetet och sparsamt.',
          'Konkreta exempel och siffror gör argumenten trovärdiga. En berättelse om en enskild person kan illustrera ett strukturellt problem.',
          'Ett för starkt pathos utan sakliga skäl kan uppfattas som manipulation. Trovärdigheten byggs av att känsla och saklighet samverkar.',
        ],
      },
      {
        heading: '3. Bemötande av invändningar',
        paragraphs: [
          'En debattartikel blir starkare om den tar upp den mest sannolika invändningen och bemöter den. Det visar att författaren känner till frågans svårigheter.',
          'Bemötandet ska vara sakligt: visa att invändningen bygger på ett missförstånd, att den gäller ett annat fall eller att den väger lättare än argumenten för.',
          'Undvik halmgubbar, alltså att tillskriva motståndaren en åsikt som ingen har och sedan angripa den. Det skadar trovärdigheten.',
        ],
      },
      {
        heading: '4. Delta i debatt',
        paragraphs: [
          'I ett samtal eller en debatt gäller samma principer som i text: lyssna, svara på det som faktiskt sagts och håll dig till sakfrågan.',
          'Att skilja på person och sak är centralt. Kritik ska riktas mot argumentet, inte mot personen som framför det.',
          'En avslutning med en tydlig uppmaning ger läsaren eller lyssnaren något att göra. Den ska knyta an till inledningen och till tesen.',
        ],
      },
    ],
    model: {
      title: 'Modell: debattartikelns struktur',
      formula: 'rubrik med tes + problem + argument med belägg + bemött invändning + uppmaning',
      symbols: [
        { symbol: 'tes', meaning: 'den förändring som föreslås' },
        { symbol: 'belägg', meaning: 'fakta, exempel eller hänvisning' },
        { symbol: 'invändning', meaning: 'den starkaste invändningen mot tesen' },
        { symbol: 'uppmaning', meaning: 'vad läsaren uppmanas att göra' },
      ],
      note: 'En debattartikel utan bemött invändning upplevs ofta som ensidig, även om argumenten är sakligt korrekta.',
    },
    process: {
      title: 'Skriv en debattartikel',
      steps: [
        { label: '1. Välj en avgränsad fråga', text: 'Vad ska förändras, av vem och varför nu?' },
        { label: '2. Formulera tesen', text: 'Skriv ståndpunkten i en mening som går att pröva.' },
        { label: '3. Samla argument', text: 'Välj de tre starkaste skälen och ge varje skäl ett belägg.' },
        { label: '4. Bemöt invändningen', text: 'Ta upp det starkaste motargumentet och svara sakligt.' },
        { label: '5. Skriv avslutningen', text: 'Knyt an till tesen och ge en konkret uppmaning.' },
      ],
      note: 'Läs igenom och stryk allt som inte stöder tesen. En kort och tät text är starkare än en lång och spretig.',
    },
    example: {
      title: 'Genomräknat exempel: bemöt en invändning',
      steps: [
        { label: '1. Tesen', text: 'Kommunen bör införa gratis frukost i alla grundskolor.' },
        { label: '2. Argument', text: 'Forskning visar att elever som äter frukost presterar bättre, och frånvaron av frukost drabbar ojämnt.' },
        { label: '3. Invändning', text: 'Det kostar för mycket.' },
        { label: '4. Bemötande', text: 'Kostnaden kan jämföras med kostnaden för frånvaro och stödinsatser, och införandet kan ske stegvis.' },
        { label: '5. Kontroll', text: 'Invändningen tas på allvar och bemöts med sakliga skäl, inte med ett påstående om att den är felaktig.' },
      ],
    },
    misconceptions: [
      { myth: 'En debattartikel blir starkare av starka känslor.', correction: 'Känslor kan förstärka men ersätter inte sakliga skäl. Utan dem sjunker trovärdigheten.' },
      { myth: 'Motståndarens argument ska ignoreras.', correction: 'Det starkaste motargumentet bör bemötas. Det gör texten trovärdigare.' },
      { myth: 'En halmgubbe är ett effektivt retoriskt grepp.', correction: 'Att angripa en åsikt som ingen framfört är ett argumentationsfel som skadar trovärdigheten.' },
      { myth: 'Rubriken kan lova mer än texten.', correction: 'Rubriken ska spegla innehållet. Annars tappar läsaren förtroende för hela texten.' },
    ],
    exam: [
      'Kunna formulera en tydlig och avgränsad tes.',
      'Kunna använda retoriska grepp medvetet.',
      'Kunna bemöta en invändning sakligt.',
      'Kunna identifiera halmgubbar och andra argumentationsfel.',
      'Kunna anpassa texten till mottagare och publiceringskanal.',
      'Kunna skriva en debattartikel med tydlig struktur.',
    ],
    inquiry: 'Skriv en debattartikel på 400 ord och låt en kamrat identifiera tes, argument och invändning.',
    assessment:
      'Du visar att du kan området när texten har en tydlig tes, underbyggda argument och ett sakligt bemött motargument.',
  },

  'spraklig-variation-i-sverige': {
    title: 'Språklig variation i Sverige',
    summary:
      'Kapitlet behandlar dialekter, sociolekter, flerspråkighet, språkpolitik och minoritetsspråk samt attityder till språklig variation.',
    concepts: ['dialekt', 'sociolekt', 'flerspråkighet', 'minoritetsspråk', 'språkpolitik'],
    intro: [
      'Sverige är språkligt mångfaldigt. Dialekter, sociolekter och flera minoritetsspråk lever sida vid sida med standardsvenskan.',
      'Kapitlet undersöker vad variationen består i och hur samhället förhåller sig till den.',
    ],
    parts: [
      {
        heading: '1. Variation och identitet',
        paragraphs: [
          'Språklig variation markerar tillhörighet och skillnad. Genom uttal, ordval och grammatik placerar vi oss själva och andra i sociala sammanhang.',
          'Människor växlar mellan varianter beroende på situation, samtalspartner och ämne. Växlingen sker ofta omedvetet.',
          'Att kunna växla språkligt är en resurs. Det gör det möjligt att delta i olika sammanhang utan att ge upp sitt ursprung.',
        ],
      },
      {
        heading: '2. Dialekter och regionala varianter',
        paragraphs: [
          'En dialekt har egna drag i uttal, ordförråd och grammatik och hör till en geografisk plats. Gränserna är gradvisa och förändras över tid.',
          'Regionala varianter av standardspråket kallas ofta regionalt färgat riksspråk. De ligger närmare standardsvenskan än de traditionella dialekterna.',
          'Dialekter har minskat i bruk men lever vidare i vissa sammanhang. Samtidigt har nya former av lokal färg uppstått i stad och förort.',
        ],
      },
      {
        heading: '3. Sociolekter och flerspråkighet',
        paragraphs: [
          'En sociolekt är språkliga drag som hör till en social grupp, till exempel ålder, yrke eller bostadsområde. Drag kan spridas snabbt genom ungdomskultur.',
          'Flerspråkiga talare växlar mellan språk och kan blanda dem i samma samtal. Det är ett systematiskt och funktionellt bruk, inte ett tecken på förvirring.',
          'Kodväxling kan markera samhörighet eller citera någon. Hur den uppfattas beror på situation och lyssnare.',
        ],
      },
      {
        heading: '4. Språkpolitik och minoritetsspråk',
        paragraphs: [
          'Sverige har fem nationella minoritetsspråk: samiska, finska, meänkieli, romani chib och jiddisch. De har ett särskilt skydd enligt lag.',
          'Språkpolitiken bygger på att svenska är huvudspråk samtidigt som minoritetsspråken och det svenska teckenspråket ska bevaras och främjas.',
          'Attityder påverkar språkens ställning. Negativa attityder kan leda till att talare slutar använda sitt språk, medan positiva attityder och undervisning kan stärka det.',
        ],
      },
    ],
    model: {
      title: 'Modell: språklig variation',
      formula: 'plats (dialekt) + grupp (sociolekt) + situation (register) + flerspråkighet ⇒ variation',
      symbols: [
        { symbol: 'dialekt', meaning: 'geografiskt betingad variant' },
        { symbol: 'sociolekt', meaning: 'gruppspecifik variant' },
        { symbol: 'kodväxling', meaning: 'växling mellan språk i samma samtal' },
        { symbol: 'minoritetsspråk', meaning: 'språk med särskilt skydd i Sverige' },
      ],
      note: 'Variation är inte detsamma som avvikelse från en norm. Varje variant har egna regler och funktioner.',
    },
    process: {
      title: 'Analysera språklig variation',
      steps: [
        { label: '1. Bestäm sammanhanget', text: 'Vem talar, med vem, var och i vilket syfte?' },
        { label: '2. Identifiera drag', text: 'Markera uttal, ordval, grammatik och växlingar.' },
        { label: '3. Koppla till kategori', text: 'Är dragen dialektala, sociolektala eller registerbundna?' },
        { label: '4. Bedöm funktionen', text: 'Vad åstadkommer variationen i just detta sammanhang?' },
        { label: '5. Diskutera attityder', text: 'Vilka värderingar förknippas med varianten, och varför?' },
      ],
      note: 'Beskriv hellre än värdera. Språkliga varianter är inte bättre eller sämre, men de kan ha olika status.',
    },
    example: {
      title: 'Genomräknat exempel: kodväxling i ett samtal',
      steps: [
        { label: '1. Situationen', text: 'Två flerspråkiga vänner samtalar och växlar till ett annat språk när de skämtar.' },
        { label: '2. Iakttagelse', text: 'Växlingen sker vid skämtet och vid återgången till allvarligt ämne.' },
        { label: '3. Funktion', text: 'Språkbytet markerar samhörighet och anger tonläge i samtalet.' },
        { label: '4. Tolkning', text: 'Kodväxlingen är funktionell och skapar en gemensam referensram.' },
        { label: '5. Slutsats', text: 'Variationen bör beskrivas som en resurs i samtalet, inte som ett avbrott.' },
      ],
    },
    misconceptions: [
      { myth: 'Dialekter är slarvig svenska.', correction: 'Dialekter är fullständiga språkliga system med egna regler och historia.' },
      { myth: 'Kodväxling betyder att man inte behärskar något av språken.', correction: 'Kodväxling är ett systematiskt och funktionellt bruk som kräver god kompetens i båda språken.' },
      { myth: 'Sverige har bara ett språk.', correction: 'Förutom svenska finns fem nationella minoritetsspråk och det svenska teckenspråket.' },
      { myth: 'Språklig variation är på väg att försvinna helt.', correction: 'Dialekter minskar i vissa avseenden, men nya varianter uppstår hela tiden.' },
    ],
    exam: [
      'Kunna skilja på dialekt, sociolekt och register.',
      'Kunna beskriva flerspråkighet och kodväxling.',
      'Kunna redogöra för Sveriges minoritetsspråk.',
      'Kunna analysera språklig variation i ett samtal.',
      'Kunna diskutera språkattityder och deras konsekvenser.',
      'Kunna resonera om språkpolitikens syfte.',
    ],
    inquiry: 'Spela in ett kort samtal och analysera växlingar i register och ordval.',
    assessment:
      'Du visar att du kan området när du kan beskriva variation med begrepp och resonera om dess funktion och status.',
  },

  'muntlig-presentation-och-samtal': {
    title: 'Muntlig presentation och samtal',
    summary:
      'Kapitlet behandlar planering av presentationer, retoriska val i framförandet, stödmaterial samt samtal, lyssnande och återkoppling.',
    concepts: ['presentation', 'manus', 'stödord', 'lyssnande', 'återkoppling'],
    intro: [
      'En muntlig presentation ska göra ett innehåll begripligt för en lyssnare som inte kan läsa om. Därför krävs struktur, tydlighet och anpassning.',
      'Kapitlet behandlar planering, framförande och samtalets villkor, inklusive hur man lyssnar och ger användbar återkoppling.',
    ],
    parts: [
      {
        heading: '1. Planera presentationen',
        paragraphs: [
          'Utgå från syfte, mottagare och tidsram. En presentation som ska informera har en annan struktur än en som ska övertyga.',
          'Bygg presentationen kring några få huvudpunkter. Lyssnaren minns betydligt mindre än talaren tror, och fler punkter gör att budskapet suddas ut.',
          'Skriv stödord, inte fullständigt manus. Stödorden ska räcka för att du ska komma ihåg resonemanget och kunna tala fritt.',
        ],
      },
      {
        heading: '2. Retoriska val i framförandet',
        paragraphs: [
          'Inledningen ska fånga intresset och presentera ämnet. En fråga, en siffra eller en kort berättelse fungerar ofta bättre än en allmän presentation av dig själv.',
          'Variera tempo och betoning. Pauser ger lyssnaren tid att ta in det viktiga och signalerar att ett nytt avsnitt börjar.',
          'Ögonkontakt och hållning påverkar trovärdigheten. Tala ut i rummet och vänd dig mot olika delar av publiken.',
        ],
      },
      {
        heading: '3. Stödmaterial',
        paragraphs: [
          'Bilder och modeller ska stödja budskapet, inte ersätta det. En bild med för mycket text konkurrerar med talaren.',
          'Diagram ska vara enkla och ha tydliga etiketter. Visa bara den information som behövs för att förstå poängen.',
          'Hänvisa till bilden när den är relevant och tala sedan till publiken igen. Läs inte upp texten som står där.',
        ],
      },
      {
        heading: '4. Samtal, lyssnande och återkoppling',
        paragraphs: [
          'Aktivt lyssnande innebär att lyssna efter innebörd, ställa följdfrågor och sammanfatta det du uppfattat. Det minskar missförstånd.',
          'Användbar återkoppling är konkret och handlar om det som går att förändra. "Prata långsammare i slutet" är mer användbart än "det var bra".',
          'I ett samtal är turordning och respekt en förutsättning. Att avbryta eller avvisa andras inlägg utan skäl stänger samtalet.',
        ],
      },
    ],
    model: {
      title: 'Modell: presentationens struktur',
      formula: 'inledning → huvudpunkter → avslutning        syfte + mottagare + tid ⇒ urval',
      symbols: [
        { symbol: 'huvudpunkt', meaning: 'en av få saker lyssnaren ska minnas' },
        { symbol: 'stödord', meaning: 'korta nyckelord i stället för manus' },
        { symbol: 'aktivt lyssnande', meaning: 'lyssna efter innebörd och sammanfatta' },
      ],
      note: 'Tidsramen styr innehållet. Hellre tre välutvecklade punkter än sex påskyndade.',
    },
    process: {
      title: 'Förbered och håll en presentation',
      steps: [
        { label: '1. Bestäm budskapet', text: 'Vad ska lyssnaren minnas efteråt? Formulera det i en mening.' },
        { label: '2. Välj tre huvudpunkter', text: 'Sortera innehållet och stryk det som inte stöder budskapet.' },
        { label: '3. Skriv stödord', text: 'Ett blad med nyckelord och eventuella tidsangivelser.' },
        { label: '4. Öva i tid', text: 'Håll tiden med klocka och justera innehållet därefter.' },
        { label: '5. Utvärdera', text: 'Be om konkret återkoppling och förbättra inför nästa gång.' },
      ],
      note: 'Öva högt. Att läsa igenom stödorden tyst ger inte samma träning i formulering och tempo.',
    },
    example: {
      title: 'Genomräknat exempel: förbättra en inledning',
      steps: [
        { label: '1. Svag inledning', text: '"Idag ska jag prata om miljö och sådant som är viktigt."' },
        { label: '2. Problemet', text: 'Ämnet är obestämt, syftet är otydligt och lyssnaren får ingen anledning att lyssna.' },
        { label: '3. Starkare inledning', text: '"Varje svensk slänger i snitt 1,2 kilo mat i veckan. Det motsvarar en hel måltid per person."' },
        { label: '4. Varför det fungerar', text: 'En konkret siffra ger ett problem som lyssnaren kan förhålla sig till.' },
        { label: '5. Fortsättning', text: 'Sedan presenteras budskapet: vad publiken kan göra åt saken.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett bra tal läses upp ordagrant från manus.', correction: 'Uppläsning försvagar kontakten med lyssnaren. Stödord ger ett levande framförande.' },
      { myth: 'Mer text på bilderna gör presentationen tydligare.', correction: 'Mycket text konkurrerar med talaren. Bilderna ska stödja, inte upprepa.' },
      { myth: 'Återkoppling ska vara allmänt positiv.', correction: 'Konkret återkoppling om det som går att förändra är mer användbar än allmänt beröm.' },
      { myth: 'Lyssnande är passivt.', correction: 'Aktivt lyssnande kräver uppmärksamhet, tolkning och följdfrågor.' },
    ],
    exam: [
      'Kunna planera en presentation utifrån syfte och tid.',
      'Kunna bygga en tydlig inledning och avslutning.',
      'Kunna använda stödord i stället för manus.',
      'Kunna använda stödmaterial som stöder budskapet.',
      'Kunna lyssna aktivt och ställa relevanta frågor.',
      'Kunna ge och ta emot konkret återkoppling.',
    ],
    inquiry: 'Håll en treminuterspresentation och samla in tre konkreta förbättringsförslag.',
    assessment:
      'Du visar att du kan området när presentationen är strukturerad, anpassad till tiden och framförs med kontakt med lyssnarna.',
  },
};

export const svenska2Chapters = Object.entries(svenska2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));

export const svenska3 = {
  'litteraturvetenskaplig-analys': {
    title: 'Litteraturvetenskaplig analys',
    summary:
      'Kapitlet behandlar vad en litteraturvetenskaplig analys är, textnära och kontextuella perspektiv, teoretiska ingångar och hur analysen skrivs akademiskt.',
    concepts: ['närläsning', 'kontextualisering', 'teoretiskt perspektiv', 'belägg', 'forskningsförankring'],
    intro: [
      'En litteraturvetenskaplig analys undersöker hur en text är byggd och vad den gör, med stöd i texten och i tidigare forskning.',
      'Kapitlet visar hur olika perspektiv kan användas och hur en analys skrivs så att slutsatserna går att pröva.',
    ],
    parts: [
      {
        heading: '1. Vad en litteraturvetenskaplig analys är',
        paragraphs: [
          'Analysen skiljer sig från recensionen genom att inte i första hand värdera, utan undersöka hur texten fungerar och vilka betydelser den möjliggör.',
          'En analys har en fråga. Utan fråga blir texten en samling iakttagelser utan riktning, hur träffsäkra de än är.',
          'Slutsatsen ska vara prövbar: en annan läsare ska kunna följa resonemanget och bedöma om beläggen bär.',
        ],
      },
      {
        heading: '2. Textnära och kontextuella perspektiv',
        paragraphs: [
          'Textnära analys utgår från textens egna formuleringar: ordval, bildspråk, berättarteknik och struktur.',
          'Kontextuell analys sätter texten i samband med sin tid, sitt samhälle eller författarens liv. Perspektivet ska motiveras och inte ersätta läsningen av texten.',
          'De två perspektiven utesluter inte varandra. En stark analys växlar mellan närläsning och kontext och visar hur de belyser varandra.',
        ],
      },
      {
        heading: '3. Teoretiska perspektiv',
        paragraphs: [
          'Ett teoretiskt perspektiv är ett sätt att ställa frågor till texten. Genusperspektiv undersöker hur kön konstrueras, medan postkolonialt perspektiv undersöker makt, koloniala arv och representation.',
          'Receptionsestetiken intresserar sig för hur läsaren skapar mening, medan psykoanalytiska perspektiv undersöker det omedvetna i texten.',
          'Perspektivet ska användas för att fördjupa analysen, inte för att tvinga texten till en förutbestämd slutsats. Om texten inte stöder läsningen ska det sägas.',
        ],
      },
      {
        heading: '4. Begrepp och belägg',
        paragraphs: [
          'Begrepp som berättare, fokalisation, intertextualitet och performativitet gör analysen precis. De ska förklaras kort när de används.',
          'Belägg ska vara precisa och relevanta. Ett citat ska analyseras, inte bara placeras i texten som stöd för ett påstående.',
          'Motbelägg är viktiga: textställen som motsäger tolkningen bör nämnas och förklaras. Det gör analysen trovärdig och nyanserad.',
        ],
      },
      {
        heading: '5. Akademisk framställning',
        paragraphs: [
          'En akademisk analys har en tydlig fråga, en redogörelse för val av perspektiv och en strukturerad diskussion som leder fram till slutsatsen.',
          'Tidigare forskning används för att placera den egna läsningen i ett sammanhang. Den ska refereras korrekt och skiljas från egna iakttagelser.',
          'Språket ska vara sakligt och precist. Värderande ord ersätts med beskrivningar av vilken effekt texten har och hur den åstadkoms.',
        ],
      },
    ],
    model: {
      title: 'Modell: analysens uppbyggnad',
      formula: 'fråga + perspektiv + belägg + motbelägg ⇒ prövbar slutsats',
      symbols: [
        { symbol: 'perspektiv', meaning: 'teoretisk ingång som styr frågorna' },
        { symbol: 'belägg', meaning: 'citat eller konkret textställe' },
        { symbol: 'motbelägg', meaning: 'textställe som talar emot tolkningen' },
        { symbol: 'fokalisation', meaning: 'vems perspektiv berättelsen förmedlas genom' },
      ],
      note: 'En slutsats som inte kan motbevisas med texten är ingen analys, utan ett påstående om texten.',
    },
    process: {
      title: 'Genomför en litteraturvetenskaplig analys',
      steps: [
        { label: '1. Formulera frågan', text: 'Vad vill du undersöka, och varför är det intressant?' },
        { label: '2. Välj perspektiv', text: 'Motivera varför perspektivet passar frågan och texten.' },
        { label: '3. Läs och samla belägg', text: 'Markera citat och strukturer som belyser frågan.' },
        { label: '4. Pröva mot motbelägg', text: 'Sök textställen som motsäger din tolkning och diskutera dem.' },
        { label: '5. Skriv och förankra', text: 'Bygg resonemanget och relatera till tidigare forskning.' },
      ],
      note: 'Läs om texten efter att ha formulerat frågan. Andra läsningen ser andra saker än den första.',
    },
    example: {
      title: 'Genomräknat exempel: fokalisation i en roman',
      steps: [
        { label: '1. Frågan', text: 'Hur påverkar fokalisationen läsarens sympati för huvudpersonen?' },
        { label: '2. Belägg', text: 'Romanen följer huvudpersonens tankar men beskriver de andra personerna enbart utifrån.' },
        { label: '3. Effekt', text: 'Läsaren får tillgång till huvudpersonens motiv men inte till andras, vilket styr sympatin.' },
        { label: '4. Motbelägg', text: 'I ett kapitel får läsaren en annan persons perspektiv, vilket problematiserar sympatin.' },
        { label: '5. Slutsats', text: 'Fokalisationen är ett medvetet grepp som prövar läsarens sympati och som förändras under romanens gång.' },
      ],
    },
    misconceptions: [
      { myth: 'En analys ska avgöra om texten är bra.', correction: 'Värdering kan förekomma, men analysen undersöker hur texten fungerar och vilka betydelser den skapar.' },
      { myth: 'Teoretiska perspektiv ger ett färdigt svar.', correction: 'Perspektivet ger frågor. Svaret måste byggas med belägg ur texten.' },
      { myth: 'Motbelägg förstör analysen.', correction: 'Motbelägg som diskuteras gör analysen mer trovärdig och nyanserad.' },
      { myth: 'Ett citat talar för sig självt.', correction: 'Citatet måste analyseras och kopplas till frågan, annars fungerar det inte som belägg.' },
    ],
    exam: [
      'Kunna formulera en analysfråga för en litterär text.',
      'Kunna skilja på textnära och kontextuella perspektiv.',
      'Kunna använda ett teoretiskt perspektiv motiverat.',
      'Kunna använda litteraturvetenskapliga begrepp.',
      'Kunna hantera motbelägg.',
      'Kunna skriva en akademisk analys med forskningsförankring.',
    ],
    inquiry: 'Välj en novell och genomför två kortare analyser med olika perspektiv. Jämför vad de ser.',
    assessment:
      'Du visar att du kan området när fråga, perspektiv och belägg hänger samman och slutsatsen är prövbar mot texten.',
  },

  'retorisk-analys': {
    title: 'Retorisk analys',
    summary:
      'Kapitlet behandlar retorisk analys som metod, appellformerna, argumentationsanalys och hur retoriska grepp kopplas till syfte och mottagare.',
    concepts: ['retorisk analys', 'appellform', 'argumentationsmodell', 'topos', 'kairos'],
    intro: [
      'En retorisk analys undersöker hur en text eller ett tal försöker övertyga. Den granskar medel, situation och mottagare.',
      'Kapitlet visar hur analysen går till och hur retoriska grepp kopplas till faktisk effekt i stället för att bara namnges.',
    ],
    parts: [
      {
        heading: '1. Retorisk analys som metod',
        paragraphs: [
          'Den retoriska situationen består av ett problem, en publik och ett tillfälle. Kairos, det rätta ögonblicket, avgör om budskapet når fram.',
          'Analysen ska beskriva vad texten gör, inte bara vad den säger. Därför kartläggs vilka medel som används och vilken funktion de har.',
          'En retorisk analys är inte en bedömning av om talaren lyckades, utan en undersökning av hur budskapet är konstruerat.',
        ],
      },
      {
        heading: '2. Appellformer i analysen',
        paragraphs: [
          'Ethos byggs genom att talaren visar kompetens, god vilja och pålitlighet. I analysen letar man efter hur detta åstadkoms: hänvisningar till erfarenhet, erkännande av motståndarens poänger.',
          'Logos undersöks genom att granska argumentens uppbyggnad, beläggens relevans och om slutsatserna följer av premisserna.',
          'Pathos undersöks genom ordval, bilder och exempel som väcker känslor. Viktigt är att se om känslan stöder ett sakligt argument eller ersätter det.',
        ],
      },
      {
        heading: '3. Argumentationsanalys',
        paragraphs: [
          'En enkel argumentationsmodell består av ett påstående, ett skäl och en underförstådd premiss som binder dem samman.',
          'Om premissen är orimlig eller outtalad kan argumentet bli svagt trots att skälet är sant. Därför är det viktigt att synliggöra det som tas för givet.',
          'Typiska argumentationsfel är att generalisera från ett exempel, angripa personen i stället för saken och bygga på en halmgubbe.',
        ],
      },
      {
        heading: '4. Grepp och deras funktion',
        paragraphs: [
          'Retoriska frågor, antiteser, trikolon och anaforer är grepp som skapar rytm och betonar budskapet. De ska analyseras utifrån sin funktion i sammanhanget.',
          'Ett grepp kan vara effektivt i ett tal och misslyckat i en saklig utredning. Bedömningen beror på genres krav och mottagarens förväntningar.',
          'Att identifiera övertalningsförsök innebär också att kunna värdera dem kritiskt, till exempel när en känsla används för att undvika en sakfråga.',
        ],
      },
    ],
    model: {
      title: 'Modell: retorisk analys',
      formula: 'situation + appeller + argumentation + grepp ⇒ förklaring av hur budskapet verkar',
      symbols: [
        { symbol: 'kairos', meaning: 'det rätta ögonblicket för budskapet' },
        { symbol: 'premiss', meaning: 'underförstått antagande som binder skäl till påstående' },
        { symbol: 'topos', meaning: 'återkommande argumentationsmönster' },
      ],
      note: 'Analysera greppens funktion, inte bara deras namn. Namngivning utan verkan säger inget om texten.',
    },
    process: {
      title: 'Genomför en retorisk analys',
      steps: [
        { label: '1. Beskriv situationen', text: 'Vilket problem, vilken publik och vilket tillfälle?' },
        { label: '2. Kartlägg appellerna', text: 'Var byggs ethos, logos och pathos, och hur?' },
        { label: '3. Analysera argumenten', text: 'Vilka påståenden, skäl och underförstådda premisser finns?' },
        { label: '4. Granska greppen', text: 'Vilka stilistiska grepp används och vilken funktion har de?' },
        { label: '5. Bedöm samspelet', text: 'Hur samverkar medlen för att nå publiken i just denna situation?' },
      ],
      note: 'Redovisa belägg för varje iakttagelse. En retorisk analys utan citat blir en allmän beskrivning.',
    },
    example: {
      title: 'Genomräknat exempel: analys av ett skoltal',
      steps: [
        { label: '1. Situationen', text: 'Ett tal inför avgångselever, där talaren vill skapa samhörighet och framtidstro.' },
        { label: '2. Ethos', text: 'Talaren hänvisar till egna erfarenheter från skolan och erkänner svårigheter, vilket skapar förtroende.' },
        { label: '3. Pathos', text: 'Återkommande bilder av resan och av att börja om skapar en känsla av gemenskap.' },
        { label: '4. Logos', text: 'Argumenten är få. Talet bygger mer på känsla än på sakliga skäl, vilket är rimligt i genren.' },
        { label: '5. Slutsats', text: 'Talet är retoriskt väl anpassat till situationen, och frånvaron av logos är ett medvetet val snarare än en svaghet.' },
      ],
    },
    misconceptions: [
      { myth: 'Retorisk analys handlar om att hitta fel i argument.', correction: 'Analysen beskriver hur budskapet byggs upp och verkar. Kritisk granskning är en del, inte hela syftet.' },
      { myth: 'Ett tal utan logos är alltid dåligt.', correction: 'Genren avgör. I ett högtidstal kan pathos och ethos bära budskapet.' },
      { myth: 'Att namnge grepp är att analysera.', correction: 'Greppet måste kopplas till en funktion och en effekt i sitt sammanhang.' },
      { myth: 'Retorik är detsamma som manipulation.', correction: 'Retorik är konsten att anpassa ett budskap. Manipulation innebär att undanhålla eller förvränga.' },
    ],
    exam: [
      'Kunna beskriva en retorisk situation.',
      'Kunna analysera ethos, logos och pathos med belägg.',
      'Kunna synliggöra underförstådda premisser.',
      'Kunna identifiera argumentationsfel.',
      'Kunna koppla retoriska grepp till funktion.',
      'Kunna skriva en sammanhängande retorisk analys.',
    ],
    inquiry: 'Analysera ett känt tal och jämför hur appellerna fördelas mellan inledning och avslutning.',
    assessment:
      'Du visar att du kan området när analysen förklarar hur medlen verkar i situationen och belägger varje iakttagelse.',
  },

  'vetenskapligt-skrivande': {
    title: 'Vetenskapligt skrivande',
    summary:
      'Kapitlet behandlar frågeställning och syfte, disposition av en vetenskaplig text, referenshantering, citatteknik och språklig precision.',
    concepts: ['frågeställning', 'disposition', 'referenshantering', 'citering', 'plagiat'],
    intro: [
      'Vetenskapligt skrivande bygger på att påståenden kan prövas och att källor redovisas så att läsaren kan kontrollera dem.',
      'Kapitlet behandlar hur en vetenskaplig text byggs upp och vilka krav som ställs på språk, källor och redovisning.',
    ],
    parts: [
      {
        heading: '1. Frågeställning och syfte',
        paragraphs: [
          'En vetenskaplig text utgår från en avgränsad fråga. Frågan ska vara möjlig att besvara med det material och den tid som finns.',
          'Syftet anger vad undersökningen ska åstadkomma, medan frågeställningen preciserar vad som ska besvaras. De två hänger ihop men är inte samma sak.',
          'En hypotes är ett prövbart antagande. Den används när undersökningen ska pröva ett förväntat samband, inte i alla typer av texter.',
        ],
      },
      {
        heading: '2. Disposition',
        paragraphs: [
          'En vanlig disposition är inledning med syfte och fråga, bakgrund, metod eller material, resultat, diskussion och slutsats.',
          'Bakgrunden placerar frågan i ett sammanhang och redovisar tidigare kunskap. Den ska vara relevant för frågan, inte en allmän översikt.',
          'Diskussionen tolkar resultatet och relaterar det till tidigare forskning. Slutsatsen svarar direkt på frågeställningen.',
        ],
      },
      {
        heading: '3. Referenshantering och citat',
        paragraphs: [
          'Källor redovisas både i texten och i en källförteckning. Ett vanligt system är författare och årtal i parentes, med fullständig uppgift i listan.',
          'Direkta citat markeras med citattecken och sidhänvisning. Längre citat kan sättas som blockcitat med indrag.',
          'Referat skrivs med egna ord men kräver ändå hänvisning. Att byta ut några ord i en annans text är fortfarande plagiat om strukturen och innehållet är detsamma.',
        ],
      },
      {
        heading: '4. Språklig precision',
        paragraphs: [
          'Vetenskapligt språk ska vara precist och sakligt. Vaga uttryck som många, ofta och ganska byts mot kvantifieringar där det är möjligt.',
          'Undvik att blanda ihop observation och tolkning. Skriv vad som faktiskt framkom och markera när du drar slutsatser.',
          'Förkortningar och facktermer ska förklaras första gången de används om läsaren inte kan förväntas känna till dem.',
        ],
      },
    ],
    model: {
      title: 'Modell: vetenskaplig text',
      formula: 'fråga + material + metod + resultat + diskussion ⇒ slutsats',
      symbols: [
        { symbol: 'frågeställning', meaning: 'den avgränsade fråga som ska besvaras' },
        { symbol: 'metod', meaning: 'hur undersökningen genomförts' },
        { symbol: 'referens', meaning: 'hänvisning till källa' },
        { symbol: 'plagiat', meaning: 'att använda annans text eller idé utan hänvisning' },
      ],
      note: 'Läsaren ska kunna upprepa undersökningen utifrån din beskrivning. Det är ett grundläggande krav på metoden.',
    },
    process: {
      title: 'Skriv en vetenskaplig text',
      steps: [
        { label: '1. Avgränsa frågan', text: 'Formulera en fråga som går att besvara inom ramen för arbetet.' },
        { label: '2. Läs in dig', text: 'Sök tidigare forskning och anteckna källor med fullständiga uppgifter.' },
        { label: '3. Beskriv metod', text: 'Redogör för material, urval och tillvägagångssätt.' },
        { label: '4. Redovisa resultat', text: 'Skilj på vad som framkommit och hur du tolkar det.' },
        { label: '5. Diskutera och referera', text: 'Knyt resultatet till frågan och till tidigare forskning med korrekta hänvisningar.' },
      ],
      note: 'Skriv källuppgifterna direkt när du läser. Det är mycket svårare att hitta dem i efterhand.',
    },
    example: {
      title: 'Genomräknat exempel: från referat till plagiat',
      steps: [
        { label: '1. Källans formulering', text: '"Elevernas motivation påverkas starkt av huruvida uppgiften upplevs som meningsfull."' },
        { label: '2. Plagiat', text: '"Elevernas motivation påverkas starkt av om uppgiften upplevs som meningsfull." Endast småord är ändrade och ingen hänvisning finns.' },
        { label: '3. Godkänt referat', text: '"Motivationen påverkas enligt författaren av om eleverna ser en mening med uppgiften (Andersson 2021, s. 45)."' },
        { label: '4. Skillnaden', text: 'Referatet är omformulerat, hänvisningen finns och det framgår vems uppgift det är.' },
        { label: '5. Lärdom', text: 'Läs källan, lägg undan den och skriv med egna ord. Kontrollera sedan mot originaltexten.' },
      ],
    },
    misconceptions: [
      { myth: 'Det räcker att ändra några ord i en källa för att undvika plagiat.', correction: 'Plagiat gäller även struktur och idéer. Egna formuleringar och hänvisning krävs.' },
      { myth: 'Källförteckning behövs bara vid direkta citat.', correction: 'Alla uppgifter som bygger på en källa ska redovisas, även referat.' },
      { myth: 'Ett vetenskapligt språk ska vara krångligt.', correction: 'Det ska vara precist och sakligt. Krångliga formuleringar försvårar för läsaren.' },
      { myth: 'Metoden kan beskrivas kortfattat efter resultatet.', correction: 'Metoden ska beskrivas så att undersökningen kan förstås och upprepas.' },
    ],
    exam: [
      'Kunna formulera en avgränsad frågeställning.',
      'Kunna disponera en vetenskaplig text.',
      'Kunna referera och citera korrekt.',
      'Kunna skriva en källförteckning.',
      'Kunna skilja på resultat och tolkning.',
      'Kunna undvika plagiat.',
    ],
    inquiry: 'Skriv en kort undersökning med fråga, metod och resultat och redovisa källorna.',
    assessment:
      'Du visar att du kan området när texten har en tydlig fråga, korrekt referenshantering och en slutsats som svarar på frågan.',
  },

  'kallkritik-och-informationssokning': {
    title: 'Källkritik och informationssökning',
    summary:
      'Kapitlet behandlar sökstrategier, källvärdering, desinformation och manipulation samt hur man förhåller sig till AI-genererat material.',
    concepts: ['sökstrategi', 'källtrovärdighet', 'desinformation', 'agenda', 'AI-genererat innehåll'],
    intro: [
      'Att söka information är en färdighet, och att värdera den är en annan. Tillgången på material gör urval och granskning avgörande.',
      'Kapitlet behandlar hur man söker systematiskt, bedömer källor och känner igen manipulation.',
    ],
    parts: [
      {
        heading: '1. Sökstrategier',
        paragraphs: [
          'En bra sökning börjar med en avgränsad fråga och lämpliga sökord. Synonymer och facktermer ger olika träffar och bör prövas.',
          'Att söka i flera källor, både vetenskapliga och journalistiska, ger en bredare bild än en enda sökmotor.',
          'Dokumentera sökningen: vilka databaser, sökord och avgränsningar som använts. Det gör arbetet kontrollerbart.',
        ],
      },
      {
        heading: '2. Källvärdering',
        paragraphs: [
          'Bedöm vem som står bakom källan, vilket syfte den har, vilka belägg som ges och när den är publicerad. Dessa frågor gäller uppgiften, inte källan i allmänhet.',
          'En vetenskaplig artikel som granskats av andra forskare har en annan ställning än ett anonymt inlägg, men även granskade texter kan ha begränsningar.',
          'Första- och andrahandskällor skiljer sig. Att gå till originalkällan minskar risken för att fel upprepas genom kedjor av återgivningar.',
        ],
      },
      {
        heading: '3. Desinformation och manipulation',
        paragraphs: [
          'Desinformation är avsiktligt vilseledande information. Den kan bygga på påhittade fakta, förvrängda siffror eller äkta material satt i fel sammanhang.',
          'Bilder och videor kan vara manipulerade eller tagna ur sitt sammanhang. Kontrollera om samma bild använts i en annan händelse och om källan är ursprunglig.',
          'En agenda behöver inte innebära att uppgiften är falsk, men den påverkar urvalet. Fråga vilka uppgifter som utelämnats.',
        ],
      },
      {
        heading: '4. AI-genererat material',
        paragraphs: [
          'AI-verktyg kan producera text som låter trovärdig men innehåller felaktiga uppgifter och påhittade källor. Materialet måste kontrolleras mot ursprungskällor.',
          'Att använda AI-genererat material utan att redovisa det kan räknas som plagiat eller vilseledande, beroende på sammanhang och regler.',
          'AI kan vara användbart för att strukturera och bearbeta, men ansvaret för innehållet ligger alltid hos den som skriver.',
        ],
      },
    ],
    model: {
      title: 'Modell: källvärdering',
      formula: 'vem? + syfte? + belägg? + när? ⇒ trovärdighetsbedömning',
      symbols: [
        { symbol: 'avsändare', meaning: 'vem som står bakom uppgiften' },
        { symbol: 'agenda', meaning: 'intresse som kan påverka urvalet' },
        { symbol: 'belägg', meaning: 'underlag som uppgiften vilar på' },
        { symbol: 'förstahandskälla', meaning: 'källa närmast händelsen' },
      ],
      note: 'Bedömningen ska gälla den enskilda uppgiften. En trovärdig avsändare kan ändå ha fel i en specifik fråga.',
    },
    process: {
      title: 'Granska en uppgift',
      steps: [
        { label: '1. Identifiera uppgiften', text: 'Vilket konkret påstående ska granskas?' },
        { label: '2. Spåra ursprunget', text: 'Var publicerades uppgiften först?' },
        { label: '3. Pröva avsändaren', text: 'Vem står bakom, och vilket intresse finns?' },
        { label: '4. Sök bekräftelse', text: 'Finns oberoende källor som säger samma sak?' },
        { label: '5. Bedöm och redovisa', text: 'Ange hur säker slutsatsen är och varför.' },
      ],
      note: 'Att en uppgift delats många gånger är inget bevis. Spridning kan ske snabbare än granskning.',
    },
    example: {
      title: 'Genomräknat exempel: granska en bild',
      steps: [
        { label: '1. Uppgiften', text: 'En bild påstås visa en aktuell händelse i en stad.' },
        { label: '2. Sök ursprung', text: 'Omvänd bildsökning visar att bilden publicerats flera år tidigare.' },
        { label: '3. Bedöm syftet', text: 'Kontot som delar bilden har ett tydligt politiskt syfte och ingen källa.' },
        { label: '4. Slutsats', text: 'Bilden är äkta men tagen ur sitt sammanhang och kan inte användas som bevis för den påstådda händelsen.' },
        { label: '5. Redovisning', text: 'Uppgiften bedöms som vilseledande med hänvisning till bildens ursprung.' },
      ],
    },
    misconceptions: [
      { myth: 'En källa är antingen trovärdig eller inte.', correction: 'Trovärdighet bedöms per uppgift. Samma källa kan vara tillförlitlig i en fråga och svag i en annan.' },
      { myth: 'Många delningar betyder att uppgiften är sann.', correction: 'Spridning säger inget om sanningshalt. Uppgifter kan spridas snabbt utan granskning.' },
      { myth: 'En bild är alltid ett bevis.', correction: 'Bilder kan vara manipulerade eller tagna ur sitt sammanhang. Ursprung och kontext måste kontrolleras.' },
      { myth: 'AI-genererad text är pålitlig eftersom den är tekniskt genererad.', correction: 'AI kan producera trovärdigt formulerade fel och påhittade källor. Allt måste kontrolleras.' },
    ],
    exam: [
      'Kunna genomföra en systematisk sökning.',
      'Kunna bedöma en källas trovärdighet för en given uppgift.',
      'Kunna skilja på första- och andrahandskällor.',
      'Kunna identifiera desinformation och manipulation.',
      'Kunna granska bilder och videor kritiskt.',
      'Kunna förhålla sig till AI-genererat material.',
    ],
    inquiry: 'Välj en spridd uppgift i sociala medier och spåra dess ursprung med omvänd bildsökning.',
    assessment:
      'Du visar att du kan området när du kan motivera en trovärdighetsbedömning med avsändare, syfte, belägg och tid.',
  },

  'sprak-och-makt': {
    title: 'Språk och makt',
    summary:
      'Kapitlet behandlar hur språk utövar makt, härskartekniker och samtalsmönster, språkpolitik och normer samt språklig stereotypi.',
    concepts: ['makt', 'härskarteknik', 'norm', 'språkpolitik', 'stereotypi'],
    intro: [
      'Språk är inte neutralt. Genom ordval, tystnad och samtalsmönster fördelas talutrymme och definieras vilka som räknas.',
      'Kapitlet undersöker hur makt syns i språket och hur normer påverkar vilka uttryckssätt som värderas högt.',
    ],
    parts: [
      {
        heading: '1. Språk och makt',
        paragraphs: [
          'Makt i språk handlar om vem som får definiera verkligheten, vems ord som räknas och vem som måste anpassa sig.',
          'Yrkesjargong och facktermer kan fungera som inträdeskrav. Den som inte behärskar dem stängs ute, även om sakkunskapen finns.',
          'Att välja ord är att välja perspektiv. "Klimatflykting" och "ekonomisk migrant" beskriver samma person med olika betydelser.',
        ],
      },
      {
        heading: '2. Härskartekniker och samtalsmönster',
        paragraphs: [
          'Härskartekniker är sätt att underminera andra i samtal, till exempel att förlöjliga, osynliggöra eller undanhålla information.',
          'Att avbryta, ta över andras poänger eller kommentera personen i stället för sakfrågan är mönster som påverkar vem som får talutrymme.',
          'Mönstren är ofta omedvetna. Att synliggöra dem gör det möjligt att förändra samtalsklimatet.',
        ],
      },
      {
        heading: '3. Språkpolitik och normer',
        paragraphs: [
          'Normer för vad som anses korrekt språk är sociala. De påverkas av utbildning, medier och institutioner snarare än av språkets inneboende egenskaper.',
          'Språkpolitik kan stärka minoritetsspråk och tillgänglighet, men den kan också verka utestängande om den ställer krav som få kan uppfylla.',
          'Krav på begriplighet i myndighetstexter är en maktfråga: den som inte förstår ett beslut kan inte hävda sina rättigheter.',
        ],
      },
      {
        heading: '4. Språklig stereotypi',
        paragraphs: [
          'Stereotyper i språket syns i vilka egenskaper som tillskrivs grupper och vilka ord som används om dem. De kan vara subtila men påverka bemötandet.',
          'Att beskriva en person enbart utifrån grupptillhörighet riskerar att reducera personen till en kategori.',
          'Medvetenhet om språkliga val gör det möjligt att skriva mer träffsäkert och mindre utestängande, utan att ge avkall på precision.',
        ],
      },
    ],
    model: {
      title: 'Modell: språklig makt',
      formula: 'ordval + talutrymme + normer ⇒ maktförhållanden',
      symbols: [
        { symbol: 'norm', meaning: 'förväntat och värderat språkbruk' },
        { symbol: 'härskarteknik', meaning: 'sätt att underminera andra i samtal' },
        { symbol: 'stereotypi', meaning: 'förenklad och generaliserande bild av en grupp' },
      ],
      note: 'Makt i språk syns ofta i det som inte sägs, i vem som får tala och i vilka frågor som tas för givna.',
    },
    process: {
      title: 'Analysera språk och makt i en text',
      steps: [
        { label: '1. Bestäm situationen', text: 'Vem talar, vem lyssnar och vilka förutsättningar gäller?' },
        { label: '2. Granska ordval', text: 'Vilka begrepp används och vilka perspektiv förmedlar de?' },
        { label: '3. Granska talutrymme', text: 'Vem får tala, avbryts eller citeras?' },
        { label: '4. Identifiera normer', text: 'Vilket språkbruk framställs som normalt och eftersträvansvärt?' },
        { label: '5. Diskutera konsekvenser', text: 'Vilka inkluderas eller exkluderas av språkbruket?' },
      ],
      note: 'Analysen ska beläggas med exempel ur texten, inte bara med allmänna påståenden om makt.',
    },
    example: {
      title: 'Genomräknat exempel: myndighetstext',
      steps: [
        { label: '1. Texten', text: 'Ett beslut använder långa nominalfraser och passiva konstruktioner utan tydlig avsändare.' },
        { label: '2. Iakttagelse', text: '"Bedömning har gjorts att förutsättningar saknas" anger inte vem som bedömt eller vilka förutsättningar som avses.' },
        { label: '3. Effekt', text: 'Läsaren får svårt att veta vem som ansvarar och vad som kan överklagas.' },
        { label: '4. Tolkning', text: 'Språkbruket skapar distans och försvårar för den enskilde att hävda sin rätt.' },
        { label: '5. Slutsats', text: 'Begriplighet är en maktfråga, inte bara en stilfråga.' },
      ],
    },
    misconceptions: [
      { myth: 'Språk är neutralt och förmedlar bara fakta.', correction: 'Ordval och struktur påverkar vilket perspektiv som framställs som självklart.' },
      { myth: 'Härskartekniker är alltid avsiktliga.', correction: 'Många mönster är omedvetna men får ändå konsekvenser för talutrymmet.' },
      { myth: 'Normer för bra språk är objektiva.', correction: 'Normer är socialt skapade och förändras över tid och mellan sammanhang.' },
      { myth: 'Att tala om makt i språk handlar om att förbjuda ord.', correction: 'Det handlar om att synliggöra val och konsekvenser, inte om att förbjuda enskilda ord.' },
    ],
    exam: [
      'Kunna förklara hur språk kan utöva makt.',
      'Kunna identifiera härskartekniker i ett samtal.',
      'Kunna diskutera språkliga normer och deras ursprung.',
      'Kunna analysera begriplighet i en myndighetstext.',
      'Kunna identifiera språklig stereotypi.',
      'Kunna belägga en analys av språk och makt.',
    ],
    inquiry: 'Jämför två nyhetstexter om samma händelse och analysera ordval och ansvarstillskrivning.',
    assessment:
      'Du visar att du kan området när du kan belägga hur ordval och samtalsmönster skapar maktförhållanden.',
  },

  'muntlig-presentation-pa-akademisk-niva': {
    title: 'Muntlig presentation på akademisk nivå',
    summary:
      'Kapitlet behandlar akademiska presentationer, opposition och respons, retorisk medvetenhet i framförandet samt att leda och delta i samtal.',
    concepts: ['akademisk presentation', 'opposition', 'respons', 'samtalsledning', 'retorisk medvetenhet'],
    intro: [
      'En akademisk presentation ska göra ett resonemang begripligt och prövbart för en kritisk publik. Det ställer krav på struktur, precision och tidshållning.',
      'Kapitlet behandlar presentation, opposition och samtal på en nivå där innehållet ska granskas tillsammans med andra.',
    ],
    parts: [
      {
        heading: '1. Akademisk presentation',
        paragraphs: [
          'Presentationen byggs kring en fråga, ett syfte och ett resultat. Lyssnaren ska kunna följa hur slutsatsen är grundad.',
          'Metod och material redovisas kort men tillräckligt för att resultatet ska kunna bedömas. Det som inte kan förklaras muntligt blir svårt att granska.',
          'Tidshållning är en del av kompetensen. En presentation som avbryts hinner inte förmedla sitt resultat, hur välskriven den än är.',
        ],
      },
      {
        heading: '2. Opposition och respons',
        paragraphs: [
          'Opposition innebär att granska en annans arbete sakligt. Frågorna ska riktas mot resonemanget, inte mot personen.',
          'En god opponent börjar med att visa att arbetet förståtts, lyfter det som fungerar och ställer sedan precisa frågor om svagheter.',
          'Respons handlar om att svara på frågan som ställts, erkänna osäkerhet där den finns och skilja på försvar och bortförklaring.',
        ],
      },
      {
        heading: '3. Retorisk medvetenhet i framförandet',
        paragraphs: [
          'Trovärdigheten byggs av saklighet och av att talaren visar att hen känner till invändningar. Överdrift försvagar ethos.',
          'Ett tydligt framförande använder pauser och betoning för att markera struktur. Övergångar som "för det första" hjälper lyssnaren.',
          'Stödmaterial ska vara sparsamt och precist. En tabell som kräver förklaring i flera minuter tar tid från resonemanget.',
        ],
      },
      {
        heading: '4. Leda och delta i samtal',
        paragraphs: [
          'En samtalsledare fördelar ordet, håller tiden och ser till att frågan hålls levande. Det kräver både lyhördhet och tydlighet.',
          'Att sammanfatta andras inlägg innan man svarar minskar missförstånd och visar respekt för resonemanget.',
          'Kritiska frågor är en del av akademiskt arbete. De ska vara precisa och syfta till att pröva hållbarheten, inte till att sätta någon på plats.',
        ],
      },
    ],
    model: {
      title: 'Modell: akademiskt samtal',
      formula: 'fråga + belägg + prövning ⇒ kunskap',
      symbols: [
        { symbol: 'opposition', meaning: 'saklig granskning av ett arbete' },
        { symbol: 'respons', meaning: 'svar på fråga eller invändning' },
        { symbol: 'samtalsledning', meaning: 'ansvar för ordning och tid i samtalet' },
      ],
      note: 'Kritik ska vara konkret och handla om det som går att förändra. Det gör den användbar i stället för kränkande.',
    },
    process: {
      title: 'Genomför en opposition',
      steps: [
        { label: '1. Läs arbetet noga', text: 'Läs hela texten och anteckna frågor under läsningen.' },
        { label: '2. Sammanfatta', text: 'Visa att du förstått syfte, metod och resultat.' },
        { label: '3. Lyft styrkor', text: 'Peka på det som fungerar och varför.' },
        { label: '4. Ställ precisa frågor', text: 'Fråga om belägg, metod och slutsatser där något är oklart.' },
        { label: '5. Föreslå förbättringar', text: 'Ge konkreta förslag som går att genomföra.' },
      ],
      note: 'En opposition som bara letar fel blir svår att lära av. Balans mellan styrkor och svagheter gör den användbar.',
    },
    example: {
      title: 'Genomräknat exempel: en precis opponentfråga',
      steps: [
        { label: '1. Arbetets slutsats', text: 'Slutsatsen är att skärmtid påverkar sömn negativt.' },
        { label: '2. Svag punkt', text: 'Studien bygger på en enkät med 40 svarande i en enda skola.' },
        { label: '3. Vag fråga', text: '"Är du säker på resultatet?" ger inget underlag för diskussion.' },
        { label: '4. Precis fråga', text: '"Hur påverkar det lilla urvalet möjligheten att generalisera slutsatsen?"' },
        { label: '5. Effekt', text: 'Frågan riktar sig mot en identifierbar svaghet och gör det möjligt att svara sakligt.' },
      ],
    },
    misconceptions: [
      { myth: 'Opposition handlar om att hitta så många fel som möjligt.', correction: 'Opposition ska vara saklig och balanserad. Syftet är att pröva arbetet, inte att fälla det.' },
      { myth: 'Man ska aldrig erkänna osäkerhet i en presentation.', correction: 'Att erkänna begränsningar stärker trovärdigheten och visar förståelse för arbetets villkor.' },
      { myth: 'En kritisk fråga är detsamma som en attack.', correction: 'En kritisk fråga riktas mot resonemanget och syftar till prövning, inte till att angripa personen.' },
      { myth: 'Tidshållning är oviktig om innehållet är bra.', correction: 'En presentation som avbryts når inte fram. Tidshållning är en del av framställningen.' },
    ],
    exam: [
      'Kunna strukturera en akademisk presentation.',
      'Kunna redogöra för syfte, metod och resultat muntligt.',
      'Kunna genomföra en saklig opposition.',
      'Kunna svara på invändningar med belägg.',
      'Kunna leda ett samtal och fördela ordet.',
      'Kunna hålla tiden i en presentation.',
    ],
    inquiry: 'Genomför opposition på en kamrats arbete och sammanfatta tre styrkor och tre förbättringsförslag.',
    assessment:
      'Du visar att du kan området när du kan presentera, granska och försvara ett resonemang sakligt och inom given tid.',
  },
};

export const svenska3Chapters = Object.entries(svenska3).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
