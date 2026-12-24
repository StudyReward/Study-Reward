// Nivå- och ämnesprofiler för den gemensamma genomgångsstandarden.
//
// Alla lektioner i StudyReward får samma sexdelade struktur. Nivån (årskurs
// eller gymnasienivå) styr hur många och hur krävande fördjupningslager som
// läggs till i den fördjupade förklaringen, i arbetsgången och i exemplen.
// Profilerna nedan är skrivna per ämnesgrupp så att fördjupningen använder
// ämnets egna sätt att resonera i stället för en allmän studietekniktext.

export const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

export function cap(value) {
  const text = clean(value);
  if (!text) return '';
  return /[A-ZÅÄÖ]/.test(text) ? text : `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
}

export const lowerFirst = (value) => {
  const text = clean(value);
  return text ? `${text.charAt(0).toLowerCase()}${text.slice(1)}` : '';
};

export function firstSentence(value, max = 220) {
  const text = clean(value);
  if (!text) return '';
  const match = text.match(/^.*?[.!?](?=\s|$)/);
  const sentence = (match ? match[0] : text).trim();
  return sentence.length > max ? `${sentence.slice(0, max - 1).trim()}…` : sentence;
}

export function sentences(value) {
  const text = clean(value);
  if (!text) return [];
  return text
    .split(/(?<=[.!?])\s+(?=[A-ZÅÄÖ0-9"»])/)
    .map(clean)
    .filter((item) => item.length >= 12);
}

export function truncate(value, max = 160) {
  const text = clean(value);
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}…`;
}

export function stripStepNumber(label) {
  return clean(label).replace(/^\s*(?:steg\s*)?\d+\s*[.):-]\s*/i, '');
}

export const uniqueStrings = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    const text = clean(item);
    if (!text || seen.has(text)) return false;
    seen.add(text);
    return true;
  });
};

function pickVariant(list, seed) {
  let hash = 0;
  for (const char of String(seed)) hash = (hash * 31 + char.charCodeAt(0)) % 1000003;
  return list[hash % list.length];
}

const SUBJECT_GROUPS = {
  matematik: 'matematik',
  'matematik-fortsattning': 'matematik',
  biologi: 'natur',
  kemi: 'natur',
  fysik: 'natur',
  naturkunskap: 'natur',
  geografi: 'samhalle',
  svenska: 'sprak',
  'svenska-som-andrasprak': 'sprak',
  engelska: 'sprak',
  spanska: 'sprak',
  franska: 'sprak',
  tyska: 'sprak',
  italienska: 'sprak',
  'moderna-sprak': 'sprak',
  latin: 'sprak',
  'manniskans-sprak': 'sprak',
  litteratur: 'sprak',
  historia: 'samhalle',
  samhallskunskap: 'samhalle',
  religionskunskap: 'samhalle',
  psykologi: 'samhalle',
  sociologi: 'samhalle',
  filosofi: 'samhalle',
  juridik: 'samhalle',
  foretagsekonomi: 'samhalle',
  entreprenorskap: 'samhalle',
  'entreprenorskap-och-foretagande': 'samhalle',
  ledarskap: 'samhalle',
  'ledarskap-och-organisation': 'samhalle',
  medieproduktion: 'samhalle',
  'medier-journalistik-och-kommunikation': 'samhalle',
  pedagogik: 'samhalle',
  specialpedagogik: 'samhalle',
  halsopedagogik: 'samhalle',
  teknik: 'teknik',
  programmering: 'teknik',
  webbutveckling: 'teknik',
  informationsteknik: 'teknik',
  elteknik: 'teknik',
  automationsteknik: 'teknik',
  'dator-och-kommunikationsteknik': 'teknik',
  energiteknik: 'teknik',
  'bygg-och-anlaggning': 'teknik',
  fordon: 'teknik',
  'fordon-och-transport': 'teknik',
  'hallbar-produktion': 'teknik',
  produktionsmetoder: 'teknik',
  'automatiserade-processer': 'teknik',
  arkitektur: 'teknik',
  konstruktion: 'teknik',
  design: 'teknik',
  'bild-och-visualisering': 'teknik',
  'hallbart-samhallsbyggande': 'teknik',
  handel: 'yrke',
  'handel-och-hallbar-utveckling': 'yrke',
  forsaljning: 'yrke',
  'forsaljning-och-kundservice': 'yrke',
  harvard: 'yrke',
  'harvard-och-salongskunskap': 'yrke',
  'information-och-kommunikation': 'yrke',
  'estetisk-kommunikation': 'estet',
  'konstarterna-och-samhallet': 'estet',
  'konst-och-kultur': 'estet',
  'idrott-och-halsa': 'idrott',
  idrott: 'idrott',
};

export function profileFor(subjectId) {
  const id = String(subjectId ?? '').trim().toLowerCase();
  const direct = SUBJECT_GROUPS[id];
  if (direct) return PROFILES[direct];
  if (id.startsWith('matematik')) return PROFILES.matematik;
  if (id.startsWith('svenska') || id.startsWith('engelska')) return PROFILES.sprak;
  if (id.startsWith('medie') || id.startsWith('pedagogik') || id.startsWith('samhalls')) return PROFILES.samhalle;
  if (id.startsWith('el') || id.startsWith('energi') || id.startsWith('bygg') || id.startsWith('fordon')) return PROFILES.teknik;
  return PROFILES.samhalle;
}

const PROFILES = {
  matematik: {
    label: 'matematik',
    goal: 'välja metod, genomföra beräkningen och motivera varför svaret är rimligt',
    advancedGoal: 'pröva metoden mot ett motexempel och bedöma när den inte längre är giltig',
    impact: (term, title) => `I ${title.toLowerCase()} hjälper ${term} dig att välja metod och kontrollera att svaret är rimligt.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: leta efter ett konkret exempel i ${title.toLowerCase()} där ${focus} används. Förklara med egna ord vad som händer i ${heading.toLowerCase()} och varför metoden fungerar.`,
    reason: [
      ({ heading, focus }) =>
        `Varför fungerar metoden i ${heading.toLowerCase()}? Förklara vilka antaganden som måste gälla och vilken storhet eller relation som är avgörande. Koppla resonemanget till ${focus} och kontrollera svaret med ett överslag eller en annan metod.`,
      ({ heading, focus }) =>
        `Fördjupa sambandet i ${heading.toLowerCase()}: vilket steg är avgörande, vad händer om ett värde ändras och hur märker du att ${focus} har använts rätt? Skriv ut varje övergång med enheter.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera gränserna för metoden i ${heading.toLowerCase()}: när ger den ett missvisande resultat, vilket motexempel skulle ändra slutsatsen och hur påverkar ${focus} tolkningen av svaret?`,
      ({ heading, focus }) =>
        `Värdera lösningen i ${heading.toLowerCase()} kritiskt. Är antagandena rimliga, vilken osäkerhet finns och hur skulle du förklara varför ${focus} inte räcker ensam i ett svårare fall?`,
    ],
    checklist: 'Har jag kontrollerat svaret med överslag eller en annan metod och förklarat varför metoden fungerar?',
    examplePrompt: 'Skriv upp vad du vet, vad som söks och vilken metod du använder.',
    interpretation: 'Kontrollera att varje steg följer av föregående, att enheterna stämmer och att svaret är rimligt.',
    stepLabels: ['Förstå uppgiften', 'Välj representation och metod', 'Genomför steg för steg', 'Kontrollera rimligheten', 'Förklara och värdera'],
    misconceptions: [
      { myth: 'Det räcker att räkna rätt utan att förklara varför metoden fungerar.', correction: 'Ett fullständigt svar visar varför metoden är giltig och varför svaret är rimligt, inte bara slutresultatet.' },
      { myth: 'Ett svar utan enheter eller rimlighetskontroll är färdigt.', correction: 'Ange enheter och kontrollera storleksordningen. En rimlighetskontroll avslöjar många fel innan svaret lämnas in.' },
      { myth: 'Samma metod fungerar alltid, oavsett vilka förutsättningar som gäller.', correction: 'Metoden bygger på antaganden. När förutsättningarna ändras måste du pröva om metoden fortfarande är giltig.' },
    ],
  },
  natur: {
    label: 'naturvetenskap',
    goal: 'förklara orsak och verkan med rätt begrepp och dra slutsatser som håller för nya observationer',
    advancedGoal: 'analysera modellers gränser, värdera osäkerhet och föreslå kontroller som kan pröva slutsatsen',
    impact: (term, title) => `I ${title.toLowerCase()} använder du ${term} för att förklara orsak och verkan och motivera vilken slutsats som håller i en ny situation.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: leta efter ett konkret exempel där ${focus} syns i ${title.toLowerCase()}. Beskriv först vad du ser i ${heading.toLowerCase()} och förklara sedan varför det händer.`,
    reason: [
      ({ heading, focus }) =>
        `Varför blir det så? I ${heading.toLowerCase()} hänger orsak och verkan ihop: vilken process startar förloppet, vilken mellanliggande faktor förändras och vilken följd ser du? Koppla förklaringen till ${focus}.`,
      ({ heading, focus }) =>
        `Fördjupa resonemanget i ${heading.toLowerCase()}: jämför två fall och förklara varför resultatet blir olika. Visa hur ${focus} hjälper dig att skilja på orsak och sammanträffande.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera modellens gränser i ${heading.toLowerCase()}: vilka förhållanden ändrar resultatet, vilket motexempel skulle falsifiera slutsatsen och vad är osäkert? Bedöm hur ${focus} påverkar tolkningen.`,
      ({ heading, focus }) =>
        `Värdera förklaringen i ${heading.toLowerCase()} vetenskapligt: skilj på observation, tolkning och antagande. Förklara vad som skulle behöva mätas eller prövas för att ${focus} ska kunna användas som belägg.`,
    ],
    checklist: 'Har jag skilt på observation och tolkning och förklarat orsak och verkan med rätt begrepp?',
    examplePrompt: 'Utgå från situationen och skriv upp vad som observeras, vilken förklaring som prövas och vilken slutsats som stöds.',
    interpretation: 'Kontrollera att förklaringen bygger på belägg och att slutsatsen inte går längre än det du kan stödja.',
    stepLabels: ['Beskriv observationen', 'Identifiera begreppen', 'Förklara processen', 'Kontrollera mot belägg', 'Dra en slutsats'],
    misconceptions: [
      { myth: 'En förklaring är samma sak som en observation.', correction: 'Observationen är det du ser eller mäter. Förklaringen är en tolkning som måste stödjas av belägg och prövas mot alternativ.' },
      { myth: 'En modell beskriver verkligheten exakt.', correction: 'En modell är en förenkling som fångar det viktigaste. Den har gränser och kan behöva ändras när nya observationer kommer.' },
      { myth: 'Om ett resultat stämmer i ett försök gäller det alltid.', correction: 'En slutsats behöver kontrolleras med upprepade mätningar, rimliga felkällor och helst ett nytt sammanhang.' },
    ],
  },
  sprak: {
    label: 'språk',
    goal: 'förstå och använda språket i ett sammanhang samt förklara form, betydelse och struktur',
    advancedGoal: 'anpassa språket efter syfte och mottagare och analysera hur ordval, form och struktur påverkar budskapet',
    impact: (term, title) => `I ${title.toLowerCase()} använder du ${term} för att förstå och formulera dig korrekt i tal och skrift.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: hitta ett exempel i ${title.toLowerCase()} där ${focus} används. Läs meningen högt och förklara vad den betyder och varför formen är rätt.`,
    reason: [
      ({ heading, focus }) =>
        `Varför sägs det så? I ${heading.toLowerCase()} påverkar form, ordföljd och sammanhang betydelsen. Jämför med ett svenskt exempel och förklara hur ${focus} hjälper lyssnaren eller läsaren att förstå.`,
      ({ heading, focus }) =>
        `Fördjupa analysen av ${heading.toLowerCase()}: byt ut ett ord eller en form och förklara vad som händer med betydelsen. Visa hur ${focus} fungerar i ett eget exempel.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera hur ${focus} påverkar budskapet i ${heading.toLowerCase()}: vad händer med betydelsen om du byter tempus, ordval eller mottagare? Använd ett eget exempel och förklara effekten.`,
      ({ heading, focus }) =>
        `Värdera språkvalen i ${heading.toLowerCase()}: vilken stil, ton och mottagare passar, och vilka konsekvenser får ett annat val? Koppla resonemanget till ${focus} och ge ett motexempel.`,
    ],
    checklist: 'Har jag använt orden och formerna i egna meningar och kontrollerat att de passar situationen?',
    examplePrompt: 'Läs exemplet, översätt eller förklara innebörden och motivera varför formen används.',
    interpretation: 'Jämför med en säker modell och kontrollera att form, betydelse och sammanhang stämmer.',
    stepLabels: ['Läs eller lyssna', 'Identifiera mönstret', 'Använd i en egen mening', 'Jämför med modellen', 'Rätta och förklara'],
    misconceptions: [
      { myth: 'Det räcker att lära sig ordlistan utantill.', correction: 'Ord behöver användas i meningar. Form, ordföljd och sammanhang avgör om mottagaren förstår budskapet.' },
      { myth: 'Man kan översätta ord för ord från svenskan.', correction: 'Språk har olika struktur och uttryck. Översätt innebörden och kontrollera formen i målspråket i stället för att byta ord ett och ett.' },
      { myth: 'Ett språkfel gör alltid hela budskapet obegripligt.', correction: 'Mottagaren förstår ofta trots små fel, men återkommande fel kan förändra betydelsen. Rätta det som påverkar förståelsen mest.' },
    ],
  },
  samhalle: {
    label: 'samhällskunskap',
    goal: 'förklara samhällsfenomen med begrepp, belägg och flera perspektiv',
    advancedGoal: 'värdera källor och argument, jämföra perspektiv och bedöma konsekvenser av olika slutsatser',
    impact: (term, title) => `I ${title.toLowerCase()} hjälper ${term} dig att beskriva samhällsfenomen, skilja på fakta och värdering och motivera en slutsats.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: välj ett konkret exempel från vardagen eller nyheterna som visar ${focus}. Förklara vad som händer i ${heading.toLowerCase()} och vilka som berörs.`,
    reason: [
      ({ heading, focus }) =>
        `Varför blir det så? I ${heading.toLowerCase()} handlar människor och institutioner utifrån intressen, regler och resurser. Förklara vilka orsaker som samverkar och hur ${focus} hjälper dig att förstå konsekvenserna.`,
      ({ heading, focus }) =>
        `Fördjupa analysen av ${heading.toLowerCase()}: vem har makt att påverka, vilka alternativ finns och vilka konsekvenser får olika val? Använd ${focus} för att skilja på orsak, motiv och följd.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera ${heading.toLowerCase()} ur minst två perspektiv: vilka antaganden och värderingar ligger bakom, vilka belägg saknas och hur skulle en annan aktör förklara saken? Bedöm hur ${focus} påverkar din slutsats.`,
      ({ heading, focus }) =>
        `Värdera argumenten i ${heading.toLowerCase()}: vilka källor väger tyngst, vad utelämnas och vilken konsekvens får slutsatsen för olika grupper? Pröva din bedömning mot ett motargument och ${focus}.`,
    ],
    checklist: 'Har jag skilt på fakta och värdering, angett belägg och belyst minst två perspektiv?',
    examplePrompt: 'Utgå från exemplet, identifiera aktörer och intressen och motivera slutsatsen med belägg.',
    interpretation: 'Kontrollera att slutsatsen följer av beläggen och att andra rimliga tolkningar har beaktats.',
    stepLabels: ['Identifiera frågan och aktörerna', 'Samla belägg', 'Jämför perspektiv', 'Dra en slutsats', 'Värdera konsekvenser'],
    misconceptions: [
      { myth: 'En åsikt är detsamma som ett belägg.', correction: 'En åsikt uttrycker en värdering. Ett belägg är något du kan hänvisa till och som andra kan granska.' },
      { myth: 'Ett samhällsproblem har alltid en enda orsak.', correction: 'Samhällsfenomen påverkas oftast av flera faktorer som samverkar. Analysen blir starkare när flera orsaker och perspektiv vägs in.' },
      { myth: 'Källor behöver inte granskas om de stämmer med min uppfattning.', correction: 'Alla källor ska bedömas efter ursprung, syfte och belägg, även när de bekräftar det du redan tror.' },
    ],
  },
  teknik: {
    label: 'teknik',
    goal: 'förklara hur ett tekniskt system fungerar, beräkna eller felsöka och motivera säkra val',
    advancedGoal: 'värdera systemets begränsningar, analysera felorsaker och föreslå förbättringar med stöd i funktion och säkerhet',
    impact: (term, title) => `I ${title.toLowerCase()} hjälper ${term} dig att förstå systemet, välja rätt metod och motivera åtgärder vid felsökning.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: peka ut var ${focus} ingår i systemet och beskriv i ${heading.toLowerCase()} vad som händer steg för steg. Koppla till ett konkret exempel.`,
    reason: [
      ({ heading, focus }) =>
        `Varför fungerar systemet så? I ${heading.toLowerCase()} påverkar varje komponent nästa steg. Förklara orsakskedjan och vad som händer när ${focus} inte fungerar som det ska.`,
      ({ heading, focus }) =>
        `Fördjupa felsökningen i ${heading.toLowerCase()}: vilken mätning skiljer två möjliga felorsaker och vilken åtgärd är säker? Visa hur ${focus} styr valet av metod.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera fel- och riskbilden i ${heading.toLowerCase()}: vilka antaganden om belastning, säkerhet och miljö måste gälla, vilken mätning skulle skilja två felorsaker och hur påverkar ${focus} åtgärden?`,
      ({ heading, focus }) =>
        `Värdera systemlösningen i ${heading.toLowerCase()}: vilka begränsningar följer med konstruktionen, vad händer vid överbelastning och hur kan ${focus} förbättras utan att säkerheten försämras?`,
    ],
    checklist: 'Har jag motiverat metodvalet, kontrollerat säkerheten och skilt på symptom och felorsak?',
    examplePrompt: 'Beskriv systemet, vilken storhet eller funktion som efterfrågas och vilka antaganden som gäller.',
    interpretation: 'Kontrollera enheter, rimlighet och säkerhet. Ett symptom kan ha flera orsaker – svaret ska peka ut den mest sannolika och varför.',
    stepLabels: ['Beskriv systemet', 'Identifiera storheter och komponenter', 'Beräkna eller felsök', 'Kontrollera säkerhet', 'Motivera åtgärden'],
    misconceptions: [
      { myth: 'Ett symptom visar direkt vilken komponent som är trasig.', correction: 'Symptom kan uppstå på ett annat ställe än felet. Systematisk mätning och uteslutning behövs för att hitta orsaken.' },
      { myth: 'Säkerhetsregler kan hoppas över när arbetet går snabbt.', correction: 'Säkerhet är en del av lösningen. Kontrollera spänning, belastning och skyddsutrustning innan arbete påbörjas.' },
      { myth: 'En beräkning blir rätt så länge formeln stämmer.', correction: 'Enheter, antaganden och rimlighet måste stämma tillsammans med formeln. Kontrollera alltid resultatet mot verkligheten.' },
    ],
  },
  yrke: {
    label: 'yrkeskunnande',
    goal: 'tillämpa yrkeskunnande i en konkret situation, motivera val och kontrollera kvalitet',
    advancedGoal: 'bedöma kvalitet och risker, anpassa arbetet efter behov och förklara hur förändringar påverkar resultatet',
    impact: (term, title) => `I ${title.toLowerCase()} hjälper ${term} dig att välja rätt åtgärd i arbetet och förklara varför den ger ett säkert och kvalitativt resultat.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: välj en konkret situation där ${focus} används i arbetet. Beskriv vad du gör i ${heading.toLowerCase()} och varför.`,
    reason: [
      ({ heading, focus }) =>
        `Varför gör man så? I ${heading.toLowerCase()} påverkar kundens behov, materialet och säkerheten valet av metod. Förklara hur ${focus} leder till ett bättre resultat.`,
      ({ heading, focus }) =>
        `Fördjupa kvalitetsbedömningen i ${heading.toLowerCase()}: vad händer om ett steg hoppas över och hur kontrollerar du resultatet? Koppla till ${focus}.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera kvalitet och risker i ${heading.toLowerCase()}: vilka fel kan uppstå, vilka konsekvenser får de för kund och säkerhet och hur påverkar ${focus} ditt val?`,
      ({ heading, focus }) =>
        `Värdera en alternativ metod i ${heading.toLowerCase()}: när passar den bättre, vad kostar den i tid och kvalitet och hur skulle du motivera valet med stöd i ${focus}?`,
    ],
    checklist: 'Har jag kontrollerat resultatet mot behovet, kvalitetskraven och säkerheten innan jag avslutar?',
    examplePrompt: 'Utgå från en konkret kund- eller arbetssituation och motivera varje steg med kvalitet och säkerhet.',
    interpretation: 'Kontrollera att åtgärden svarar på behovet, följer rutinen och ger ett resultat som håller kvalitetsmässigt.',
    stepLabels: ['Förstå behovet', 'Planera arbetet', 'Genomför enligt rutin', 'Kontrollera kvaliteten', 'Dokumentera och värdera'],
    misconceptions: [
      { myth: 'Snabbt arbete är alltid bättre arbete.', correction: 'Kvalitet och säkerhet går före tempo. Ett snabbt men felaktigt resultat kostar oftast mer tid och skapar risker.' },
      { myth: 'Kunden behöver inte få veta vilka val som gjorts.', correction: 'Tydlig kommunikation om val, begränsningar och resultat skapar förtroende och gör att kunden kan fatta beslut på rätt grund.' },
      { myth: 'En rutin behöver inte följas om den känns onödig.', correction: 'Rutiner finns för att säkra kvalitet och minska risker. Avvikelser ska motiveras och dokumenteras, inte döljas.' },
    ],
  },
  estet: {
    label: 'estetiska ämnen',
    goal: 'analysera hur form, uttryck och sammanhang skapar betydelse och använda det i ett eget arbete',
    advancedGoal: 'värdera konstnärliga val och tolkningar ur flera perspektiv och motivera egna uttryck med begrepp',
    impact: (term, title) => `I ${title.toLowerCase()} hjälper ${term} dig att beskriva och analysera uttrycket och motivera dina egna val.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: välj ett konkret exempel där ${focus} syns i ${title.toLowerCase()}. Beskriv vad du ser eller hör i ${heading.toLowerCase()} och hur det påverkar upplevelsen.`,
    reason: [
      ({ heading, focus }) =>
        `Varför får uttrycket den verkan? I ${heading.toLowerCase()} samspelar form, innehåll och sammanhang. Förklara hur ${focus} bidrar till betydelsen och vad som skulle ändras om du tog bort det.`,
      ({ heading, focus }) =>
        `Fördjupa analysen av ${heading.toLowerCase()}: jämför två uttryck och förklara varför de känns olika. Använd ${focus} som begrepp i jämförelsen.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera ${heading.toLowerCase()} ur flera perspektiv: vilka tolkningar är möjliga, vilka val har skaparen gjort och hur påverkar ${focus} publikens upplevelse?`,
      ({ heading, focus }) =>
        `Värdera ditt eget eller andras arbete i ${heading.toLowerCase()}: vilka styrkor och begränsningar finns, vad skulle du förändra och hur motiverar du valet med ${focus}?`,
    ],
    checklist: 'Har jag beskrivit vad jag ser eller hör, tolkat med begrepp och motiverat mina egna val?',
    examplePrompt: 'Utgå från exemplet, beskriv formen och innehållet och förklara vilken verkan de skapar.',
    interpretation: 'Kontrollera att tolkningen bygger på konkreta detaljer i uttrycket och att egna val är motiverade.',
    stepLabels: ['Beskriv och observera', 'Identifiera form och begrepp', 'Analysera verkan', 'Jämför med ett annat exempel', 'Motivera din tolkning'],
    misconceptions: [
      { myth: 'Konst och uttryck betyder samma sak för alla.', correction: 'En tolkning bygger på detaljer i uttrycket och på betraktarens sammanhang. Därför behöver tolkningen motiveras med belägg.' },
      { myth: 'Tekniken är viktigare än helheten.', correction: 'Teknik och form tjänar helheten. Bedömningen ska väga samman uttryck, innehåll och sammanhang.' },
      { myth: 'Ett eget arbete behöver inte motiveras.', correction: 'Ett medvetet skapande arbete visar vilka val som gjorts och varför. Motivera dem med begrepp och syfte.' },
    ],
  },
  idrott: {
    label: 'idrott och hälsa',
    goal: 'förklara hur rörelse, träning och återhämtning påverkar kroppen och utföra aktiviteter säkert',
    advancedGoal: 'analysera hur flera faktorer påverkar prestation och hälsa samt värdera upplägg utifrån säkerhet och hållbarhet',
    impact: (term, title) => `I ${title.toLowerCase()} hjälper ${term} dig att förklara hur rörelse och hälsa påverkas och att välja ett säkert upplägg.`,
    support: ({ title, heading, focus }) =>
      `Tänk så här: koppla ${focus} i ${heading.toLowerCase()} till något du känner igen från träning eller vardag. Beskriv vad som händer i kroppen och varför.`,
    reason: [
      ({ heading, focus }) =>
        `Varför fungerar det så? I ${heading.toLowerCase()} påverkar belastning, teknik och återhämtning resultatet. Förklara sambandet och hur ${focus} kan användas för att träna säkert.`,
      ({ heading, focus }) =>
        `Fördjupa analysen av ${heading.toLowerCase()}: jämför två upplägg och förklara varför det ena ger bättre effekt eller lägre skaderisk. Koppla till ${focus}.`,
    ],
    advanced: [
      ({ heading, focus }) =>
        `Analysera hur ${focus} påverkar prestation och hälsa i ${heading.toLowerCase()}: vilka faktorer samverkar, vilka antaganden görs och vilka risker finns?`,
      ({ heading, focus }) =>
        `Värdera ett träningsupplägg i ${heading.toLowerCase()} utifrån intensitet, teknik, återhämtning och säkerhet. Föreslå en förbättring och motivera den med ${focus}.`,
    ],
    checklist: 'Har jag kopplat förklaringen till kroppen, tekniken och säkerheten och gett ett konkret exempel?',
    examplePrompt: 'Utgå från en träningssituation och förklara vad som händer i kroppen och varför upplägget är säkert.',
    interpretation: 'Kontrollera att förklaringen kopplar belastning och teknik till hälsa och säkerhet, inte bara till resultat.',
    stepLabels: ['Observera situationen', 'Identifiera begreppen', 'Förklara vad som händer', 'Bedöm säkerheten', 'Förbättra upplägget'],
    misconceptions: [
      { myth: 'Mer träning ger alltid bättre resultat.', correction: 'Återhämtning är en del av träningen. För mycket belastning utan vila kan ge skador och sämre resultat.' },
      { myth: 'Teknik spelar mindre roll när man blir starkare.', correction: 'Rätt teknik minskar skaderisken och gör rörelsen effektivare, oavsett styrka.' },
      { myth: 'Hälsa handlar bara om vad man äter.', correction: 'Hälsa påverkas av rörelse, sömn, återhämtning och psykosociala faktorer tillsammans.' },
    ],
  },
};

export function depthForGrade(grade) {
  const g = Number(grade) || 5;
  const tier = g <= 3 ? 'grund' : g <= 6 ? 'fordjupad' : 'avancerad';
  const tierLabel = tier === 'grund' ? 'Grundläggande' : tier === 'fordjupad' ? 'Fördjupad' : 'Avancerad';
  return {
    track: 'grund',
    grade: g,
    rank: g,
    tier,
    tierLabel,
    note:
      tier === 'grund'
        ? `Årskurs ${g}. Här ska du förstå och förklara med egna ord, med stöd av konkreta exempel.`
        : tier === 'fordjupad'
          ? `Årskurs ${g}. Här ska du förklara orsaker, jämföra och motivera dina svar.`
          : `Årskurs ${g}. Här ska du analysera, värdera och använda kunskaperna i nya sammanhang.`,
  };
}

const LANGUAGE_LEVEL_RANK = {
  nyb1: 1,
  grund1: 2,
  forts1: 3,
  forts2: 4,
  fordj1: 5,
  fordj2: 6,
  fordj3: 7,
};

export function depthForGymLevel(levelId, subjectId = '') {
  const raw = String(levelId ?? '').trim().toLowerCase();
  let rank = LANGUAGE_LEVEL_RANK[raw];
  if (!rank) {
    const number = Number((raw.match(/\d+/) ?? [''])[0]);
    if (Number.isFinite(number) && number > 0) {
      rank = number <= 1 ? 2 : number === 2 ? 4 : number === 3 ? 5 : number === 4 ? 6 : 7;
    } else {
      rank = 2;
    }
  }
  const tier = rank <= 2 ? 'grund' : rank <= 4 ? 'fordjupad' : 'avancerad';
  const tierLabel = tier === 'grund' ? 'Grundläggande' : tier === 'fordjupad' ? 'Fördjupad' : 'Avancerad';
  const subjectName = profileFor(subjectId).label;
  return {
    track: 'gym',
    levelId: raw,
    rank,
    tier,
    tierLabel,
    note:
      tier === 'grund'
        ? `Nivå ${raw}. Här bygger du grunden: förstå begreppen och använd dem i enkla exempel.`
        : tier === 'fordjupad'
          ? `Nivå ${raw}. Här ska du förklara orsaker, jämföra metoder och motivera dina val i ${subjectName}.`
          : `Nivå ${raw}. Här ska du analysera, värdera och dra egna slutsatser i ${subjectName} med stöd i begrepp och belägg.`,
  };
}

/** Förklaringslager som läggs till i varje fördjupad del beroende på nivå. */
export function depthParagraphs(profile, { title, heading, focus, depth, index = 0 }) {
  const seed = `${title}:${heading}:${index}`;
  const ctx = { title, heading: clean(heading), focus: clean(focus) || 'begreppet' };
  if (depth.tier === 'grund') {
    return [profile.support(ctx)];
  }
  if (depth.tier === 'fordjupad') {
    return [pickVariant(profile.reason, `${seed}:reason`)(ctx)];
  }
  return [
    pickVariant(profile.reason, `${seed}:reason`)(ctx),
    pickVariant(profile.advanced, `${seed}:advanced`)(ctx),
  ];
}

/** Kontrollfråga och ämnesspecifika missuppfattningar för standardmallen. */
export function depthChecklist(profile, depth, concepts = []) {
  const items = concepts.slice(0, 3).map((entry) => `Kan jag förklara ${entry.term} med egna ord och säga hur det påverkar svaret?`);
  items.push(profile.checklist);
  if (depth.tier === 'fordjupad') {
    items.push('Har jag motiverat varje steg och kontrollerat att förutsättningarna stämmer?');
  } else if (depth.tier === 'avancerad') {
    items.push('Har jag prövat slutsatsen mot ett motexempel och bedömt vad som är osäkert?');
  }
  return uniqueStrings(items);
}

export function profileMisconceptions(profile, title, concept) {
  const focus = concept || title || 'innehållet';
  const tailored = [
    {
      myth: `Det räcker att kunna begreppen i ${String(title ?? '').toLowerCase()} som lösa ord.`,
      correction: `Begreppen måste användas i en förklaring eller ett exempel. Visa hur ${focus} hänger ihop med övriga begrepp och vad det får för konsekvenser.`,
    },
  ];
  return [...profile.misconceptions, ...tailored];
}

export const profileStepLabels = (profile) => profile.stepLabels;
export const profileExamplePrompt = (profile) => profile.examplePrompt;
export const profileInterpretation = (profile) => profile.interpretation;
export const profileImpact = (profile, term, title) => profile.impact(term, title);
export const profileGoal = (profile) => profile.goal;
export const profileAdvancedGoal = (profile) => profile.advancedGoal;

/** Det extra mål som gäller för den aktuella nivån. */
export function profileTierGoal(profile, depth) {
  if (depth.tier === 'avancerad') return profile.advancedGoal;
  if (depth.tier === 'fordjupad') {
    return 'förklara orsaker, jämföra olika fall och motivera dina svar med begrepp och belägg';
  }
  return 'använda begreppen i konkreta exempel och förklara med egna ord vad som händer och varför';
}
