// Områdesegna texter för svenska. Varje område öppnar i en egen situation och
// har en egen kärnidé och en egen missuppfattning. Nyckeln är
// "g<årskurs>:<områdets titel>" så att samma titel i olika årskurser skiljs åt.

export const svenskaAreas = {
  'g1:Bokstäver och ljud': {
    open:
      'Du hör ordet sol och ska hitta tre ljud: s, o, l. Varför låter inte alltid samma bokstav likadant i olika ord?',
    idea:
      'Bokstäver är tecken för ljud, och när du kopplar ljud till bokstav kan du både läsa och skriva ord du aldrig sett.',
    pitfall: {
      myth: 'Att varje bokstav alltid låter likadant.',
      correction:
        'Samma bokstav kan låta olika, som o i sol och i bok. Därför behöver du lyssna på ljudet i ordet, inte bara titta på bokstaven.',
    },
  },
  'g1:Läsa enkla texter': {
    open:
      'Du läser en kort text om en hund och tittar på bilden bredvid. Hur hjälper bilden dig att förstå vad texten handlar om?',
    idea:
      'Läsning är att bygga en bild av det texten säger, och bilder och sammanhang hjälper dig när orden är nya. Du möter också skönlitteratur som sagor, bilderböcker och lyrik, och du lär dig känna igen några författare och illustratörer.',
    pitfall: {
      myth: 'Att man måste kunna läsa varje ord för att förstå en text.',
      correction:
        'Du kan förstå mycket av helheten genom bilder, rubriker och det du redan vet, även om några ord är svåra.',
    },
  },
  'g1:Skriva meningar': {
    open:
      'Du vill berätta att du har en katt. Hur skriver du det så att läsaren förstår var meningen börjar och slutar?',
    idea:
      'En mening är en tanke som står för sig, och stor bokstav och punkt visar läsaren var den börjar och slutar. Du tränar handstil så att bokstäverna blir läsliga, och du skriver också med digitala verktyg.',
    pitfall: {
      myth: 'Att man sätter punkt efter varje ord man har skrivit.',
      correction:
        'Punkten avslutar en hel mening, inte varje ord. Delar du upp meningen blir texten hackig och svår att följa.',
    },
  },
  'g1:Berätta och lyssna': {
    oral:
      'Muntligt: en elev berättar om en vardaglig händelse i tre meningar medan två kamrater lyssnar aktivt. Därefter återberättar de var sin viktig del och ställer en fråga var. Byt roller så att alla får berätta och lyssna.',
    inquiry:
      'Undersökande: spela in samma berättelse två gånger, en gång snabbt och en gång med pauser. Jämför vilken version kamraterna minns flest detaljer från och skriv vad som gjorde skillnad.',
    assessment:
      'Bedömning: eleven berättar så att innehållet framgår och ger och tar emot enkla muntliga instruktioner. E: berättar och lyssnar med stöd. C: återberättar huvuddelen och ställer följdfrågor. A: sammanfattar kamratens berättelse och förklarar vad som gjorde den tydlig.',
    open:
      'Du ska berätta om något roligt som hänt, men en klasskamrat pratar samtidigt. Vad behöver du göra för att både bli förstådd och förstå?',
    idea:
      'Att berätta och lyssna är två sidor av samma samtal, och den som lyssnar hjälper berättaren att bli tydlig. Att lyssna aktivt betyder att du fångar det viktigaste och kan återberätta det, och du tränar också att ge och ta emot muntliga instruktioner.',
    pitfall: {
      myth: 'Att lyssna betyder att bara vara tyst medan den andra pratar.',
      correction:
        'Att lyssna är aktivt: du möter blicken, nickar, ställer en fråga och visar att du hängt med. Det hjälper den som berättar att fortsätta.',
    },
  },
  'g1:Rim och ramsor': {
    open:
      'Du säger katt, hatt, matt. Vad är det som låter likadant, och hur kan du hitta ett ord som rimmar på sol?',
    idea:
      'Rim bygger på att slutet av ord låter likadant, och när du leker med ljud blir det lättare att höra språkets byggstenar. Texter som kombinerar ord och bild, som bilderböcker, hjälper dig att koppla ihop det du ser med det du läser.',
    pitfall: {
      myth: 'Att ord rimmar om de börjar på samma bokstav.',
      correction:
        'Rim handlar om slutet av orden, inte början. Sol och sal börjar lika men rimmar inte, medan sol och stol gör det.',
    },
  },
  'g2:Läsförståelse': {
    open:
      'Du läser en berättelse om en flicka som tappar sin bussbiljett. Hur vet du vad hon känner, när texten inte skriver det rakt ut?',
    idea:
      'Läsförståelse är att följa handlingen och förstå varför personerna gör som de gör, inte bara vad som står på raden. Du återger delar av innehållet med egna ord och resonerar om vilket budskap texten förmedlar.',
    pitfall: {
      myth: 'Att det som står i texten alltid är det viktigaste.',
      correction:
        'Det som antyds kan vara minst lika viktigt. Att hon letar i fickorna och rynkar pannan säger något som texten inte säger rakt ut.',
    },
  },
  'g2:Stavning och ljudenlig skrivning': {
    open:
      'Du ska skriva ordet glass och hör att det slutar med ett långt s-ljud. Varför skriver man två s?',
    idea:
      'Svensk stavning bygger på både ljud och mönster, och dubbelteckning markerar att vokalen före är kort.',
    pitfall: {
      myth: 'Att man alltid skriver precis som ordet låter.',
      correction:
        'Många ord följer ljuden, men inte alla. Ord som och, jag och och stavas inte som de låter, så vanliga ordbilder måste tränas separat.',
    },
  },
  'g2:Skriva berättelser': {
    open:
      'Du ska skriva en berättelse om en dag på stranden. Vad behöver hända först, sedan och sist för att läsaren ska hänga med?',
    idea:
      'En berättelse har en början som väcker frågor, en mitt där något händer och ett slut som svarar.',
    pitfall: {
      myth: 'Att en berättelse måste börja med "Det var en gång".',
      correction:
        'Ingen inledning är obligatorisk. Du kan börja mitt i en händelse, med en replik eller med en detalj som väcker nyfikenhet.',
    },
  },
  'g2:Samtal och muntlig framställning': {
    oral:
      'Muntligt: håll ett tvåminutersanförande om en plats du tycker om. Klassen lyssnar efter tre saker: vad du säger, hur du varierar rösten och hur du möter blickar. Ge respons med två styrkor och ett förslag.',
    inquiry:
      'Undersökande: jämför två inspelningar av samma korta tal, en där talaren läser innantill och en där talaren använder stödord. Mät hur många gånger talaren tittar upp och fråga åhörarna vilken version som var lättast att följa.',
    assessment:
      'Bedömning: eleven samtalar om bekanta ämnen och genomför en muntlig framställning med inledning, innehåll och avslutning. E: i huvudsak fungerande struktur och viss anpassning. C: fungerande struktur och relativt god anpassning. A: väl fungerande struktur och god anpassning till syfte och mottagare.',
    open:
      'Du ska berätta om din favoritbok för klassen. Hur kan du förbereda dig så att alla hör och förstår?',
    idea:
      'Muntlig framställning handlar om att anpassa röst, tempo och innehåll till dem som lyssnar.',
    pitfall: {
      myth: 'Att man ska läsa innantill för att vara säker.',
      correction:
        'Den som läser innantill tappar ofta kontakten med lyssnarna. Stödord och blickkontakt gör framförandet tydligare.',
    },
  },
  'g2:Substantiv och verb': {
    open:
      'I meningen "Hunden springer snabbt" – vilket ord är en sak och vilket är något man gör?',
    idea:
      'Ord delas in i klasser efter vad de gör i meningen, och substantiv och verb är de två vanligaste byggstenarna.',
    pitfall: {
      myth: 'Att ett ord alltid tillhör samma ordklass.',
      correction:
        'Samma ord kan byta klass: "springa" är verb i "att springa", men "en springa" är substantiv. Sammanhanget avgör.',
    },
  },
  'g3:Läsförståelse och slutledning': {
    open:
      'Det står att Elin tar på sig stövlarna och paraplyet. Vilket väder är det, trots att texten inte säger det?',
    idea:
      'Att läsa mellan raderna är att använda ledtrådar i texten för att dra slutsatser som texten antyder men inte säger rakt ut. Du läser också sakprosatexter, till exempel beskrivande, förklarande och instruerande texter, och du undersöker vilken avsändare texten har. Du tränar informationssökning i böcker och på webbplatser för barn.',
    pitfall: {
      myth: 'Att en slutledning är samma sak som en gissning.',
      correction:
        'En slutledning måste stödjas av texten. Att Elin tar stövlar och paraply ger belägg för regn, medan en gissning saknar stöd.',
    },
  },
  'g3:Skrivprocessen': {
    open:
      'Du har skrivit en text om din sommar och tycker att den känns rörig. Vad gör du först: skriver om allt eller planerar?',
    idea:
      'Skrivande sker i steg – planera, skriva, bearbeta – och varje steg gör texten tydligare för läsaren.',
    pitfall: {
      myth: 'Att en text är färdig när man har skrivit sista meningen.',
      correction:
        'Bearbetningen är en del av skrivandet. Först när du läser igenom och ändrar blir texten tydlig för någon annan.',
    },
  },
  'g3:Stavning och skiljetecken': {
    open:
      'Du skriver en fråga till en vän. Vilket tecken ska stå sist, och vad händer med meningen om du sätter punkt i stället?',
    idea:
      'Skiljetecken visar hur en mening ska läsas, och frågetecken och punkt säger olika saker om vad läsaren ska göra. Grundläggande skrivregler handlar om gemener och versaler, skiljetecken och stavning av vanliga ord i elevnära texter.',
    pitfall: {
      myth: 'Att man kan sätta kommatecken där man själv skulle pausa.',
      correction:
        'Kommatecken styrs av meningens byggnad, inte av andning. Ett kommatecken mitt i en huvudsats kan göra texten svårläst.',
    },
  },
  'g3:Muntlig presentation': {
    oral:
      'Muntligt: presentera ett föremål för en liten grupp i två minuter med stödord på ett kort. Gruppen ger respons på ordning, röststyrka och om budskapet gick fram, och du får göra om en valfri del.',
    inquiry:
      'Undersökande: pröva samma presentation med och utan stödord och anteckna vad som händer med flyt, pauser och ögonkontakt. Jämför med en kamrats resultat och dra en slutsats om vilket stöd som fungerar.',
    assessment:
      'Bedömning: eleven förbereder och genomför en muntlig presentation med tydlig ordning. E: stödord och begriplig ordning. C: tydlig inledning, innehåll och avslutning med viss anpassning till mottagaren. A: medveten disposition och god anpassning, samt svarar på frågor om innehållet.',
    open:
      'Du ska presentera ett djur för klassen och har tre bilder. Hur hjälper stödorden dig att komma ihåg vad du ska säga?',
    idea:
      'En presentation blir tydligare när du har en ordning och stödord i stället för att läsa innantill. Du samtalar också om skillnader mellan tal- och skriftspråk, till exempel att talspråket ofta är mer vardagligt.',
    pitfall: {
      myth: 'Att man måste kunna allt utantill för att presentera.',
      correction:
        'Stödord och bilder är hjälpmedel, inte fusk. De gör att du kan tala fritt och ändå hålla ordning.',
    },
  },
  'g3:Ord och begrepp': {
    open:
      'Du läser ordet enorm och förstår inte riktigt. Vilka ord i texten kan hjälpa dig att lista ut vad det betyder?',
    idea:
      'Ordförråd byggs genom att koppla nya ord till sådant du redan kan, och synonymer och motsatsord är genvägar. Med grafiska modeller och andra strategier för att minnas kan du lära dig nya ord, och du märker hur tonfall och ordval påverkar hur ett yttrande uppfattas.',
    pitfall: {
      myth: 'Att ett svårt ord betyder samma sak i alla texter.',
      correction:
        'Ord kan ha flera betydelser. Du måste läsa sammanhanget: "en lätt uppgift" och "en lätt väska" betyder inte samma sak.',
    },
  },
  'g4:Läsförståelse och texttyper': {
    open:
      'Du får tre texter: en saga, en faktatext om vulkaner och en instruktion till ett spel. Hur känner du igen vilken som är vilken?',
    idea:
      'Texttyper har olika syften och strukturer, och att känna igen dem hjälper dig att läsa på rätt sätt. Du för resonemang om texten och kopplar den till din egen läsupplevelse, och du sammanfattar vad du läst.',
    pitfall: {
      myth: 'Att en texttyp syns bara på rubriken.',
      correction:
        'Texttyp syns i hela uppbyggnaden: tempus, ordval och ordning. En faktatext kan ha en lockande rubrik utan att bli en saga.',
    },
  },
  'g4:Stavning och ordkunskap': {
    open:
      'Du ser orden olycklig och lycklig. Vad gör förstavelsen o- med betydelsen, och hur hjälper det dig att stava nya ord?',
    idea:
      'Ord är uppbyggda av delar, och förstavelser och ändelser bär betydelse som gör nya ord begripliga. När du är osäker slår du upp ordet i en ordbok eller använder ett digitalt verktyg för stavning och ordförståelse.',
    pitfall: {
      myth: 'Att långa ord måste läras in som hela bilder.',
      correction:
        'Dela ordet i delar du känner igen. "O-lyck-lig" består av delar som var för sig går att känna igen och stava.',
    },
  },
  'g4:Skriva faktatext': {
    open:
      'Du ska skriva om en valfri djurart. Vilken rubrik behövs, och vilka stycken behöver texten för att bli lätt att läsa?',
    idea:
      'En faktatext bygger på belägg och en tydlig struktur, där rubrik och stycken hjälper läsaren att hitta. Du bearbetar texten, ger och tar emot respons på innehåll och form, och du övar handstil och att skriva med digitala verktyg.',
    pitfall: {
      myth: 'Att en faktatext blir bra av att man skriver allt man vet.',
      correction:
        'Läsaren behöver ett urval och en ordning. Fakta som inte hör till frågan gör texten svagare, inte starkare.',
    },
  },
  'g4:Grammatik: ordklasser': {
    open:
      'I meningen "Den stora hunden sover sött" – vilka ord beskriver, vilka namnger och vilka säger vad som händer?',
    idea:
      'Ordklasser beskriver vilken uppgift ett ord har, och samma ord kan byta klass beroende på hur det används.',
    pitfall: {
      myth: 'Att adjektiv alltid slutar på -ig eller -lig.',
      correction:
        'Adjektiv känns igen på att de beskriver ett substantiv, inte på ändelsen. "Stor", "röd" och "glad" är adjektiv utan sådan ändelse.',
    },
  },
  'g4:Muntlig framställning': {
    oral:
      'Muntligt: genomför en treminuters presentation för klassen om ett ämne du väljer fritt. En kamrat observerar kroppsspråk och röst och ger respons efteråt, och du genomför en förbättrad version veckan därpå.',
    inquiry:
      'Undersökande: undersök hur gester och kroppsspråk påverkar en presentation genom att hålla samma innehåll med och utan medvetna gester. Låt klassen skatta tydlighet och jämför resultaten.',
    assessment:
      'Bedömning: eleven förbereder och genomför muntliga framställningar med inledning, innehåll och avslutning. E: i huvudsak fungerande och viss anpassning. C: fungerande med relativt god anpassning. A: väl fungerande med god anpassning och genomtänkta stödord.',
    open:
      'Du ska argumentera för att skolan borde ha längre raster. Hur gör du för att bli trodd av en grupp som inte håller med?',
    idea:
      'Muntlig framställning kräver både ett tydligt innehåll och en röst och hållning som gör att andra vill lyssna. Du samtalar i olika former av samtal och tränar att lyssna aktivt och ställa frågor.',
    pitfall: {
      myth: 'Att den som talar högst vinner argumentet.',
      correction:
        'Ett starkt argument vinner på belägg och tydlighet, inte på volym. Att lyssna på invändningar gör dig mer trovärdig.',
    },
  },
  'g5:Läsförståelse och källor': {
    oral:
      'Muntligt: i par jämför ni två texter om samma händelse och redogör muntligt för vem som står bakom varje text, när den publicerades och vilka belägg som ges. Klassen ställer frågor till varje par.',
    inquiry:
      'Undersökande: sök samma nyhet i tre olika källor och fyll i en tabell med avsändare, datum, belägg och vad som skiljer texterna åt. Diskutera vilken källa som är mest tillförlitlig och varför.',
    assessment:
      'Bedömning: eleven söker och väljer information från ett avgränsat urval av källor och för resonemang om användbarheten. E: enkla resonemang med viss säkerhet. C: utvecklade resonemang med relativt god säkerhet. A: välutvecklade resonemang med god säkerhet och tydliga belägg.',
    open:
      'Två texter påstår olika saker om samma vulkanutbrott. Hur avgör du vilken du ska lita mest på?',
    idea:
      'Källkritik handlar om att fråga vem som står bakom en text, när den skrevs och vilka belägg den vilar på. Du jämför källor och prövar deras tillförlitlighet med ett källkritiskt förhållningssätt. Informationssökning sker i uppslagsböcker, genom intervjuer och i söktjänster på internet.',
    pitfall: {
      myth: 'Att den nyaste texten alltid är mest tillförlitlig.',
      correction:
        'Ålder är bara en faktor. En äldre text från en expert kan vara mer tillförlitlig än en ny text utan belägg.',
    },
  },
  'g5:Skriva berättande text': {
    open:
      'Din berättelse utspelar sig i en övergiven station. Hur kan miljön berätta något om personen utan att du skriver det rakt ut?',
    idea:
      'Miljö, person och handling samverkar, och en berättelse blir starkare när detaljer avslöjar mer än de säger. Du använder dialog och miljöbeskrivning för att levandegöra texten.',
    pitfall: {
      myth: 'Att man måste beskriva allt som finns i miljön.',
      correction:
        'Ett fåtal väl valda detaljer säger mer än en lång uppräkning. Välj det som betyder något för personen eller handlingen.',
    },
  },
  'g5:Stavning och skrivregler': {
    open:
      'Du ser skylten "Barn leksaker" och skrattar. Vad har hänt med ordet, och varför blir betydelsen fel?',
    idea:
      'Svenska skriver ihop sammansatta ord, och särskrivning ändrar betydelsen eftersom orden då beskriver varandra i stället för att bilda ett nytt ord.',
    pitfall: {
      myth: 'Att man kan sätta komma eller punkt där man själv skulle pausa.',
      correction:
        'Skiljetecken följer meningens byggnad. Ett kommatecken mitt i en huvudsats kan göra texten svårläst även om du skulle pausa där.',
    },
  },
  'g5:Satsdelar och meningsbyggnad': {
    open:
      'Du skriver meningen "Igår sprang Elin till skolan". Vilket ord är subjekt, och hur hittar du predikatet?',
    idea:
      'En mening byggs kring subjekt och predikat, och att hitta dem hjälper dig att se om meningen är komplett. En mening kan byggas av en huvudsats och en bisats, och sambandsord binder ihop dem.',
    pitfall: {
      myth: 'Att subjektet alltid står först i meningen.',
      correction:
        'Subjektet kan flyttas: "Igår sprang Elin" har samma subjekt som "Elin sprang igår". Hitta det med frågan "vem/vad utför handlingen?".',
    },
  },
  'g5:Argumentera muntligt': {
    oral:
      'Muntligt: genomför en strukturerad debatt i grupper om fyra kring en elevnära fråga. Varje talare har en tes, två skäl och en invändning som ska bemötas, och en ordförande sammanfattar.',
    inquiry:
      'Undersökande: spela in debatten och räkna hur många argument som bygger på belägg och hur många som bara är åsikter. Jämför gruppernas resultat och diskutera vad som gör ett argument hållbart.',
    assessment:
      'Bedömning: eleven argumenterar muntligt med tes, skäl och bemötande av invändning. E: enkla argument som till viss del håller. C: relativt väl underbyggda argument. A: väl underbyggda argument med tydlig koppling mellan tes, skäl och slutsats.',
    open:
      'Du vill övertyga klassen om att matsalen borde ha fler vegetariska rätter. Vilket argument är starkast, och vilken invändning måste du svara på?',
    idea:
      'Argumentation bygger på en tes, skäl som stöder den och en genomtänkt invändning som du bemöter. Du förbereder en muntlig presentation med stödord och övar hur gester och kroppsspråk påverkar.',
    pitfall: {
      myth: 'Att fler argument alltid gör en åsikt starkare.',
      correction:
        'Ett starkt och relevant argument väger tyngre än många svaga. Upprepning och känsloargument ersätter inte belägg.',
    },
  },
  'g6:Läsförståelse: sakprosa': {
    open:
      'Du läser en artikel om skärmtid där författaren hänvisar till en undersökning. Hur avgör du om slutsatsen verkligen följer av resultaten?',
    idea:
      'Sakprosa bygger på belägg, och att granska hur beläggen används är viktigare än att bara förstå innehållet. Du läser också skönlitteratur och lyrik och jämför hur de berättar.',
    pitfall: {
      myth: 'Att en hänvisning till forskning alltid betyder att påståendet är sant.',
      correction:
        'Du måste se vad undersökningen faktiskt visar och om den är relevant för frågan. En studie kan vara korrekt men svara på något annat.',
    },
  },
  'g6:Skriva argumenterande text': {
    open:
      'Du ska skriva en text om att sänka rösträttsåldern till 16 år. Hur bygger du en tes som går att försvara med belägg?',
    idea:
      'En argumenterande text har en tes, argument som stöder den och en slutsats som håller ihop.',
    pitfall: {
      myth: 'Att en åsikt blir ett argument bara man skriver den övertygande.',
      correction:
        'Ett argument behöver skäl som går att pröva. "Det är orättvist" är en åsikt, medan "16-åringar betalar skatt och borde därför få rösta" är ett argument.',
    },
  },
  'g6:Språkbruk och stil': {
    open:
      'Samma sak ska sägas i ett meddelande till en vän och i ett brev till rektorn. Vad ändrar du, och varför?',
    idea:
      'Stil är ett medvetet val av ord, meningar och ton, och valet styrs av mottagare och syfte. Ord och begrepps värdeladdning avgör om ett ord låter positivt eller negativt, och texter som kombinerar ord, bild och ljud kräver att du läser både det du ser och det du hör. Du möter också svenska dialekter, de nordiska grannspråken och de nationella minoritetsspråken.',
    pitfall: {
      myth: 'Att formellt språk alltid är bättre språk.',
      correction:
        'Stil ska passa situationen. Ett formellt meddelande till en vän kan låta konstigt, och ett alltför vardagligt brev till en myndighet kan verka oseriöst.',
    },
  },
  'g6:Ordklasser och satsdelar': {
    open:
      'I meningen "Att läsa är roligt" fungerar hela frasen som en del av meningen. Hur kan du visa vilken satsdel den är?',
    idea:
      'Satsanalys kopplar ordens klasser till deras funktion i meningen, och funktionen avgör vad du kan flytta. Grafiska modeller och stödord hjälper dig att minnas begreppen.',
    pitfall: {
      myth: 'Att en satsdel alltid består av ett enda ord.',
      correction:
        'Satsdelar kan bestå av flera ord, som "att läsa" eller "den stora hunden". Det är funktionen, inte längden, som avgör.',
    },
  },
  'g6:Presentation och retorik': {
    oral:
      'Muntligt: håll ett övertygande anförande i tre minuter där du medvetet använder ethos, logos och pathos. Publiken markerar vilket av de tre som bar starkast och varför.',
    inquiry:
      'Undersökande: analysera två tal eller reklamer och kartlägg hur de bygger trovärdighet, sakskäl och känsla. Jämför resultaten i grupp och enas om vilka grepp som är mest effektiva för respektive publik.',
    assessment:
      'Bedömning: eleven planerar och genomför en presentation med retoriska val. E: begriplig struktur och något medvetet grepp. C: tydlig disposition och fungerande anpassning till publiken. A: väl fungerande disposition, medvetna retoriska val och god anpassning.',
    open:
      'Du ska hålla ett anförande om klimatet inför skolan. Hur kan du använda inledning, tes och avslutning för att bli ihågkommen?',
    idea:
      'Retorik är konsten att anpassa sitt budskap till situationen, och dispositionen avgör om åhörarna hänger med.',
    pitfall: {
      myth: 'Att ett bra anförande ska innehålla så mycket fakta som möjligt.',
      correction:
        'För mycket fakta gör budskapet otydligt. Välj några få belägg som stöder tesen och upprepa dem tydligt.',
    },
  },
  'g7:Läsförståelse och analys': {
    open:
      'En novell slutar mitt i en mening. Vad säger slutet om temat, och vilka spår i texten leder dit?',
    idea:
      'Analys innebär att gå från handling till mönster: tema, budskap och hur texten bygger dem. Du kopplar texten till livsfrågor och till tiden den skrevs i, och du undersöker ords värdeladdning.',
    pitfall: {
      myth: 'Att temat är samma sak som handlingen.',
      correction:
        'Handlingen är vad som händer, temat är vad texten säger om det. Två texter kan ha liknande handling men olika tema.',
    },
  },
  'g7:Skriva utredande text': {
    open:
      'Du ska utreda frågan om läxor gynnar inlärning. Vilken källa behöver du, och hur visar du att den är relevant?',
    idea:
      'En utredande text ställer frågor till materialet och bygger en slutsats som går att följa steg för steg. Du anpassar texten till texttyp och arbetar med disposition och redigering i digitala verktyg, och du ger och tar emot respons.',
    pitfall: {
      myth: 'Att en utredande text ska presentera alla åsikter utan att ta ställning.',
      correction:
        'Texten ska vara saklig men får dra en slutsats. Slutsatsen måste vila på materialet och redovisas öppet.',
    },
  },
  'g7:Grammatik och språkriktighet': {
    open:
      'Du läser en mening som känns fel men du vet inte varför. Hur kan satsdelar och skrivregler hjälpa dig att hitta felet?',
    idea:
      'Språkriktighet handlar om att göra texten begriplig, och grammatiken ger dig namn på det som skaver. Styckeindelning och meningsbyggnad hjälper läsaren att följa din text.',
    pitfall: {
      myth: 'Att grammatik bara handlar om rätt och fel.',
      correction:
        'Grammatik beskriver hur språket är byggt. Reglerna hjälper dig att välja den form som gör betydelsen tydlig i sammanhanget.',
    },
  },
  'g7:Retorik och argumentation': {
    oral:
      'Muntligt: delta i ett samtal där du först formulerar ett argument och sedan bemöter en invändning med belägg. En observatör antecknar om invändningen besvarades eller bara förbisågs.',
    inquiry:
      'Undersökande: jämför två debattartiklar i samma fråga och kartlägg deras tes, belägg och retoriska grepp. Pröva om beläggen håller genom att söka ursprungskällan till ett av dem.',
    assessment:
      'Bedömning: eleven samtalar och argumenterar med underbyggda argument. E: argument som till viss del är underbyggda. C: relativt väl underbyggda. A: väl underbyggda med tydlig koppling till belägg och bemött invändning.',
    open:
      'En reklam använder en känd person för att sälja en produkt. Vilket retoriskt grepp är det, och varför fungerar det?',
    idea:
      'Ethos, logos och pathos beskriver tre slags skäl som övertygar, och de verkar ofta samtidigt. Du argumenterar i samtal där du prövar andras argument, och du övar att leda ett samtal och sammanfatta huvuddragen.',
    pitfall: {
      myth: 'Att pathos betyder att argumentet är falskt.',
      correction:
        'Känsloargument kan vara legitima och används i all kommunikation. Problemet uppstår när känslan ersätter belägg i en sakfråga.',
    },
  },
  'g7:Skönlitteratur och begrepp': {
    open:
      'Berättaren i en roman vet allt om alla personer. Vad betyder det för vad du som läsare får veta?',
    idea:
      'Litterära begrepp som berättare, motiv och miljö är verktyg för att beskriva hur en text är byggd. Du läser epik, lyrik och dramatik och undersöker hur genrer skiljer sig stilistiskt och innehållsligt.',
    pitfall: {
      myth: 'Att berättaren är samma person som författaren.',
      correction:
        'Berättaren är en röst i texten, skapad av författaren. Även en jagberättare kan vara en fiktiv person.',
    },
  },
  'g8:Läsa och tolka sakprosa': {
    oral:
      'Muntligt: presentera en sakprosatext för en grupp och redogör för textens syfte, avsändare och vad som inte sägs. Gruppen prövar din tolkning med motfrågor.',
    inquiry:
      'Undersökande: jämför en nyhetstext med en debattartikel om samma ämne och kartlägg skillnader i syfte, språk och belägg. Skriv en kort slutsats om vad skillnaderna betyder för hur du ska läsa texterna.',
    assessment:
      'Bedömning: eleven läser och tolkar sakprosa. E: sammanfattar innehållet och anger tydligt framträdande budskap. C: för utvecklade resonemang om syfte och avsändare. A: välutvecklade resonemang där tolkningen beläggs i texten.',
    open:
      'En debattartikel hävdar att ett förslag är farligt. Vilka belägg läggs fram, och vad utelämnas?',
    idea:
      'Kritisk läsning prövar både påståenden och det som inte sägs, och trovärdighet byggs av flera faktorer. Texter i digitala miljöer kan ha dramaturgiska komponenter, och en webbtext byggs ofta med länkar, bilder och rubriker.',
    pitfall: {
      myth: 'Att en text med många siffror är mer trovärdig.',
      correction:
        'Siffror kan vara korrekta men valda för att styra bilden. Fråga vad de mäter, vilken period de gäller och vad som inte redovisas.',
    },
  },
  'g8:Skriva reportage': {
    open:
      'Du ska skriva ett reportage om skolans mat och har intervjuat tre personer. Hur väver du in citaten utan att tappa rösten?',
    idea:
      'Ett reportage kombinerar närvaro, fakta och röster, och dispositionen avgör vad läsaren minns. Du förbereder en muntlig presentation med talmanus och prövar hur språk och innehåll kan anpassas till mottagaren.',
    pitfall: {
      myth: 'Att citat ska skrivas om så att de låter prydliga.',
      correction:
        'Citat ska återges troget. Du får korta och förtydliga med markering, men inte ändra innebörden.',
    },
  },
  'g8:Språklig variation': {
    open:
      'Samma person pratar olika i klassrummet och med sina vänner. Vad beror skillnaden på, och vad kallas den?',
    idea:
      'Språk varierar med plats, grupp och situation, och variationen är en tillgång snarare än ett fel. Du undersöker språkförändring och hur yttrandefrihet och integritet påverkas i digitala medier, och du jämför med de nationella minoritetsspråkens ställning.',
    pitfall: {
      myth: 'Att dialekt och sociolekt är sämre svenska.',
      correction:
        'Alla varieteter är fullständiga språkliga system. Skillnaden handlar om sammanhang och normer, inte om förmåga.',
    },
  },
  'g8:Grammatik: satsanalys': {
    open:
      'Meningen "Eftersom det regnade stannade vi inne" innehåller två satser. Vilken är huvudsats, och hur ser du det?',
    idea:
      'Huvudsatser kan stå ensamma medan bisatser behöver en huvudsats, och satsanalys synliggör den skillnaden.',
    pitfall: {
      myth: 'Att den sats som står först alltid är huvudsats.',
      correction:
        'Ordningen avgör inte. Bisatsen kan stå först: "Eftersom det regnade stannade vi inne" har huvudsatsen efter.',
    },
  },
  'g8:Argumentation och källkritik': {
    oral:
      'Muntligt: håll ett kort anförande där du försvarar en ståndpunkt och sedan byter sida och argumenterar för motståndarens bästa argument. Klassen bedömer hur väl båda sidor underbyggdes.',
    inquiry:
      'Undersökande: välj ett påstående som cirkulerar i sociala medier och spåra det till ursprungskällan. Dokumentera kedjan, värdera varje led och redovisa vad som är belägg och vad som är tolkning.',
    assessment:
      'Bedömning: eleven argumenterar och granskar källor. E: skiljer med visst stöd på belägg och åsikt. C: granskar källor och för utvecklade resonemang om trovärdighet. A: välutvecklade resonemang där belägg, tolkning och slutsats hålls isär.',
    open:
      'Ett inlägg påstår att en ny lag är odemokratisk. Hur prövar du påståendet innan du sprider det vidare?',
    idea:
      'Hållbar argumentation vilar på granskade källor och på att skilja på belägg, tolkning och åsikt.',
    pitfall: {
      myth: 'Att en källa är trovärdig bara för att den är etablerad.',
      correction:
        'Även etablerade källor kan ha intressen eller göra fel. Trovärdighet prövas per påstående, inte per varumärke.',
    },
  },
  'g9:Läsförståelse och litteraturanalys': {
    open:
      'En roman använder en trasig klocka som återkommer i varje kapitel. Hur kan symbolen bära textens tema?',
    idea:
      'Litteraturanalys kopplar textens byggdelar – berättarperspektiv, symbolik och tema – till en tolkning som går att belägga.',
    pitfall: {
      myth: 'Att en symbol har en fast betydelse som gäller alla texter.',
      correction:
        'Symboler får betydelse i sitt sammanhang. En klocka kan stå för tid, kontroll eller död, och texten avgör vilket.',
    },
  },
  'g9:Skriva vetenskaplig text': {
    open:
      'Du ska skriva en fördjupning om ungas sömnvanor. Hur skiljer du på vad forskningen visar och vad du själv tror?',
    idea:
      'En vetenskapligt präglad text är saklig, hänvisar till källor och skiljer på resultat, tolkning och slutsats. Du refererar, citerar och gör källhänvisningar till både tryckta och digitala källor.',
    pitfall: {
      myth: 'Att en text blir vetenskaplig av att använda svåra ord.',
      correction:
        'Vetenskaplighet handlar om belägg, öppenhet och precision. Krångliga ord utan innehåll gör texten svagare.',
    },
  },
  'g9:Grammatik och språkriktighet': {
    open:
      'Du granskar en text där meningarna blir långa och syftningen oklar. Vilka tre saker letar du efter först?',
    idea:
      'Språkriktighet på satsnivå handlar om syftning, samordning och tempo, och på ordnivå om precision.',
    pitfall: {
      myth: 'Att långa meningar alltid är ett tecken på ett moget språk.',
      correction:
        'Långa meningar blir lätt otydliga. Oftast vinner texten på att delas upp så att varje mening har en tydlig uppgift.',
    },
  },
  'g9:Retorik och muntlig framställning': {
    oral:
      'Muntligt: håll ett tal på fyra minuter för en publik du inte känner, med talmanus och medveten anpassning av språk och disposition. Efteråt leder du en kort frågestund.',
    inquiry:
      'Undersökande: analysera tre tal i samma genre och jämför hur de bygger trovärdighet och struktur. Pröva ett av greppen i ditt eget tal och utvärdera effekten med publikens respons.',
    assessment:
      'Bedömning: eleven genomför muntliga framställningar med fungerande struktur och innehåll. E: i huvudsak fungerande och viss anpassning. C: fungerande med relativt god anpassning. A: väl fungerande med god anpassning till syfte, mottagare och sammanhang.',
    open:
      'Du ska tala för en åtgärd som många i publiken motsätter sig. Hur bygger du förtroende innan du lägger fram dina argument?',
    idea:
      'Ett övertygande anförande kombinerar trovärdighet, struktur och anpassning till publiken.',
    pitfall: {
      myth: 'Att man ska börja med sitt starkaste argument och sedan sluta.',
      correction:
        'Dispositionen ska hjälpa publiken att följa med. En tydlig inledning, ordnade argument och ett avslut som knyter ihop är oftast starkare.',
    },
  },
  'g9:Källkritik och medieanalys': {
    oral:
      'Muntligt: led ett strukturerat samtal där gruppen granskar en nyhet från tre olika medier. Du sammanfattar huvuddragen och formulerar en slutsats om vad som är belagt.',
    inquiry:
      'Undersökande: gör en egen medieanalys av en nyhet och jämför urval, vinkling och teknik i två medier. Redovisa belägg för varje påstående och ange vad som inte går att avgöra.',
    assessment:
      'Bedömning: eleven söker och värderar information från olika källor. E: resonemang som till viss del är underbyggda. C: relativt väl underbyggda resonemang om trovärdighet och relevans. A: väl underbyggda resonemang med citat och källhänvisningar.',
    open:
      'En nyhet sprids snabbt i sociala medier men saknar avsändare. Vilka fyra frågor ställer du innan du tror på den?',
    idea:
      'Medieanalys undersöker hur urval, vinkling och teknik påverkar vad vi uppfattar som sant. Du tränar informationssökning på bibliotek och på internet och prövar källors tillförlitlighet med ett källkritiskt förhållningssätt.',
    pitfall: {
      myth: 'Att ett stort antal delningar betyder att nyheten är sann.',
      correction:
        'Spridning mäter intresse, inte riktighet. Ett påstående blir inte sant för att många delar det.',
    },
  },
  'g9:Språkhistoria och språklig variation': {
    open:
      'Ordet "bag" betyder olika saker i svenska och engelska. Hur kan lånord förklara varför svenskan ser ut som den gör?',
    idea:
      'Språk förändras genom kontakt, makt och bruk, och spåren syns i lånord, dialekter och stilnivåer. Du använder nyckelord och för anteckningar för att minnas, och du undersöker språkets betydelse för att utöva inflytande.',
    pitfall: {
      myth: 'Att lånord hotar svenskan.',
      correction:
        'Lånord har kommit in i svenskan i alla tider och berikat ordförrådet. Språk påverkar varandra kontinuerligt utan att sluta fungera.',
    },
  },
};
