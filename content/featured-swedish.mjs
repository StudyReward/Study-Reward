import { buildIllustration } from './theory/illustrations.mjs';

// En färdig, lärarledd lektion i litteraturanalys för svenska årskurs 9.
// Lektionen är avsiktligt skriven som undervisning, inte som en ordlista:
// eleven får en text, en metod, ett genomfört exempel och övningar att pröva.

const KEY = 'grund:g9:svenska:litteraturanalys';

const story = {
  title: 'Fönstret mot gården',
  paragraphs: [
    'Elin hade bott i mormors lägenhet i tre veckor. Kartongerna stod fortfarande kvar i hallen, och varje kväll låste hon dörren två gånger innan hon gick och lade sig. Mormor sa att huset var lugnt. Elin visste inte om hon tyckte om lugnet eller om hon bara hade slutat vänta på något annat.',
    'Från sitt fönster såg hon rakt in i en annan lägenhet. Där satt en pojke vid ett piano nästan varje kväll. Han spelade samma melodi om och om igen, men stannade alltid innan den var färdig. Elin lade handen på fönsterhandtaget. Hon rörde vid det, men öppnade inte.',
    'En kväll sprack melodin mitt i en takt. Pojken satt länge med händerna i knät. Elin tänkte att han kanske väntade på att någon skulle säga åt honom att fortsätta. Hon visste hur det kändes att vänta på en sådan röst. Rummet bakom henne var tyst, och mormors radio hade redan tystnat för natten.',
    'Hon öppnade fönstret. Kall höstluft kom in och fick gardinen att röra sig. Pojken tittade upp. Elin kände hur kinderna blev varma, men hon vände sig inte bort. Hon vinkade. Det var ett litet vinkande, knappt mer än en rörelse med handen.',
    'Pojken tvekade. Sedan spelade han om melodin från början. Den här gången tog han sig hela vägen till sista tonen. När han slutade satt Elin kvar i fönstret. Hon visste fortfarande inte vad hon skulle säga till honom. Men hon hade öppnat fönstret, och morgonen därpå ställde hon sin stol närmare det.',
    'Mormor frågade varför hon satt där och frös. Elin ryckte på axlarna. "Jag ville höra om han spelade färdigt", sa hon. Det var sant, men det var inte hela sanningen.',
  ],
};

const lesson = {
  source: 'Lgr22 · Svenska · Årskurs 9',
  title: 'Litteraturanalys: så läser du mellan raderna',
  band: 'hog',
  intro: 'Litteraturanalys är konsten att inte stanna vid vad som händer, utan att förklara hur texten får oss att förstå varför det händer. I den här lektionen läser du en kort novell och lär dig gå från ett första intryck till en tolkning som bygger på belägg i texten.',
  reading: story,
  sections: [
    {
      title: 'Introduktion',
      body: 'Att analysera en text betyder att undersöka hur den är byggd och vilka effekter den skapar. En sammanfattning säger vad som händer. En analys säger hur texten får oss att förstå en person, ett problem eller ett budskap, och vilka spår i texten som stöder den förståelsen. Analysen är alltså inte en gissning om författarens privata tankar. Den är en välgrundad tolkning av texten som andra kan pröva.',
      paragraphs: [
        'Att analysera en text betyder att undersöka hur den är byggd och vilka effekter den skapar. En sammanfattning säger vad som händer. En analys säger hur texten får oss att förstå en person, ett problem eller ett budskap, och vilka spår i texten som stöder den förståelsen. Analysen är alltså inte en gissning om författarens privata tankar. Den är en välgrundad tolkning av texten som andra kan pröva.',
        'I novellen "Fönstret mot gården" finns ingen stor katastrof. Det som förändras är en liten handling: Elin öppnar ett fönster och vinkar. Just därför är texten bra att analysera. Vi måste förklara varför en så liten handling kan betyda mycket, och hur språk, miljö och perspektiv hjälper oss att se det.',
        'Målet är inte att hitta en enda "rätt" symbol eller ett hemligt svar. Målet är att bygga en tolkning som är tydlig, rimlig och förankrad i texten. En bra analys kan också rymma en annan möjlig tolkning och förklara varför den egna tolkningen är starkare.',
      ],
    },
    {
      title: 'Grundläggande begrepp',
      body: 'De viktigaste begreppen hör ihop. Temat är textens återkommande fråga eller idé. Budskapet är det texten kan vilja säga om den frågan. Personerna, miljön, konflikten, berättarperspektivet och språket är verktyg som tillsammans formar hur vi uppfattar temat.',
      paragraphs: [
        'Tema är den återkommande idé eller fråga som texten undersöker, till exempel ensamhet, tillhörighet eller mod. Tema är inte samma sak som ämne. Ämnet kan vara "en flicka som flyttar". Temat är snarare "hur människor vågar närma sig varandra när de känner sig ensamma".',
        'Budskap är en möjlig slutsats som texten förmedlar om temat, till exempel att små handlingar kan bryta isolering. Ett budskap är oftast inte uttalat som en regel. Det växer fram genom personernas val, konflikten och hur texten slutar.',
        'Personerna är inte bara namn. Deras vilja, rädsla och förändring driver texten. Fråga: Vad vill personen? Vad hindrar henne? Vad väljer hon när det är svårt?',
        'Miljön är mer än en plats. Ett fönster, ett tyst rum eller en kall höstkväll kan skapa stämning och sätta gränser för vad personerna kan göra. Miljön kan också förändras när personen förändras.',
        'Konflikt är spänningen mellan krafter: en inre konflikt mellan vilja och rädsla, en konflikt mellan personer eller en konflikt mellan personen och omgivningen. Utan konflikt finns ingen anledning att läsa vidare.',
        'Berättarperspektiv är vem som berättar och vad läsaren får veta. I en jagberättelse säger berättaren "jag". I en tredjepersonberättelse kan berättaren stå utanför personen, eller följa en person och ge tillgång till hennes tankar. Perspektivet styr vad vi kan veta och vad vi måste gissa.',
        'Språk handlar om ordval, meningslängd, bildspråk, upprepningar och ton. Korta meningar kan skapa spänning eller tystnad. Ett återkommande ord kan binda ihop texten. Språket är inte dekoration; det är en del av hur betydelsen skapas.',
      ],
      bullets: [
        'Tema: den återkommande frågan eller idén.',
        'Budskap: en möjlig slutsats om temat.',
        'Person: vilja, rädsla och förändring.',
        'Miljö: platsens stämning och gränser.',
        'Konflikt: spänningen som driver texten.',
        'Perspektiv: vem som ser och vet vad.',
        'Språk: ord, rytm, bilder och upprepning.',
      ],
    },
    {
      title: 'Fördjupad teori',
      body: 'En analys blir stark när begreppen inte staplas på varandra utan kopplas samman. I den här novellen kan vi följa en kedja: miljön skapar avstånd, perspektivet gör att vi förstår Elins inre tvekan, konflikten syns i hennes hand på fönstret, och språket förstärker tystnaden. När hon öppnar fönstret förändras relationen mellan person, miljö och handling.',
      paragraphs: [
        'Börja med en iakttagelse, inte med en färdig slutsats. I texten upprepas fönstret, tystnaden och den ofullständiga melodin. Det är iakttagelser vi kan peka på. Nästa steg är en fråga: Varför återkommer de? Vad gör de med vår förståelse av Elin?',
        'Därefter behöver du belägg. Ett belägg är ett citat, en konkret detalj eller ett mönster i texten. "Elin lade handen på fönsterhandtaget" är ett belägg. "Hon var ensam" är en tolkning. Tolkningen måste kopplas till belägget, annars blir den bara ett påstående.',
        'En användbar analyskedja är: iakttagelse → fråga → belägg → tolkning → prövning. När du har en tolkning ska du fråga om den håller för andra delar av texten. Om Elin bara var rädd för att störa, varför ställer hon stolen närmare fönstret nästa morgon? Om hon bara ville ha sällskap, varför dröjer hon innan hon vinkar?',
        'Tema och budskap hänger ihop men är inte identiska. Temat kan vara "längtan efter kontakt". Budskapet kan vara "kontakt börjar ibland med en liten, konkret handling". Två läsare kan formulera budskapet lite olika och ändå ha starka belägg. Det viktiga är att slutsatsen är rimlig och att man visar hur man kom fram till den.',
        'Personerna påverkas av miljön, men de är inte hjälplösa. Elin väljer att öppna fönstret. Hennes val är litet i yttre mening men stort i relation till hennes tvekan. Därför är karaktärens handling ett viktigt belägg när vi diskuterar tema och budskap.',
        'Berättarperspektivet är tredjeperson och följer Elin. Vi får veta att hon tänker på pojkens väntan, men vi får inte veta säkert vad pojken tänker. Det skapar en närhet till Elin och en osäkerhet kring honom. Om texten i stället hade följt pojken skulle vår tolkning av hans tystnad förändras.',
        'Språket förstärker temat genom kontraster: kall luft och varma kinder, tystnad och musik, stängd och öppen. Upprepningen av "fönstret" gör det till en möjlig symbol, men en symbol är inte en fast kod. Fönstret kan betyda avstånd, längtan eller ett val. Det är användningen i texten som avgör vilken tolkning som är rimlig.',
        'En vanlig fälla är att tro att varje detalj måste betyda något djupt. En kopp kan vara en kopp. Välj de detaljer som återkommer, som förändras eller som får en tydlig funktion i berättelsen. Analys handlar om att välja och motivera, inte om att hitta flest symboler.',
      ],
    },
    {
      title: 'Samband',
      body: 'Litteraturanalys tränar samma tänkande som andra delar av svenska: du läser noggrant, skiljer på belägg och slutsats, bygger argument och anpassar språket efter mottagaren. Det hjälper dig också utanför skolan, när du tolkar nyheter, reklam, filmer eller andra människors berättelser.',
      paragraphs: [
        'När du skriver en analys använder du samma grund som i en argumenterande text: en tydlig tes, belägg och en slutsats. Skillnaden är att beläggen kommer från en litterär text och att du också analyserar hur texten är berättad.',
        'Litteraturanalys hänger ihop med källkritik. I båda fallen frågar du vem som berättar, vad som visas och vad som utelämnas. I en novell är berättaren en konstruktion, inte automatiskt författaren. I en nyhet är avsändaren en redaktion eller en person med ett syfte.',
        'Analysen hänger också ihop med ditt eget skrivande. När du ser hur en författare använder miljö, dialog och upprepning kan du använda samma grepp i egna berättelser. Du behöver inte kopiera stilen; du lär dig vilka val som skapar vilka effekter.',
        'I vardagen möter du samma frågor i filmer, låtar och sociala medier: Vems perspektiv får vi? Vilken känsla skapas? Vilket budskap förutsätts? Att kunna skilja på vad som sägs och hur det sägs är en allmän kompetens, inte bara en skoluppgift.',
      ],
    },
    {
      title: 'Tänka själv',
      body: 'En stark tolkning är inte den som låter mest avancerad, utan den som bäst förklarar texten med hjälp av belägg. Pröva därför din tolkning mot ett motexempel och fundera över vad som skulle förändras om en viktig detalj byttes ut.',
      paragraphs: [
        'Fråga först: Vilken tolkning är mest sannolik just nu? Sedan: Vilken annan tolkning är möjlig? Om du inte kan formulera något alternativ har du kanske inte prövat din första tanke tillräckligt.',
        'Pröva med kontrafaktiska frågor. Vad hade hänt om Elin inte öppnat fönstret? Om pojken hade slutat spela helt? Om mormor hade frågat mer? Sådana frågor visar vilka detaljer som faktiskt bär berättelsen.',
        'Skilj på textens nivåer. På den konkreta nivån står en flicka vid ett fönster. På den psykologiska nivån handlar det om att våga närma sig en annan människa. På den tematiska nivån handlar det om ensamhet och kontakt. En bra analys rör sig mellan nivåerna utan att hoppa över beläggen.',
        'Till sist: skriv inte "författaren menar" som om du hade tillgång till författarens privata avsikt. Skriv hellre "texten antyder", "det är rimligt att tolka" eller "detta kan förstås som". Det gör analysen mer precis och mindre påstående.',
      ],
      bullets: [
        'Vad är min tolkning?',
        'Vilket belägg har jag?',
        'Vilken annan tolkning är möjlig?',
        'Vad skulle ändra min slutsats?',
      ],
    },
    {
      title: 'Sammanfattning',
      body: 'Litteraturanalys börjar med noggrann läsning och slutar med en motiverad tolkning. Du undersöker tema, budskap, personer, miljö, konflikt, perspektiv och språk, men du gör det genom att koppla dem till varandra. Det viktigaste är inte att hitta en symbol utan att visa hur texten skapar betydelse och varför din tolkning är rimlig.',
      paragraphs: [
        'Kom ihåg kedjan: iakttagelse, fråga, belägg, tolkning och prövning. Den hindrar dig från att sammanfatta i stället för att analysera och från att påstå mer än texten stöder.',
        'I "Fönstret mot gården" är den lilla handlingen viktig. Elin går från att titta och tveka till att öppna fönstret och vinka. Novellen använder fönstret, tystnaden och musiken för att gestalta längtan efter kontakt. En rimlig tolkning är att texten undersöker hur svårt och samtidigt hur möjligt det kan vara att närma sig en annan människa.',
        'En bra analys är tydlig, prövbar och förankrad i texten. Den kan rymma osäkerhet, men den lämnar inte läsaren utan belägg.',
      ],
    },
  ],
  workedExample: {
    title: 'Genomfört exempel: från iakttagelse till tolkning',
    steps: [
      { label: '1. Iakttagelse', text: 'Fönstret återkommer flera gånger. Elin rör vid handtaget, öppnar fönstret och ställer sedan stolen närmare det.' },
      { label: '2. Fråga', text: 'Varför dröjer hon innan hon öppnar, och varför blir fönstret viktigare efter mötet?' },
      { label: '3. Belägg', text: 'Texten säger att hon lägger handen på handtaget men inte öppnar. Senare kommer kall luft in och gardinen rör sig. Till slut ställer hon stolen närmare fönstret.' },
      { label: '4. Tolkning', text: 'Fönstret fungerar som en gräns mellan Elins inre ensamhet och möjligheten till kontakt. Att öppna det är ett litet men konkret steg mot att närma sig en annan människa.' },
      { label: '5. Prövning', text: 'En annan tolkning är att hon bara är nyfiken på musiken. Men nyfikenhet förklarar inte varför hon tvekar, varför kinderna blir varma eller varför hon ställer stolen närmare fönstret nästa dag.' },
      { label: '6. Slutsats', text: 'Texten undersöker längtan efter kontakt. Budskapet är inte att ensamhet försvinner av en enda handling, utan att kontakt kan börja med något litet och konkret. Slutsatsen bygger på hur fönstret, tvekan och den avslutande förändringen hänger samman.' },
    ],
  },
  misconceptions: [
    { myth: 'Att analysera är att sammanfatta handlingen.', correction: 'En sammanfattning återger vad som händer. En analys förklarar hur texten skapar betydelse och vilka belägg som stöder tolkningen.' },
    { myth: 'Tema och budskap är samma sak.', correction: 'Temat är den återkommande frågan eller idén. Budskapet är en möjlig slutsats om temat.' },
    { myth: 'Ett citat räcker som bevis.', correction: 'Citatet måste kopplas till en tolkning och prövas mot resten av texten. Ett enskilt citat kan stödja flera olika tolkningar.' },
    { myth: 'Berättaren är författaren.', correction: 'Berättaren är den röst som berättar i texten. Den är en konstruktion och kan vara en helt annan än författaren.' },
    { myth: 'En symbol har alltid en fast betydelse.', correction: 'En symbol får sin betydelse av hur den används i texten. Fönstret kan handla om avstånd, längtan eller ett val; analysen måste visa vilket.' },
    { myth: 'Alla tolkningar är lika bra.', correction: 'Tolkningar måste vara rimliga och stödjas av texten. En tolkning som motsägs av flera viktiga detaljer är svagare än en som förklarar helheten.' },
  ],
  independentQuestions: [
    'Vad skulle hända med berättelsen om den berättades av pojken i stället? Vilken information skulle vi förlora?',
    'Är slutet hoppfullt, sorgligt eller både och? Vilka ord och handlingar stöder din tolkning?',
    'Varför får vi inte veta pojkens namn? Vilken effekt får det för läsaren?',
    'Om mormor hade frågat mer, hade det förändrat Elins utveckling? Motivera med texten.',
    'Vilken detalj tycker du är viktigast för temat? Vad skulle hända om den togs bort?',
    'Formulera ett annat budskap än det i exemplet. Vilka belägg talar för det, och vilka talar emot?',
  ],
  steps: [
    'Läs hela texten en gång utan att stanna. Skriv en kort sammanfattning med egna ord.',
    'Läs igen och markera upprepningar, kontraster, viktiga handlingar och förändringar.',
    'Ställ en fråga om det du markerade: Varför återkommer det? Vad gör det med personen eller stämningen?',
    'Välj belägg och formulera en tolkning. Pröva den mot ett annat ställe i texten och mot en alternativ tolkning.',
    'Skriv analysen med tydlig tes, belägg och slutsats. Skilj på vad texten säger och vad du tolkar.',
  ],
  example: 'När du läser en novell kan du använda samma metod som i exemplet: stanna vid en detalj som återkommer, fråga vad den gör och leta efter flera belägg innan du drar en slutsats.',
  summary: 'Litteraturanalys är inte att gissa vad författaren tänkte. Det är att läsa noggrant, upptäcka mönster och förklara hur textens personer, miljö, konflikt, perspektiv och språk skapar en rimlig tolkning. En stark analys är tydlig, prövbar och bygger på belägg.',
  concepts: ['tema', 'budskap', 'person', 'miljö', 'konflikt', 'berättarperspektiv', 'språk', 'belägg', 'tolkning'],
  conceptExplanations: [
    'Temat är den återkommande fråga eller idé som texten undersöker.',
    'Budskapet är en möjlig slutsats som texten förmedlar om sitt tema.',
    'Personen är den figur vars vilja, rädsla och val driver berättelsen framåt.',
    'Miljön är platsen och stämningen som sätter ramar för vad personerna kan göra.',
    'Konflikten är spänningen mellan krafter som gör att läsaren vill veta hur det går.',
    'Berättarperspektivet avgör vem som berättar och vad läsaren får veta.',
    'Språket är ordval, meningsbyggnad, bildspråk och rytm som tillsammans skapar betydelse.',
    'Ett belägg är ett citat eller en konkret detalj i texten som stöder en tolkning.',
    'En tolkning är en välgrundad förklaring av texten som andra kan pröva mot beläggen.',
  ],
};

const exercise = (id, prompt, options, correctIndex, explanation, difficulty, type) => ({ id, prompt, options, correctIndex, explanation, difficulty, type });

const exercises = [
  exercise('ex1', 'Vilket av följande är ett tema i novellen?', [
    'En flicka flyttar till sin mormor.',
    'Längtan efter kontakt och modet att närma sig en annan människa.',
    'Att pojken spelar piano på kvällarna.',
    'Att fönstret står öppet mot gården.',
  ], 1, 'Temat är den återkommande frågan eller idén, inte en enskild händelse. Flytten, pianot och fönstret är konkreta inslag som hjälper texten att undersöka temat.', 'grund', 'tema'),
  exercise('ex2', 'Vad är skillnaden mellan tema och budskap?', [
    'Tema är textens miljö, budskap är textens personer.',
    'Tema är den återkommande frågan; budskap är en möjlig slutsats om den frågan.',
    'Tema är alltid uttalat, budskap är alltid dolt.',
    'Tema och budskap betyder exakt samma sak.',
  ], 1, 'Temat är den idé texten undersöker. Budskapet är vad texten kan säga om den idén, ofta genom handlingen och slutet.', 'grund', 'begrepp'),
  exercise('ex3', 'Vilken iakttagelse stöder bäst tolkningen att Elin tvekar inför kontakt?', [
    'Hon har kartonger kvar i hallen.',
    'Hon lägger handen på fönsterhandtaget men öppnar inte.',
    'Mormor säger att huset är lugnt.',
    'Pojken spelar samma melodi flera gånger.',
  ], 1, 'Handlingen visar tvekan konkret: hon är på väg att öppna men gör det inte. Kartongerna och mormors replik är relevanta, men de visar inte tvekan inför kontakt på samma direkta sätt.', 'medel', 'belägg'),
  exercise('ex4', 'Vilken tolkning av fönstret är starkast?', [
    'Fönstret betyder alltid hopp i alla texter.',
    'Fönstret är en gräns som Elin kan välja att öppna, och det förändras när hon vågar.',
    'Fönstret är bara en detalj utan betydelse.',
    'Fönstret bevisar att Elin och pojken är syskon.',
  ], 1, 'Fönstret får betydelse genom hur det används: stängt, vidrört, öppnat och till slut en plats där Elin sitter närmare. Det är en möjlig symbol, inte en fast kod.', 'medel', 'symbolik'),
  exercise('ex5', 'Vad innebär det att berättaren följer Elin i tredjeperson?', [
    'Läsaren får veta allt om alla personer.',
    'Läsaren får del av Elins tankar men inte säkert pojkens.',
    'Elin är författaren till texten.',
    'Texten saknar berättare.',
  ], 1, 'Berättaren står utanför Elin men följer henne och ger tillgång till hennes tankar. Pojkens inre är däremot delvis stängt för läsaren.', 'medel', 'perspektiv'),
  exercise('ex6', 'Vilket påstående är en analys och inte bara en sammanfattning?', [
    'Elin flyttar till sin mormor och tittar ut genom fönstret.',
    'Pojken spelar piano och Elin vinkar till honom.',
    'Novellen använder upprepningen av fönstret för att gestalta Elins rörelse från isolering mot kontakt.',
    'Texten handlar om en flicka, en pojke och ett piano.',
  ], 2, 'Det tredje påståendet förklarar hur ett språkligt mönster skapar betydelse. De andra återger huvudsakligen handlingen.', 'fordjupning', 'analys'),
];

const quiz = [
  ['Vad är en litterär analys?', ['En återgivning av handlingen i rätt ordning', 'En välgrundad tolkning av hur texten skapar betydelse', 'En gissning om författarens privatliv', 'En lista över alla personer i texten'], 1, 'Analysen undersöker hur texten är byggd och varför en tolkning är rimlig. Den bygger på belägg, inte på gissningar.', 'grund'],
  ['Vad är ett tema?', ['Den plats där berättelsen utspelar sig', 'En återkommande fråga eller idé i texten', 'En person som förändras', 'Textens första mening'], 1, 'Temat är den idé eller fråga som texten undersöker, till exempel ensamhet eller tillhörighet.', 'grund'],
  ['Vad är ett budskap?', ['En möjlig slutsats som texten förmedlar om temat', 'En sammanfattning av alla händelser', 'Författarens namn', 'Ett citat utan tolkning'], 0, 'Budskapet är en möjlig slutsats om temat. Det kan vara implicit och måste stödjas av texten.', 'grund'],
  ['Vad gör en person intressant att analysera?', ['Att personen har ett namn', 'Att personen har en vilja, ett hinder och ett val', 'Att personen pratar mycket', 'Att personen är huvudperson'], 1, 'Personens vilja, hinder och val driver berättelsen och gör det möjligt att analysera utveckling och konflikt.', 'grund'],
  ['Vad menas med miljö i en berättelse?', ['Bara landet där texten skrevs', 'Platsen och den stämning som omgivningen skapar', 'Antalet personer i texten', 'Textens titel'], 1, 'Miljön är mer än en geografisk plats. Den skapar stämning och påverkar vad personerna kan göra.', 'grund'],
  ['Vad är en inre konflikt?', ['En strid mellan två länder', 'En spänning inom en person, till exempel mellan vilja och rädsla', 'Ett samtal mellan två personer', 'Ett oväder i berättelsen'], 1, 'En inre konflikt utspelar sig inom personen. Elins tvekan inför att öppna fönstret är ett exempel.', 'medel'],
  ['Vad betyder berättarperspektiv?', ['Vem som har skrivit texten', 'Vem som berättar och vad läsaren får veta', 'Vilken genre texten tillhör', 'Hur många sidor texten har'], 1, 'Perspektivet avgör vem som ser och vet vad. Det påverkar vilken information läsaren får och vilka känslor som skapas.', 'medel'],
  ['Vad kännetecknar en tredjepersonberättare som följer Elin?', ['Berättaren säger "jag" och är Elin', 'Berättaren står utanför men får del av Elins tankar', 'Berättaren vet allt om alla personer', 'Berättaren är en persons namn i texten'], 1, 'Berättaren är utanför Elin men följer henne och ger tillgång till hennes tankar. Andra personers inre är inte helt tillgängligt.', 'medel'],
  ['Varför är språket viktigt i en analys?', ['Bara för att texten ska bli längre', 'Därför att ordval, rytm och upprepningar skapar betydelse och stämning', 'Därför att alla texter använder samma stil', 'Därför att språket avgör hur många personer som finns'], 1, 'Språkliga val påverkar läsarens upplevelse. Korta meningar, kontraster och upprepningar är exempel på hur betydelse skapas.', 'medel'],
  ['Vad är ett belägg i en litterär analys?', ['En personlig känsla utan koppling till texten', 'En konkret detalj, ett citat eller ett mönster i texten', 'En sammanfattning av hela boken', 'En åsikt om författaren'], 1, 'Belägget är det i texten som stöder tolkningen. Det kan vara ett citat, en handling eller ett återkommande mönster.', 'grund'],
  ['Vilken ordning är en användbar analyskedja?', ['Slutsats → gissning → citat → sammanfattning', 'Iakttagelse → fråga → belägg → tolkning → prövning', 'Sammanfattning → betyg → slutsats → citat', 'Författarens liv → titel → genre → slutsats'], 1, 'Kedjan hjälper dig att gå från något du ser i texten till en tolkning som du kan pröva mot fler belägg.', 'medel'],
  ['Vad är skillnaden mellan en sammanfattning och en analys?', ['Sammanfattningen är alltid bättre', 'Sammanfattningen återger vad som händer; analysen förklarar hur och varför texten skapar betydelse', 'Analysen behöver inga belägg', 'Det finns ingen skillnad'], 1, 'Sammanfattningen ger en översikt. Analysen undersöker mönster, funktion och tolkning med stöd i texten.', 'grund'],
  ['Vad betyder det att en tolkning är prövbar?', ['Att den är omöjlig att motbevisa', 'Att den kan jämföras med belägg och andra möjliga tolkningar', 'Att den är skriven med svåra ord', 'Att den bygger på författarens ålder'], 1, 'En prövbar tolkning kan ställas mot texten. Man kan fråga vilka belägg som stöder den och vilka som talar emot.', 'medel'],
  ['Vilken detalj i novellen upprepas och blir viktig för tolkningen?', ['Kartongerna i hallen', 'Fönstret', 'Mormors radio', 'Höstlöven på gården'], 1, 'Fönstret återkommer när Elin tvekar, öppnar och till slut sitter närmare. Upprepningen hjälper läsaren att se en förändring.', 'grund'],
  ['Vad gör Elin när hon ser pojken vid pianot?', ['Hon ringer honom', 'Hon stänger fönstret', 'Hon tvekar, öppnar fönstret och vinkar', 'Hon går ut i gården'], 2, 'Hon rör först vid handtaget utan att öppna. Senare öppnar hon fönstret och vinkar, vilket är den lilla vändpunkten.', 'grund'],
  ['Varför stannar pojken mitt i melodin?', ['Han har glömt noterna', 'Texten ger inget säkert svar, vilket skapar osäkerhet och tolkningsutrymme', 'Han vill retas med Elin', 'Han har slutat spela för alltid'], 1, 'Texten säger att han satt med händerna i knät men inte varför. Det är ett exempel på hur en text kan lämna information öppen.', 'medel'],
  ['Vad kan läsaren inte veta säkert på grund av perspektivet?', ['Att Elin bor hos mormor', 'Att pojken spelar piano', 'Vad pojken egentligen tänker', 'Att det är höst'], 2, 'Berättaren följer Elin och ger inte direkt tillgång till pojkens tankar. Hans motiv måste läsaren sluta sig till eller lämna öppna.', 'medel'],
  ['Vilken tolkning av slutet är rimligast?', ['Allt är löst och Elin är aldrig ensam igen', 'Elin har tagit ett första steg mot kontakt, men allt är inte löst', 'Elin ångrar att hon öppnade fönstret', 'Pojken flyttar från gården'], 1, 'Slutet är inte en fullständig lösning. Elin har ändrat sitt beteende och vågat något, men hon vet fortfarande inte vad hon ska säga.', 'fordjupning'],
  ['Varför är det viktigt att skilja på berättare och författare?', ['För att författaren alltid är en person i texten', 'För att berättaren är en röst som skapats i texten och inte automatiskt författaren', 'För att berättaren alltid ljuger', 'För att författaren inte har någon betydelse'], 1, 'Berättaren är en konstruktion. Att blanda ihop berättaren med författaren kan leda till att man tillskriver författaren åsikter som texten inte uttrycker.', 'medel'],
  ['Varför ska man inte säga "författaren menar" utan belägg?', ['För att författare aldrig har avsikter', 'För att man då påstår något om en persons privata avsikt i stället för att tolka texten', 'För att det alltid är fel att skriva om författare', 'För att läraren inte gillar uttrycket'], 1, 'En analys kan bara bygga på texten. Formuleringar som "texten antyder" gör det tydligare att det är en tolkning.', 'fordjupning'],
  ['Vad är en rimlig invändning mot tolkningen att fönstret bara betyder hopp?', ['Fönstret nämns aldrig', 'Elin tvekar och stänger först inte, vilket visar att fönstret också rymmer rädsla och avstånd', 'Pojken spelar piano', 'Mormor har en radio'], 1, 'Tolkningen måste rymma hela texten. Fönstret är förknippat med både tvekan och ett steg mot kontakt, inte bara entydigt hopp.', 'fordjupning'],
  ['Vilket är det bästa sättet att använda ett citat i en analys?', ['Klistra in citatet utan kommentar', 'Koppla citatet till en tolkning och förklara vilken funktion det har', 'Använda så många citat som möjligt', 'Bara använda citat från slutet'], 1, 'Citatet är ett belägg. Det blir en del av analysen först när du förklarar vad det visar och hur det stöder din tolkning.', 'medel'],
  ['Vilken fråga hjälper dig att pröva en tolkning?', ['Tycker jag om texten?', 'Finns det andra ställen i texten som stöder eller motsäger tolkningen?', 'Hur lång är texten?', 'Vem rekommenderade boken?'], 1, 'En tolkning blir starkare när den prövas mot flera delar av texten och mot en möjlig alternativ tolkning.', 'medel'],
  ['Vad är en möjlig symbol i novellen?', ['Mormors radio', 'Fönstret', 'Kartongerna', 'Elin'], 1, 'Fönstret återkommer och får en funktion i Elins utveckling. Det är därför en möjlig symbol, men tolkningen måste motiveras.', 'grund'],
  ['Vad betyder det att en text är öppen för tolkning?', ['Att alla tolkningar är lika bra', 'Att texten inte ger alla svar och att läsaren måste dra slutsatser med stöd i texten', 'Att texten saknar handling', 'Att författaren har glömt att skriva slutet'], 1, 'Öppenhet innebär inte att vad som helst är möjligt. Tolkningen måste fortfarande vara rimlig och stödjas av texten.', 'fordjupning'],
  ['Vad är en typisk missuppfattning om tema?', ['Att temat kan vara en återkommande fråga', 'Att temat är samma sak som en enskild händelse', 'Att temat kan undersökas genom personernas val', 'Att temat kan vara underförstått'], 1, 'En enskild händelse är inte ett tema. Temat är den större fråga som händelsen hjälper texten att undersöka.', 'medel'],
  ['Vad gör en analys tydlig för läsaren?', ['Att den använder så många svåra ord som möjligt', 'Att den har en tes, belägg och en förklarad slutsats', 'Att den bara beskriver personernas utseende', 'Att den undviker citat'], 1, 'Tydlighet kommer av struktur: vad du vill visa, vilka belägg du använder och hur slutsatsen hänger ihop med dem.', 'medel'],
  ['Varför kan en liten handling vara viktig i en berättelse?', ['Därför att små handlingar alltid är symboler', 'Därför att handlingen kan få stor betydelse i förhållande till personens rädsla och utveckling', 'Därför att texten då blir kortare', 'Därför att alla läsare måste tycka samma sak'], 1, 'Elin öppnar ett fönster, men i hennes situation är det ett stort steg. Det är kontrasten mellan den yttre lilla handlingen och den inre tvekan som gör den betydelsefull.', 'fordjupning'],
  ['Vilket påstående om språk och miljö är rimligt?', ['Miljön påverkar inte språket', 'Kalla höstluft och en tyst lägenhet kan förstärka känslan av avstånd och längtan', 'Miljön är bara en bakgrund utan funktion', 'Språket är alltid neutralt i en novell'], 1, 'Miljö och språk samverkar. Kyla, tystnad och fönster skapar en stämning som hjälper läsaren att förstå Elins inre tillstånd.', 'medel'],
  ['Vad är skillnaden mellan en iakttagelse och en tolkning?', ['En iakttagelse är något man kan peka på i texten; en tolkning är en förklaring av vad det betyder', 'En iakttagelse är alltid fel; en tolkning är alltid rätt', 'De betyder samma sak', 'En tolkning behöver aldrig belägg'], 0, 'Iakttagelsen är det konkreta: ett ord, en handling eller ett mönster. Tolkningen förklarar vad iakttagelsen gör med textens betydelse och måste stödjas av belägg.', 'grund'],
].map(([prompt, options, correctIndex, explanation, difficulty], index) => ({
  id: `q${index + 1}`,
  prompt,
  options,
  correctIndex,
  explanation,
  difficulty,
}));

export const featuredLesson = lesson;
export const featuredExercises = exercises;
export const featuredQuiz = quiz;

export function getFeaturedLesson(subjectId, areaSlug, grade) {
  if (!(subjectId === 'svenska' && areaSlug === 'litteraturanalys' && Number(grade) === 9)) return null;
  return {
    ...lesson,
    figures: [
      buildIllustration({
        subjectId: 'svenska',
        subjectName: 'Svenska',
        title: 'Litteraturanalys',
        grade: 9,
        concepts: lesson.concepts ?? [],
      }),
    ],
  };
}

export function getFeaturedExercises(areaKey) {
  return areaKey === KEY ? exercises : null;
}

export function getFeaturedQuestions(areaKey) {
  return areaKey === KEY ? quiz : null;
}
