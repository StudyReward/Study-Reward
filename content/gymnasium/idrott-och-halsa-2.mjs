// Idrott och hälsa – nivå 2 (Gy25).
//
// Fyra kapitel: träningsplanering, rörelse och teknik, hälsa och levnadsvanor
// samt friluftsliv och ansvar.

export const idrottOchHalsa2 = {
  'traningsplanering': {
    title: 'Träningsplanering och fysisk förmåga',
    summary:
      'Kapitlet behandlar kondition, styrka, rörlighet och snabbhet, hur träning planeras över tid och hur belastning och återhämtning balanseras.',
    concepts: ['kondition', 'styrka', 'rörlighet', 'belastning', 'återhämtning'],
    intro: [
      'Fysisk förmåga går att träna, men olika förmågor kräver olika upplägg och tid.',
      'Kapitlet behandlar hur en träningsplan byggs upp och varför återhämtning är en del av träningen.',
    ],
    parts: [
      {
        heading: '1. Fysiska förmågor',
        paragraphs: [
          'Kondition är hjärtats och lungornas förmåga att förse musklerna med syre under längre arbete.',
          'Styrka är förmågan att utveckla kraft. Den kan tränas med egen kroppsvikt, vikter eller explosiva övningar.',
          'Rörlighet är förmågan att röra leder genom hela rörelseomfånget och påverkar teknik och skadeförekomst.',
          'Snabbhet och koordination tränas bäst med korta, kvalitativa insatser när kroppen är utvilad.',
        ],
      },
      {
        heading: '2. Principer för träning',
        paragraphs: [
          'Överbelastningsprincipen innebär att belastningen måste vara större än vad kroppen är van vid för att ge effekt.',
          'Specificitetsprincipen innebär att träningen ska likna det man vill bli bättre på.',
          'Progression ska ske gradvis. För snabb ökning ökar risken för skador och överträning.',
          'Reversibilitetsprincipen påminner om att effekten av träning avtar om träningen upphör.',
        ],
      },
      {
        heading: '3. Planering över tid',
        paragraphs: [
          'En träningsplan delas ofta in i perioder med olika inriktning: grundträning, uppbyggnad och tävling eller toppning.',
          'Veckoplanen växlar hårda och lätta pass så att kroppen hinner återhämta sig.',
          'Passet byggs upp av uppvärmning, huvuddel och nedvarvning.',
          'Planen ska utvärderas löpande och justeras utifrån hur kroppen svarar.',
        ],
      },
      {
        heading: '4. Belastning och återhämtning',
        paragraphs: [
          'Återhämtning sker framför allt genom sömn, näring och varierad belastning.',
          'Tecken på otillräcklig återhämtning är ständig trötthet, sämre resultat och ökad vilopuls.',
          'Vila är inte passivt. Kroppen bygger upp sig starkare under vilan efter belastning.',
          'Smärta som håller i sig ska tas på allvar och leda till ändrad träning, inte till att man fortsätter som vanligt.',
        ],
      },
    ],
    model: {
      title: 'Modell: träningsplan',
      formula: 'belastning + återhämtning + progression = utveckling',
      symbols: [
        { symbol: 'progression', meaning: 'gradvis ökning av belastning' },
        { symbol: 'specificitet', meaning: 'träningen liknar det man vill bli bättre på' },
        { symbol: 'reversibilitet', meaning: 'effekten avtar när träningen upphör' },
      ],
      note: 'Utan återhämtning blir belastning nedbrytning i stället för utveckling.',
    },
    process: {
      title: 'Gör en träningsplan för fyra veckor',
      steps: [
        { label: '1. Sätt målet', text: 'Vad ska bli bättre, och hur mäts det?' },
        { label: '2. Utgå från nuläget', text: 'Hur ser träning och återhämtning ut i dag?' },
        { label: '3. Välj innehåll', text: 'Vilka pass och övningar krävs för målet?' },
        { label: '4. Fördela veckan', text: 'Växla hårt och lätt och lägg in vilodagar.' },
        { label: '5. Utvärdera', text: 'Vad fungerade, och vad ändrar du till nästa period?' },
      ],
      note: 'En plan som inte går att genomföra i vardagen är ingen plan. Anpassa omfattningen efter tid och ork.',
    },
    example: {
      title: 'Genomfört exempel: förbättra konditionen på tio veckor',
      steps: [
        { label: '1. Målet', text: 'Springa fem kilometer utan att stanna.' },
        { label: '2. Nuläget', text: 'Personen springer två kilometer och tränar två gånger i veckan.' },
        { label: '3. Innehållet', text: 'Två lugna pass och ett intervallpass per vecka.' },
        { label: '4. Fördelingen', text: 'Distansen ökas med tio procent varannan vecka, med lättare vecka däremellan.' },
        { label: '5. Utvärderingen', text: 'Efter tio veckor klaras fem kilometer, och planen justeras mot nya mål.' },
      ],
    },
    misconceptions: [
      { myth: 'Mer träning ger alltid bättre resultat.', correction: 'Utan återhämtning sjunker prestationsförmågan och skaderisken ökar.' },
      { myth: 'Rörlighet behöver bara tränas före aktivitet.', correction: 'Rörlighet utvecklas genom regelbunden träning över tid, inte bara genom uppvärmning.' },
      { myth: 'Styrketräning gör att man tappar kondition.', correction: 'Styrka och kondition kan tränas parallellt med god effekt.' },
      { myth: 'Trötthet är ett tecken på bra träning.', correction: 'Kvarstående trötthet kan vara ett tecken på för hög belastning i förhållande till återhämtning.' },
    ],
    exam: [
      'Kunna förklara vad kondition och styrka innebär.',
      'Kunna redogöra för tre träningsprinciper.',
      'Kunna bygga upp ett träningspass i delar.',
      'Kunna förklara varför återhämtning behövs.',
      'Kunna ange tecken på otillräcklig återhämtning.',
      'Kunna motivera en träningsplan utifrån ett mål.',
    ],
    inquiry: 'Gör en träningsplan för fyra veckor, genomför den och utvärdera resultatet mot ditt mål.',
    assessment:
      'Du visar att du kan området när du kan planera träning med rimlig progression och motivera hur återhämtning säkras.',
  },

  'rorelse-och-teknik': {
    title: 'Rörelse och teknik',
    summary:
      'Kapitlet behandlar rörelsekvaliteter, teknikinlärning, analys av rörelse och hur samarbete och regler formar aktiviteter.',
    concepts: ['rörelsekvalitet', 'teknik', 'rörelseanalys', 'samspel', 'regler'],
    intro: [
      'Rörelse kan beskrivas och förbättras. Teknik handlar om att lösa en rörelseuppgift så effektivt som möjligt.',
      'Kapitlet behandlar hur rörelser lärs in, analyseras och anpassas i olika aktiviteter.',
    ],
    parts: [
      {
        heading: '1. Rörelsekvaliteter',
        paragraphs: [
          'Rörelsekvaliteter beskriver hur en rörelse utförs, till exempel balans, rytm, precision och kraft.',
          'Balans kan vara statisk, som att stå stilla, eller dynamisk, som att behålla balansen i rörelse.',
          'Koordination är förmågan att samordna kroppens delar i en rörelse.',
          'God teknik bygger ofta på att dessa kvaliteter samverkar.',
        ],
      },
      {
        heading: '2. Teknikinlärning',
        paragraphs: [
          'Inlärning sker i faser: en kognitiv fas där rörelsen förstås, en associativ fas där den finslipas och en automatiserad fas.',
          'Återkoppling kan vara intern, från den egna kroppen, eller extern, från lärare, film eller resultat.',
          'Varierad träning gör rörelsen mer användbar i nya situationer än enbart upprepning av samma övning.',
          'För mycket information samtidigt hämmar inlärningen. Fokusera på en sak i taget.',
        ],
      },
      {
        heading: '3. Rörelseanalys',
        paragraphs: [
          'En rörelse kan analyseras utifrån utgångsposition, genomförande och avslut.',
          'Kroppens hävstänger och tyngdpunkt förklarar varför en viss teknik ger mer kraft eller bättre balans.',
          'Filmning gör det möjligt att se detaljer som är svåra att uppfatta i realtid.',
          'Analysen ska leda till en konkret förändring, inte bara till en beskrivning.',
        ],
      },
      {
        heading: '4. Samspel och regler',
        paragraphs: [
          'I lagaktiviteter krävs kommunikation, rollfördelning och förmåga att läsa spelet.',
          'Regler skapar förutsättningar för rättvisa och säkerhet, men kan också anpassas för att passa gruppen.',
          'Fair play handlar om att följa reglernas syfte, inte bara deras bokstav.',
          'Aktiviteter kan anpassas så att fler kan delta, till exempel genom ändrade ytor, redskap eller regler.',
        ],
      },
    ],
    model: {
      title: 'Modell: rörelseanalys',
      formula: 'utgångsposition → genomförande → avslut → återkoppling',
      symbols: [
        { symbol: 'dynamisk balans', meaning: 'balans i rörelse' },
        { symbol: 'extern återkoppling', meaning: 'återkoppling från lärare, film eller resultat' },
        { symbol: 'automatiserad fas', meaning: 'rörelsen utförs utan att man behöver tänka på den' },
      ],
      note: 'Teknik ska bedömas utifrån syftet med rörelsen, inte utifrån ett enda idealiskt utförande.',
    },
    process: {
      title: 'Analysera och förbättra en rörelse',
      steps: [
        { label: '1. Välj rörelsen', text: 'Vilken rörelse ska förbättras, och vad är syftet?' },
        { label: '2. Observera', text: 'Filma eller titta på utförandet från en tydlig vinkel.' },
        { label: '3. Dela upp', text: 'Beskriv utgångsposition, genomförande och avslut.' },
        { label: '4. Hitta en förbättringspunkt', text: 'Välj en sak som ger störst effekt.' },
        { label: '5. Träna och omvärdera', text: 'Öva med fokus på punkten och jämför igen.' },
      ],
      note: 'En förbättring i taget ger snabbare inlärning än att rätta allt samtidigt.',
    },
    example: {
      title: 'Genomfört exempel: förbättra ett upphopp',
      steps: [
        { label: '1. Rörelsen', text: 'Ett upphopp i volleyboll ska bli högre.' },
        { label: '2. Observationen', text: 'Filmen visar att personen böjer sig för lite innan avstampet.' },
        { label: '3. Uppdelningen', text: 'Utgångspositionen är för rak och armarna används inte i svingen.' },
        { label: '4. Fokus', text: 'Öva på djupare knäböjning och aktiv armsving.' },
        { label: '5. Omvärderingen', text: 'Efter fyra veckor har hopphöjden ökat mätbart.' },
      ],
    },
    misconceptions: [
      { myth: 'Det finns en enda korrekt teknik för varje rörelse.', correction: 'Tekniken anpassas efter kropp, syfte och situation.' },
      { myth: 'Teknik lärs bäst genom att bara repetera samma övning.', correction: 'Varierad träning ger bättre förmåga att anpassa rörelsen.' },
      { myth: 'Regler finns för att göra aktiviteter svårare.', correction: 'Regler finns för rättvisa, säkerhet och spelbarhet.' },
      { myth: 'Återkoppling ska helst omfatta allt på en gång.', correction: 'För mycket information samtidigt försämrar inlärningen.' },
    ],
    exam: [
      'Kunna förklara tre rörelsekvaliteter.',
      'Kunna beskriva faserna i teknikinlärning.',
      'Kunna skilja på intern och extern återkoppling.',
      'Kunna analysera en rörelse i tre delar.',
      'Kunna föreslå en konkret förbättring av en rörelse.',
      'Kunna diskutera hur regler och anpassningar påverkar deltagande.',
    ],
    inquiry: 'Filma en rörelse du utför, analysera den och träna en förbättringspunkt under tre veckor.',
    assessment:
      'Du visar att du kan området när du kan analysera en rörelse och motivera en förbättring som du sedan prövat.',
  },

  'halsa-och-levnadsvanor': {
    title: 'Hälsa och levnadsvanor',
    summary:
      'Kapitlet behandlar fysisk och psykisk hälsa, sömn, kost, stress och hur levnadsvanor hänger samman med prestation och välbefinnande.',
    concepts: ['hälsa', 'sömn', 'näring', 'stress', 'återhämtning'],
    intro: [
      'Hälsa är mer än frånvaro av sjukdom. Den påverkas av fysisk aktivitet, sömn, kost, sociala relationer och stress.',
      'Kapitlet behandlar hur levnadsvanor samverkar och hur man kan förändra dem på ett hållbart sätt.',
    ],
    parts: [
      {
        heading: '1. Vad hälsa är',
        paragraphs: [
          'Hälsa beskrivs ofta som ett tillstånd av fysiskt, psykiskt och socialt välbefinnande.',
          'Fysisk hälsa handlar om kroppens funktion och förmåga. Psykisk hälsa handlar om mående, känslor och förmåga att hantera påfrestningar.',
          'Hälsa är föränderlig och påverkas av både individens val och omgivningens förutsättningar.',
          'Att må bra är inte detsamma som att vara fri från diagnos, och att ha en diagnos utesluter inte välbefinnande.',
        ],
      },
      {
        heading: '2. Sömn och återhämtning',
        paragraphs: [
          'Sömn behövs för minne, inlärning, immunförsvar och känsloreglering.',
          'Tonåringar har ofta en förskjuten dygnsrytm, vilket gör tidiga morgnar särskilt påfrestande.',
          'Regelbundna tider, mörkt rum och minskad skärmtid före sänggåendet förbättrar sömnen.',
          'Brist på sömn försämrar både prestation och humör och ökar risken för skador vid träning.',
        ],
      },
      {
        heading: '3. Näring och vätska',
        paragraphs: [
          'Energibehovet beror på ålder, kön, kroppssammansättning och aktivitetsnivå.',
          'Kolhydrater är en viktig energikälla vid hårt arbete, protein behövs för att bygga och reparera vävnad.',
          'Regelbundna måltider ger jämnare blodsocker och bättre förutsättningar för koncentration.',
          'Vätskebrist försämrar prestationen snabbt, särskilt vid varmt väder och långvarig aktivitet.',
        ],
      },
      {
        heading: '4. Stress och återhämtning',
        paragraphs: [
          'Stress är kroppens svar på en påfrestning och är i kortvarig form funktionell.',
          'Långvarig stress utan återhämtning påverkar sömn, immunförsvar och psykiskt mående.',
          'Fysisk aktivitet, socialt stöd och möjlighet att påverka sin situation är skyddande faktorer.',
          'Att söka hjälp tidigt är en styrka. Problem som får växa blir svårare att hantera.',
        ],
      },
    ],
    model: {
      title: 'Modell: hälsans områden',
      formula: 'fysisk + psykisk + social hälsa = välbefinnande',
      symbols: [
        { symbol: 'återhämtning', meaning: 'återuppbyggnad efter belastning' },
        { symbol: 'skyddsfaktor', meaning: 'förhållande som minskar risken för ohälsa' },
        { symbol: 'levnadsvana', meaning: 'återkommande beteende som påverkar hälsan' },
      ],
      note: 'Levnadsvanor hänger samman. Förbättrad sömn gör ofta både kost och träning lättare att upprätthålla.',
    },
    process: {
      title: 'Förändra en levnadsvana',
      steps: [
        { label: '1. Välj en vana', text: 'Vad vill du ändra, och varför just nu?' },
        { label: '2. Kartlägg nuläget', text: 'Hur ser vanan ut under en vanlig vecka?' },
        { label: '3. Sätt ett litet mål', text: 'Vad är rimligt att uppnå inom två veckor?' },
        { label: '4. Underlätta', text: 'Vilka hinder kan tas bort i miljön?' },
        { label: '5. Följ upp', text: 'Vad fungerade, och vad justeras?' },
      ],
      note: 'Små förändringar som håller är bättre än stora som överges efter en vecka.',
    },
    example: {
      title: 'Genomfört exempel: bättre sömn på vardagar',
      steps: [
        { label: '1. Vanan', text: 'Personen somnar sent och är trött på morgonen.' },
        { label: '2. Nuläget', text: 'Skärmtid i sängen och olika läggtider varje kväll.' },
        { label: '3. Målet', text: 'Samma läggtid fyra kvällar i veckan.' },
        { label: '4. Underlättandet', text: 'Laddaren flyttas ut ur sovrummet och larmet ställs på fast tid.' },
        { label: '5. Uppföljningen', text: 'Efter två veckor har personen lättare att somna och är piggare på morgonen.' },
      ],
    },
    misconceptions: [
      { myth: 'Hälsa handlar bara om fysisk träning.', correction: 'Psykisk och social hälsa påverkar i hög grad hur man mår och presterar.' },
      { myth: 'Man kan kompensera sömnbrist genom att sova ut på helgen.', correction: 'Enstaka återhämtning hjälper något men ersätter inte regelbunden sömn.' },
      { myth: 'Mer träning löser all stress.', correction: 'Träning hjälper, men utan återhämtning kan hög belastning öka stressen.' },
      { myth: 'Ohälsa beror alltid på egna val.', correction: 'Omgivning, ekonomi och sociala förhållanden påverkar hälsan starkt.' },
    ],
    exam: [
      'Kunna redogöra för tre områden av hälsa.',
      'Kunna förklara varför sömn är viktig för prestation.',
      'Kunna beskriva hur kolhydrater och protein används.',
      'Kunna förklara skillnaden mellan kortvarig och långvarig stress.',
      'Kunna ange skyddsfaktorer för psykisk hälsa.',
      'Kunna motivera en hållbar förändring av en levnadsvana.',
    ],
    inquiry: 'Kartlägg dina levnadsvanor under en vecka och välj en förändring som du följer upp under två veckor.',
    assessment:
      'Du visar att du kan området när du kan förklara hur levnadsvanor samverkar och genomföra en rimlig förändring.',
  },

  'friluftsliv-och-ansvar': {
    title: 'Friluftsliv, säkerhet och ansvar',
    summary:
      'Kapitlet behandlar planering av friluftsliv, allemansrätten, säkerhet, väder och hur man tar ansvar för natur och andra människor.',
    concepts: ['allemansrätt', 'friluftsliv', 'säkerhet', 'naturhänsyn', 'planering'],
    intro: [
      'Friluftsliv kräver planering, kunskap om naturen och hänsyn till andra som använder samma områden.',
      'Kapitlet behandlar hur man förbereder en vistelse utomhus och vad som gäller för ansvar och säkerhet.',
    ],
    parts: [
      {
        heading: '1. Allemansrätten',
        paragraphs: [
          'Allemansrätten ger rätt att röra sig fritt i naturen, men den är inte en rätt att göra vad som helst.',
          'Huvudregeln är inte störa och inte förstöra. Markägarens verksamhet får inte skadas.',
          'Eldning, tältning och plockning har begränsningar som beror på plats och säsong.',
          'Allemansrätten bygger på hänsyn och innebär skyldigheter, inte bara rättigheter.',
        ],
      },
      {
        heading: '2. Planering',
        paragraphs: [
          'En tur planeras utifrån deltagarnas erfarenhet, väder, mörker och tillgång till vatten och skydd.',
          'Färdväg och tidsåtgång ska vara rimliga i förhållande till gruppen.',
          'Någon ska veta var gruppen är och när den förväntas tillbaka.',
          'Utrustningen ska prövas innan avfärd, särskilt det som rör värme, ljus och skydd mot väta.',
        ],
      },
      {
        heading: '3. Säkerhet',
        paragraphs: [
          'Kyla, väta och vind är de vanligaste orsakerna till problem i svensk natur. Skydd mot dessa är prioriterat.',
          'Vid olycka gäller att först skapa säkerhet, därefter larma och sedan ge första hjälpen.',
          'Ett larmsamtal ska innehålla plats, vad som hänt, hur många som är inblandade och rådande förhållanden.',
          'Att vända om när förutsättningarna försämras är en säkerhetsåtgärd, inte ett misslyckande.',
        ],
      },
      {
        heading: '4. Hänsyn och hållbarhet',
        paragraphs: [
          'Skräp tas med hem och eldning sker bara där det är tillåtet och säkert.',
          'Djur och växter ska lämnas i fred, särskilt under känsliga perioder som häckning.',
          'Slitage på populära områden kan minskas genom att hålla sig på anvisade vägar.',
          'Friluftsliv ger hälsa och naturkontakt men kräver att varje besökare tar ansvar för miljön.',
        ],
      },
    ],
    model: {
      title: 'Modell: säkerhetskedjan',
      formula: 'planera + informera + skydda + larma',
      symbols: [
        { symbol: 'allemansrätten', meaning: 'rätten att röra sig i naturen med hänsyn' },
        { symbol: 'färdmeddelande', meaning: 'information om rutt och tid till någon utanför gruppen' },
        { symbol: 'första hjälpen', meaning: 'grundläggande åtgärder innan professionell hjälp finns på plats' },
      ],
      note: 'Säkerhet byggs före avfärd. De flesta problem uppstår när planeringen varit för tunn.',
    },
    process: {
      title: 'Planera en friluftsdag',
      steps: [
        { label: '1. Bestäm målet', text: 'Vart, hur länge och med vilka deltagare?' },
        { label: '2. Kontrollera förutsättningarna', text: 'Väder, mörker, markförhållanden och tillstånd som krävs.' },
        { label: '3. Planera färden', text: 'Rutt, tidsåtgång och platser för vila och skydd.' },
        { label: '4. Förbered utrustning', text: 'Kläder, mat, vatten, karta, ljus och första hjälpen.' },
        { label: '5. Meddela och följ upp', text: 'Berätta planen för någon och utvärdera efteråt.' },
      ],
      note: 'Planera för sämre väder än prognosen visar. Det är lättare att ta av sig än att sakna kläder.',
    },
    example: {
      title: 'Genomfört exempel: vandring med en klass',
      steps: [
        { label: '1. Målet', text: 'Dagsvandring på sex kilometer med 25 elever.' },
        { label: '2. Förutsättningarna', text: 'Prognosen visar regn och temperatur kring åtta grader.' },
        { label: '3. Färden', text: 'Rutten kortas och en vindskyddad rastplats läggs in halvvägs.' },
        { label: '4. Utrustningen', text: 'Extra kläder, regnskydd, varm dryck och två första hjälpen-väskor.' },
        { label: '5. Uppföljningen', text: 'Turen genomförs och utvärderas med gruppen efteråt.' },
      ],
    },
    misconceptions: [
      { myth: 'Allemansrätten ger rätt att göra vad som helst i naturen.', correction: 'Den ger rätt att röra sig fritt under hänsyn till markägare, natur och andra besökare.' },
      { myth: 'Man kan elda var som helst om man är försiktig.', correction: 'Eldning regleras och är förbjuden eller begränsad i många områden och under torrperioder.' },
      { myth: 'Ett larmsamtal ska vara kort och bara ange platsen.', correction: 'Larmet ska ge plats, händelse, antal drabbade och förhållanden.' },
      { myth: 'Att avbryta en tur är att misslyckas.', correction: 'Att avbryta när förutsättningarna blir farliga är ett korrekt säkerhetsbeslut.' },
    ],
    exam: [
      'Kunna förklara innebörden av allemansrätten.',
      'Kunna redogöra för vad som ska ingå i en färdplan.',
      'Kunna beskriva hur man larmar vid en olycka.',
      'Kunna förklara varför kyla och väta är centrala risker.',
      'Kunna ge exempel på hänsyn till natur och djur.',
      'Kunna motivera säkerhetsåtgärder i en friluftssituation.',
    ],
    inquiry: 'Planera en friluftsaktivitet med säkerhetsplan och hänsyn till naturen, och genomför den om möjligt.',
    assessment:
      'Du visar att du kan området när du kan planera en säker friluftsaktivitet och motivera hänsyn till natur och andra.',
  },
};

export const idrottOchHalsa2Chapters = Object.entries(idrottOchHalsa2).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
