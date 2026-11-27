// Ämnesdidaktik för samhällskunskap, religionskunskap, historia och geografi.
// Varje ämne har ett eget analyssätt: aktörer och intressen, inifrån- och
// utifrånperspektiv, orsak och verkan över tid samt plats, process och skala.

export const samhalleSubjects = {
  samhallskunskap: {
    essence:
      'Samhällskunskap undersöker hur människor lever tillsammans, hur beslut fattas och hur makt fördelas. Ämnet tränar dig i att skilja på fakta, åsikter och olika perspektiv.',
    why:
      'Området hjälper dig att förstå nyheter, privatekonomi, demokrati och rättigheter. Det gör det möjligt att delta i samhället och granska makt på ett sakligt sätt.',
    connection:
      'Samhällskunskap finns i elevrådet, val, skatter, lagar, nyhetsflöden och internationella konflikter. Ett beslut kan vara lagligt men fortfarande ifrågasättas etiskt.',
    method: 'aktör–intresse–konsekvens',
    worked: ['Identifiera frågan', 'Kartlägg aktörer och intressen', 'Samla belägg', 'Jämför konsekvenser', 'Dra en slutsats'],
    bands: {
      lag: {
        focus:
          'Du samtalar om regler, roller och rättigheter i skolan och familjen. Du lär dig lyssna på andra och förklara varför en regel finns.',
        steps: [
          'Berätta vad frågan eller regeln handlar om.',
          'Bestäm vilka som berörs.',
          'Jämför vad de olika personerna vill.',
          'Förklara vad du tycker och varför.',
        ],
        check: 'Fråga dig: har jag lyssnat på någon som tycker annorlunda?',
        realWorld: 'När klassen bestämmer regler, när du handlar med egna pengar eller ser en nyhet.',
        questions: [
          'Varför finns den här regeln?',
          'Vem blir hjälpt och vem blir hindrad av regeln?',
        ],
        misconceptions: [
          { myth: 'Den som bestämmer får göra precis som den vill.', correction: 'Även den som bestämmer måste följa lagar och regler. Demokrati handlar om att makt ska vara begränsad och granskas.' },
          { myth: 'Alla som tycker olika har fel.', correction: 'Människor kan ha olika intressen och ändå ha rimliga skäl. Man kan jämföra argument utan att förlöjliga någon.' },
        ],
      },
      mellan: {
        focus:
          'Du undersöker demokrati, riksdag, regering, medier och privatekonomi. Du börjar jämföra intressen och förklara konsekvenser av beslut.',
        steps: [
          'Identifiera frågan och vilka aktörer som berörs.',
          'Ta reda på vad aktörerna vill och varför.',
          'Samla belägg från minst två källor och skilj på fakta och åsikt.',
          'Jämför möjliga beslut och förklara vilka konsekvenser de får.',
        ],
        check: 'Fråga dig: vems perspektiv saknas i min beskrivning?',
        realWorld: 'När kommunen bygger en väg, när du jämför abonnemang eller när en nyhet vinklas.',
        questions: [
          'Vilka får bära kostnaden för beslutet?',
          'Hur skulle beslutet kunna se ut om ett annat parti fick bestämma?',
        ],
        misconceptions: [
          { myth: 'Skatt är bara en kostnad för den som betalar.', correction: 'Skatt finansierar skola, vård, rättsväsende och infrastruktur. Frågan är hur mycket som ska finansieras gemensamt och hur.' },
          { myth: 'En lag är alltid detsamma som moral.', correction: 'Lagar bygger delvis på moral, men allt som är lagligt är inte etiskt och allt som är oetiskt är inte olagligt.' },
        ],
      },
      hog: {
        focus:
          'Du analyserar ideologier, rättssystem, välfärd, globalisering och maktfördelning. Du använder begrepp för att förklara samhällsförändringar och värdera argument.',
        steps: [
          'Avgränsa frågan och identifiera aktörer, institutioner och intressen.',
          'Samla belägg och skilj på beskrivning, förklaring och värdering.',
          'Jämför minst två perspektiv och deras konsekvenser för olika grupper.',
          'Dra en slutsats och redovisa vilka värden och antaganden den vilar på.',
        ],
        check: 'Fråga dig: vilken förklaring väljer jag, och vilka alternativa förklaringar finns?',
        realWorld: 'När du granskar valdebatt, välfärd, migration, kriminalpolitik eller globala produktionskedjor.',
        questions: [
          'Vilken maktfördelning förutsätter din lösning?',
          'Vilka långsiktiga konsekvenser är lätta att missa?',
        ],
        misconceptions: [
          { myth: 'Demokrati betyder att majoriteten alltid får bestämma.', correction: 'Demokrati innebär också rättssäkerhet, yttrandefrihet och skydd för minoriteter. Majoriteten får inte kränka grundläggande rättigheter.' },
          { myth: 'Ekonomi och politik är separata system.', correction: 'Politiska beslut påverkar ekonomin, och ekonomiska förhållanden påverkar vilket politiskt handlingsutrymme som finns.' },
        ],
      },
    },
  },

  religionskunskap: {
    essence:
      'Religionskunskap undersöker hur människor skapar mening, tillhörighet och etiska riktlinjer. Ämnet handlar om att förstå religioner och livsåskådningar i deras sammanhang, inte om att välja en tro.',
    why:
      'Området hjälper dig att förstå människors motiv, högtider, symboler och etiska dilemman. Det tränar respektfull analys och förmågan att skilja på kunskap om en religion och personlig övertygelse.',
    connection:
      'Religion och livsåskådning finns i kalendern, medier, konst, lagstiftning och samtal om livets stora frågor. Samma handling kan få olika betydelse beroende på tro, kultur och sammanhang.',
    method: 'inifrån- och utifrånperspektiv',
    worked: ['Beskriv företeelsen', 'Sätt den i sammanhang', 'Jämför tolkningar', 'Analysera etiskt', 'Reflektera'],
    bands: {
      lag: {
        focus:
          'Du lär dig om högtider, symboler och berättelser. Du samtalar om rätt och fel och om hur människor kan tro olika saker.',
        steps: [
          'Berätta vad högtiden eller symbolen är.',
          'Ta reda på hur den används av människor.',
          'Jämför med något du känner igen.',
          'Berätta vad du tänker och varför.',
        ],
        check: 'Fråga dig: beskriver jag det jag vet, eller det jag tror?',
        realWorld: 'När du firar en högtid, ser en symbol eller pratar om vad som är rättvist.',
        questions: [
          'Varför firar människor den här högtiden?',
          'Vad betyder symbolen för den som använder den?',
        ],
        misconceptions: [
          { myth: 'Alla i en religion tror likadant.', correction: 'Inom varje religion finns olika traditioner och tolkningar. Man kan inte tala om alla troende som en enda grupp.' },
          { myth: 'Religionskunskap handlar om att välja tro.', correction: 'Ämnet handlar om att förstå och jämföra religioner och livsåskådningar. Du behöver inte tro för att lära dig om dem.' },
        ],
      },
      mellan: {
        focus:
          'Du jämför religioner och livsåskådningar. Du undersöker ritualer, heliga texter och hur religion kan påverka vardag och samhälle.',
        steps: [
          'Beskriv företeelsen med egna ord.',
          'Ta reda på dess plats i traditionen och i människors vardag.',
          'Jämför med en annan tradition utan att göra en till norm.',
          'Förklara vad likheten och skillnaden kan bero på.',
        ],
        check: 'Fråga dig: beskriver jag inifrån eller utifrån, och vem får komma till tals?',
        realWorld: 'När du läser om högtider i nyheter, besöker en helig plats eller diskuterar religionsfrihet.',
        questions: [
          'Varför kan samma ritual betyda olika saker för olika människor?',
          'Hur påverkar religion vardagen för någon som inte är troende?',
        ],
        misconceptions: [
          { myth: 'En religion har en enda tolkning.', correction: 'Samma tradition rymmer ofta flera riktningar och tolkningar. Skillnader kan handla om historia, kultur och auktoritet.' },
          { myth: 'Religion hör bara till det privata.', correction: 'Religion påverkar också lagar, helgdagar, skolor och debatt. Den finns både privat och offentligt.' },
        ],
      },
      hog: {
        focus:
          'Du analyserar tolkningar, sekularisering, religionsfrihet och etiska modeller. Du förklarar hur samma tradition kan rymma olika tolkningar och hur religion samspelar med samhälle.',
        steps: [
          'Beskriv företeelsen och dess historiska och kulturella sammanhang.',
          'Jämför tolkningar inom och mellan traditioner.',
          'Analysera frågan med en etisk modell och redovisa modellens gränser.',
          'Reflektera över egna antaganden och vad du inte kan veta.',
        ],
        check: 'Fråga dig: vilken etisk modell använder jag, och vad skulle en annan modell säga?',
        realWorld: 'När du diskuterar religionsfrihet, sekularisering, identitet eller etiska dilemman i vården.',
        questions: [
          'Vilka skäl har en troende respektive en sekulär person i den här frågan?',
          'Kan en handling vara rätt i en tradition och fel i en annan? Vad avgör?',
        ],
        misconceptions: [
          { myth: 'Sekularisering betyder att religion försvinner.', correction: 'Sekularisering innebär att religionens roll i stat och offentlighet förändras. Religion kan fortfarande vara viktig för individer och grupper.' },
          { myth: 'Etik är bara personliga åsikter.', correction: 'Etik bygger på argument och modeller som kan prövas. Man kan diskutera vilka skäl som är hållbara, även när man inte enas.' },
        ],
      },
    },
  },

  historia: {
    essence:
      'Historia undersöker hur människor, samhällen och idéer förändras över tid. Historiska källor är spår från det förflutna och måste tolkas med hänsyn till vem som skapat dem och varför.',
    why:
      'Området hjälper dig att förstå varför samhället ser ut som det gör. Det tränar källkritik, orsaksanalys och förmågan att skilja på vad som hände och hur det har berättats.',
    connection:
      'Historia finns i gatunamn, museer, lagar, språk och familjens berättelser. Nutida debatter om välfärd eller migration har ofta historiska rötter.',
    method: 'orsak–verkan och källkritik',
    worked: ['Placera i tid och rum', 'Identifiera aktörer och strukturer', 'Jämför källor', 'Förklara orsak och verkan', 'Bedöm det osäkra'],
    bands: {
      lag: {
        focus:
          'Du möter berättelser om människor och händelser nära dig. Du lär dig placera saker i tid och ställa frågor om varför något hände.',
        steps: [
          'Berätta vad som hände och när det hände.',
          'Bestäm vem som var med.',
          'Fråga varför det hände.',
          'Jämför med hur det är idag.',
        ],
        check: 'Fråga dig: vet jag det här för att jag sett det, eller för att någon berättat det?',
        realWorld: 'När du hör morföräldrars berättelser, ser gamla fotografier eller besöker ett museum.',
        questions: [
          'Varför tror du att det blev så?',
          'Vems berättelse hör vi, och vems hör vi inte?',
        ],
        misconceptions: [
          { myth: 'Historia är bara årtal.', correction: 'Årtal hjälper oss hålla ordning, men historia handlar om människor, beslut, orsaker och konsekvenser.' },
          { myth: 'Det som står i en bok är alltid sant.', correction: 'Böcker bygger på urval och tolkning. Man behöver fråga vem som skrivit, när och varför.' },
        ],
      },
      mellan: {
        focus:
          'Du arbetar med nordisk och europeisk historia, makt, handel och levnadsvillkor. Du börjar jämföra källor och förklara orsaker och konsekvenser.',
        steps: [
          'Placera händelsen i tid och rum.',
          'Identifiera aktörer och deras intressen.',
          'Jämför minst två källor och fundera på vem som skapat dem.',
          'Förklara vad som orsakade händelsen och vad den ledde till.',
        ],
        check: 'Fråga dig: vilka källor finns, och vilka saknas?',
        realWorld: 'När du läser om vikingatiden, reformationen eller varför människor emigrerade.',
        questions: [
          'Vilken orsak väger tyngst, och varför?',
          'Hur skulle bilden förändras om vi hade källor från en annan grupp?',
        ],
        misconceptions: [
          { myth: 'En enda källa räcker som bevis.', correction: 'Källor kan vara ensidiga eller felaktiga. Man jämför flera källor och bedömer deras syfte och närhet till händelsen.' },
          { myth: 'En händelse har alltid en enda orsak.', correction: 'Stora förändringar har oftast flera orsaker som samverkar: ekonomiska, politiska, sociala och kulturella.' },
        ],
      },
      hog: {
        focus:
          'Du analyserar revolutioner, imperialism, världskrig, demokratisering och globalisering. Du väger olika förklaringar mot varandra och diskuterar historiebruk.',
        steps: [
          'Placera händelsen i tid, rum och sammanhang.',
          'Identifiera aktörer, strukturer och intressen.',
          'Jämför källor och bedöm deras trovärdighet och syfte.',
          'Väg olika orsaksförklaringar och diskutera vad som är osäkert.',
        ],
        check: 'Fråga dig: vilken förklaring väljer jag, och vad förklarar den inte?',
        realWorld: 'När du bedömer debatter om minnesmärken, krig, välfärd eller historiebruk i medier.',
        questions: [
          'Vem tjänar på att historien berättas på ett visst sätt?',
          'Vilka strukturer gjorde handlingen möjlig, inte bara trolig?',
        ],
        misconceptions: [
          { myth: 'Historien upprepar sig.', correction: 'Historien upprepar sig inte automatiskt. Däremot kan liknande strukturer och val leda till liknande konsekvenser under nya förhållanden.' },
          { myth: 'Historiebruk är samma sak som propaganda.', correction: 'Historiebruk är all användning av historia, till exempel i museer, lagar och identitet. Det kan vara sakligt eller manipulerande.' },
        ],
      },
    },
  },

  geografi: {
    essence:
      'Geografi undersöker samband mellan människor, platser och natur. Ämnet kombinerar kartor, naturprocesser och samhällsfrågor för att förklara varför platser ser ut som de gör.',
    why:
      'Området hjälper dig att förstå klimat, resurser, befolkning och hållbarhet. Det tränar förmågan att läsa kartor, jämföra platser och se konsekvenser av människors val.',
    connection:
      'Geografi finns i matens resa, väder, resor, stadsplanering och klimatdebatt. En vara kan vara billig i butiken men få stora konsekvenser för människor och miljö någon annanstans.',
    method: 'plats, process och skala',
    worked: ['Hitta platsen', 'Beskriv natur och människa', 'Förklara processen', 'Jämför skalor', 'Föreslå en lösning'],
    bands: {
      lag: {
        focus:
          'Du lär dig läsa enkla kartor och beskriva platser nära dig. Du undersöker väder, årstider och hur människor använder mark och vatten.',
        steps: [
          'Hitta platsen på en karta.',
          'Beskriv vad du ser: vatten, skog, hus och vägar.',
          'Berätta hur människor använder platsen.',
          'Jämför med en plats du känner igen.',
        ],
        check: 'Fråga dig: vad visar kartan, och vad visar den inte?',
        realWorld: 'När du följer en karta till skolan, tittar på vädret eller ser var maten kommer ifrån.',
        questions: [
          'Varför bor människor just här?',
          'Hur påverkar årstiderna platsen?',
        ],
        misconceptions: [
          { myth: 'Kartan är en exakt bild av verkligheten.', correction: 'Kartan är en förenkling med symboler och skala. Den visar vissa saker och utelämnar annat.' },
          { myth: 'Väder och klimat är samma sak.', correction: 'Väder är vad som händer idag. Klimat är det vanliga vädret under många år på en plats.' },
        ],
      },
      mellan: {
        focus:
          'Du kopplar ihop naturprocesser, klimat, resurser och människors levnadsvillkor. Du börjar förklara varför en plats är sårbar eller rik på resurser.',
        steps: [
          'Hitta platsen och beskriv dess läge med kartans hjälp.',
          'Identifiera naturresurser, klimat och mänsklig aktivitet.',
          'Förklara hur natur och människa påverkar varandra.',
          'Jämför med en annan plats och diskutera konsekvenser.',
        ],
        check: 'Fråga dig: vilken skala jämför jag på, och vad missar jag då?',
        realWorld: 'När du jämför länder, följer en naturkatastrof eller funderar på varför en stad växer.',
        questions: [
          'Varför drabbas vissa platser hårdare av samma händelse?',
          'Hur påverkar en förändring på en plats människor någon annanstans?',
        ],
        misconceptions: [
          { myth: 'Rikedom beror bara på naturresurser.', correction: 'Ekonomi påverkas också av historia, institutioner, utbildning, handel och maktförhållanden.' },
          { myth: 'Miljöproblem är alltid lokala.', correction: 'Utsläpp och resursanvändning får konsekvenser långt utanför platsen, till exempel genom klimat och globala produktionskedjor.' },
        ],
      },
      hog: {
        focus:
          'Du analyserar globala produktionsflöden, migration, klimatförändringar och intressekonflikter. Du använder kartor och modeller för att diskutera hållbara lösningar.',
        steps: [
          'Avgränsa platsen och bestäm vilken skala som är relevant.',
          'Identifiera naturliga och mänskliga faktorer och deras samband.',
          'Analysera processer, flöden och intressekonflikter.',
          'Värdera lösningar mot olika gruppers behov och hållbarhet.',
        ],
        check: 'Fråga dig: vem vinner och vem förlorar på den lösning jag föreslår?',
        realWorld: 'När du granskar klimatpolitik, gruvprojekt, migration eller varför en vara är billig.',
        questions: [
          'Hur ser sambandet ut mellan lokal handling och global konsekvens?',
          'Vilka antaganden ligger bakom befolkningsprognosen?',
        ],
        misconceptions: [
          { myth: 'Klimatförändringen beror bara på naturliga faktorer.', correction: 'Naturliga faktorer påverkar klimatet, men forskningen visar att den snabba uppvärmningen sedan 1900-talet främst drivs av mänskliga utsläpp.' },
          { myth: 'En karta ger en neutral bild av en konflikt.', correction: 'Kartor gör urval: gränser, namn och vad som visas kan gynna en part. Kartan måste läsas källkritiskt.' },
        ],
      },
    },
  },
};
