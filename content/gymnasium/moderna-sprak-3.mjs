// Moderna språk – nivå 3 (Gy25).
//
// Fyra kapitel: samtal och åsikter, läsförståelse och texttyper, skriftlig
// kommunikation samt språklig precision.

export const modernaSprak3 = {
  'samtal-och-asikter': {
    title: 'Samtal och åsikter',
    summary:
      'Kapitlet behandlar hur man uttrycker och motiverar åsikter, håller en diskussion och anpassar språket efter situation och mottagare.',
    concepts: ['åsikt', 'argument', 'diskussion', 'registrer', 'samtalsstrategi'],
    intro: [
      'På nivå 3 förväntas du kunna uttrycka vad du tycker och motivera det, inte bara beskriva.',
      'Kapitlet behandlar hur ett samtal hålls levande och hur man bemöter andras argument sakligt.',
    ],
    parts: [
      {
        heading: '1. Uttrycka åsikt',
        paragraphs: [
          'Åsikter kan uttryckas med olika styrka, från försiktig antydan till stark övertygelse.',
          'Att skilja på fakta och värdering gör argumentationen tydligare.',
          'Inledande fraser som markerar åsikt hjälper lyssnaren att förstå vad som är en bedömning.',
          'Att nyansera sitt tyckande gör det lättare att föra ett samtal utan att det blir en konfrontation.',
        ],
      },
      {
        heading: '2. Argumentera',
        paragraphs: [
          'Ett argument består av ett påstående och ett skäl. Skälet ska vara relevant för påståendet.',
          'Exempel och jämförelser gör argumentet konkret men ersätter inte skälet.',
          'Att bemöta motpartens starkaste argument är starkare än att angripa ett svagt.',
          'Att ge motparten rätt i en del och sedan nyansera visar språklig mognad.',
        ],
      },
      {
        heading: '3. Delta i en diskussion',
        paragraphs: [
          'Att ta ordet, hålla kvar det och lämna över det är färdigheter som behöver tränas.',
          'Frågor som öppnar upp, till exempel varför och hur, för samtalet vidare.',
          'Att sammanfatta vad någon sagt innan man svarar visar att man lyssnat.',
          'Turtagning skiljer sig mellan språk, och avbrott kan uppfattas olika.',
        ],
      },
      {
        heading: '4. Anpassa språket',
        paragraphs: [
          'Registret ska passa situationen: formellt i presentationer, vardagligt i informella samtal.',
          'Mottagaranpassning innebär att välja ord och detaljnivå efter den man talar med.',
          'Fasta artighetsfraser skiljer sig mellan formella och informella sammanhang.',
          'Att kunna förklara om något är oklart är viktigare än att undvika misstag.',
        ],
      },
    ],
    model: {
      title: 'Modell: argument',
      formula: 'påstående + skäl + exempel',
      symbols: [
        { symbol: 'registrer', meaning: 'språklig nivå anpassad efter situation' },
        { symbol: 'nyansering', meaning: 'att uttrycka gradskillnader i en åsikt' },
        { symbol: 'turtagning', meaning: 'regler för vem som talar när' },
      ],
      note: 'Ett påstående utan skäl är en åsikt. Ett skäl utan relevans är inget argument.',
    },
    process: {
      title: 'Förbered en diskussion',
      steps: [
        { label: '1. Bestäm frågan', text: 'Vad ska diskuteras, och vilka ståndpunkter finns?' },
        { label: '2. Samla argument', text: 'Skriv två skäl för och ett mot din ståndpunkt.' },
        { label: '3. Förutse invändningar', text: 'Vilket är det starkaste motargumentet?' },
        { label: '4. Förbered fraser', text: 'Inledning, nyansering och avslutning.' },
        { label: '5. Genomför och utvärdera', text: 'Vad fungerade, och vilka fraser behöver du träna mer?' },
      ],
      note: 'Den som kan sitt starkaste motargument argumenterar bättre för sin egen ståndpunkt.',
    },
    example: {
      title: 'Genomfört exempel: skärmtid i skolan',
      steps: [
        { label: '1. Frågan', text: 'Ska mobiltelefoner förbjudas under lektionstid?' },
        { label: '2. Argumenten', text: 'För: minskad distraktion. Mot: behövs för digitala uppgifter.' },
        { label: '3. Invändningen', text: 'Motståndaren menar att förbud är svåra att genomföra.' },
        { label: '4. Frasexemplen', text: 'Jag anser att, å andra sidan, det stämmer delvis men.' },
        { label: '5. Utvärderingen', text: 'Eleven märker att motargumenten behöver bemötas tidigare i samtalet.' },
      ],
    },
    misconceptions: [
      { myth: 'En åsikt blir starkare av att uttryckas bestämt.', correction: 'Styrka i ton ersätter inte skäl. Ett nyanserat argument övertygar oftare.' },
      { myth: 'Att ge motparten rätt i något försvagar ens ståndpunkt.', correction: 'Det visar saklighet och gör resten av argumentationen trovärdigare.' },
      { myth: 'Man ska svara direkt utan att sammanfatta.', correction: 'En kort sammanfattning visar lyssnande och minskar risken för missförstånd.' },
      { myth: 'Samma språkliga nivå passar alla situationer.', correction: 'Registret måste anpassas efter situation och mottagare.' },
    ],
    exam: [
      'Kunna uttrycka en åsikt med olika styrka.',
      'Kunna skilja på fakta och värdering i ett samtal.',
      'Kunna bygga ett argument med påstående och skäl.',
      'Kunna bemöta ett motargument sakligt.',
      'Kunna använda fraser för att ta och lämna ordet.',
      'Kunna anpassa språket efter situation.',
    ],
    inquiry: 'Håll en kort diskussion i par om en aktuell fråga och spela in den för att analysera argument och fraser.',
    assessment:
      'Du visar att du kan området när du kan föra en diskussion med motiverade åsikter och bemöta invändningar.',
  },

  'lasforstaelse-och-texttyper': {
    title: 'Läsförståelse och texttyper',
    summary:
      'Kapitlet behandlar lässtrategier, texttyper, hur man hittar huvudbudskap och hur man tolkar attityder och underförstådda betydelser.',
    concepts: ['lässtrategi', 'texttyp', 'huvudbudskap', 'attityd', 'inferens'],
    intro: [
      'Att läsa på ett främmande språk kräver strategi. Man behöver inte förstå allt för att förstå det viktiga.',
      'Kapitlet behandlar hur olika texter läses och hur budskap kan ligga under ytan.',
    ],
    parts: [
      {
        heading: '1. Lässtrategier',
        paragraphs: [
          'Översiktsläsning ger en bild av textens ämne och struktur innan detaljerna studeras.',
          'Detaljläsning används när specifik information söks, till exempel siffror eller namn.',
          'Att stanna vid okända ord hindrar flyt. Ofta klarnar betydelsen av sammanhanget.',
          'Att läsa om en text efter första genomläsningen ger ofta en helt annan förståelse.',
        ],
      },
      {
        heading: '2. Texttyper',
        paragraphs: [
          'Berättande texter har handling och personer, och tempus växlar ofta mellan dåtid och nutid.',
          'Beskrivande och informerande texter är sakliga och bygger på fakta och struktur.',
          'Argumenterande texter innehåller ståndpunkter, skäl och ofta ett bemötande av motargument.',
          'Digitala texttyper, som inlägg och kommentarer, är kortare och mer informella.',
        ],
      },
      {
        heading: '3. Hitta budskapet',
        paragraphs: [
          'Huvudbudskapet finns ofta i inledning eller avslutning men kan också behöva sammanfattas av läsaren.',
          'Nyckelord och upprepningar visar vad texten vill betona.',
          'Rubriker och styckeindelning ger struktur som hjälper läsaren att orientera sig.',
          'Att formulera huvudbudskapet med egna ord visar att man förstått, inte bara läst.',
        ],
      },
      {
        heading: '4. Attityd och inferens',
        paragraphs: [
          'En författares attityd kan uttryckas genom ordval, ironi eller vad som utelämnas.',
          'Inferens innebär att läsaren drar slutsatser som inte står uttryckligen i texten.',
          'Ironi och humor är svåra att uppfatta på ett främmande språk och kräver kännedom om sammanhanget.',
          'Att skilja på vad texten säger och vad läsaren tror är avgörande för en korrekt tolkning.',
        ],
      },
    ],
    model: {
      title: 'Modell: läsning i tre steg',
      formula: 'överblick → detaljer → sammanfatta med egna ord',
      symbols: [
        { symbol: 'inferens', meaning: 'slutsats som läsaren drar utan att det står uttryckligen' },
        { symbol: 'huvudbudskap', meaning: 'det viktigaste texten vill förmedla' },
        { symbol: 'nyckelord', meaning: 'ord som bär textens centrala innehåll' },
      ],
      note: 'En läsare som kan sammanfatta texten med egna ord har förstått den bättre än en som bara känner igen orden.',
    },
    process: {
      title: 'Läs en okänd text',
      steps: [
        { label: '1. Läs rubriken', text: 'Vad kan texten handla om?' },
        { label: '2. Skumma texten', text: 'Läs första och sista meningen i varje stycke.' },
        { label: '3. Läs i detalj', text: 'Läs hela texten och markera nyckelord.' },
        { label: '4. Sammanfatta', text: 'Skriv huvudbudskapet med två egna meningar.' },
        { label: '5. Tolka', text: 'Vilken attityd har författaren, och vad antyds?' },
      ],
      note: 'Slå bara upp ord som är avgörande för förståelsen. Annars tappar du sammanhanget.',
    },
    example: {
      title: 'Genomfört exempel: en recension',
      steps: [
        { label: '1. Rubriken', text: 'Recensionen handlar om en ny film.' },
        { label: '2. Överblicken', text: 'Första stycket sammanfattar handlingen, sista ger omdömet.' },
        { label: '3. Detaljerna', text: 'Nyckelord som förutsägbar och stark skådespelare.' },
        { label: '4. Sammanfattningen', text: 'Filmen har bra skådespel men en svag handling.' },
        { label: '5. Tolkningen', text: 'Författaren är besviken men inte helt negativ.' },
      ],
    },
    misconceptions: [
      { myth: 'Man måste förstå alla ord för att förstå texten.', correction: 'Sammanhang och nyckelord räcker ofta för att förstå huvudbudskapet.' },
      { myth: 'Huvudbudskapet står alltid i första meningen.', correction: 'Det kan behöva sammanfattas av läsaren utifrån hela texten.' },
      { myth: 'Allt som en text antyder står uttryckligen.', correction: 'Mycket förståelse bygger på inferens, det vill säga slutsatser läsaren drar.' },
      { myth: 'Ironi uppfattas lika lätt på alla språk.', correction: 'Ironi kräver kännedom om ton, sammanhang och kulturella referenser.' },
    ],
    exam: [
      'Kunna använda översiktsläsning och detaljläsning.',
      'Kunna identifiera en texts texttyp.',
      'Kunna formulera huvudbudskapet med egna ord.',
      'Kunna hitta nyckelord som bär innehållet.',
      'Kunna tolka en författares attityd.',
      'Kunna förklara vad inferens innebär.',
    ],
    inquiry: 'Läs en text på målspråket och skriv en sammanfattning på tre meningar plus en tolkning av attityden.',
    assessment:
      'Du visar att du kan området när du kan sammanfatta en text och motivera din tolkning med stöd i texten.',
  },

  'skriftlig-kommunikation': {
    title: 'Skriftlig kommunikation',
    summary:
      'Kapitlet behandlar hur man skriver sammanhängande texter med tydlig struktur, anpassat språk och korrekt formell och informell stil.',
    concepts: ['disposition', 'sammanhang', 'stil', 'formellt brev', 'revision'],
    intro: [
      'Skriftlig produktion kräver planering, struktur och bearbetning. En text blir sällan bra i första versionen.',
      'Kapitlet behandlar hur man bygger en text och förbättrar den genom revidering.',
    ],
    parts: [
      {
        heading: '1. Planera texten',
        paragraphs: [
          'Syftet avgör textens form: att informera, övertyga eller berätta kräver olika uppbyggnad.',
          'Mottagaren påverkar ordval, detaljnivå och hur formell texten ska vara.',
          'En enkel disposition med inledning, huvuddel och avslutning gör texten lättare att följa.',
          'Att skriva ner stödord innan man börjar sparar tid och ger bättre sammanhang.',
        ],
      },
      {
        heading: '2. Struktur och sammanhang',
        paragraphs: [
          'Ett stycke ska behandla en sak. Nya tankar kräver nytt stycke.',
          'Bindningsord som därför, dock och dessutom visar hur meningar hänger samman.',
          'Upprepningar kan undvikas med pronomen och synonymer, men otydliga referenser skapar förvirring.',
          'En tydlig inledning och avslutning ramar in texten och hjälper läsaren.',
        ],
      },
      {
        heading: '3. Stil och register',
        paragraphs: [
          'Formella texter undviker talspråk, förkortningar och utropstecken.',
          'Informella texter kan använda vardagliga uttryck men bör fortfarande vara begripliga.',
          'Tilltalet skiljer sig mellan språk: vissa använder artigt tilltal i brev, andra förnamn direkt.',
          'Konsekvent stil är viktigare än avancerade ord. Blandning av nivåer gör texten rörig.',
        ],
      },
      {
        heading: '4. Revidera',
        paragraphs: [
          'Första versionen ska skrivas färdigt innan den finslipas. Att redigera samtidigt som man skriver hämmar flödet.',
          'Bearbetning sker i steg: innehåll, struktur, språk och till sist stavning och interpunktion.',
          'Att läsa texten högt avslöjar meningar som är för långa eller otydliga.',
          'Att få återkoppling från någon annan synliggör problem man själv blivit blind för.',
        ],
      },
    ],
    model: {
      title: 'Modell: textens uppbyggnad',
      formula: 'syfte + mottagare + disposition + bearbetning',
      symbols: [
        { symbol: 'bindningsord', meaning: 'ord som visar samband mellan meningar' },
        { symbol: 'register', meaning: 'språklig nivå anpassad efter situation' },
        { symbol: 'revidering', meaning: 'bearbetning av textens innehåll och form' },
      ],
      note: 'En text som är tydlig för läsaren är bättre än en text som imponerar på skribenten.',
    },
    process: {
      title: 'Skriv en text i fyra steg',
      steps: [
        { label: '1. Planera', text: 'Bestäm syfte, mottagare och huvudpunkter.' },
        { label: '2. Skriv utkast', text: 'Skriv hela texten utan att stanna för detaljer.' },
        { label: '3. Bearbeta innehåll', text: 'Kontrollera struktur och att allt nödvändigt finns med.' },
        { label: '4. Bearbeta språk', text: 'Rätta grammatik, ordföljd och ordval.' },
        { label: '5. Korrekturläs', text: 'Läs igenom för stavning och skiljetecken.' },
      ],
      note: 'Dela upp bearbetningen i steg. Att försöka rätta allt samtidigt gör att viktiga fel passerar.',
    },
    example: {
      title: 'Genomfört exempel: ett formellt mejl',
      steps: [
        { label: '1. Planeringen', text: 'Syftet är att fråga om en kursplats, mottagaren är en administratör.' },
        { label: '2. Utkastet', text: 'Hälsning, ärende, fråga och avslutning skrivs ner.' },
        { label: '3. Innehållet', text: 'Kontroll att namn, kurs och fråga framgår tydligt.' },
        { label: '4. Språket', text: 'Formellt tilltal och artig avslutning används genomgående.' },
        { label: '5. Korrekturen', text: 'Stavning och skiljetecken kontrolleras innan mejlet skickas.' },
      ],
    },
    misconceptions: [
      { myth: 'En bra text skrivs rätt från början.', correction: 'De flesta texter blir bra genom bearbetning, inte i första utkastet.' },
      { myth: 'Långa meningar gör texten mer avancerad.', correction: 'Långa meningar blir ofta otydliga. Variation och tydlighet är viktigare.' },
      { myth: 'Svåra ord gör texten bättre.', correction: 'Ordval ska passa syfte och mottagare. Precision slår pretention.' },
      { myth: 'Stavningskontroll ersätter korrekturläsning.', correction: 'Stavningskontroll fångar inte fel ordföljd eller fel ord i rätt form.' },
    ],
    exam: [
      'Kunna planera en text utifrån syfte och mottagare.',
      'Kunna disponera en text med inledning, huvuddel och avslutning.',
      'Kunna använda bindningsord för att skapa sammanhang.',
      'Kunna skilja på formell och informell stil.',
      'Kunna bearbeta en text i steg.',
      'Kunna korrekturläsa och rätta egna fel.',
    ],
    inquiry: 'Skriv ett formellt mejl och en informell kommentar om samma sak, och jämför stilarna.',
    assessment:
      'Du visar att du kan området när du kan skriva en sammanhängande text med passande stil och bearbeta den.',
  },

  'spraklig-precision': {
    title: 'Språklig precision',
    summary:
      'Kapitlet behandlar hur tempus, pronomen, prepositioner och ordföljd används för att göra språket mer exakt och begripligt.',
    concepts: ['tempus', 'pronomen', 'preposition', 'ordföljd', 'precision'],
    intro: [
      'När grunderna sitter blir nästa steg att uttrycka sig precist. Små skillnader i form kan ändra betydelsen helt.',
      'Kapitlet behandlar de områden där inlärare oftast gör fel på nivå 3.',
    ],
    parts: [
      {
        heading: '1. Tempus i sammanhang',
        paragraphs: [
          'Tempus måste vara konsekvent inom en text, men kan växla när man refererar till olika tider.',
          'Sammansatta tider används för att visa vad som hänt före en annan handling.',
          'Villkorssatser har bestämda tempusmönster som skiljer sig mellan språk.',
          'Att översätta tempus ordagrant från svenska ger ofta fel form.',
        ],
      },
      {
        heading: '2. Pronomen och referenser',
        paragraphs: [
          'Pronomen ska ha en tydlig syftning. Oklara referenser gör texten svårläst.',
          'Reflexiva pronomen används när subjektet och objektet är samma person.',
          'Artigt tilltal kan kräva särskilda pronomenformer beroende på språk och situation.',
          'Att upprepa substantivet kan ibland vara tydligare än att använda pronomen.',
        ],
      },
      {
        heading: '3. Prepositioner och fasta uttryck',
        paragraphs: [
          'Prepositioner följer sällan logiska mönster och måste läras tillsammans med verb och substantiv.',
          'Samma verb kan kräva olika preposition beroende på betydelse.',
          'Fasta uttryck ska läras som helheter, eftersom ordagranna översättningar blir fel.',
          'Fel preposition stör förståelsen mindre än fel tempus men gör språket tydligt icke-idiomatiskt.',
        ],
      },
      {
        heading: '4. Ordföljd och betoning',
        paragraphs: [
          'Ordföljden avgör vilken information som betonas i en mening.',
          'I bisatser gäller andra regler för placering av negation och hjälpverb.',
          'Framflyttning av en satsdel kan användas för att betona något särskilt.',
          'Betoning i tal kan ändra betydelsen av en mening med samma ord.',
        ],
      },
    ],
    model: {
      title: 'Modell: precision',
      formula: 'rätt form + rätt placering + rätt uttryck',
      symbols: [
        { symbol: 'syftning', meaning: 'vilket ord ett pronomen refererar till' },
        { symbol: 'reflexivt pronomen', meaning: 'pronomen som syftar tillbaka på subjektet' },
        { symbol: 'idiomatiskt', meaning: 'språkligt naturligt för målspråket' },
      ],
      note: 'Precision handlar inte om svåra ord utan om att form och placering ger exakt den betydelse du avser.',
    },
    process: {
      title: 'Finslipa en text',
      steps: [
        { label: '1. Läs för betydelse', text: 'Stämmer det som står med det du menade?' },
        { label: '2. Kontrollera tempus', text: 'Är tidsföljden logisk och konsekvent?' },
        { label: '3. Kontrollera syftningar', text: 'Är det tydligt vad varje pronomen refererar till?' },
        { label: '4. Kontrollera uttryck', text: 'Är prepositioner och fasta fraser idiomatiska?' },
        { label: '5. Kontrollera ordföljd', text: 'Sitter satsdelarna på rätt plats i huvudsats och bisats?' },
      ],
      note: 'Läs texten en gång per område. Det är effektivare än att leta efter allt samtidigt.',
    },
    example: {
      title: 'Genomfört exempel: rätta en elevtext',
      steps: [
        { label: '1. Betydelsen', text: 'Eleven vill berätta vad som hände före resan.' },
        { label: '2. Tempus', text: 'Händelsen före resan kräver en sammansatt dåtidsform.' },
        { label: '3. Syftningen', text: 'Pronomenet kan syfta på två personer och byts mot ett namn.' },
        { label: '4. Uttrycken', text: 'En preposition byts till den som hör ihop med verbet.' },
        { label: '5. Ordföljden', text: 'Negationen flyttas framför verbet i bisatsen.' },
      ],
    },
    misconceptions: [
      { myth: 'Tempus kan översättas direkt från svenska.', correction: 'Tempusmönster skiljer sig mellan språk och måste läras språkvis.' },
      { myth: 'Pronomen gör alltid texten tydligare.', correction: 'Otydlig syftning gör texten svårare att förstå än upprepning.' },
      { myth: 'Prepositioner följer logiska regler.', correction: 'De hör ofta till fasta uttryck och måste läras in i sammanhang.' },
      { myth: 'Ordföljden är densamma i alla typer av satser.', correction: 'Bisatser och frågor följer andra ordningsregler än påståenden.' },
    ],
    exam: [
      'Kunna använda tempus konsekvent i en text.',
      'Kunna förklara vad en oklar syftning innebär.',
      'Kunna använda reflexiva pronomen korrekt.',
      'Kunna använda vanliga prepositioner med rätt verb.',
      'Kunna placera negationen rätt i huvudsats och bisats.',
      'Kunna bearbeta en text utifrån form, placering och uttryck.',
    ],
    inquiry: 'Bearbeta en egen text en gång per område och jämför före och efter.',
    assessment:
      'Du visar att du kan området när du kan rätta tempus, syftningar och ordföljd så att betydelsen blir exakt.',
  },
};

export const modernaSprak3Chapters = Object.entries(modernaSprak3).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
