// Moderna språk – nivå 1 (Gy25).
//
// Fyra kapitel: kommunikation i vardagen, ordförråd och uttryck, grammatik och
// språkets byggstenar samt kultur och interkulturell förståelse.

export const modernaSprak1 = {
  'kommunikation-i-vardagen': {
    title: 'Kommunikation i vardagen',
    summary:
      'Kapitlet behandlar hur man hälsar, presenterar sig, ställer enkla frågor och klarar vardagliga situationer på målspråket.',
    concepts: ['hälsningsfras', 'presentation', 'frågeord', 'artighet', 'samtalsstrategi'],
    intro: [
      'Det första steget i ett nytt språk är att kunna hälsa, presentera sig och ställa enkla frågor.',
      'Kapitlet behandlar de uttryck som återkommer i nästan varje vardaglig situation.',
    ],
    parts: [
      {
        heading: '1. Hälsa och presentera sig',
        paragraphs: [
          'Hälsningsfraser skiljer sig mellan formella och informella situationer, och valet påverkar hur artig man uppfattas.',
          'En presentation innehåller oftast namn, ålder eller sysselsättning och något om intressen.',
          'Att kunna säga att man inte förstår och be någon upprepa är en del av den grundläggande kommunikationen.',
          'Avskedshälsningar varierar på samma sätt som hälsningar och bör läras i par med dem.',
        ],
      },
      {
        heading: '2. Frågor och svar',
        paragraphs: [
          'Frågeord som vad, var, när, vem och hur används för att hämta information.',
          'Ja- och nej-frågor har ofta en annan ordföljd än påståenden, vilket skiljer sig mellan språken.',
          'Korta svar räcker ofta, men artighet kräver ibland en hel mening.',
          'Att ställa motfrågor håller samtalet i gång och visar intresse.',
        ],
      },
      {
        heading: '3. Vardagliga situationer',
        paragraphs: [
          'I affär, på café och i kollektivtrafik återkommer få fasta fraser som täcker de flesta behov.',
          'Siffror, klockslag och priser behöver tränas separat eftersom de ofta uppfattas snabbt i tal.',
          'Att be om hjälp och tacka är centrala funktioner som bör kunna användas utan att tveka.',
          'Missförstånd hör till inlärningen. Att reparera dem är en viktig färdighet.',
        ],
      },
      {
        heading: '4. Uttal och lyssnande',
        paragraphs: [
          'Uttal byggs upp av enskilda ljud, betoning och rytm. Rytmen påverkar begripligheten mer än enstaka ljud.',
          'Att lyssna på autentiskt tal i kortare stycken tränar förmågan att uppfatta sammanhang.',
          'Man behöver inte förstå varje ord för att förstå innebörden. Nyckelord räcker ofta.',
          'Att upprepa högt efter en modell förbättrar både uttal och flyt.',
        ],
      },
    ],
    model: {
      title: 'Modell: enkelt samtal',
      formula: 'hälsning + presentation + fråga + svar + avsked',
      symbols: [
        { symbol: 'frågeord', meaning: 'ord som inleder en fråga om information' },
        { symbol: 'samtalsstrategi', meaning: 'sätt att hålla samtalet i gång eller reparera missförstånd' },
        { symbol: 'rytm', meaning: 'språkets mönster av betonade och obetonade stavelser' },
      ],
      note: 'Färdiga fraser ger snabbare flyt än att försöka bygga meningar ord för ord från början.',
    },
    process: {
      title: 'Träna en vardaglig situation',
      steps: [
        { label: '1. Välj situation', text: 'Till exempel att köpa biljett eller beställa mat.' },
        { label: '2. Samla fraser', text: 'Skriv ner de uttryck som behövs och vad de betyder.' },
        { label: '3. Lyssna på en modell', text: 'Hör hur fraserna låter och imitera rytmen.' },
        { label: '4. Spela upp samtalet', text: 'Genomför dialogen högt, gärna med en kamrat.' },
        { label: '5. Variera', text: 'Byt ut namn, tider och priser för att inte fastna i en inlärd version.' },
      ],
      note: 'En fras som bara kan användas i ett enda sammanhang är inte inlärd. Variera den.',
    },
    example: {
      title: 'Genomfört exempel: beställa på ett café',
      steps: [
        { label: '1. Situationen', text: 'Kunden vill beställa kaffe och en smörgås.' },
        { label: '2. Fraserna', text: 'Hälsning, beställning, fråga om pris och tack.' },
        { label: '3. Modellen', text: 'Läraren läser dialogen och klassen upprepar.' },
        { label: '4. Dialogen', text: 'Eleverna genomför samtalet med egna val av dryck.' },
        { label: '5. Variationen', text: 'Nästa omgång byts priser och tillägg ut för att träna förståelse.' },
      ],
    },
    misconceptions: [
      { myth: 'Man måste förstå varje ord för att förstå ett samtal.', correction: 'Sammanhang och nyckelord räcker ofta för att förstå innebörden.' },
      { myth: 'Artighetsfraser är samma sak i alla situationer.', correction: 'Formella och informella situationer kräver olika uttryck.' },
      { myth: 'Uttal blir bra av sig självt när man läser mycket.', correction: 'Uttal behöver tränas aktivt genom att lyssna och upprepa.' },
      { myth: 'Ett missförstånd betyder att man inte kan språket.', correction: 'Att reparera missförstånd är en normal del av all kommunikation.' },
    ],
    exam: [
      'Kunna hälsa och presentera sig i formella och informella situationer.',
      'Kunna ställa enkla frågor med frågeord.',
      'Kunna använda siffror och klockslag i vardagliga sammanhang.',
      'Kunna be om upprepning och förklaring.',
      'Kunna genomföra en kort dialog i en vardaglig situation.',
      'Kunna förklara varför rytm är viktig för begripligt uttal.',
    ],
    inquiry: 'Spela in en kort dialog för en vardaglig situation och lyssna på din egen rytm och ett tydligt uttal.',
    assessment:
      'Du visar att du kan området när du kan genomföra ett enkelt samtal med rimligt uttal och begripliga fraser.',
  },

  'ordforrad-och-uttryck': {
    title: 'Ordförråd och uttryck',
    summary:
      'Kapitlet behandlar hur ordförråd byggs upp, hur ord lärs in i sammanhang och hur fasta uttryck och ordbildning används.',
    concepts: ['ordförråd', 'ordsammanhang', 'fast uttryck', 'ordbildning', 'synonym'],
    intro: [
      'Ordförrådet är grunden för att förstå och göra sig förstådd. Ord lärs bäst i sammanhang, inte som enskilda listor.',
      'Kapitlet behandlar strategier för att bygga och använda ett aktivt ordförråd.',
    ],
    parts: [
      {
        heading: '1. Aktivt och passivt ordförråd',
        paragraphs: [
          'Det passiva ordförrådet är de ord man förstår, det aktiva de ord man själv använder.',
          'Förståelsen växer oftast snabbare än den egna produktionen, vilket är normalt.',
          'Ord blir aktiva genom att användas i tal och skrift, inte genom att läsas en gång.',
          'Att repetera med mellanrum ger bättre långtidsminne än att plugga allt på en gång.',
        ],
      },
      {
        heading: '2. Ord i sammanhang',
        paragraphs: [
          'Ett ord ska läras tillsammans med en fras eller mening där det förekommer naturligt.',
          'Ord som hör ihop, till exempel verb med sina vanliga objekt, ska läras som en enhet.',
          'Att gissa betydelse utifrån sammanhanget är en viktig strategi vid läsning.',
          'Bildliga uttryck kan inte översättas ord för ord utan måste läras som helhet.',
        ],
      },
      {
        heading: '3. Ordbildning',
        paragraphs: [
          'Många ord byggs upp av förled, stam och ändelse, vilket gör det möjligt att förstå nya ord.',
          'Prefix ändrar ofta betydelse, till exempel genom att uttrycka motsats.',
          'Suffix kan ändra ordklass, till exempel från verb till substantiv.',
          'Genom att känna igen mönster kan ordförrådet växa utan att varje ord slås upp.',
        ],
      },
      {
        heading: '4. Strategier',
        paragraphs: [
          'Ordlistor ska vara personliga och innehålla exempel, inte bara översättningar.',
          'Att gruppera ord efter tema gör dem lättare att komma ihåg och använda.',
          'Synonymer och motsatser hjälper till att nyansera språket.',
          'Att använda nya ord i egen text direkt efter inlärning ger snabbast effekt.',
        ],
      },
    ],
    model: {
      title: 'Modell: inlärning av ett ord',
      formula: 'form + betydelse + sammanhang + egen användning',
      symbols: [
        { symbol: 'kollokation', meaning: 'ord som brukar förekomma tillsammans' },
        { symbol: 'prefix', meaning: 'förled som ändrar ordets betydelse' },
        { symbol: 'suffix', meaning: 'ändelse som ofta ändrar ordklass' },
      ],
      note: 'Ett ord utan sammanhang glöms snabbt. Ett ord i en egen mening stannar längre.',
    },
    process: {
      title: 'Bygg ett temaordförråd',
      steps: [
        { label: '1. Välj tema', text: 'Till exempel resor, mat eller skola.' },
        { label: '2. Samla ord', text: 'Ta ord från texter och samtal, inte bara från listor.' },
        { label: '3. Skriv exempel', text: 'Skriv en kort mening till varje ord.' },
        { label: '4. Gruppera', text: 'Sortera efter ordklass eller situation.' },
        { label: '5. Använd', text: 'Skriv eller säg en text där minst tio av orden ingår.' },
      ],
      note: 'Tio ord som används är mer värda än femtio som bara lästs.',
    },
    example: {
      title: 'Genomfört exempel: tema resor',
      steps: [
        { label: '1. Tema', text: 'Resor och transporter.' },
        { label: '2. Orden', text: 'Biljett, avgång, försenad, byte och plattform.' },
        { label: '3. Exemplen', text: 'Tåget är försenat. Vi byter i nästa stad.' },
        { label: '4. Grupperingen', text: 'Substantiv, verb och adjektiv sorteras var för sig.' },
        { label: '5. Användningen', text: 'Eleven skriver en kort reseberättelse med orden.' },
      ],
    },
    misconceptions: [
      { myth: 'Ord lärs bäst genom att översättas en och en.', correction: 'Ord som lärs i sammanhang blir lättare att använda korrekt.' },
      { myth: 'Ett stort passivt ordförråd räcker för att tala.', correction: 'Tal kräver aktivt ordförråd, vilket byggs genom egen produktion.' },
      { myth: 'Bildliga uttryck kan översättas direkt.', correction: 'Fasta uttryck måste läras som helheter eftersom betydelsen inte följer av orden.' },
      { myth: 'Att repetera mycket på en gång ger bäst resultat.', correction: 'Utspridd repetition över tid ger bättre långtidsminne.' },
    ],
    exam: [
      'Kunna skilja på aktivt och passivt ordförråd.',
      'Kunna förklara varför ord lärs i sammanhang.',
      'Kunna använda ordbildning för att förstå nya ord.',
      'Kunna skriva en mening med ett nytt ord.',
      'Kunna använda synonymer för att variera språket.',
      'Kunna beskriva en strategi för att repetera ordförråd.',
    ],
    inquiry: 'Bygg ett temaordförråd med tjugo ord och använd minst tio av dem i en egen text.',
    assessment:
      'Du visar att du kan området när du kan använda nya ord i egna meningar med korrekt betydelse.',
  },

  'grammatik-och-byggstenar': {
    title: 'Grammatik och språkets byggstenar',
    summary:
      'Kapitlet behandlar ordklasser, verbböjning, tempus, genus och ordföljd i påståenden, frågor och negationer.',
    concepts: ['ordklass', 'tempus', 'verbböjning', 'genus', 'ordföljd'],
    intro: [
      'Grammatik beskriver språkets mönster. Reglerna hjälper dig att bygga meningar som förstås rätt.',
      'Kapitlet behandlar de strukturer som återkommer i nästan all kommunikation på målspråket.',
    ],
    parts: [
      {
        heading: '1. Ordklasser',
        paragraphs: [
          'Substantiv betecknar personer, saker och företeelser. Verb betecknar handlingar eller tillstånd.',
          'Adjektiv beskriver substantiv och böjs ofta efter genus och numerus.',
          'Pronomen ersätter substantiv och ändras beroende på funktion i meningen.',
          'Att känna igen ordklasser gör det möjligt att förstå varför ord ändrar form.',
        ],
      },
      {
        heading: '2. Verb och tempus',
        paragraphs: [
          'Tempus placerar handlingen i tid: dåtid, nutid eller framtid.',
          'Oregelbundna verb måste läras in särskilt eftersom de inte följer de vanliga mönstren.',
          'Hjälpverb används för att bilda sammansatta tider och för att uttrycka modalitet.',
          'Tempusval påverkas av sammanhanget, inte bara av tidsuttrycket i meningen.',
        ],
      },
      {
        heading: '3. Genus och kongruens',
        paragraphs: [
          'Många språk har genus som påverkar artiklar och adjektivens form.',
          'Kongruens innebär att ordens former anpassas till varandra i genus och numerus.',
          'Svenska har två genus, vilket skiljer sig från språk med tre.',
          'Genus måste läras tillsammans med substantivet, eftersom det sällan går att räkna ut.',
        ],
      },
      {
        heading: '4. Ordföljd',
        paragraphs: [
          'Påståenden har en grundordföljd som skiljer sig mellan språken, särskilt när bisatser används.',
          'I frågor flyttas ofta verbet framför subjektet, eller ett frågeord sätts först.',
          'Negationens plats skiljer sig mellan språk och är en vanlig felkälla.',
          'Bisatsers ordföljd skiljer sig ofta från huvudsatsers och måste tränas separat.',
        ],
      },
    ],
    model: {
      title: 'Modell: meningsbyggnad',
      formula: 'subjekt + verb + objekt + övriga satsdelar',
      symbols: [
        { symbol: 'tempus', meaning: 'form som anger tid' },
        { symbol: 'kongruens', meaning: 'anpassning av ordformer till varandra' },
        { symbol: 'modalitet', meaning: 'grad av vilja, möjlighet eller krav' },
      ],
      note: 'Grundordföljden gäller i huvudsatser. I bisatser och frågor ändras den enligt särskilda regler.',
    },
    process: {
      title: 'Skriv en korrekt mening',
      steps: [
        { label: '1. Bestäm innehållet', text: 'Vem gör vad, och när?' },
        { label: '2. Välj tempus', text: 'Vilken tid ska handlingen placeras i?' },
        { label: '3. Kontrollera formerna', text: 'Stämmer genus, numerus och verbform?' },
        { label: '4. Kontrollera ordföljden', text: 'Är det en huvudsats, bisats eller fråga?' },
        { label: '5. Läs högt', text: 'Låter meningen naturlig, och blir betydelsen rätt?' },
      ],
      note: 'Läs alltid igenom din text för att hitta fel i tempus och ordföljd. Det är där felen oftast sitter.',
    },
    example: {
      title: 'Genomfört exempel: rätta en mening',
      steps: [
        { label: '1. Meningen', text: 'Eleven skrev en mening med fel tempus och fel ordföljd i bisatsen.' },
        { label: '2. Tempus', text: 'Handlingen skedde i går, så dåtid ska användas genomgående.' },
        { label: '3. Formerna', text: 'Adjektivet anpassas efter substantivets genus och numerus.' },
        { label: '4. Ordföljden', text: 'I bisatsen placeras negationen före verbet.' },
        { label: '5. Kontrollen', text: 'Meningen läses högt och jämförs med en modellmening.' },
      ],
    },
    misconceptions: [
      { myth: 'Grammatik är bara regler för skrift.', correction: 'Grammatiken styr även tal och påverkar hur begripligt språket blir.' },
      { myth: 'Tempus bestäms enbart av tidsuttrycket i meningen.', correction: 'Tempus väljs utifrån sammanhanget och vad som är huvudtid i texten.' },
      { myth: 'Genus kan räknas ut från ordets betydelse.', correction: 'Genus måste oftast läras in tillsammans med substantivet.' },
      { myth: 'Ordföljden är densamma i huvudsats och bisats.', correction: 'Bisatser följer ofta andra ordningsregler, särskilt för negation och hjälpverb.' },
    ],
    exam: [
      'Kunna identifiera de vanligaste ordklasserna.',
      'Kunna böja verb i dåtid och nutid.',
      'Kunna förklara vad kongruens innebär.',
      'Kunna anpassa adjektiv efter genus och numerus.',
      'Kunna skriva en korrekt fråga.',
      'Kunna rätta ordföljden i en bisats.',
    ],
    inquiry: 'Skriv tio meningar om din vardag och kontrollera tempus, kongruens och ordföljd i varje mening.',
    assessment:
      'Du visar att du kan området när du kan bygga meningar med korrekt tempus, form och ordföljd.',
  },

  'kultur-och-interkulturell-forstaelse': {
    title: 'Kultur och interkulturell förståelse',
    summary:
      'Kapitlet behandlar kulturbegreppet, normer och traditioner i områden där målspråket talas samt hur man kommunicerar över kulturgränser.',
    concepts: ['kultur', 'norm', 'tradition', 'stereotyp', 'interkulturalitet'],
    intro: [
      'Språk och kultur hänger samman. Fraser och artighetsnormer speglar hur människor förväntas bemöta varandra.',
      'Kapitlet behandlar hur man kan förstå och samtala om kulturella skillnader utan att förenkla.',
    ],
    parts: [
      {
        heading: '1. Vad kultur är',
        paragraphs: [
          'Kultur omfattar värderingar, normer, traditioner, språk och sätt att umgås.',
          'Kultur är inte enhetlig inom ett land. Ålder, region, klasstillhörighet och personliga erfarenheter skapar variation.',
          'Kulturer förändras över tid, bland annat genom migration och medier.',
          'Att tala om en nationell kultur i singular riskerar att dölja skillnader inom landet.',
        ],
      },
      {
        heading: '2. Normer och hövlighet',
        paragraphs: [
          'Normer är oskrivna regler för beteende som människor oftast följer utan att tänka på det.',
          'Hövlighet uttrycks olika: genom ordval, tonläge, gester eller hur direkt man säger sin åsikt.',
          'Det som uppfattas som artigt i en situation kan uppfattas som avståndstagande i en annan.',
          'Att känna till skillnader minskar risken för missförstånd i möten mellan människor.',
        ],
      },
      {
        heading: '3. Traditioner och vardagsliv',
        paragraphs: [
          'Högtider, matvanor och familjestrukturer skiljer sig mellan länder och regioner.',
          'Skola, arbetsliv och fritid ser olika ut och påverkar vilka samtalsämnen som är naturliga.',
          'Medier och populärkultur ger inblick i vardagsliv men också en förenklad bild.',
          'Att jämföra med egna erfarenheter gör det lättare att förstå utan att döma.',
        ],
      },
      {
        heading: '4. Interkulturell kommunikation',
        paragraphs: [
          'Interkulturell kompetens innebär att kunna kommunicera respektfullt med människor med andra erfarenheter.',
          'Att ställa öppna frågor fungerar bättre än att utgå från antaganden.',
          'Stereotyper förenklar och kan leda till felaktiga förväntningar på enskilda personer.',
          'Språkliga misstag är vanliga i möten mellan språk. Att visa intresse väger ofta tyngre än perfekt grammatik.',
        ],
      },
    ],
    model: {
      title: 'Modell: interkulturellt möte',
      formula: 'kunskap + nyfikenhet + respekt + självreflektion',
      symbols: [
        { symbol: 'norm', meaning: 'oskriven regel för beteende' },
        { symbol: 'stereotyp', meaning: 'förenklad föreställning om en grupp' },
        { symbol: 'interkulturalitet', meaning: 'samspel mellan människor med olika kulturella erfarenheter' },
      ],
      note: 'Kulturell kunskap är en utgångspunkt, inte en förutsägelse om en enskild person.',
    },
    process: {
      title: 'Jämför två kulturella företeelser',
      steps: [
        { label: '1. Välj företeelse', text: 'Till exempel hälsningssätt, matvanor eller skolavslutning.' },
        { label: '2. Beskriv dem', text: 'Beskriv hur det ser ut i två sammanhang utan att värdera.' },
        { label: '3. Sök förklaring', text: 'Vilka historiska eller sociala skäl kan ligga bakom?' },
        { label: '4. Undvik generalisering', text: 'Notera variation inom grupperna.' },
        { label: '5. Reflektera', text: 'Vad lärde du dig om dina egna förväntningar?' },
      ],
      note: 'Jämförelser ska beskriva skillnader, inte rangordna dem.',
    },
    example: {
      title: 'Genomfört exempel: hälsningssätt i skolan',
      steps: [
        { label: '1. Företeelsen', text: 'Hur elever och lärare hälsar på varandra.' },
        { label: '2. Beskrivningen', text: 'I vissa sammanhang är tilltalet formellt, i andra informellt.' },
        { label: '3. Förklaringen', text: 'Traditioner och synen på auktoritet påverkar tilltalet.' },
        { label: '4. Variationen', text: 'Skillnader finns mellan skolor och mellan enskilda lärare.' },
        { label: '5. Reflektionen', text: 'Eleven upptäcker egna förväntningar på hur vuxna ska tilltalas.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla i ett land har samma kultur.', correction: 'Kultur varierar med region, generation, bakgrund och personliga erfarenheter.' },
      { myth: 'Kulturell kunskap gör att man vet hur en person är.', correction: 'Kunskap om kulturer ger förståelse för sammanhang, inte förutsägelser om individer.' },
      { myth: 'Stereotyper är alltid felaktiga.', correction: 'De är förenklingar som kan innehålla korn av sanning men blir felaktiga när de tillämpas på individer.' },
      { myth: 'God grammatik är viktigare än intresse i ett interkulturellt möte.', correction: 'Både språk och bemötande spelar roll, men respekt och nyfikenhet bär långt.' },
    ],
    exam: [
      'Kunna förklara vad kultur omfattar.',
      'Kunna ge exempel på normer och hur de uttrycks.',
      'Kunna beskriva två kulturella skillnader utan att generalisera.',
      'Kunna förklara varför stereotyper kan vilseleda.',
      'Kunna redogöra för vad interkulturell kompetens innebär.',
      'Kunna föra ett samtal om kulturella skillnader med respekt.',
    ],
    inquiry: 'Jämför en vardaglig företeelse i två länder och förklara skillnaden utan att rangordna.',
    assessment:
      'Du visar att du kan området när du kan beskriva och diskutera kulturella skillnader utan att förenkla.',
  },
};

export const modernaSprak1Chapters = Object.entries(modernaSprak1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
