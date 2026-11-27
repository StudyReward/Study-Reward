// Historia – nivå 2b (Gy25).
//
// Kapitel 1 behandlar historiebruk och källor. Därefter följer perspektiv och
// tolkning, revolutioner och ideologier, imperialismens arv, demokratins
// motståndare samt globalisering och framtidsfrågor.

export const historia2b = {
  'historiebruk-och-kallor': {
    title: 'Historiebruk och källor',
    summary:
      'Kapitlet behandlar hur historia används i samhället, hur källor bedöms kritiskt, hur minnespolitik formas och vilka nya källproblem de digitala medierna skapar.',
    concepts: ['historiebruk', 'källkritik', 'minnespolitik', 'tendens', 'primärkälla'],
    intro: [
      'Historia används ständigt utanför forskningen: i debatt, reklam, museum, spelfilm och politiska tal. Varje användning innebär ett urval.',
      'Kapitlet ger metoder för att granska både källorna och användningen av dem, samt resonerar om vem som har rätt att bestämma vad som ska minnas.',
    ],
    parts: [
      {
        heading: '1. Historiebrukets former',
        paragraphs: [
          'Historiebruk är all användning av historia för ett syfte i nuet. Forskning är en form, men undervisning, minnesmärken och underhållning är också historiebruk.',
          'Ett legitimerande bruk söker stöd i historien för en politisk ordning eller ett anspråk. Ett moraliserande bruk hämtar exempel för att döma eller undervisa.',
          'Ett kommersiellt bruk använder historia för att sälja, till exempel i reklam och turism. Ett identitetsskapande bruk används för att skapa gemenskap i en grupp eller nation.',
          'Bruken är inte i sig felaktiga. Problemet uppstår när urvalet döljs och historien presenteras som en odiskutabel sanning.',
        ],
      },
      {
        heading: '2. Källkritikens metoder',
        paragraphs: [
          'Källkritik bedömer en källas värde för en bestämd fråga. De fyra grundfrågorna är när, var, av vem och med vilket syfte källan skapades.',
          'Man skiljer på primärkällor, som uppstod i samband med händelsen, och sekundärkällor, som bygger på andra källor. En sekundärkälla kan vara den enda vägen till förlorat material och är därför inte automatiskt sämre.',
          'Tendenskritik undersöker om källan vill påverka läsaren. En propagandatext kan ändå ge kunskap om vad avsändaren ville förmedla och vilka argument som användes.',
          'Beroendekritik granskar om flera källor bygger på samma ursprung. Två tidningar som citerar samma pressmeddelande är inte två oberoende belägg.',
        ],
      },
      {
        heading: '3. Minnespolitik',
        paragraphs: [
          'Minnespolitik handlar om vad ett samhälle väljer att minnas och hur. Monument, gatunamn, museer och helgdagar är uttryck för sådana val.',
          'Statyer har rests och rivits i alla tider. När ett monument ifrågasätts handlar debatten oftast inte om det förflutna utan om vilka värden som ska representera samhället i dag.',
          'Historiebruk i nationella berättelser tenderar att lyfta hjältar och dölja förtryck. Forskningens uppgift är inte att skapa en ny hjälteberättelse utan att redovisa både och.',
          'Förnekelse av folkmord är straffbar i flera länder. Frågan om lagens gräns mot yttrandefriheten är en av de svåraste avvägningarna i minnespolitiken.',
        ],
      },
      {
        heading: '4. Digitala källor',
        paragraphs: [
          'Digitaliseringen har gjort material tillgängligt som tidigare krävde arkivbesök. Samtidigt har den gjort det svårare att avgöra vad som är original och vad som är en bearbetning.',
          'Bilder och videor kan manipuleras eller ryckas ur sitt sammanhang. Att söka efter ursprunglig publicering och jämföra med andra källor är nödvändigt innan materialet används som belägg.',
          'Algoritmer styr vilket historiskt material som blir synligt. Det gör att vissa berättelser sprids brett medan andra förblir osedda, vilket påverkar den allmänna historiebilden.',
          'AI-genererat material gör det möjligt att skapa falska källor som ser autentiska ut. Källkritik måste därför också omfatta frågan om materialet över huvud taget existerar i den form det presenteras.',
        ],
      },
      {
        heading: '5. Att skriva med källor',
        paragraphs: [
          'En historisk undersökning börjar med en fråga som är avgränsad i tid, rum och aktörer. Frågan avgör vilka källor som är relevanta.',
          'Källorna ska redovisas med hänvisning så att läsaren kan kontrollera dem. Citat ska återges korrekt och skillnaden mellan källans påstående och din tolkning ska framgå.',
          'Slutsatsen ska svara på frågan, ange hur säker den är och redovisa motsägelser i materialet i stället för att dölja dem.',
          'En god uppsats visar att författaren kan skilja på vad källorna säger, vad de inte kan säga och vad som är egen tolkning.',
        ],
      },
    ],
    model: {
      title: 'Modell: historiebrukets analys',
      formula: 'vem använder + vilket urval + vilket syfte + vilka konsekvenser ⇒ historiebruk',
      symbols: [
        { symbol: 'tendens', meaning: 'avsiktlig eller oavsiktlig styrning av framställningen' },
        { symbol: 'primärkälla', meaning: 'källa som uppstod i samband med händelsen' },
        { symbol: 'minnespolitik', meaning: 'samhällets val av vad som ska minnas och hur' },
      ],
      note: 'Fråga alltid vad som valts bort. Urvalet syns sällan i framställningen, men det är där historiebruket finns.',
    },
    process: {
      title: 'Analysera ett historiebruk',
      steps: [
        { label: '1. Bestäm framställningen', text: 'Vad är det för text, monument, film eller inlägg?' },
        { label: '2. Identifiera avsändaren', text: 'Vem ligger bakom, och vilket intresse har avsändaren?' },
        { label: '3. Granska urvalet', text: 'Vilka händelser lyfts, vilka utelämnas och vilka förenklingar görs?' },
        { label: '4. Bestäm syftet', text: 'Ska framställningen legitimera, sälja, skapa identitet eller underhålla?' },
        { label: '5. Bedöm konsekvenserna', text: 'Vad får framställningen för betydelse för människors historiebild?' },
      ],
      note: 'Ett historiebruk kan vara välgrundat och ändå tendentiöst. Bedömningen gäller både fakta och urval.',
    },
    example: {
      title: 'Genomfört exempel: en staty och en debatt',
      steps: [
        { label: '1. Framställningen', text: 'En staty av en 1800-talspolitiker som förespråkade kolonial expansion.' },
        { label: '2. Avsändaren', text: 'Restes 1905 av en medborgarkommitté med kopplingar till handelsintressen.' },
        { label: '3. Urvalet', text: 'Statyn lyfter statsmannen och utelämnar hans roll i kolonialpolitiken.' },
        { label: '4. Syftet', text: 'Legitimera nationens storhet och handelns expansion.' },
        { label: '5. Konsekvenserna', text: 'Debatten 2020 handlade mindre om historien än om vilka värden staden vill stå för i dag.' },
      ],
    },
    misconceptions: [
      { myth: 'En sekundärkälla är alltid sämre än en primärkälla.', correction: 'Sekundärkällor kan bygga på material som gått förlorat och är ofta nödvändiga för att förstå sammanhanget.' },
      { myth: 'En tendentiös källa är värdelös som belägg.', correction: 'Den är värdelös för vissa frågor men kan vara utmärkt för att visa avsändarens argument och syfte.' },
      { myth: 'Historiebruk är propaganda.', correction: 'All användning av historia är historiebruk. Frågan är om urvalet redovisas och om påståendena är hållbara.' },
      { myth: 'Digitala källor är mindre tillförlitliga än tryckta.', correction: 'Tillförlitligheten beror på avsändaren och sammanhanget, inte på mediet. Digitalt material kräver andra kontroller, inte misstroende.' },
    ],
    exam: [
      'Kunna skilja på olika former av historiebruk.',
      'Kunna tillämpa källkritikens fyra frågor på ett material.',
      'Kunna skilja på tendenskritik och beroendekritik.',
      'Kunna analysera ett monument eller en minnesdag som minnespolitik.',
      'Kunna bedöma tillförlitligheten i en digital källa.',
      'Kunna skriva en avgränsad undersökning med redovisade källor.',
    ],
    inquiry: 'Välj ett monument, en minnesdag eller en historisk framställning i medierna och analysera historiebruket.',
    assessment:
      'Du visar att du kan området när du kan analysera både källornas trovärdighet och användningen av dem, och redovisa ditt urval öppet.',
  },

  'perspektiv-och-tolkning': {
    title: 'Perspektiv och tolkning',
    summary:
      'Kapitlet behandlar historiska perspektiv, förhållandet mellan aktör och struktur, tolkningens roll och hur kontrafaktiska resonemang kan användas.',
    concepts: ['perspektiv', 'struktur', 'aktörskap', 'tolkning', 'kontrafaktiskt resonemang'],
    intro: [
      'Samma händelse kan beskrivas på olika sätt beroende på vilka frågor som ställs och vem som står i centrum för berättelsen.',
      'Kapitlet undersöker vilka perspektiv historiker använder, varför tolkningar skiljer sig och hur man kan resonera om det som inte hände utan att spekulera fritt.',
    ],
    parts: [
      {
        heading: '1. Att välja perspektiv',
        paragraphs: [
          'Ett perspektiv är den synvinkel från vilken en händelse beskrivs. Ett underifrånperspektiv utgår från vanliga människors erfarenheter, medan ett ovanifrånperspektiv utgår från beslutsfattare.',
          'Ett könsperspektiv synliggör hur män och kvinnor drabbats olika av samma processer. Ett postkolonialt perspektiv undersöker kolonialismens fortsatta betydelse för makt och kunskap.',
          'Perspektivvalet är inte en fråga om smak. Det avgör vilka källor som används och vilka slutsatser som kan dras, och det ska redovisas i framställningen.',
          'Att lägga till ett perspektiv innebär inte att ersätta ett annat. En bra framställning kan visa flera perspektiv sida vid sida och förklara varför de skiljer sig.',
        ],
      },
      {
        heading: '2. Aktör och struktur',
        paragraphs: [
          'Aktörsperspektivet betonar enskilda människors val och ansvar. Strukturperspektivet betonar ekonomiska, sociala och institutionella villkor som begränsar handlingsutrymmet.',
          'En historisk förklaring behöver oftast båda. Beslutet att införa allmän rösträtt fattades av politiker, men utan industrialiseringens klassförskjutningar hade frågan knappast ställts.',
          'Begreppet handlingsutrymme beskriver vad en aktör faktiskt kunde välja inom givna ramar. Det skiljer sig från fri vilja, som är en filosofisk fråga om vad som i grunden styr handlingar.',
          'När en förklaring bara pekar på strukturer blir människor passiva; när den bara pekar på aktörer försvinner sammanhanget. Historisk analys växlar mellan nivåerna.',
        ],
      },
      {
        heading: '3. Tolkning och debatt',
        paragraphs: [
          'En historisk tolkning är en förklaring som bygger på källor och argument. Tolkningar kan skilja sig åt även när forskarna är eniga om fakta, eftersom de väger olika orsaker olika tungt.',
          'Debatten om andra världskrigets orsaker är ett exempel. En del forskare betonar Hitlers personliga mål, andra de strukturella motsättningarna i Europa och Tysklands statsskick.',
          'Nya källor kan ändra tolkningen. Öppnade arkiv i Östeuropa efter 1989 förändrade bilden av kalla kriget och av Sovjetunionens roll.',
          'En tolkning ska kunna prövas mot källor och alternativa förklaringar. Att två tolkningar existerar betyder inte att båda är lika välgrundade.',
        ],
      },
      {
        heading: '4. Kontrafaktiska resonemang',
        paragraphs: [
          'Ett kontrafaktiskt resonemang undersöker vad som hade kunnat hända om en faktor varit annorlunda. Det används för att pröva hur avgörande en viss orsak var.',
          'Resonemanget måste vara strikt: ändra en faktor, håll andra konstanta och undersök vad källorna säger om möjliga följder. Annars blir det ren spekulation.',
          'Kontrafaktiska resonemang är vanliga i diskussioner om krig och katastrofer: hade kriget kunnat undvikas med en annan diplomati? Frågan kan belysa ansvarsförhållanden.',
          'Gränsen går vid det som inte kan prövas alls. Att resonera om alternativa förlopp är metod, att skriva fiktion är något annat.',
        ],
      },
    ],
    model: {
      title: 'Modell: historisk förklaring',
      formula: 'struktur + aktör + perspektiv + källor ⇒ tolkning',
      symbols: [
        { symbol: 'handlingsutrymme', meaning: 'det en aktör faktiskt kunde välja inom givna ramar' },
        { symbol: 'struktur', meaning: 'ekonomiska, sociala och institutionella villkor' },
        { symbol: 'kontrafaktiskt', meaning: 'resonemang om vad som hade hänt om en faktor ändrats' },
      ],
      note: 'En tolkning ska ange vilka källor den vilar på och vilka alternativa förklaringar som prövats.',
    },
    process: {
      title: 'Jämför två historiska tolkningar',
      steps: [
        { label: '1. Sammanfatta', text: 'Vad hävdar respektive tolkning, och vilka faktorer betonar den?' },
        { label: '2. Se på källorna', text: 'Vilket material bygger tolkningarna på, och skiljer sig underlaget?' },
        { label: '3. Identifiera perspektiven', text: 'Utgår de från aktörer, strukturer eller olika gruppers erfarenheter?' },
        { label: '4. Pröva argumenten', text: 'Vilken tolkning förklarar flest fakta med minst antaganden?' },
        { label: '5. Dra slutsats', text: 'Motivera vilken tolkning du finner starkast och varför den andra inte övertygar.' },
      ],
      note: 'Att välja en tolkning innebär inte att förneka den andras fakta. Det handlar om vilken förklaring som väger tyngst.',
    },
    example: {
      title: 'Genomfört exempel: varför föll Sovjetunionen?',
      steps: [
        { label: '1. Tolkning A', text: 'Ekonomisk stagnation och kapprustningens kostnader gjorde systemet ohållbart.' },
        { label: '2. Tolkning B', text: 'Gorbatjovs reformer och hans vägran att använda våld mot protester avgjorde förloppet.' },
        { label: '3. Källorna', text: 'Båda bygger på arkiv från 1990-talet, men betonar olika delar av materialet.' },
        { label: '4. Perspektiven', text: 'A är strukturell, B är aktörscentrerad. De utesluter inte varandra.' },
        { label: '5. Slutsatsen', text: 'Strukturen skapade krisen, men aktörernas val avgjorde när och hur den slutade.' },
      ],
    },
    misconceptions: [
      { myth: 'Historia är objektiv när den bara bygger på fakta.', correction: 'Fakta måste väljas, ordnas och tolkas. Objektivitet handlar om öppenhet och prövbarhet, inte om frånvaro av perspektiv.' },
      { myth: 'Strukturperspektiv innebär att individer saknar ansvar.', correction: 'Strukturer begränsar handlingsutrymmet men tar inte bort ansvaret för de val som faktiskt gjordes.' },
      { myth: 'Om forskare är oeniga är alla tolkningar lika giltiga.', correction: 'Oenighet betyder inte likvärdighet. Tolkningar kan prövas mot källor och argument.' },
      { myth: 'Kontrafaktisk historia är bara fantasi.', correction: 'Som metod att pröva orsakers betydelse är den användbar, förutsatt att den bygger på källor och håller andra faktorer konstanta.' },
    ],
    exam: [
      'Kunna förklara vad ett historiskt perspektiv innebär.',
      'Kunna skilja på aktörs- och strukturperspektiv och använda båda.',
      'Kunna redogöra för varför historiska tolkningar skiljer sig åt.',
      'Kunna jämföra två tolkningar av samma händelse.',
      'Kunna använda ett kontrafaktiskt resonemang på ett metodiskt sätt.',
      'Kunna motivera vilken tolkning som är starkast med stöd i källor.',
    ],
    inquiry: 'Jämför två historiska framställningar av samma händelse och analysera skillnader i perspektiv, urval och slutsatser.',
    assessment:
      'Du visar att du kan området när du kan växla mellan aktörs- och strukturperspektiv och motivera en tolkning med stöd i källor och prövade motargument.',
  },

  'revolutioner-och-ideologier': {
    title: 'Revolutioner och ideologier',
    summary:
      'Kapitlet behandlar den franska revolutionens idéer, liberalismens och nationalismens genombrott, socialismens framväxt och revolutionernas långsiktiga arv.',
    concepts: ['revolution', 'liberalism', 'nationalism', 'socialism', 'folkstyrelse'],
    intro: [
      'Mellan 1776 och 1917 förändrades de politiska idéerna i Europa och Amerika i grunden. Monarkins gudagivna rätt utmanades av folkets suveränitet.',
      'Kapitlet följer revolutionerna och de ideologier som formades av dem, och undersöker varför samma idéer kunde leda till både frihet och förtryck.',
    ],
    parts: [
      {
        heading: '1. Den franska revolutionen',
        paragraphs: [
          'Frankrike före 1789 var ett ståndssamhälle där adel och präster hade privilegier medan den tredje ståndet bar skattebördan. Statskassan var tömd efter krig och slösaktigt hov.',
          'Upplysningstänkare som Rousseau och Montesquieu hade formulerat idéer om folkets suveränitet och maktdelning. Dessa idéer gav revolutionen ett språk.',
          'Revolutionen började 1789 med ständernas sammankallande, Bastiljens fall och deklarationen om människans och medborgarens rättigheter. Monarkin avskaffades 1792.',
          'Skräckväldet 1793–1794 visade hur revolutionen kunde vända sig mot sina egna. Tusentals avrättades, och revolutionens ledare kunde själva bli offer för den logik de skapat.',
          'Napoleon tog makten 1799 och spred delar av revolutionens idéer genom sina erövringar, samtidigt som han införde ett auktoritärt styre.',
        ],
      },
      {
        heading: '2. Liberalismen',
        paragraphs: [
          'Liberalismen betonar individens frihet, äganderätt, yttrandefrihet och begränsad statsmakt. Den första generationen krävde främst frihet från statligt ingripande.',
          'Under 1800-talet utvecklades en socialliberalism som menade att staten behövs för att ge alla verkliga möjligheter att använda sin frihet, genom utbildning och sociala reformer.',
          'Liberalismen drev igenom tryckfrihet, religionsfrihet och representativa församlingar. Rösträtten var dock länge begränsad till män med egendom, vilket socialister kritiserade som formell men inte reell frihet.',
          'John Stuart Mill argumenterade för att individens frihet bara får begränsas när den skadar andra. Principen har blivit central i moderna diskussioner om yttrandefrihet.',
        ],
      },
      {
        heading: '3. Nationalismen',
        paragraphs: [
          'Nationalismen menar att ett folk med gemensamt språk, kultur och historia har rätt till en egen stat. Idén spreds genom revolutionen och romantiken.',
          'Tysklands och Italiens enande på 1800-talet är exempel på hur nationalismen skapade nya stater. Samtidigt splittrades imperier när olika folk krävde självständighet.',
          'Nationalismen kunde vara inkluderande, som i kravet på folkstyrelse, och exkluderande, när den definierade vem som hörde till folket och vem som inte gjorde.',
          'Begreppet nation är i hög grad konstruerat. Språk, myter och historiska berättelser har använts för att skapa en gemenskap som inte alltid funnits tidigare.',
        ],
      },
      {
        heading: '4. Socialismen och arbetarrörelsen',
        paragraphs: [
          'Socialismen uppstod som svar på industrialiseringens ojämlikhet. Den menade att arbetets resultat orättvist tillföll ägarna av kapitalet.',
          'Karl Marx och Friedrich Engels publicerade Kommunistiska manifestet 1848. De förutsade att kapitalismen skulle störta sig själv genom sina egna motsättningar.',
          'Socialdemokratin valde en reformistisk väg genom val, fackföreningar och parlamentariskt arbete. Kommunismen ville genom revolution och partidiktatur genomföra ett klasslöst samhälle.',
          'Revolutionen i Ryssland 1917 förde bolsjevikerna till makten. Den visade både vad en revolution kunde åstadkomma och hur den kunde leda till ett nytt förtryck.',
        ],
      },
      {
        heading: '5. Revolutionernas arv',
        paragraphs: [
          'Revolutionerna spred idéer som folkstyrelse, medborgerliga rättigheter och nationell tillhörighet. Dessa begrepp är i dag grundläggande i de flesta politiska system.',
          'De visade också på riskerna. När en revolution tar makten i anspråk åt folket kan den sluta med att en grupp talar i folkets namn och tystar alla andra.',
          'Revolutionerna påverkade varandra. Frankrike inspirerade Haiti, som 1804 blev världens första stat grundad av frigjorda slavar, och revolterna 1848 spreds över hela Europa.',
          'Att förstå revolutioner handlar därför om både idéerna och deras genomförande. Idéer får betydelse först när de omsätts i institutioner och maktförhållanden.',
        ],
      },
    ],
    model: {
      title: 'Modell: revolutionens faser',
      formula: 'missnöje + idéer + svag stat ⇒ revolution → ny ordning → nya motsättningar',
      symbols: [
        { symbol: 'folkets suveränitet', meaning: 'makten utgår från medborgarna, inte från monarken' },
        { symbol: 'socialism', meaning: 'idé om gemensamt ägande och minskad ojämlikhet' },
        { symbol: 'nationalism', meaning: 'föreställning om ett folk med rätt till egen stat' },
      ],
      note: 'Revolutioner slutar sällan med den ordning de började med. Maktförhållandena förändras, men nya motsättningar uppstår.',
    },
    process: {
      title: 'Analysera en revolution',
      steps: [
        { label: '1. Missnöjet', text: 'Vilka grupper var missnöjda, och varför just då?' },
        { label: '2. Idéerna', text: 'Vilka idéer och aktörer formulerade alternativet till den gamla ordningen?' },
        { label: '3. Statens svaghet', text: 'Kunde regimen använda våld eller reformer för att behålla makten?' },
        { label: '4. Förloppet', text: 'Vem tog makten, hur fördelades den och vilka uteslöts?' },
        { label: '5. Arvet', text: 'Vilka institutioner och idéer överlevde revolutionen?' },
      ],
      note: 'Förklaringen ligger i samspelet mellan missnöje, idéer och statens förmåga. Ingen av delarna räcker ensam.',
    },
    example: {
      title: 'Genomfört exempel: revolutionsåret 1848',
      steps: [
        { label: '1. Missnöjet', text: 'Hungersnöd, arbetslöshet och krav på rösträtt i flera europeiska stater.' },
        { label: '2. Idéerna', text: 'Liberala krav på författning och socialistiska krav på sociala reformer.' },
        { label: '3. Staten', text: 'Regimerna saknade inledningsvis kraft att slå ner protesterna, men arméerna höll sig lojala.' },
        { label: '4. Förloppet', text: 'Kravallerna spreds från Paris, men splittringen mellan liberaler och socialister försvagade rörelsen.' },
        { label: '5. Arvet', text: 'De flesta revolutionerna slogs ner, men kravet på författning och rösträtt blev kvar.' },
      ],
    },
    misconceptions: [
      { myth: 'Den franska revolutionen var en enhetlig rörelse med ett mål.', correction: 'Den genomgick flera faser med olika grupper vid makten, från liberala reformer till skräckvälde.' },
      { myth: 'Nationalism är alltid en positiv kraft för frihet.', correction: 'Den har både drivit självständighetskamp och använts för att utesluta och förtrycka minoriteter.' },
      { myth: 'Socialism är samma sak som kommunism.', correction: 'Socialdemokrati arbetar reformistiskt genom val och fackföreningar, medan kommunismen historiskt valt revolution och partidiktatur.' },
      { myth: 'Idéer ensamma orsakar revolutioner.', correction: 'Idéer kräver ett missnöje, organisering och en stat som inte klarar att möta kravet med reformer eller våld.' },
    ],
    exam: [
      'Kunna förklara den franska revolutionens viktigaste idéer och faser.',
      'Kunna redogöra för liberalismens grundprinciper.',
      'Kunna diskutera nationalismens inkluderande och uteslutande sidor.',
      'Kunna skilja på socialdemokrati och kommunism.',
      'Kunna förklara varför revolutioner ofta leder till nya motsättningar.',
      'Kunna analysera en revolution utifrån missnöje, idéer och statlig kapacitet.',
    ],
    inquiry: 'Välj en revolution och analysera vilka idéer som drev den och vilka som uteslöts från den nya ordningen.',
    assessment:
      'Du visar att du kan området när du kan förklara revolutionen som samspel mellan idéer, missnöje och makt och diskutera ideologiernas arv utan att förenkla dem.',
  },

  'imperialismens-arv': {
    title: 'Imperialismens arv och globala perspektiv',
    summary:
      'Kapitlet behandlar kolonialismens strukturer, rasismens roll som legitimering, avkoloniseringens följder och de globala ojämlikhetsmönster som lever kvar i dag.',
    concepts: ['kolonialism', 'rasism', 'avkolonisering', 'ojämlikhet', 'postkolonialt perspektiv'],
    intro: [
      'Kolonialismen varade i århundraden och formade både de koloniserade samhällena och länderna i Europa. Att förstå världen i dag kräver kunskap om vad kolonialismen lämnade efter sig.',
      'Kapitlet undersöker hur kolonial makt organiserades, hur den legitimerades och vilka spår den satt i ekonomi, gränser och kunskap.',
    ],
    parts: [
      {
        heading: '1. Kolonialismens strukturer',
        paragraphs: [
          'Kolonialism innebär att en stat erövrar och styr ett annat område, ofta med syfte att utvinna resurser och skapa marknader. Den skiljer sig från imperialism genom att bygga på direkt territoriell kontroll.',
          'Kolonialmakterna byggde infrastruktur för export, inte för lokal utveckling. Järnvägar drogs från gruvor till hamnar, och ekonomin inriktades på ett fåtal råvaror.',
          'Administrationen byggde på att en liten europeisk elit styrde med hjälp av lokala mellanhänder. Det skapade hierarkier som blev kvar efter självständigheten.',
          'Gränser drogs efter europeiska förhandlingar utan hänsyn till folks, språk och handelsvägar. Konsekvenserna syns i många av dagens konflikter.',
        ],
      },
      {
        heading: '2. Rasism som legitimering',
        paragraphs: [
          'Kolonial erövring krävde en förklaring som gjorde den acceptabel i Europa. Rasideologier påstod att vissa folk var mindre utvecklade och därför hade behov av att styras.',
          'Pseudovetenskap användes för att ge dessa påståenden auktoritet. Skillnader i teknologi och makt omvandlades till påståenden om biologisk skillnad.',
          'Rasismen påverkade också vetenskapen. Insamlade föremål fördes till europeiska museer, och kunskap om kolonierna producerades nästan uteslutande av européer.',
          'I dag betraktas rasideologierna som vetenskapligt ogiltiga. Att de användes under lång tid förklarar varför deras strukturer lever kvar i fördomar och institutioner.',
        ],
      },
      {
        heading: '3. Avkoloniseringens följder',
        paragraphs: [
          'När kolonierna blev självständiga tog de över stater vars gränser, institutioner och ekonomier var byggda för koloniala syften.',
          'Många nya stater ärvde en ekonomi beroende av råvaruexport. När världsmarknadspriserna föll drabbades hela samhället, och skulder till internationella långivare begränsade handlingsutrymmet.',
          'Kalla kriget gjorde de nya staterna till spelplan för stormakterna. Stöd till regimer gavs utifrån strategiska intressen snarare än demokrati.',
          'Kongos självständighet 1960 och mordet på Lumumba 1961 är ett tydligt exempel på hur utländska intressen påverkade en ny stats väg.',
        ],
      },
      {
        heading: '4. Ojämlikhet i dag',
        paragraphs: [
          'Det postkoloniala perspektivet undersöker hur koloniala mönster lever kvar i handelsvillkor, kunskapsproduktion och språkliga hierarkier.',
          'Begreppet global orättvisa används om skillnader i rikedom och makt som inte kan förklaras av nuvarande politik enbart, utan av historiska strukturer.',
          'Debatten om restitution handlar om att föremål som förts bort under kolonialtiden ska återlämnas, samtidigt som museer värnar sina samlingar. Frågan rör både äganderätt och historiskt ansvar.',
          'Självständighet är inte samma sak som jämlikhet. Att granska arvet efter kolonialismen handlar därför om både det förflutna och om vilka regler som gäller i världen i dag.',
        ],
      },
    ],
    model: {
      title: 'Modell: kolonialt arv',
      formula: 'erövring + ekonomisk specialisering + hierarkier ⇒ strukturer som överlever självständigheten',
      symbols: [
        { symbol: 'kolonialism', meaning: 'direkt territoriell kontroll över ett annat område' },
        { symbol: 'postkolonialt', meaning: 'perspektiv på kolonialismens fortsatta betydelse' },
        { symbol: 'restitution', meaning: 'återlämnande av föremål som förts bort' },
      ],
      note: 'Formell självständighet ändrar inte de ekonomiska och institutionella strukturer som byggdes under kolonialtiden.',
    },
    process: {
      title: 'Analysera ett kolonialt arv',
      steps: [
        { label: '1. Beskriv styret', text: 'Hur styrdes området, av vilka och med vilka syften?' },
        { label: '2. Se på ekonomin', text: 'Vilka resurser utvanns, och vem gynnades av handeln?' },
        { label: '3. Granska gränser och institutioner', text: 'Vilka strukturer ärvdes vid självständigheten?' },
        { label: '4. Följ spåren i dag', text: 'Vilka mönster syns i handel, politik och kunskapsproduktion?' },
        { label: '5. Bedöm ansvaret', text: 'Vilka delar av arvet kan dagens aktörer påverka?' },
      ],
      note: 'Att peka på historiska strukturer är inte att förneka lokalt ansvar. Båda kan samexistera i en förklaring.',
    },
    example: {
      title: 'Genomfört exempel: bomull och textilindustri',
      steps: [
        { label: '1. Styret', text: 'Brittiska kolonier i Indien och Egypten styrdes med syfte att säkra råvaror till brittisk industri.' },
        { label: '2. Ekonomin', text: 'Bomullsodling prioriterades framför livsmedel, vilket gjorde områdena känsliga för missväxt.' },
        { label: '3. Institutionerna', text: 'Järnvägar byggdes för export, och lokal förädling motarbetades genom tullar.' },
        { label: '4. Spåren i dag', text: 'Flera länder exporterar fortfarande råvaror medan förädlingen sker någon annanstans.' },
        { label: '5. Ansvaret', text: 'Handelsregler och investeringar i förädling är något dagens aktörer kan påverka.' },
      ],
    },
    misconceptions: [
      { myth: 'Kolonialismen var bara en parentes som slutade 1960.', correction: 'De strukturer som byggdes under kolonialtiden påverkar ekonomi, gränser och institutioner än i dag.' },
      { myth: 'Rasismen var en åsikt utan betydelse för politiken.', correction: 'Rasideologier användes som legitimering för erövring, tvångsarbete och förtryck och påverkade lagstiftning och vetenskap.' },
      { myth: 'Nya stater blev fattiga enbart på grund av egna beslut.', correction: 'Ärvda ekonomiska strukturer, skulder och handelsvillkor begränsade handlingsutrymmet kraftigt.' },
      { myth: 'Att tala om kolonialt arv är att ursäkta diktaturer.', correction: 'Historiskt arv och lokalt ansvar är två olika frågor. En analys kan redovisa båda.' },
    ],
    exam: [
      'Kunna skilja på kolonialism och imperialism.',
      'Kunna förklara hur koloniala ekonomier byggdes för export.',
      'Kunna redogöra för hur rasideologier legitimerade kolonialstyre.',
      'Kunna beskriva vad nya stater ärvde vid självständigheten.',
      'Kunna förklara vad ett postkolonialt perspektiv innebär.',
      'Kunna diskutera restitution av föremål från kolonialtiden.',
    ],
    inquiry: 'Välj ett land med kolonial historia och undersök hur kolonialtiden påverkar landets ekonomi eller politik i dag.',
    assessment:
      'Du visar att du kan området när du kan visa hur koloniala strukturer uppstod, hur de legitimerades och hur de lever kvar utan att förneka lokalt ansvar.',
  },

  'diktatur-och-manskliga-rattigheter': {
    title: 'Diktatur och mänskliga rättigheter',
    summary:
      'Kapitlet behandlar diktaturens mekanismer, folkmord och brott mot mänskligheten, mänskliga rättigheters framväxt och demokratins tillbakagång i vår tid.',
    concepts: ['diktatur', 'folkmord', 'brott mot mänskligheten', 'mänskliga rättigheter', 'autokratisering'],
    intro: [
      '1900-talet rymmer både demokratins genombrott och dess sammanbrott. Diktaturer har uppstått i länder med stark ekonomi och hög utbildning, inte bara i svaga stater.',
      'Kapitlet undersöker hur diktaturer fungerar, hur folkmord kunnat genomföras och vilka skydd människor i dag har genom internationell rätt.',
    ],
    parts: [
      {
        heading: '1. Diktaturens mekanismer',
        paragraphs: [
          'En diktatur kännetecknas av att makten inte kan avsättas genom fria val, att opposition förbjuds eller hindras och att rättsstaten ersätts av godtycke.',
          'Diktaturer byggs ofta stegvis. Först begränsas medier och organisationer, sedan ändras vallagar och domstolar, och till sist är det svårt att återställa demokratin med fredliga medel.',
          'Stöd från befolkningen kan vara verkligt eller framtvingat. Regimer använder propaganda, övervakning och belöningar för att skapa lojalitet i breda grupper.',
          'Begreppet auktoritärt styre rymmer variationer: enpartistater, militärregimer, teokratier och personliga diktaturer fungerar olika men delar frånvaron av maktdelning.',
        ],
      },
      {
        heading: '2. Folkmord och brott mot mänskligheten',
        paragraphs: [
          'Folkmord definieras i FN:s konvention från 1948 som handlingar med avsikt att förinta en nationell, etnisk, raslig eller religiös grupp helt eller delvis.',
          '1900-talet rymmer flera folkmord: det armeniska folkmordet 1915, Förintelsen, folkmordet i Rwanda 1994 och massakern i Srebrenica 1995, där omkring 8 000 män och pojkar dödades.',
          'Brott mot mänskligheten är systematiska angrepp mot civilbefolkning, som mord, tortyr och förföljelse. Det skiljer sig från krigsförbrytelser genom att inte kräva en väpnad konflikt.',
          'Folkmord kräver ofta förberedelse: identifiering av offer, propaganda som avhumaniserar dem och en statlig apparat som genomför morden. Det är därför tidiga varningstecken är avgörande.',
        ],
      },
      {
        heading: '3. Mänskliga rättigheter',
        paragraphs: [
          'FN:s allmänna förklaring om de mänskliga rättigheterna antogs 1948 efter krigets erfarenheter. Den slår fast att alla människor har lika värde oavsett bakgrund.',
          'Förklaringen är inte i sig juridiskt bindande, men den har blivit grund för bindande konventioner om medborgerliga, politiska, ekonomiska, sociala och kulturella rättigheter.',
          'Europakonventionen från 1950 ger enskilda möjlighet att klaga till Europadomstolen. Sverige är bundet av domstolens avgöranden, vilket påverkat svensk lagstiftning.',
          'Internationella brottmålsdomstolen inrättades 2002 för att pröva folkmord, brott mot mänskligheten och krigsförbrytelser. Flera stora stater står utanför domstolen, vilket begränsar dess räckvidd.',
        ],
      },
      {
        heading: '4. Demokratins tillbakagång',
        paragraphs: [
          'Autokratisering beskriver en gradvis försvagning av demokratin: domstolar underordnas, medier kontrolleras och val blir orättvisa men behålls som kuliss.',
          'Begreppet illiberal demokrati används om stater där val hålls men rättsstat och minoriteters rättigheter inskränks. Formen finns kvar, innehållet urholkas.',
          'Orsakerna är omdebatterade. Ekonomiska kriser, ojämlikhet, polarisering och sociala mediers logik nämns ofta, men ingen enskild faktor förklarar utvecklingen.',
          'Demokratin försvaras av institutioner men också av medborgare. Historiskt har demokratier fallit när få försvarade dem, inte bara när makten koncentrerades.',
        ],
      },
    ],
    model: {
      title: 'Modell: demokratins urholkning',
      formula: 'val utan rättsstat + kontrollerade medier + försvagad opposition ⇒ illiberal demokrati',
      symbols: [
        { symbol: 'autokratisering', meaning: 'gradvis försvagning av demokratiska institutioner' },
        { symbol: 'brott mot mänskligheten', meaning: 'systematiskt angrepp mot civilbefolkning' },
        { symbol: 'rättsstat', meaning: 'att även makten är bunden av lag' },
      ],
      note: 'Demokrati är inte bara val. Utan rättsstat, fria medier och oppositionsutrymme betyder valen lite.',
    },
    process: {
      title: 'Bedöm ett samhälles demokratiska läge',
      steps: [
        { label: '1. Valen', text: 'Är de fria, rättvisa och möjliga att förlora för den sittande makten?' },
        { label: '2. Rättsstaten', text: 'Är domstolar och myndigheter oberoende av regeringen?' },
        { label: '3. Yttrandefriheten', text: 'Finns fria medier och utrymme för opposition och organisationer?' },
        { label: '4. Minoriteterna', text: 'Skyddas minoriteters rättigheter mot majoritetsbeslut?' },
        { label: '5. Bedömningen', text: 'Vilka delar stärks och vilka försvagas över tid?' },
      ],
      note: 'Bedömningen ska gälla förändring över tid, inte en enskild händelse. Urholkning sker gradvis.',
    },
    example: {
      title: 'Genomfört exempel: ett lands väg mot illiberal demokrati',
      steps: [
        { label: '1. Valen', text: 'Val hålls regelbundet och regeringen har förlorat val, men vallagarna ändras av den sittande makten.' },
        { label: '2. Rättsstaten', text: 'Domare utses av regeringen, och domstolars budget kontrolleras av ministeriet.' },
        { label: '3. Yttrandefriheten', text: 'Statsmedia kontrolleras och oberoende journalister anklagas för brott mot statens säkerhet.' },
        { label: '4. Minoriteterna', text: 'Lagstiftning riktas mot en utsatt grupp, och domstolar underlåter att pröva den.' },
        { label: '5. Bedömningen', text: 'Valen finns kvar men demokratins innehåll har urholkats på fyra punkter. Landet är inte längre en liberal demokrati.' },
      ],
    },
    misconceptions: [
      { myth: 'Diktaturer uppstår bara genom statskupper.', correction: 'De kan också byggas gradvis av valda ledare som successivt inskränker rättigheter och institutioner.' },
      { myth: 'Folkmord sker bara i fattiga länder.', correction: 'Förintelsen genomfördes i ett av världens mest utvecklade länder. Ekonomi förklarar inte folkmord ensam.' },
      { myth: 'Mänskliga rättigheter gäller bara om staten frivilligt följer dem.', correction: 'Många rättigheter är bindande genom konventioner, och enskilda kan klaga hos internationella domstolar.' },
      { myth: 'Demokratin kan inte falla i ett land med hög levnadsstandard.', correction: 'Ekonomisk utveckling skyddar men garanterar inte. Institutioner och politiskt ansvar måste upprätthållas.' },
    ],
    exam: [
      'Kunna redogöra för hur diktaturer byggs stegvis.',
      'Kunna förklara skillnaden mellan folkmord och brott mot mänskligheten.',
      'Kunna ge exempel på folkmord under 1900-talet och deras förlopp.',
      'Kunna beskriva FN:s allmänna förklaring och dess rättsliga status.',
      'Kunna förklara vad illiberal demokrati innebär.',
      'Kunna bedöma ett samhälles demokratiska läge utifrån flera kriterier.',
    ],
    inquiry: 'Välj ett land och bedöm dess demokratiska läge över tid utifrån val, rättsstat, yttrandefrihet och minoritetsskydd.',
    assessment:
      'Du visar att du kan området när du kan analysera hur demokrati urholkas och hur internationella skydd mot folkmord och förtryck fungerar och begränsas.',
  },

  'globalisering-och-framtidsfragor': {
    title: 'Globalisering och framtidsfrågor',
    summary:
      'Kapitlet behandlar globaliseringens faser, migration och identitet i historiskt perspektiv, klimat och resurser som historiska frågor samt historien som redskap för framtiden.',
    concepts: ['globalisering', 'migration', 'antropocen', 'scenario', 'långa linjer'],
    intro: [
      'Globalisering är inte ny. Handelsvägar, religioner och imperier har bundit samman världen i århundraden, men takten och omfattningen har förändrats dramatiskt.',
      'Kapitlet sätter vår tids stora frågor i ett historiskt sammanhang och undersöker hur kunskap om det förflutna kan användas för att tänka om framtiden.',
    ],
    parts: [
      {
        heading: '1. Globaliseringens faser',
        paragraphs: [
          'En första globalisering växte fram genom handeln längs Sidenvägen och genom medelhavshandeln. Varor, idéer och sjukdomar rörde sig mellan kontinenter långt före modern tid.',
          'Den andra fasen inleddes med europeisk expansion efter 1500. Kolonial handel och slavhandeln band samman Europa, Afrika och Amerika i ett system som berikade Europa på andras bekostnad.',
          'Industrialiseringen och ångfartyget skapade en tredje fas under 1800-talet, med massmigration, telegrafi och världsomspännande råvaruhandel.',
          'Efter 1945 och särskilt efter 1990 tog globaliseringen ny fart genom handelsavtal, containertrafik och internet. Produktionen delades upp i globala värdekedjor.',
        ],
      },
      {
        heading: '2. Migration och identitet',
        paragraphs: [
          'Migration har varit regel snarare än undantag i människans historia. Folk har flyttat för att odla, handla, fly undan krig och söka arbete.',
          'Migranter har alltid tagit med sig språk, religion och vanor, och mottagande samhällen har förändrats i mötet. Det gäller romerska riket, hansan och industrialiseringens Europa.',
          'Identiteter förändras över generationer. Den andra generationen förhandlar ofta mellan familjens traditioner och samhällets normer, vilket skapar nya kulturella former.',
          'Debatten om integration handlar i grund om vilka krav ett samhälle ställer på nya medlemmar och vilka rättigheter som följer med medborgarskapet. Svaren har varierat historiskt.',
        ],
      },
      {
        heading: '3. Klimat och resurser i historien',
        paragraphs: [
          'Klimatet har alltid påverkat samhällen. Missväxt, vulkanutbrott och kalla perioder har utlöst hungersnöd, migration och politisk oro.',
          'Begreppet antropocen beskriver en geologisk epok där människan är den dominerande kraften i miljön. Det är omdebatterat som geologisk term men användbart för att beskriva mänsklig påverkan.',
          'Industrialiseringen byggde på fossil energi och skapade en tillväxt som saknar motstycke, men också utsläpp som påverkar klimatet under århundraden framåt.',
          'Historiskt perspektiv visar att samhällen som utarmat sina resurser har kollapsat, men också att teknik och institutioner kan möta kriser. Utfallet är inte förutbestämt.',
        ],
      },
      {
        heading: '4. Historien och framtiden',
        paragraphs: [
          'Långa linjer innebär att man följer en utveckling över lång tid för att förstå nuläget. Befolkning, energi och ojämlikhet förändras långsamt och kan bara förstås i ett tidsperspektiv.',
          'Scenarier är inte prognoser. De beskriver möjliga framtider utifrån olika antaganden och används för att pröva vilka beslut som är robusta oavsett utfall.',
          'Historia ger inga svar på vad som bör göras, men den visar vilka åtgärder som prövats tidigare och vad de ledde till. Det är ett argument mot både naiv optimism och determinism.',
          'Den som använder historia för att förutse framtiden måste vara försiktig. Det förflutna visar möjligheter och risker men garanterar ingenting om det som kommer.',
        ],
      },
    ],
    model: {
      title: 'Modell: långa linjer',
      formula: 'lång tidsperiod + jämförbara data + redovisade antaganden ⇒ historisk trend',
      symbols: [
        { symbol: 'antropocen', meaning: 'epok där människan är den dominerande miljökraften' },
        { symbol: 'scenario', meaning: 'möjlig framtid utifrån angivna antaganden' },
        { symbol: 'långa linjer', meaning: 'utveckling som följs över lång tid' },
      ],
      note: 'En trend är inte en förutsägelse. Den visar riktningen hittills, inte vad som måste hända.',
    },
    process: {
      title: 'Använd historia för att analysera en framtidsfråga',
      steps: [
        { label: '1. Bestäm frågan', text: 'Vilken nutida utmaning ska belysas, och vilken tidsperiod är relevant?' },
        { label: '2. Följ linjen bakåt', text: 'Hur har utvecklingen sett ut under lång tid, och vilka brott i trenden finns?' },
        { label: '3. Hitta jämförelser', text: 'Finns tidigare situationer med liknande förutsättningar?' },
        { label: '4. Pröva scenarier', text: 'Vilka utfall är möjliga, och vilka antaganden bygger de på?' },
        { label: '5. Bedöm', text: 'Vilka åtgärder är rimliga oavsett vilket scenario som inträffar?' },
      ],
      note: 'Historiska jämförelser ska ange både likheter och skillnader. Skillnaderna är ofta viktigare än likheterna.',
    },
    example: {
      title: 'Genomfört exempel: energianvändning över tvåhundra år',
      steps: [
        { label: '1. Frågan', text: 'Kan världen fortsätta öka energianvändningen utan att klimatmålen nås?' },
        { label: '2. Linjen bakåt', text: 'Energianvändningen per person har ökat kraftigt sedan 1800-talet, med undantag för kriser.' },
        { label: '3. Jämförelsen', text: 'Tidigare energiomställningar, från ved till kol, tog decennier och drevs av pris och teknik.' },
        { label: '4. Scenarierna', text: 'Ett scenario med fortsatt ökning och ett med effektivisering och förnybar energi ger helt olika utsläpp.' },
        { label: '5. Bedömningen', text: 'Åtgärder som fungerar i båda scenarierna är energieffektivisering och utbyggnad av förnybar el.' },
      ],
    },
    misconceptions: [
      { myth: 'Globalisering är ett modernt fenomen som började med internet.', correction: 'Världen har varit sammanbunden genom handel och migration i århundraden. Det nya är takten och omfattningen.' },
      { myth: 'Migration är ett undantag i historien.', correction: 'Flytt har varit vanligt i nästan alla samhällen. Det som varierar är orsaker, omfattning och regler.' },
      { myth: 'Historia kan förutsäga framtiden.', correction: 'Historia visar mönster och möjligheter men kan inte förutsäga utfall. Scenarier bygger på antaganden, inte på lagbundenhet.' },
      { myth: 'Klimatet har alltid förändrats, så människan kan inte påverka det.', correction: 'Klimatet har förändrats naturligt, men den nuvarande uppvärmningen sammanfaller med och förklaras av mänskliga utsläpp.' },
    ],
    exam: [
      'Kunna beskriva globaliseringens olika faser.',
      'Kunna förklara hur migration format samhällen historiskt.',
      'Kunna redogöra för vad antropocen innebär.',
      'Kunna följa en lång historisk linje med jämförbara data.',
      'Kunna skilja på scenario och prognos.',
      'Kunna diskutera vilken nytta historisk kunskap har för framtidsfrågor.',
    ],
    inquiry: 'Välj en framtidsfråga och undersök hur den kan belysas med en historisk lång linje och två scenarier.',
    assessment:
      'Du visar att du kan området när du kan använda historiska långa linjer och jämförelser för att belysa en framtidsfråga utan att göra historien till en förutsägelse.',
  },
};

export const historia2bChapters = Object.entries(historia2b).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
