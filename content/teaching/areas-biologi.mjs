// Områdesegna texter för biologi. Varje område öppnar i en egen undersökning
// och har en egen kärnidé och en egen missuppfattning.

export const biologiAreas = {
  'g4:Vad är biologi?': {
    open:
      'Du hittar en skalbagge på skolgården och undrar om den lever. Vilka tecken kan du leta efter, och vad behöver den för att leva?',
    idea:
      'Biologi börjar med observationer av levande organismer, och liv känns igen på att organismen tar upp näring, växer och reagerar på sin omgivning. Livets utveckling kan förklaras med evolutionsteorin, och biologisk mångfald handlar om variationen mellan organismer och deras anpassningar. Du planerar och utför fältstudier och experiment, värderar resultat och dokumenterar med ord, bilder och tabeller, och du möter några upptäckter inom biologiområdet och deras betydelse för människans levnadsvillkor och syn på naturen.',
    pitfall: {
      myth: 'Att allt som rör sig lever.',
      correction:
        'Rörelse är inte ett säkert livstecken. Ett vattendrag rör sig utan att leva, medan ett frö kan ligga stilla och ändå vara levande.',
    },
    inquiry:
      'Fältstudie: märk ut en ruta på en kvadratmeter på skolgården med snöre och pinnar. Räkna varje organism du hittar, även maskar, myror och lavar, och för in dem i en tabell med plats, antal och en kort beskrivning. Jämför sedan din ruta med en ruta i skuggan och en i solen – vad skiljer sig, och vilka livstecken bygger du det på?',
    assessment:
      'Bedömningsunderlag: din fältstudie ska visa att du kan planera en undersökning, välja en lagom stor ruta, dokumentera med tabell och bild och dra en slutsats som vilar på dina egna observationer, inte på vad du trodde i förväg. Läraren tittar särskilt på om du skiljer på vad du såg och vad du tolkar, och om du kan föreslå en förbättring av metoden.',
  },
  'g4:Kroppen och sinnena': {
    open:
      'Du känner lukten av nybakat bröd innan du ser det. Vilket sinne använder du, och vad händer i kroppen innan du märker lukten?',
    idea:
      'Sinnena tar emot signaler från omgivningen och nervsystemet för dem vidare till hjärnan, som tolkar dem.',
    pitfall: {
      myth: 'Att vi har fem sinnen och att varje sinne sitter i ett enda organ.',
      correction:
        'Vi har fler sinnen än fem, till exempel balans och kroppsuppfattning, och huden känner både beröring, värme och smärta.',
    },
    inquiry:
      'Laboration: undersök luktens betydelse för smaken. Dela ut två identiska bitar äpple eller potatis, låt en kamrat hålla för näsan och smaka med slutna ögon, och upprepa sedan med öppna ögon och öppen näsa. Byt plats och låt kamraten göra samma sak med dig. Anteckna varje svar direkt, en rad per försök, och jämför hur många som kände skillnad mellan frukt och rotfrukt.',
    assessment:
      'Bedömningsunderlag: en godkänd undersökning har en fråga, ett genomförande som alla i gruppen gjorde likadant och ett resultat i tabell. Läraren bedömer om du kan förklara varför lukten påverkar smaken med hjälp av sinnena och nervsystemet, och om du kan peka på ett fel i upplägget, till exempel att personen såg vad den åt.',
  },
  'g4:Djur och växter i närmiljön': {
    open:
      'Du hittar tre olika blad på skolgården och ska ta reda på vilka växter de kommer från. Hur kan du sortera dem?',
    idea:
      'Arter skiljs åt genom egenskaper som form, blad och livsmiljö, och sortering gör det möjligt att jämföra och känna igen. Djur, växter och svampar kan identifieras och grupperas på ett systematiskt sätt, och du lär dig namn på vanligt förekommande arter.',
    pitfall: {
      myth: 'Att alla växter på en plats är samma art om de ser ungefär likadana ut.',
      correction:
        'Närbesläktade arter kan likna varandra. Du behöver titta på flera egenskaper, som bladform, blomma och växtplats.',
    },
    inquiry:
      'Fältstudie: samla tre löv från olika träd eller buskar på skolgården och fotografera dem på plats innan du plockar. Jämför bladform, kant, nervmönster och hur bladen sitter på grenen, och använd en bestämningsnyckel eller app för att föreslå art. Gör en enkel grupperingsnyckel som någon annan kan följa för att komma fram till samma arter.',
    assessment:
      'Bedömningsunderlag: du visar att du kan observera systematiskt och använda flera egenskaper i stället för en, att du dokumenterar så att arter går att kontrollera i efterhand och att din nyckel går att följa utan din hjälp. Läraren tittar också på om du kan säga vilka arter du är osäker på och varför.',
  },
  'g5:Ekosystem och näringskedjor': {
    open:
      'En åker har gräs, kaniner och rävar. Vad händer med rävarna om kaninerna försvinner, och varför räcker det inte att bara titta på en art?',
    idea:
      'En näringskedja visar hur energi förs vidare från producenter till konsumenter, och varje led är beroende av det föregående. I näringskedjor och kretslopp samspelar växter, djur och svampar, och fotosyntes och cellandning flyttar energi mellan dem.',
    pitfall: {
      myth: 'Att djur högst upp i näringskedjan är viktigast.',
      correction:
        'Alla led behövs. Utan producenter finns ingen energi, och utan nedbrytare fastnar näringen i döda växtdelar.',
    },
    inquiry:
      'Fältstudie: välj en liten yta i skolskogen eller på en äng och leta efter spår av så många led i näringskedjan som möjligt – blad, insekter, sniglar, fåglar, spillning och döda växtdelar. Rita en näringsväv där pilarna visar åt vilket håll energin går, och sätt in en svamp eller nedbrytare på rätt plats. Diskutera sedan vad som händer med väven om en art försvinner.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om din näringsväv bygger på arter du faktiskt hittade, om pilarna visar energins riktning och om du kan förklara varför alla led behövs. Ett starkt underlag visar också att du kan resonera om följder längre fram i kedjan och skilja på ett direkt och ett indirekt samband.',
  },
  'g5:Kroppens organ': {
    open:
      'Du springer uppför en trappa och blir andfådd. Vilka organ arbetar hårdare, och varför behöver musklerna mer syre?',
    idea:
      'Organ arbetar tillsammans i system, och andning och blodkretslopp förser cellerna med syre och tar bort koldioxid. Organen bildar organsystem där namn, placering, funktion och samverkan hör ihop. Pubertet, reproduktion, sexualitet och identitet hör också till kropp och hälsa, liksom frågor om relationer, kärlek och ansvar.',
    pitfall: {
      myth: 'Att lungorna fyller blodet med syre direkt.',
      correction:
        'Lungorna tar upp syre i blodet, som sedan transporteras av röda blodkroppar till cellerna. Lungorna pumpar inte blod.',
    },
    inquiry:
      'Laboration: mät puls och andningsfrekvens före och direkt efter tre minuters rask gång eller hopprep. Mät pulsen i trettio sekunder och multiplicera med två, och räkna andetag under en minut. Vila två minuter och mät igen. Gör om försöket en annan dag med en kamrat och jämför – vilka organ arbetar hårdare, och hur snabbt återhämtar kroppen sig?',
    assessment:
      'Bedömningsunderlag: du visar att du kan följa en instruktion, mäta på samma sätt varje gång och redovisa resultatet i tabell med vilovärde, arbetsvärde och återhämtning. Läraren bedömer om du kan koppla ökningen till hjärta, lungor och muskler och om du kan föreslå varför två personer får olika värden utan att det betyder att någon mätt fel.',
  },
  'g6:Cellen och livets byggstenar': {
    open:
      'Du tittar på ett lökfjäll i mikroskop och ser rader av små fack. Vad är det du ser, och vad finns inuti facken?',
    idea:
      'Cellen är livets minsta byggsten, och cellens delar har olika uppgifter som tillsammans håller organismen vid liv.',
    pitfall: {
      myth: 'Att celler ser likadana ut i alla organismer.',
      correction:
        'Celler är specialiserade. En nervcell, en muskelcell och en växtcell har olika form och olika delar beroende på uppgift.',
    },
    inquiry:
      'Laboration: undersök celler i mikroskop. Dra av ett tunt lager från en rödlöksbit, lägg det på objektglaset med en droppe vatten och ett täckglas, och titta i förstoring 40x och 100x. Rita av det du ser och märk cellvägg, cellkärna och cellmembran där de syns. Jämför med ett torkat jästpreparat eller ett bladpreparat och beskriv skillnaderna mellan cellerna.',
    assessment:
      'Bedömningsunderlag: bedömningen gäller din teckning med rätt storleksangivelse, dina märkningar och din jämförelse – inte hur snyggt preparatet blev. Läraren tittar på om du kan förklara varför vissa delar syns tydligt och andra inte, och om du kan föreslå vad du skulle ändra i preparationen för att se mer.',
  },
  'g6:Matsmältning och blodkretslopp': {
    open:
      'Du äter en smörgås och springer sedan till bussen. Följ brödet genom kroppen – var bryts det ner, och hur når näringen musklerna?',
    idea:
      'Matsmältning bryter ner maten till näringsämnen som tas upp i blodet, och blodkretsloppet transporterar dem till cellerna. Vanliga sjukdomar kan förebyggas och behandlas, och hälsan påverkas av levnadsförhållanden, kost, sömn, hygien, motion och beroendeframkallande medel.',
    pitfall: {
      myth: 'Att maten går direkt från magsäcken ut i blodet.',
      correction:
        'Magsäcken blandar och bryter ner maten, men upptaget sker framför allt i tarmarna. Först där passerar näringen över till blodet.',
    },
    inquiry:
      'Laboration: visa matsmältning och upptag med en modell. Lägg stärkelse i två glas, tillsätt saliv till det ena och vatten till det andra, och testa båda med jodlösning efter tio minuter. Bygg sedan en tarmmodell av en strumpa eller ett kaffefilter i ett glas och häll i en blandning av vatten och grovt mjöl – vad stannar i filtret och vad passerar igenom?',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du kan förklara varför jodprovet ändrar färg, vad modellen visar och vad den inte visar, och om du kan koppla resultatet till nedbrytning i magsäck och upptag i tarm. Underlaget ska också visa att du hanterar jodlösning enligt instruktion och dokumenterar båda försöken med bild.',
  },
  'g6:Arters anpassning': {
    open:
      'En kaktus har tjock stam och taggar i stället för blad. Hur hjälper det den att överleva på en torr plats?',
    idea:
      'Anpassningar är egenskaper som ökar chansen att överleva i en viss miljö, och de har uppstått genom urval över många generationer.',
    pitfall: {
      myth: 'Att djur och växter anpassar sig medvetet när miljön förändras.',
      correction:
        'Individer ändrar sig inte för att passa miljön. De som redan har fördelaktiga egenskaper överlever och för vidare dem.',
    },
    inquiry:
      'Fältstudie: jämför växter på två platser med olika villkor, till exempel en torr solig slänt och en fuktig skuggig rabatt. Fotografera samma slags växt på båda platserna och mät bladens tjocklek, hårighet och storlek samt hur djupt rötterna sitter. För in allt i en jämförelsetabell och förklara vilka egenskaper som kan vara anpassningar till respektive plats.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du jämför samma slags växt på båda platserna, om dina mätningar är gjorda på samma sätt och om din förklaring bygger på urval över generationer i stället för på att växten "vänjer sig". Starkt underlag visar att du kan skilja mellan en anpassning och en tillfällig reaktion.',
  },
  'g6:Hållbar utveckling': {
    open:
      'Skolan byter ut engångsmuggar mot glas. Vilken miljöpåverkan minskar, och vilka nya konsekvenser kan bytet få?',
    idea:
      'Hållbar utveckling väger miljö, ekonomi och sociala villkor mot varandra, och varje val flyttar påverkan någon annanstans. Människans beroende av naturen syns i naturbruk, ekosystemtjänster och vårt ansvar när vi nyttjar naturen som resurs, och du gör en kritisk granskning av information som rör biologi.',
    pitfall: {
      myth: 'Att en åtgärd är hållbar bara för att den kallas miljövänlig.',
      correction:
        'Du måste följa hela kedjan. En glasmugg kräver energi vid tillverkning och disk, så vinsten beror på hur den används.',
    },
    inquiry:
      'Undersökning: jämför två produkter som löser samma behov, till exempel engångsmugg och glasmugg eller plastpåse och tygpåse. Sätt upp vilka steg som ingår från råvara till avfall, och samla in ungefärliga siffror från en tillförlitlig källa för energi, vatten och antal användningar. Räkna ut vid hur många användningar den återanvändbara produkten blir det bättre valet.',
    assessment:
      'Bedömningsunderlag: bedömningen gäller din förmåga att följa hela kedjan, ange vilka antaganden du gjort och skilja på vad källan säger och vad du själv räknat fram. Läraren tittar också på om du kan peka på en konsekvens som flyttar påverkan till ett annat ställe, till exempel diskvattnet.',
  },
  'g7:Ekologi och ekosystem': {
    open:
      'En sjö blir grön av alger efter att gödsel läckt ut från närliggande åkrar. Hur hänger näringsämnena ihop med fiskarna som dör?',
    idea:
      'Ekosystem är sammanlänkade system där energi flödar och näringsämnen cirkulerar, och en förändring fortplantar sig genom flera nivåer. I ekosystemen binds fotosyntes, cellandning, materiens kretslopp och energins flöden samman.',
    pitfall: {
      myth: 'Att mer näring alltid är bra för ett ekosystem.',
      correction:
        'Överflöd av näring kan ge algblomning som förbrukar syre när algerna dör. Då drabbas djur som behöver syre i vattnet.',
    },
    inquiry:
      'Fältstudie: undersök en damm, bäck eller strand och mät pH, temperatur och grumlighet på två ställen, till exempel nära ett utflöde och en bit bort. Notera växter, alger och djur du ser på varje plats och ta ett vattenprov i en genomskinlig flaska mot vit bakgrund. Jämför platserna och föreslå vad som kan förklara skillnaderna.',
    assessment:
      'Bedömningsunderlag: du visar att du kan mäta på ett standardiserat sätt, dokumentera med plats, tid och värde och dra en försiktig slutsats som rymmer osäkerhet. Läraren bedömer om du kan resonera om näringsämnenas väg genom ekosystemet och om du skiljer på ett samband du sett och en orsak du tror dig veta.',
  },
  'g7:Kroppens system': {
    open:
      'Du är ute i kyla och kroppstemperaturen hålls ändå nära 37 grader. Vilka system samverkar för att hålla balansen?',
    idea:
      'Organsystem samverkar för att hålla kroppens inre miljö stabil, och homeostas bygger på återkoppling som justerar när något avviker.',
    pitfall: {
      myth: 'Att kroppen håller en fast temperatur utan att något behöver regleras.',
      correction:
        'Temperaturen hålls stabil genom aktiva motåtgärder: du huttrar för att bilda värme och svettas för att kyla av.',
    },
    inquiry:
      'Laboration: undersök kroppens reglering av värme. Mät hudtemperaturen på handryggen med en digital termometer inomhus, efter två minuter med handen i kallt vatten och efter två minuter med handen i varmt vatten. Mät också puls och upplevd temperatur före och efter. Jämför värdena och förklara vad som händer i blodkärlen och varför känslan inte alltid stämmer med temperaturen.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du kan beskriva homeostas som ett reglersystem med sensor, signal och åtgärd, inte som en egenskap kroppen "bara har". Underlaget ska visa att du väntar rätt tid mellan mätningarna, redovisar alla värden och kan förklara varför huden kan kännas varm trots att den svalnat.',
  },
  'g7:Evolution och mångfald': {
    open:
      'En fågelpopulation på en isolerad ö har efter många generationer fått annorlunda näbbar. Hur kan det ha gått till utan att någon planerat det?',
    idea:
      'Evolution sker när ärftlig variation möter urval, så att vissa egenskaper blir vanligare i populationen över generationer.',
    pitfall: {
      myth: 'Att individer utvecklar nya egenskaper när de behöver dem.',
      correction:
        'Förändringen sker i populationen, inte hos individen. Individer med fördelaktig variation får fler avkommor, och andelen ökar.',
    },
    inquiry:
      'Modellförsök: sprid ut hundra färgade papperslappar, hälften gröna och hälften röda, på en grön gräsmatta och en röd grusyta. Låt en kamrat plocka tio lappar på tio sekunder utan att titta noga, räkna hur många av varje färg som blev kvar och upprepa fem gånger. Räkna andelen gröna lappar för varje omgång och rita en kurva över hur andelen förändras.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du kan förklara modellens roll – att färgen står för ärftlig variation och plockningen för urval – och om du kan peka på vad modellen inte fångar, till exempel att verkliga individer får olika många avkommor. Du ska kunna skilja på förändring i populationen och förändring hos en individ.',
  },
  'g8:Genetik och arv': {
    open:
      'Två föräldrar med bruna ögon får ett barn med blå ögon. Hur kan en egenskap som föräldrarna inte visar dyka upp hos barnet?',
    idea:
      'Arv bygger på gener som finns i två varianter, och en recessiv variant kan bäras utan att synas och bli synlig när båda föräldrarna för den vidare. Arvsmassan bär egenskaperna, och förhållandet mellan arv och miljö avgör hur de kommer till uttryck.',
    pitfall: {
      myth: 'Att ett barn ärver en blandning av föräldrarnas egenskaper.',
      correction:
        'Gener ärvs som enheter, inte som färg som blandas. Därför kan ett barn få en egenskap som ingen av föräldrarna visar.',
    },
    inquiry:
      'Modellförsök: simulera arv med två mynt eller två påsar med röda och vita pärlor, en för varje förälder. Dra en pärla från varje påse till varje avkomma, upprepa hundra gånger och räkna hur många avkommor som blir röd-röd, röd-vit och vit-vit. Jämför dina resultat med det förväntade förhållandet och förklara varför utfallet varierar mellan grupper.',
    assessment:
      'Bedömningsunderlag: bedömningen gäller om du kan koppla modellen till gener, alleler och dominans, om du redovisar både dina egna och de förväntade siffrorna och om du kan förklara avvikelsen utan att kalla den ett fel. Läraren tittar också på om du kan använda modellen för att förklara hur en recessiv egenskap kan dyka upp hos ett barn.',
  },
  'g8:Fortplantning och hormoner': {
    open:
      'Under puberteten förändras kroppen på flera sätt samtidigt. Vilka hormoner ligger bakom, och varför sker förändringarna gradvis?',
    idea:
      'Hormoner är signalsubstanser som reglerar kroppens utveckling, och puberteten styrs av ett samspel mellan hjärnan och könskörtlarna. Reproduktion och sexualitet rör relationer, ansvar, samtycke och ömsesidighet, och preventivmedel förebygger sexuellt överförbara sjukdomar.',
    pitfall: {
      myth: 'Att puberteten börjar vid en bestämd ålder för alla.',
      correction:
        'Puberteten startar vid olika ålder och utvecklas i olika takt. Variationen är normal och påverkas av arv och miljö.',
    },
    inquiry:
      'Undersökning: samla in anonyma data om när puberteten började i klassen, till exempel ålder för första tecknen, utan namn och med möjlighet att hoppa över frågan. Gör ett stapeldiagram över spridningen och jämför med hur puberteten beskrivs i läroboken. Diskutera sedan varför en spridning på flera år är förväntad och vilka faktorer som kan påverka den.',
    assessment:
      'Bedömningsunderlag: läraren bedömer hur du hanterar känsliga uppgifter – anonymitet, frivillighet och att ingen pekas ut – och om du kan redovisa spridning i stället för ett medelvärde som döljer variationen. Du ska kunna koppla resultatet till hormoner och till samspelet mellan arv och miljö utan att dra slutsatser om enskilda personer.',
  },
  'g8:Ekosystem och hållbarhet': {
    open:
      'En skog avverkas och marken används till jordbruk. Vilka ekosystemtjänster försvinner, och vad betyder det för människor längre fram?',
    idea:
      'Biologisk mångfald ger ekosystemen motståndskraft, och förlust av arter kan minska de tjänster som människor är beroende av. Hållbar utveckling handlar om hur vi på individ- och samhällsnivå kan främja biologisk mångfald och ekosystemtjänster.',
    pitfall: {
      myth: 'Att en art kan försvinna utan att det spelar någon roll så länge andra finns kvar.',
      correction:
        'Arter är kopplade till varandra i näringsvävar. En försvunnen art kan påverka pollinering, nedbrytning och vattenrening.',
    },
    inquiry:
      'Fältstudie: jämför artrikedomen i två biotoper, till exempel en klippt gräsmatta och en äng, med samma metod på båda platserna. Lägg ut en ruta på en kvadratmeter, räkna antalet växtarter och insektsgrupper i tio minuter och fotografera det du inte kan bestämma. Upprepa på tre rutor per plats och jämför medelvärdena.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du använder samma metod och samma tid på båda platserna, om du redovisar alla rutor och inte bara den som passar din slutsats, och om du kan koppla skillnaden i artrikedom till ekosystemtjänster som pollinering och vattenrening. Starkt underlag visar att du kan föreslå vad som skulle behövas för att bli säkrare.',
  },
  'g8:Vetenskapligt arbetssätt i biologi': {
    open:
      'Du vill ta reda på om växter växer bättre i ljust eller mörkt. Hur utformar du undersökningen så att slutsatsen verkligen håller?',
    idea:
      'En undersökning prövar en hypotes genom att ändra en variabel i taget och jämföra med en kontroll. Du formulerar undersökningsbara frågor, planerar och utför fältstudier och experiment samt dokumenterar med rapporter.',
    pitfall: {
      myth: 'Att ett försök som ger ett tydligt resultat bevisar sambandet.',
      correction:
        'Ett enda försök kan påverkas av slump och andra faktorer. Upprepning och kontroll behövs innan du drar en slutsats.',
    },
    inquiry:
      'Laboration: planera och genomför ett växtförsök från fråga till slutsats. Ställ frågan om ljuset påverkar tillväxten, välj sex lika stora plantor, låt tre stå i ljus och tre i en kartong med hål, och håll vatten, jord och temperatur lika. Mät höjden varje dag i två veckor, för dagbok och rita ett diagram. Skriv en kort rapport med fråga, hypotes, metod, resultat och slutsats.',
    assessment:
      'Bedömningsunderlag: detta är den samlade bedömningen av undersökande arbete. Läraren tittar på om frågan går att undersöka, om du ändrar bara en faktor, om du har en kontrollgrupp, om mätningarna är gjorda på samma sätt och om slutsatsen håller sig inom det ditt resultat faktiskt visar. Rapporten ska också nämna felkällor och en förbättring.',
  },
  'g9:Genetik och bioteknik': {
    open:
      'Ett gentest kan visa risken för en sjukdom långt innan några symtom finns. Vilka möjligheter och vilka etiska problem följer med det?',
    idea:
      'Genteknik gör det möjligt att läsa och ändra arvsmassa, och tillämpningarna kräver etiska överväganden om integritet, nytta och risk. Gentekniska metoder ger möjligheter men reser också risker och etiska frågor.',
    pitfall: {
      myth: 'Att en gen bestämmer en egenskap helt och hållet.',
      correction:
        'De flesta egenskaper påverkas av många gener och av miljön. Ett gentest visar risk, inte ett säkert utfall.',
    },
    inquiry:
      'Laboration: utvinna DNA ur jordgubbar. Mosa en jordgubbe med lite salt och vatten, tillsätt några droppar diskmedel och rör försiktigt, filtrera genom en sil och häll försiktigt iskall sprit ovanpå filtratet. DNA:t syns som ett vitt, trådigt skikt. Dokumentera varje steg med bild och förklara vad salt, diskmedel och sprit gör i processen.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du kan förklara metoden steg för steg och varför varje steg behövs, inte bara att det blev ett resultat. Underlaget ska också visa att du kan resonera etiskt om vad det innebär att kunna läsa och ändra arvsmassa, och att du skiljer på vad tekniken kan göra och vad som är rimligt att göra.',
  },
  'g9:Evolution': {
    open:
      'Bakterier blir resistenta mot antibiotika trots att läkemedlet dödar dem. Hur kan motståndskraft uppstå och spridas så snabbt?',
    idea:
      'Urval verkar på ärftlig variation, och kort generationstid gör att evolution kan ske snabbt hos mikroorganismer.',
    pitfall: {
      myth: 'Att bakterier blir resistenta genom att vänja sig vid antibiotika.',
      correction:
        'Resistens uppstår genom att individer med motståndskraftig variation överlever och förökar sig. Antibiotikan väljer ut dem, den skapar dem inte.',
    },
    inquiry:
      'Modellförsök: simulera antibiotikaresistens med pärlor och en tärning. Låt hundra pärlor vara bakterier, varav tio är röda och resistenta. Slå tärningen för varje omgång: vid 1–4 dör hälften av de känsliga, vid 5–6 förökar sig alla kvarvarande. Räkna andelen resistenta efter varje omgång och rita hur den förändras. Variera sedan hur ofta behandlingen ges och jämför kurvorna.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du kan förklara att resistensen fanns före behandlingen och att urvalet bara ändrar andelen, samt om du kan resonera om vad som händer när behandlingen avbryts för tidigt. Underlaget ska visa att du kan skilja på modell och verklighet, till exempel att verkliga bakterier inte förökar sig i fasta steg.',
  },
  'g9:Människans fysiologi': {
    open:
      'Du dricker mycket vatten en varm dag och behöver nästan inte kissa. Hur reglerar kroppen vätskebalansen?',
    idea:
      'Fysiologisk reglering bygger på återkoppling mellan sensorer, signalsubstanser och organ som justerar funktionen. Virus och bakterier sprids genom smittspridning, och antibiotikaresistens gör infektioner svårare att behandla. Psykisk och fysisk hälsa påverkas av levnadsförhållanden, kost, sömn, motion och stress.',
    pitfall: {
      myth: 'Att njurarna arbetar isolerat från resten av kroppen.',
      correction:
        'Njurarna styrs av hormoner som svarar på kroppens vätskebalans. De är en del av ett reglersystem, inte en fristående pump.',
    },
    inquiry:
      'Laboration: undersök hur kroppen svarar på vätskebrist och vätsketillskott under en skoldag. Väg dig före och efter ett träningspass, notera hur mycket du dricker, mät pulsen i vila och räkna antalet toalettbesök. Jämför dagarna och förklara vad kroppen gör för att hålla vätskebalansen och varför vikten sjunker trots att du inte gått ner i fett.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du kan beskriva regleringen som ett system med njurar, hormoner och hjärna, och om du kan skilja på vätskeförlust och viktminskning. Underlaget ska visa att du redovisar dina egna mätvärden, att du inte drar slutsatser om andra och att du kan föreslå vad som skulle göra mätningen säkrare.',
  },
  'g9:Ekosystem och miljö': {
    open:
      'Ett övergödningstillstånd i Östersjön ger syrefria bottnar. Hur kan en förändring på land påverka livet långt ute till havs?',
    idea:
      'Miljöpåverkan följer flöden av vatten, näring och energi, och effekterna syns ofta långt från källan. Du tränar informationssökning, kritisk granskning och argumentation i aktuella frågor om miljö och hälsa.',
    pitfall: {
      myth: 'Att lokala utsläpp bara påverkar den plats där de släpps ut.',
      correction:
        'Näring och föroreningar transporteras med vatten och luft. Effekterna kan därför uppstå långt bort och långt senare.',
    },
    inquiry:
      'Fältstudie med modell: undersök övergödning i två vattenprover, ett från en damm och ett från kranen. Mät pH och grumlighet och tillsätt några droppar näringslösning till hälften av proverna. Låt dem stå ljust i en vecka och jämför färg och grumlighet varje dag. Rita ett diagram över förändringen och koppla den till algblomning och syrebrist.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du har en kontroll och en försöksgrupp, om du mäter på samma sätt varje dag och om du kan förklara kedjan från näring till syrebrist med stöd i dina egna mätningar. För högre bedömning ska du kunna väga två förklaringar mot varandra och argumentera för vilken dina data stöder mest.',
  },
  'g9:Biologins metoder och modeller': {
    open:
      'En modell visar hur blodet flödar genom hjärtat med pilar och rör. Vad kan modellen visa, och vad döljer den?',
    idea:
      'Modeller förenklar ett system för att göra det begripligt, och en modells gränser avgör vilka slutsatser den kan bära. Förklaringsmodellernas historiska framväxt, användbarhet och föränderlighet visar hur biologisk kunskap utvecklas.',
    pitfall: {
      myth: 'Att en modell är en exakt kopia av verkligheten.',
      correction:
        'En modell väljer bort detaljer medvetet. Att den fungerar för att förklara ett fenomen betyder inte att den stämmer i alla avseenden.',
    },
    inquiry:
      'Undersökning: jämför två modeller av samma sak, till exempel en ritning av hjärtat och en fysisk modell med klaffar. Gör en tabell med tre kolumner: vad modellen visar, vad den döljer och vad den skulle behöva för att förklara ett fenomen du väljer, som blodet som rinner åt ett håll. Pröva sedan din förklaring mot en kamrat.',
    assessment:
      'Bedömningsunderlag: läraren bedömer om du kan avgöra vad en modell är användbar för och var dess gräns går, och om du kan föreslå hur modellen skulle behöva ändras för ett annat syfte. Starkt underlag visar att du kan resonera om varför biologiska förklaringsmodeller har ändrats historiskt och varför de fortfarande kan vara användbara.',
  },
};
