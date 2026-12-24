// Referenskapitel för Gy25-standarden: Organisk kemi och reaktionsmekanismer.
//
// Kapitlet är den nya standardmallen för genomgångar i StudyReward. Strukturen
// och kvalitetskraven finns i docs/gy25-lesson-standard.md. Delarna ligger i
// egna moduler så att fördjupad förklaring och genomräknade exempel kan
// underhållas separat utan att metadata och begrepp blandas ihop.

import { organiskKemiParts } from './organisk-kemi-parts.mjs';
import { organiskKemiExample, organiskKemiExamples } from './organisk-kemi-exempel.mjs';

export const organiskKemiLesson = {
  standard: 'gy25-v2',
  title: 'Organisk kemi och reaktionsmekanismer',
  summary:
    'Fördjupad genomgång av funktionella grupper, isomeri och stereokemi samt substitutions-, eliminations-, additions-, kondensations- och hydrolysreaktioner med mekanismer, jämförelser och genomräknade exempel.',
  concepts: [
    'funktionell grupp',
    'nukleofil',
    'lämnande grupp',
    'karbokatjon',
    'substitution',
    'elimination',
    'addition',
    'kondensation',
    'hydrolys',
    'stereokemi',
    'cis-trans-isomeri',
    'Markovnikovs regel',
  ],
  intro: [
    'Organisk kemi handlar om kolföreningar och deras reaktioner. Kol bildar stabila kedjor och ringar, vilket ger miljontals möjliga molekyler.',
    'Här går vi från struktur och isomeri till de stegvisa mekanismer som förklarar vilken produkt som bildas och varför.',
  ],
  coreIdea: [
    'Organiska reaktioner styrs av var elektronerna finns och hur stabila mellanprodukterna är.',
    'När du läser substratets struktur, nukleofilen eller basen och lösningsmedlet kan du avgöra vilken reaktionstyp som är möjlig och vilken produkt som dominerar.',
    'Efter kapitlet ska du kunna skilja på SN1 och SN2, förklara varför substitution eller elimination gynnas och avgöra produkten vid addition till en asymmetrisk alken.',
    'Du ska också kunna rita mekanismen med elektronpilar och motivera varje steg med stabilitet, sterik och laddning.',
  ],
  keyConcepts: [
    {
      term: 'funktionell grupp',
      meaning:
        'En atomgrupp i molekylen som bestämmer dess kemiska egenskaper och var reaktionen i huvudsak sker.',
      impact:
        'Avgör om molekylen är sur, basisk, polär eller elektronrik och pekar ut det reaktiva kolet eller dubbelbindningen i uppgiften.',
    },
    {
      term: 'nukleofil',
      meaning:
        'En elektronrik partikel med ett fritt elektronpar eller negativ laddning som attackerar ett positivt eller delvis positivt kol.',
      impact:
        'En stark nukleofil gynnar SN2 och kantattack, medan en svag nukleofil som vatten gynnar SN1. Nukleofilen avgör alltså mekanismen.',
    },
    {
      term: 'lämnande grupp',
      meaning:
        'En grupp som kan lämna med elektronparet i bindningen, till exempel Br⁻ eller Cl⁻.',
      impact:
        'En stabil anjon är en bra lämnande grupp och gör reaktionen lättare. Dåliga lämnare som OH⁻ måste först protoneras till H₂O innan de lämnar.',
    },
    {
      term: 'karbokatjon',
      meaning:
        'En positivt laddad kolatom med bara tre bindningar och en tom orbital.',
      impact:
        'Mellanprodukt i SN1 och addition. Ju fler alkylgrupper som stabiliserar laddningen, desto större chans att SN1 eller Markovnikov-produkten dominerar.',
    },
    {
      term: 'substitution',
      meaning:
        'En reaktion där en atom eller grupp byts ut mot en annan utan att kolskellet förändras.',
      impact:
        'Behåller antalet kol och enkelbindningar men byter ut lämnande grupp. Konkurrerar med elimination när en bas kan ta ett β-väte.',
    },
    {
      term: 'elimination',
      meaning:
        'En reaktion där en lämnande grupp och ett väte från angränsande kol avlägsnas så att en dubbelbindning bildas.',
      impact:
        'Ger alken i stället för alkohol eller halogenalkan. Gynnas av stark bas, högre temperatur och sekundära eller tertiära substrat.',
    },
    {
      term: 'addition',
      meaning:
        'En reaktion där atomer eller grupper binds till båda atomerna i en dubbel- eller trippelbindning.',
      impact:
        'Minskar antalet π-bindningar och ger en mättad produkt. Vid asymmetriska alkener avgör karbokatjonstabilitet vilken orientering som dominerar.',
    },
    {
      term: 'kondensation',
      meaning:
        'En reaktion där två molekyler kopplas samman och en liten molekyl, oftast vatten, avges.',
      impact:
        'Bygger estrar, amider och polymerer. Utbytet ökar om vatten avlägsnas eller om en reaktant finns i överskott.',
    },
    {
      term: 'hydrolys',
      meaning:
        'En reaktion där en bindning bryts med hjälp av vatten.',
      impact:
        'Motsatsen till kondensation. Återbildar karboxylsyra och alkohol från en ester eller aminosyror från en peptidbindning.',
    },
    {
      term: 'stereokemi',
      meaning:
        'Beskriver hur atomerna ordnas i rummet och hur den rumsliga ordningen påverkar reaktioner och egenskaper.',
      impact:
        'Förklarar varför SN2 ger inversion, SN1 ger racemisering och varför enantiomerer kan ha olika biologisk effekt.',
    },
    {
      term: 'cis-trans-isomeri',
      meaning:
        'Stereoisomeri kring en dubbelbindning eller i en ring där likadana grupper sitter på samma eller motsatta sidor.',
      impact:
        'Kräver blockerad rotation och två olika grupper på varje kol i C=C. Cis och trans är olika molekyler med olika egenskaper och måste behandlas som skilda svar.',
    },
    {
      term: 'Markovnikovs regel',
      meaning:
        'Vid addition av HX till en asymmetrisk alken binds väte till det kol som redan har flest väteatomer.',
      impact:
        'Förutsäger huvudprodukten: väte adderas så att den mest stabila karbokatjonen bildas. Med HBr och peroxid gäller i stället anti-Markovnikov.',
    },
  ],
  parts: organiskKemiParts,
  model: {
    title: 'Modell: elektronflöde och reaktionsval',
    formula:
      'SN2: Nu⁻ + R–X → övergångstillstånd → R–Nu + X⁻        SN1: R–X ⇌ R⁺ + X⁻ → R–Nu        Addition: C=C + H–Br → H–C–C–Br',
    symbols: [
      { symbol: 'Nu⁻', meaning: 'nukleofil som bidrar med ett elektronpar och attackerar ett δ+ kol' },
      { symbol: 'X⁻', meaning: 'lämnande grupp som tar med sig elektronparet i bindningen' },
      { symbol: 'R⁺', meaning: 'karbokatjon, positivt laddat kol med tom orbital (mellanprodukt i SN1 och addition)' },
      { symbol: 'δ+ / δ−', meaning: 'partiell laddning som visar var nukleofiler respektive elektrofiler attackerar' },
      { symbol: 'böjda pilar', meaning: 'visar hur elektronpar flyttas i mekanismen' },
    ],
    note: 'En mekanism är en modell för det sannolika förloppet. Pilarna visar elektronernas rörelse, inte en garanti för att varje molekyl följer exakt samma väg.',
  },
  process: {
    title: 'Bestäm reaktionstyp, mekanism och produkt – steg för steg',
    steps: [
      {
        label: '1. Läs och sortera frågan',
        text: 'Skriv upp reaktanter, reagens och förhållanden som lösningsmedel, temperatur och koncentration. Avgör om du ska ta fram mekanism, produkt eller båda.',
      },
      {
        label: '2. Rita ut strukturerna',
        text: 'Skriv ut alla bindningar och markera funktionella grupper. Identifiera det reaktiva kolet, dubbelbindningen eller karbonylgruppen.',
      },
      {
        label: '3. Klassificera substratet',
        text: 'Är kolet methyl, primärt, sekundärt eller tertiärt? Finns kirala kol? Hur många β-väten finns tillgängliga för elimination?',
      },
      {
        label: '4. Bestäm angreppssätt',
        text: 'Är reagenset en nukleofil, en bas, en elektrofil eller en syra? En stark nukleofil talar för substitution eller addition; en stark bas tillsammans med värme talar för elimination.',
      },
      {
        label: '5. Välj reaktionstyp och mekanism',
        text: 'Substitution (SN1 eller SN2), elimination (E2), addition (Markovnikov eller anti-Markovnikov) eller kondensation och hydrolys. Motivera valet med substrat, nukleofil eller bas och lösningsmedel.',
      },
      {
        label: '6. Rita mekanismen med elektronpilar',
        text: 'Visa varje elektronpars förflyttning: nukleofilens attack, bindningsbrytning, karbokatjonens bildning och eventuell protonöverföring. Kontrollera laddningar och antal bindningar.',
      },
      {
        label: '7. Bestäm produkten och stereokemin',
        text: 'Rita huvudprodukten. Kontrollera SN2-inversion eller SN1-racemisering, cis-trans och Markovnikovs riktning. Beräkna mol och utbyte om uppgiften kräver det.',
      },
      {
        label: '8. Kontrollera och motivera',
        text: 'Stämmer atombalansen? Är produkten stabilare enligt reglerna? Skriv en kort motivering som kopplar varje beslut till struktur och förhållanden.',
      },
    ],
    checklist: [
      'Har jag markerat vilket kol som är δ+ respektive δ−?',
      'Är substratet primärt, sekundärt eller tertiärt?',
      'Är reagenset en stark nukleofil, en stark bas eller en svag nukleofil?',
      'Finns det β-väten, och gynnar förhållandena elimination?',
      'Är lösningsmedlet polärt protiskt eller aprotiskt?',
      'Har jag ritat rätt stereokemi: inversion vid SN2 och racemisering vid SN1?',
      'Följer additionen Markovnikovs regel, eller finns peroxid som ändrar riktningen?',
      'Är jämvikten förskjuten mot produkten genom borttagning av vatten eller överskott av reaktant?',
    ],
    note: 'Substitution och elimination konkurrerar ofta. Avgör alltid med substratets grad först, därefter basens eller nukleofilens styrka och temperaturen – gissa aldrig bara på reagensets namn.',
  },
  example: organiskKemiExample,
  examples: organiskKemiExamples,
  misconceptions: [
    {
      myth: 'SN1 och SN2 skiljer sig bara i hastighet och ger samma stereokemi.',
      correction:
        'SN2 sker i ett steg med bakre attack och ger inversion vid ett kiralt kol. SN1 går via en plan karbokatjon som kan attackeras från båda sidor och ger racemisering.',
    },
    {
      myth: 'Tertiära substrat genomgår SN2 eftersom karbokatjoner inte behövs.',
      correction:
        'Tertiära kol är steriskt hindrade och saknar bakre åtkomst för SN2. De reagerar i stället hellre via SN1 eller elimination.',
    },
    {
      myth: 'En stark bas ger alltid elimination.',
      correction:
        'Det beror på substrat och temperatur. Primära substrat med stark nukleofil eller bas ger ofta SN2, medan sekundära och tertiära substrat med stark bas och värme gynnar E2.',
    },
    {
      myth: 'Markovnikovs regel gäller för alla additioner till alkener.',
      correction:
        'Regeln gäller joniska additioner av HX och bygger på att den stabilaste karbokatjonen bildas. Med HBr och peroxid sker radikaladdition som ger anti-Markovnikov-produkten.',
    },
    {
      myth: 'Cis-trans-isomeri finns för varje alken.',
      correction:
        'Det krävs att varje kol i dubbelbindningen har två olika grupper. Propen CH₂=CH–CH₃ har ingen cis-trans-isomer eftersom terminala kolet har två väteatomer.',
    },
    {
      myth: 'Enantiomerer har olika kokpunkt och löslighet.',
      correction:
        'I en icke-kiral miljö har enantiomerer samma fysikaliska egenskaper. Däremot kan de ha olika biologisk effekt eftersom receptorer och enzymer är kirala.',
    },
    {
      myth: 'Elimination och substitution är samma sak eftersom båda kan använda en bas.',
      correction:
        'Substitution byter ut lämnande grupp mot nukleofil och behåller enkelbindningen. Elimination tar bort H och X och bildar en dubbelbindning.',
    },
    {
      myth: 'En katalysator förbrukas och ökar jämviktskonstanten.',
      correction:
        'Katalysatorn återbildas och sänker aktiveringsenergin. Den påskyndar fram- och bakreaktionen lika mycket och ändrar därför inte jämviktsläget.',
    },
    {
      myth: 'Kondensation och hydrolys är samma reaktion åt olika håll, så utbytet blir alltid 100 %.',
      correction:
        'De är motsatta processer i jämvikt. Utan att vatten avlägsnas eller en reaktant ges i överskott når man ett jämviktsutbyte, inte fullständigt utbyte.',
    },
    {
      myth: 'Vid addition av HBr till propen binds bromid till kolet med flest väteatomer.',
      correction:
        'Enligt Markovnikov binds väte till kolet med flest väteatomer (C1), så bromid hamnar på det mer substituerade kolet C2 och ger 2-brompropan.',
    },
  ],
  exam: [
    'Identifiera funktionella grupper och förklara hur polaritet styr reaktivitet och löslighet.',
    'Skilja på strukturisomeri, cis-trans-isomeri och enantiomeri samt förklara SN2-inversion och SN1-racemisering.',
    'Avgöra SN1 mot SN2 utifrån substrat, nukleofil och lösningsmedel.',
    'Förklara substitution mot elimination med substrat, bas, temperatur och Zaitsevs regel.',
    'Förklara och tillämpa Markovnikovs regel samt undantaget med peroxid.',
    'Rita mekanismer med elektronpilar och kontrollera laddning och atombalans.',
    'Förklara kondensation och hydrolys samt hur jämvikten förskjuts.',
    'Beräkna mol, massa och utbyte i en organisk reaktion.',
  ],
  inquiry:
    'Syntetisera en ester och undersök hur utbytet påverkas när vatten avlägsnas eller när överskott av alkohol används. Identifiera produkten med doft och jämför med kända data.',
  assessment:
    'Du visar att du kan området när du kan avgöra reaktionstyp och mekanism, föreslå produkt med stereokemi och motivera varje val med struktur, stabilitet och förhållanden.',
};
