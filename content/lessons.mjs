// Bygger den färdiga lektionen som visas i Studiefliken. Lektionen är
// ämnesdidaktiskt strukturerad och använder områdets Lgr22-sammanfattning och
// nyckelbegrepp. AI-coachen används aldrig för att skapa eller fylla lektionen.
// Utvalda områden kan ha en färdigskriven, lärarledd lektion som då används i
// stället för den generiska mallen.

import { getFeaturedLesson } from './featured-swedish.mjs';
import { buildTeacherLesson, getOwnConceptEntry } from './teaching/index.mjs';
import { buildLanguageLesson } from './sprak/index.mjs';
import { standardizeGrundLesson } from './teaching/standard.mjs';

const BANDS = {
  lag: {
    name: 'årskurs 1–3',
    language: 'Du möter området genom konkreta exempel, bilder och samtal. Det viktigaste är att du kan beskriva vad du ser och göra, och att du vågar förklara med egna ord.',
    thinking: 'Jämför med något du redan känner igen. Berätta vad som händer, varför du tror det och hur du kan visa det för en klasskamrat.',
    step: 'Utgå från ett konkret exempel i klassrummet eller hemma.',
  },
  mellan: {
    name: 'årskurs 4–6',
    language: 'Du förväntas nu koppla ihop flera begrepp, förklara orsaker och konsekvenser och använda området i nya situationer. Skriv och samtala om hur du tänker, inte bara om svaret.',
    thinking: 'Ställ en fråga till innehållet: Varför blir det så? Vad händer om en förutsättning ändras? Jämför två exempel och förklara skillnaden.',
    step: 'Förklara sambandet mellan minst två begrepp med ett eget exempel.',
  },
  hog: {
    name: 'årskurs 7–9',
    language: 'Du förväntas analysera, jämföra och värdera. Förklaringar ska bygga på begrepp och belägg, och du ska kunna skilja på det du vet, det du tror och det som är osäkert.',
    thinking: 'Pröva din förklaring mot ett motexempel. Vilka antaganden gör du? Vilken slutsats håller om förutsättningarna ändras? Förklara både varför och hur.',
    step: 'Analysera ett exempel, lyft ett motargument och dra en välgrundad slutsats.',
  },
};

const TEACHING = {
  matematik: {
    essence: 'Matematik är ett språk för mönster, storlekar, förändring och logiska samband. Det handlar inte bara om att räkna rätt, utan om att välja en metod, förklara varför den fungerar och bedöma om svaret är rimligt.',
    why: 'Området tränar ett sätt att tänka som används när vi jämför priser, mäter, planerar tid, läser statistik och löser problem där svaret inte är givet från början.',
    theory: {
      lag: 'I de lägre årskurserna bygger matematiken på konkret material, tallinjen och samtal om vad tal och räknesätt betyder. Du lär dig att se samband mellan det du gör med föremål och det du skriver med siffror.',
      mellan: 'I mellanstadiet utvecklas metoden till ett system: positionssystemet, bråk, decimaltal, procent, geometri och statistik hänger samman. Att växla mellan olika representationer – bild, tabell, uttryck och text – är en central matematisk förmåga.',
      hog: 'I högstadiet blir matematiken mer abstrakt. Du arbetar med variabler, funktioner, proportionella samband, geometriska bevis och sannolikhet. Då behöver du kunna motivera varje steg och avgöra vilken modell som passar ett problem.',
    },
    connection: 'Matematiken finns i privatekonomin, byggandet, läkemedelsdoser, kartor, spel och samhällsstatistik. Samma procenträkning kan förklara en rea, en ränta och en befolkningsförändring.',
    reasoning: 'När du löser ett matematiskt problem ska du först bestämma vad som efterfrågas, sedan välja representation och metod. Kontrollera till slut med överslag, en annan metod eller ett motexempel.',
    example: 'Du ska köpa en vara som är nedsatt och jämföra två erbjudanden. Då använder du procent, förändringsfaktor och överslag för att avgöra vilket pris som egentligen är lägst.',
    steps: ['Skriv ned vad du vet och vad som efterfrågas.', 'Rita, ställ upp eller gör en tabell som synliggör sambandet.', 'Välj metod och genomför beräkningen steg för steg.', 'Kontrollera rimligheten och förklara varför metoden fungerar.'],
  },
  svenska: {
    essence: 'Svenska är både ett redskap för att förstå och ett sätt att göra sig förstådd. Språkliga val påverkar vad läsaren eller lyssnaren uppfattar, vilket perspektiv som syns och vilken känsla texten förmedlar.',
    why: 'Området tränar läsning, skrivande, samtal och analys. Det hjälper dig att ta till dig kunskap, granska budskap och uttrycka tankar så att andra förstår dem.',
    theory: {
      lag: 'I början handlar svenska om ljud, bokstäver, ord och meningar. Du lär dig att lyssna, berätta och skriva så att mottagaren förstår. Bilder och samtal stöttar förståelsen.',
      mellan: 'I mellanstadiet blir textens syfte och struktur viktig. Du lär dig skillnaden mellan berättande, beskrivande, förklarande och argumenterande text, och du börjar anpassa språket efter mottagare.',
      hog: 'I högstadiet analyserar du hur texter byggs upp, vilka perspektiv som väljs och hur språk kan påverka. Du tränar källkritik, argumentation, litterär analys och ett mer medvetet skrivande.',
    },
    connection: 'Språket finns i allt du läser och skriver: meddelanden, nyheter, recept, avtal, dikter och diskussioner. Att förstå hur en text fungerar gör det lättare att både lära sig och påverka.',
    reasoning: 'Läs först efter helheten och sedan efter detaljer. Fråga vem som har skrivit texten, varför, för vem och vad som utelämnas. I din egen text ska varje stycke ha en uppgift.',
    example: 'När du läser en recension kan du skilja på recensentens åsikt och de belägg som läggs fram. Då kan du själv ta ställning utan att bara upprepa någon annans omdöme.',
    steps: ['Läs eller lyssna på hela texten och markera det viktigaste.', 'Förklara innehållet med egna ord och hitta belägg i texten.', 'Pröva språkliga val och struktur i en egen mening eller text.', 'Läs igenom, ge återkoppling och förbättra det som är otydligt.'],
  },
  engelska: {
    essence: 'Engelska är ett språk för kommunikation mellan människor med olika bakgrund. Att lära sig engelska handlar om att förstå sammanhang, använda ett varierat ordförråd och våga kommunicera även när allt inte är perfekt.',
    why: 'Området gör det möjligt att ta del av texter, samtal, film, musik och information som inte finns på svenska. Det tränar också förmågan att anpassa språket efter mottagare och situation.',
    theory: {
      lag: 'I början lär du dig ljud, ord och enkla fraser genom sånger, bilder och upprepning. Det viktigaste är att våga säga något och att förstå enkla instruktioner.',
      mellan: 'I mellanstadiet bygger du ut ordförrådet och använder grundläggande grammatik för att beskriva, berätta och ställa frågor. Du tränar på att förstå huvudinnehållet även när du inte kan varje ord.',
      hog: 'I högstadiet arbetar du med sammanhängande texter, olika tempus, formellt och informellt språk samt analys av innehåll. Du förväntas argumentera och presentera med tydlig struktur.',
    },
    connection: 'Engelska används i spel, sociala medier, vetenskap, resor och arbetsliv. Ett ord kan betyda olika saker i olika sammanhang, så kontexten är lika viktig som ordboken.',
    reasoning: 'Läs eller lyssna efter helheten först. Gissa okända ord från sammanhanget, leta sedan efter belägg och kontrollera om din tolkning håller. När du skriver ska du läsa högt för att upptäcka otydliga meningar.',
    example: 'När du chattar med någon på engelska kan samma mening låta artig eller ovänlig beroende på ordval och ton. Därför behöver du förstå både ordet och situationen.',
    steps: ['Lyssna eller läs och sammanfatta helheten med egna ord.', 'Markera återkommande ord och använd dem i egna meningar.', 'Bygg en tydlig text eller ett samtal med hjälp av exempel.', 'Jämför med en modell och rätta grammatik, uttal och sammanhang.'],
  },
  biologi: {
    essence: 'Biologi undersöker liv på flera nivåer: celler, organismer, ekosystem och evolution. Biologiska förklaringar bygger på observationer och på att flera nivåer hänger samman.',
    why: 'Området hjälper dig att förstå kroppen, naturen, hälsa och miljö. Det tränar också förmågan att skilja på vad som är observerat, vad som är en hypotes och vad som är en slutsats.',
    theory: {
      lag: 'I de lägre årskurserna undersöker du levande organismer och deras behov. Du lär dig att sortera, observera och beskriva vad som händer i naturen och i kroppen.',
      mellan: 'I mellanstadiet kopplar du ihop celler, organ och ekosystem. Du börjar förstå att en förändring i en del kan påverka helheten, till exempel när en art försvinner ur en näringskedja.',
      hog: 'I högstadiet fördjupar du dig i genetik, evolution, homeostas och ekologi. Du ska kunna förklara mekanismer, inte bara namnge delar, och värdera modeller och vetenskapliga slutsatser.',
    },
    connection: 'Biologi finns i mat, sömn, sjukdomar, jordbruk, klimat och arters överlevnad. Samma principer kan förklara varför en läkemedelsbehandling fungerar och varför en invasiv art hotar ett ekosystem.',
    reasoning: 'Ställ en biologisk fråga och skilj på orsak och verkan. Vilken nivå undersöker du – cell, individ, population eller ekosystem? Kontrollera om förklaringen håller för ett nytt exempel.',
    example: 'Om du blir andfådd när du springer kan du följa syret från lungorna till blodet och cellerna. Då ser du hur flera organsystem samverkar för att kroppen ska fungera.',
    steps: ['Identifiera det biologiska fenomenet och vilken nivå det gäller.', 'Beskriv vad som händer med egna ord och med begrepp.', 'Koppla förklaringen till ett exempel i naturen eller kroppen.', 'Pröva förklaringen mot en ny observation eller ett motexempel.'],
  },
  kemi: {
    essence: 'Kemi förklarar vad ämnen består av och hur de förändras. Kemiska förklaringar använder partikelmodeller: atomer, molekyler, joner och bindningar.',
    why: 'Området hjälper dig att förstå material, mat, medicin, rengöring och miljö. Det tränar också säkerhet, mätning och förmågan att skilja på observation och tolkning.',
    theory: {
      lag: 'I början undersöker du materials egenskaper och enkla blandningar. Du lär dig att sortera, beskriva och ställa frågor om varför olika ämnen beter sig olika.',
      mellan: 'I mellanstadiet införs partikelmodellen. Du kopplar observationer till atomer och molekyler och börjar förstå att massa bevaras vid en kemisk reaktion.',
      hog: 'I högstadiet arbetar du med atomuppbyggnad, periodiska systemet, bindningar, reaktionsformler och energiförändringar. Du ska kunna balansera förklaringar på partikelnivå mot det du ser i laborationen.',
    },
    connection: 'Kemin finns i matlagning, rengöring, batterier, läkemedel och återvinning. När ett ämne brinner eller löses upp förändras inte atomerna – de byter partner och ordning.',
    reasoning: 'Utgå från en observation och fråga vilken partikelförklaring som kan förklara den. Skilj på en blandning och en kemisk reaktion. Kontrollera om massan, atomerna och energin stämmer.',
    example: 'När du löser socker i vatten försvinner sockerkristallerna, men sockret finns kvar som partiklar i lösningen. Det kan du visa genom att smaka och genom att låta vattnet avdunsta.',
    steps: ['Beskriv vad du observerar utan att blanda in en tolkning.', 'Rita en enkel partikelmodell av det som händer.', 'Koppla modellen till begrepp som atom, molekyl eller reaktion.', 'Jämför med ett annat experiment och bedöm om förklaringen håller.'],
  },
  fysik: {
    essence: 'Fysik beskriver naturen med storheter, enheter, mätningar och modeller. En modell är en förenkling som hjälper oss att förklara och förutsäga, men den har alltid gränser.',
    why: 'Området hjälper dig att förstå rörelse, kraft, energi, ljus, ljud och el. Det tränar förmågan att mäta noggrant, ange enheter och bedöma om ett resultat är rimligt.',
    theory: {
      lag: 'I början undersöker du krafter, ljus, ljud och enkla maskiner med konkreta försök. Du lär dig att beskriva vad som händer och att använda ord som kraft, rörelse och energi.',
      mellan: 'I mellanstadiet mäter du hastighet, kraft och energi och bygger enkla kretsar. Du börjar se att en förändring i en del påverkar hela systemet.',
      hog: 'I högstadiet använder du formler och enheter systematiskt. Du analyserar rörelse, elektricitet, vågor och energi med hjälp av modeller och ska kunna förklara varför en beräkning är rimlig.',
    },
    connection: 'Fysiken finns i cykling, elnät, musik, väder och rymden. När du bromsar en cykel omvandlas rörelseenergi till värme, och när du tänder en lampa omvandlas elektrisk energi till ljus och värme.',
    reasoning: 'Bestäm först vilken storhet du undersöker och vilken enhet den mäts i. Rita ett system eller en kraftbild. Sätt in värden med enheter och kontrollera om svaret har rätt storleksordning.',
    example: 'Om du jämför hur långt en boll rullar på olika underlag kan du undersöka friktion. Då måste du hålla andra faktorer lika för att kunna dra en slutsats.',
    steps: ['Läs frågan och bestäm storhet, enhet och systemgräns.', 'Rita en modell, kraftbild eller krets.', 'Genomför mätningen eller beräkningen med enheter.', 'Bedöm osäkerhet och rimlighet och förklara slutsatsen.'],
  },
  samhallskunskap: {
    essence: 'Samhällskunskap undersöker hur människor lever tillsammans, hur beslut fattas och vilka rättigheter och skyldigheter som gäller. Ämnet tränar dig i att skilja på fakta, åsikter och olika perspektiv.',
    why: 'Området hjälper dig att förstå nyheter, privatekonomi, demokrati och rättigheter. Det gör det möjligt att delta i samhället och granska makt på ett sakligt sätt.',
    theory: {
      lag: 'I början samtalar du om regler, roller och rättigheter i skolan och familjen. Du lär dig att lyssna på andra och att förklara varför en regel finns.',
      mellan: 'I mellanstadiet undersöker du demokrati, riksdag, regering, medier och privatekonomi. Du börjar jämföra olika intressen och förklara vilka konsekvenser ett beslut kan få.',
      hog: 'I högstadiet analyserar du ideologier, rättssystem, välfärd, globalisering och maktfördelning. Du ska kunna använda begrepp för att förklara samhällsförändringar och värdera argument.',
    },
    connection: 'Samhällskunskap finns i skolans elevråd, val, skatter, lagar, nyhetsflöden och internationella konflikter. Ett beslut kan vara lagligt men fortfarande ifrågasättas etiskt.',
    reasoning: 'Fråga vem som har makt, vilka som berörs och vilka alternativ som finns. Skilj på beskrivning och värdering. Sök belägg innan du drar en slutsats om ett samhällsproblem.',
    example: 'När en kommun beslutar att bygga en ny väg påverkas boende, trafik, natur och kommunens ekonomi. Du kan analysera beslutet utifrån flera perspektiv i stället för att bara säga att det är bra eller dåligt.',
    steps: ['Identifiera frågan, aktörerna och deras intressen.', 'Samla belägg och skilj på fakta och åsikt.', 'Jämför minst två perspektiv och deras konsekvenser.', 'Dra en slutsats och förklara vilka värden den vilar på.'],
  },
  religionskunskap: {
    essence: 'Religionskunskap undersöker hur människor skapar mening, tillhörighet och etiska riktlinjer. Ämnet handlar om att förstå religioner och livsåskådningar i deras sammanhang, inte om att välja en tro.',
    why: 'Området hjälper dig att förstå människors motiv, högtider, symboler och etiska dilemman. Det tränar respektfull analys och förmågan att skilja på kunskap om en religion och personlig övertygelse.',
    theory: {
      lag: 'I början lär du dig om högtider, symboler och berättelser. Du samtalar om rätt och fel och om hur människor kan tro olika saker.',
      mellan: 'I mellanstadiet jämför du religioner och livsåskådningar. Du undersöker ritualer, heliga texter och hur religion kan påverka vardag och samhälle.',
      hog: 'I högstadiet analyserar du tolkningar, sekularisering, religionsfrihet och etiska modeller. Du ska kunna förklara hur samma tradition kan rymma olika tolkningar och hur religion samspelar med samhälle.',
    },
    connection: 'Religion och livsåskådning finns i kalendern, medier, konst, lagstiftning och samtal om livets stora frågor. Samma handling kan få olika betydelse beroende på tro, kultur och sammanhang.',
    reasoning: 'Beskriv först vad en människa eller tradition faktiskt säger. Skilj på inifrånperspektiv och utifrånperspektiv. Jämför utan att förenkla och reflektera över dina egna antaganden.',
    example: 'En högtid kan handla om både religiös tradition och familjens gemenskap. För att förstå den behöver du ta hänsyn till både troslära och människors vardag.',
    steps: ['Läs om företeelsen och dess historiska och kulturella sammanhang.', 'Jämför likheter och skillnader utan att göra en tradition till norm.', 'Förklara hur människor kan tolka företeelsen olika.', 'Reflektera över vad du själv tänker och vilka skäl du har.'],
  },
  historia: {
    essence: 'Historia undersöker hur människor, samhällen och idéer har förändrats över tid. Historiska källor är spår från det förflutna, och de måste tolkas med hänsyn till vem som skapade dem och varför.',
    why: 'Området hjälper dig att förstå varför samhället ser ut som det gör. Det tränar källkritik, orsaksanalys och förmågan att skilja på vad som hände och hur det har berättats.',
    theory: {
      lag: 'I början möter du berättelser om människor och händelser nära dig. Du lär dig att placera saker i tid och att ställa frågor om varför något hände.',
      mellan: 'I mellanstadiet arbetar du med nordisk och europeisk historia, makt, handel och levnadsvillkor. Du börjar jämföra källor och förklara orsaker och konsekvenser.',
      hog: 'I högstadiet analyserar du revolutioner, imperialism, världskrig, demokratisering och globalisering. Du ska kunna väga olika förklaringar mot varandra och diskutera historiebruk.',
    },
    connection: 'Historia finns i gatunamn, museer, lagar, språk och familjens berättelser. Nutida debatter om till exempel välfärd eller migration har ofta historiska rötter.',
    reasoning: 'Placera händelsen i tid och rum. Identifiera aktörer, intressen och strukturer. Fråga vilka källor som finns, vilka som saknas och hur det påverkar bilden av det förflutna.',
    example: 'En staty kan berätta om vem som fick makt att bestämma över minnet. Genom att undersöka vem som rest den och när kan du förstå mer än vad statyn föreställer.',
    steps: ['Placera händelsen i tid, rum och sammanhang.', 'Identifiera aktörer, orsaker och konsekvenser.', 'Jämför minst två källor eller perspektiv.', 'Förklara vad som är belagt, vad som är tolkat och vad som är osäkert.'],
  },
  geografi: {
    essence: 'Geografi undersöker samband mellan människor, platser och natur. Ämnet kombinerar kartor, naturprocesser och samhällsfrågor för att förklara varför platser ser ut som de gör.',
    why: 'Området hjälper dig att förstå klimat, resurser, befolkning och hållbarhet. Det tränar förmågan att läsa kartor, jämföra platser och se konsekvenser av människors val.',
    theory: {
      lag: 'I början lär du dig att läsa enkla kartor och beskriva platser nära dig. Du undersöker väder, årstider och hur människor använder mark och vatten.',
      mellan: 'I mellanstadiet kopplar du ihop naturprocesser, klimat, resurser och människors levnadsvillkor. Du börjar förklara varför en plats är sårbar eller rik på resurser.',
      hog: 'I högstadiet analyserar du globala produktionsflöden, migration, klimatförändringar och intressekonflikter. Du använder kartor och geografiska modeller för att diskutera hållbara lösningar.',
    },
    connection: 'Geografi finns i matens resa, väder, resor, stadsplanering och klimatdebatt. En vara kan vara billig i butiken men få stora konsekvenser för människor och miljö någon annanstans.',
    reasoning: 'Utgå från en plats och fråga vilka naturliga och mänskliga faktorer som påverkar den. Jämför skalor: lokal, regional och global. Kontrollera om din förklaring tar hänsyn till både natur och samhälle.',
    example: 'När en stad växer kan fler bostäder behövas, men utbyggnaden kan också påverka jordbruksmark, vatten och biologisk mångfald. Därför behöver flera perspektiv vägas samman.',
    steps: ['Hitta platsen på en karta och beskriv dess läge.', 'Identifiera klimat, naturresurser och mänsklig aktivitet.', 'Förklara processer och konsekvenser på flera skalor.', 'Jämför med en annan plats och föreslå en välgrundad lösning.'],
  },
};

const BAND_ORDER = ['lag', 'mellan', 'hog'];
const GRADE_PREFIX = (/** @type {number | string | null | undefined} */ grade) =>
  (grade ? `I årskurs ${grade}` : 'På den här nivån');

function bandFor(grade) {
  if (!grade) return 'mellan';
  if (grade <= 3) return 'lag';
  if (grade <= 6) return 'mellan';
  return 'hog';
}

function conceptText(concepts, area) {
  if (!concepts.length) return `Lägg märke till de viktigaste orden i texten om ${area.title.toLowerCase()} och förklara dem med egna ord.`;
  return `Områdets bärande begrepp är ${concepts.join(', ')}. De är inte lösryckta ord: varje begrepp hjälper dig att beskriva ett samband i ${area.title.toLowerCase()}. När du kan använda begreppen i en egen förklaring har du börjat förstå området på djupet.`;
}

/**
 * Returns a complete, grade-aware lesson for one Lgr22 area.
 * Every subject uses the same six-part teaching structure, while the subject
 * framework supplies the relevant way of thinking and working.
 */
/**
 * @param {Record<string, any>} area @param {Record<string, any>} subject
 * @param {{ grade?: number|null, levelName?: string|null }} [options]
 */
export function buildLesson(area, subject, { grade = null, levelName = null } = {}) {
  const context = {
    area,
    subject,
    grade,
    conceptEntry: (term) => getOwnConceptEntry(subject?.id, term),
  };
  const featured = getFeaturedLesson(subject.id, area.slug, grade);
  if (featured) return standardizeGrundLesson(featured, context);

  // Moderna språk bygger lektionen av språkets eget nivåmaterial.
  const languageLesson = buildLanguageLesson(area, subject, { grade, levelName });
  if (languageLesson) return standardizeGrundLesson(languageLesson, context);

  const teacherLesson = buildTeacherLesson(area, subject, { grade, levelName });
  if (teacherLesson) return standardizeGrundLesson(teacherLesson, context);

  const didactics = TEACHING[subject.id] ?? TEACHING.svenska;
  const concepts = Array.isArray(area.concepts) ? area.concepts.filter(Boolean) : [];
  const band = bandFor(grade);
  const bandInfo = BANDS[band];
  const level = levelName || (grade ? `Årskurs ${grade}` : subject.name);
  const title = area.title.trim();
  const summary = area.summary.trim();
  const why = `${didactics.why} ${bandInfo.language}`;
  const theory = didactics.theory[band] || didactics.theory.mellan;

  return standardizeGrundLesson({
    source: `Lgr22 · ${subject.name} · ${level}`,
    band,
    intro: `${GRADE_PREFIX(grade)} arbetar du med ${title.toLowerCase()}. ${summary} ${why}`,
    figures: [
    ],
    sections: [
      {
        title: 'Introduktion',
        body: `${summary} Området hör till ${subject.name.toLowerCase()} och är en del av den kunskap du behöver för att förstå ${title.toLowerCase()} i ett större sammanhang. ${didactics.essence} Därför är området inte bara en lista med ord: det ger dig ett sätt att ställa frågor, välja metod och förklara det du ser.`,
      },
      {
        title: 'Grundläggande begrepp',
        body: conceptText(concepts, area),
      },
      {
        title: 'Fördjupad teori',
        body: `${theory} I det här området betyder det att du ska gå från att känna igen till att förklara: vad händer, varför händer det och vilka antaganden bygger förklaringen på? ${summary}`,
      },
      {
        title: 'Samband',
        body: `${didactics.connection} ${summary} När du kopplar området till ett annat exempel kan du upptäcka om du har förstått principen eller bara lärt dig ett enskilt fall.`,
      },
      {
        title: 'Tänka själv',
        body: `${didactics.reasoning} ${bandInfo.thinking} Pröva din förklaring: vilket exempel stöder den, vilket exempel motsäger den och vad skulle du behöva undersöka för att bli säkrare?`,
      },
      {
        title: 'Sammanfattning',
        body: `Det viktigaste i ${title.toLowerCase()} är att kunna förklara ${concepts.length ? concepts.join(', ') : 'de centrala begreppen'} och visa hur de hänger samman. ${summary} Kom ihåg att en hållbar förklaring innehåller både ett svar och ett skäl.`,
      },
    ],
    steps: [...didactics.steps, bandInfo.step],
    example: `${didactics.example} Prova att beskriva ett exempel där ${concepts[0] || title.toLowerCase()} spelar roll. ${bandInfo.thinking}`,
    summary: `Kom ihåg: ${summary} Du bör kunna förklara ${concepts.length ? concepts.join(', ') : 'de viktigaste begreppen'} med egna ord och ge ett exempel som visar att du förstår sambandet, inte bara ordet.`,
    concepts,
  }, context);
}

export const lessonBands = BAND_ORDER;
