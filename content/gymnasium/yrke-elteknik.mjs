// Yrkesämnen – El- och energiprogrammet.
//
// Elteknik 1 och Automationsteknik 1.

export const elteknik1 = {
  'elteknikens-grunder': {
    title: 'Elteknikens grunder',
    summary:
      'Kapitlet behandlar spänning, ström, resistans och effekt, Ohms lag, serie- och parallellkoppling samt hur man mäter i en krets.',
    concepts: ['spänning', 'ström', 'resistans', 'effekt', 'Ohms lag'],
    intro: [
      'All elteknik bygger på sambanden mellan spänning, ström och resistans.',
      'Kapitlet ger grunderna för att beräkna och mäta i en elektrisk krets.',
    ],
    parts: [
      {
        heading: '1. Storheter och enheter',
        paragraphs: [
          'Spänning mäts i volt och är den drivande skillnaden mellan två punkter i en krets.',
          'Ström mäts i ampere och är mängden laddning som passerar per tidsenhet.',
          'Resistans mäts i ohm och begränsar strömmen genom en komponent.',
        ],
      },
      {
        heading: '2. Ohms lag',
        paragraphs: [
          'Ohms lag säger att spänning är ström gånger resistans, U = I·R.',
          'Lagen kan skrivas om för att beräkna ström eller resistans när de andra två är kända.',
          'Vid beräkning ska enheterna vara grundenheter, annars blir resultatet fel med en faktor tusen.',
        ],
      },
      {
        heading: '3. Effekt och energi',
        paragraphs: [
          'Effekt mäts i watt och beräknas som spänning gånger ström, P = U·I.',
          'Energi är effekt över tid och mäts i kilowattimmar vid fakturering.',
          'En komponent som belastas över sin märkeffekt blir varm och kan skadas.',
        ],
      },
      {
        heading: '4. Serie och parallell',
        paragraphs: [
          'I seriekoppling går samma ström genom alla komponenter och resistanserna adderas.',
          'I parallellkoppling är spänningen lika över grenarna och strömmarna fördelas.',
          'Blandade kopplingar löses genom att förenkla en del i taget.',
        ],
      },
    ],
    model: {
      title: 'Modell: Ohms lag och effekt',
      formula: 'U = I·R   P = U·I',
      symbols: [
        { symbol: 'U', meaning: 'spänning i volt' },
        { symbol: 'I', meaning: 'ström i ampere' },
        { symbol: 'R', meaning: 'resistans i ohm' },
      ],
      note: 'Effekten kan också beräknas som P = I²R eller P = U²/R när en storhet är okänd.',
    },
    process: {
      title: 'Mät i en krets',
      steps: [
        { label: '1. Kontrollera spänningslöst', text: 'Bryt matningen och verifiera att kretsen är spänningslös.' },
        { label: '2. Välj instrument', text: 'Multimeter för spänning, ström och resistans.' },
        { label: '3. Koppla rätt', text: 'Spänning mäts parallellt över komponenten, ström i serie.' },
        { label: '4. Läs av', text: 'Notera värde och enhet samt vilket mätområde som använts.' },
        { label: '5. Bedöm', text: 'Jämför med beräknat värde och förklara avvikelser.' },
      ],
      note: 'Strömmätning i serie kräver att kretsen bryts. Att mäta ström parallellt ger kortslutning.',
    },
    example: {
      title: 'Genomfört exempel: en lampa i en krets',
      steps: [
        { label: '1. Uppgiften', text: 'En lampa på 12 V drar 0,5 A. Vilken resistans har den?' },
        { label: '2. Formeln', text: 'R = U / I.' },
        { label: '3. Beräkningen', text: 'R = 12 / 0,5 = 24 ohm.' },
        { label: '4. Effekten', text: 'P = 12 · 0,5 = 6 W.' },
        { label: '5. Kontrollen', text: 'En lampa på 6 W vid 12 V är rimlig för en liten arbetslampa.' },
      ],
    },
    misconceptions: [
      { myth: 'Ström mäts parallellt över en komponent.', correction: 'Ström mäts i serie. Parallellmätning ger kortslutning.' },
      { myth: 'Resistansen ökar när komponenter kopplas parallellt.', correction: 'Parallellkoppling ger lägre total resistans eftersom strömmen får fler vägar.' },
      { myth: 'Effekt och energi är samma sak.', correction: 'Effekt är energi per tidsenhet. Energi mäts över tid, till exempel i kWh.' },
      { myth: 'Man kan mäta resistans i en spänningssatt krets.', correction: 'Resistansmätning kräver spänningslös krets, annars visas fel värde.' },
    ],
    exam: [
      'Kunna ange enhet och beteckning för spänning, ström, resistans och effekt.',
      'Kunna använda Ohms lag i alla tre riktningarna.',
      'Kunna beräkna effekt i en krets.',
      'Kunna skilja på serie- och parallellkoppling.',
      'Kunna koppla en multimeter för spännings- och strömmätning.',
      'Kunna bedöma om ett mätvärde är rimligt.',
    ],
    inquiry: 'Mät spänning och ström i en enkel krets och jämför med beräknad effekt.',
    assessment:
      'Du visar att du kan området när du kan beräkna och mäta i en krets och förklara avvikelser.',
  },

  'elsakerhet-och-regler': {
    title: 'Elsäkerhet och regler',
    summary:
      'Kapitlet behandlar riskerna med el, skyddsåtgärder, behörighetsregler, arbetsmetoder och hur olyckor förebyggs.',
    concepts: ['elsäkerhet', 'jordfelsbrytare', 'behörighet', 'riskbedömning', 'skyddsutrustning'],
    intro: [
      'El kan döda eller skada allvarligt, och kunskap om skydd är en förutsättning för att arbeta med el.',
      'Kapitlet behandlar regler, skyddsåtgärder och säkra arbetsmetoder.',
    ],
    parts: [
      {
        heading: '1. Risker med el',
        paragraphs: [
          'Ström genom kroppen påverkar hjärta och muskler. Även låga strömmar kan vara livsfarliga.',
          'Ljusbågar ger brännskador och kan uppstå vid kortslutning i starka anläggningar.',
          'Våta utrymmen och skadad isolering ökar risken betydligt.',
        ],
      },
      {
        heading: '2. Skydd i anläggningen',
        paragraphs: [
          'Jordfelsbrytaren bryter strömmen när den upptäcker läckström till jord.',
          'Skyddsjordning leder felström bort och får skyddet att lösa ut.',
          'Säkringar och dvärgbrytare skyddar ledningar mot överbelastning och kortslutning.',
        ],
      },
      {
        heading: '3. Behörighet och ansvar',
        paragraphs: [
          'Arbete på elektriska anläggningar kräver behörighet enligt elsäkerhetslagen.',
          'Den som leder arbetet ansvarar för att riskbedömning gjorts och att rätt skydd används.',
          'Egenkontroll och dokumentation är en del av det yrkesmässiga ansvaret.',
        ],
      },
      {
        heading: '4. Säkra arbetsmetoder',
        paragraphs: [
          'Arbetet ska ske spänningslöst när det är möjligt, med frånskiljning, spärrning och kontroll.',
          'Skyddsutrustning som handskar, visir och isolerande verktyg ska vara kontrollerad.',
          'Vid olycka ska strömmen brytas innan den skadade vidrörs, därefter larmas 112.',
        ],
      },
    ],
    model: {
      title: 'Modell: säkert arbete',
      formula: 'frånskilj → spärra → kontrollera → arbeta',
      symbols: [
        { symbol: 'jordfelsbrytare', meaning: 'skydd som bryter vid läckström till jord' },
        { symbol: 'behörighet', meaning: 'formell rätt att utföra visst elarbete' },
        { symbol: 'riskbedömning', meaning: 'systematisk genomgång av faror innan arbetet' },
      ],
      note: 'Kontroll av spänningslöshet ska göras med instrument som prövats före och efter.',
    },
    process: {
      title: 'Förbered ett säkert elarbete',
      steps: [
        { label: '1. Planera', text: 'Vad ska göras, vilka risker finns och vem är ansvarig?' },
        { label: '2. Frånskilj', text: 'Bryt matningen på ett betryggande sätt.' },
        { label: '3. Spärra', text: 'Se till att ingen kan slå på anläggningen.' },
        { label: '4. Kontrollera', text: 'Mät spänningslöst och verifiera instrumentet.' },
        { label: '5. Utför och dokumentera', text: 'Arbeta enligt rutin och dokumentera egenkontrollen.' },
      ],
      note: 'Skynda aldrig igenom frånskiljningen. De flesta elolyckor sker i moment som hoppats över.',
    },
    example: {
      title: 'Genomfört exempel: byte av en strömbrytare',
      steps: [
        { label: '1. Planeringen', text: 'Brytaren ska bytas i ett bostadshus, ägaren är informerad.' },
        { label: '2. Frånskiljningen', text: 'Rätt grupp bryts i centralen och säkringen tas ur.' },
        { label: '3. Spärrningen', text: 'Lås eller varningsskylt sätts på centralen.' },
        { label: '4. Kontrollen', text: 'Spänningslöshet mäts i uttaget och instrumentet prövas.' },
        { label: '5. Arbetet', text: 'Brytaren byts, kopplingen kontrolleras och spänningen slås på för test.' },
      ],
    },
    misconceptions: [
      { myth: 'Låg spänning är alltid ofarlig.', correction: 'Även låga spänningar kan ge farlig ström genom kroppen beroende på situation.' },
      { myth: 'Jordfelsbrytaren ersätter skyddsjord.', correction: 'De är olika skydd som kompletterar varandra.' },
      { myth: 'Man kan arbeta spänningssatt om man är försiktig.', correction: 'Spänningssatt arbete kräver särskilda skäl, behörighet och skyddsutrustning.' },
      { myth: 'En säkring som löst ut kan bytas utan att felet undersöks.', correction: 'Utslagsorsaken måste utredas, annars upprepas felet.' },
    ],
    exam: [
      'Kunna beskriva tre risker med el.',
      'Kunna förklara jordfelsbrytarens funktion.',
      'Kunna redogöra för behörighetskrav vid elarbete.',
      'Kunna beskriva de fyra stegen för spänningslöst arbete.',
      'Kunna ange hur man agerar vid en elolycka.',
      'Kunna motivera val av skyddsutrustning.',
    ],
    inquiry: 'Gör en riskbedömning för ett enkelt elarbete och redovisa skyddsåtgärderna.',
    assessment:
      'Du visar att du kan området när du kan planera och genomföra ett elarbete enligt säkerhetsreglerna.',
  },

  'installation-och-dokumentation': {
    title: 'Installation och dokumentation',
    summary:
      'Kapitlet behandlar installationsmaterial, kabeltyper, märkning, schemaläsning och hur en installation dokumenteras och kontrolleras.',
    concepts: ['kabel', 'märkning', 'schema', 'installation', 'egenkontroll'],
    intro: [
      'En korrekt installation är både säker och dokumenterad. Dokumentationen gör anläggningen möjlig att underhålla.',
      'Kapitlet behandlar materialval, ritningsläsning och kontroll av installationer.',
    ],
    parts: [
      {
        heading: '1. Kablar och material',
        paragraphs: [
          'Kabeltyp väljs efter miljö, belastning och förläggningssätt.',
          'Ledningsarea bestäms utifrån ström, spänningsfall och skyddsvillkor.',
          'Kapsling och uttag har olika kapslingsklasser beroende på fukt, damm och påverkan.',
        ],
      },
      {
        heading: '2. Ritningar och schema',
        paragraphs: [
          'Enlinjeschema visar anläggningens struktur, medan kretsschema visar den enskilda kretsen.',
          'Symboler och märkning följer standard och ska kunna läsas av andra yrkesgrupper.',
          'Positionsnummer kopplar samman schema, komponenter och dokumentation.',
        ],
      },
      {
        heading: '3. Utförande',
        paragraphs: [
          'Ledningar ska förläggas så att de skyddas mot mekanisk påverkan och inte utsätts för värme.',
          'Färgmärkning och märkning av grupper gör felsökning möjlig.',
          'Fastsättning och böjradier ska följa tillverkarens anvisningar.',
        ],
      },
      {
        heading: '4. Kontroll och dokumentation',
        paragraphs: [
          'Egenkontroll omfattar isolationsmätning, kontinuitet och funktionsprov.',
          'Mätprotokoll och uppdaterade scheman lämnas över till beställaren.',
          'Avvikelser dokumenteras och åtgärdas innan anläggningen tas i bruk.',
        ],
      },
    ],
    model: {
      title: 'Modell: från ritning till färdig anläggning',
      formula: 'ritning + material + utförande + kontroll + dokumentation',
      symbols: [
        { symbol: 'enlinjeschema', meaning: 'förenklad bild av anläggningens struktur' },
        { symbol: 'kapslingsklass', meaning: 'skydd mot fukt, damm och beröring' },
        { symbol: 'egenkontroll', meaning: 'kontroll och mätning som utföraren själv gör' },
      ],
      note: 'En anläggning utan uppdaterad dokumentation blir dyr att underhålla och farlig att ändra.',
    },
    process: {
      title: 'Installera en grupp enligt ritning',
      steps: [
        { label: '1. Läs ritningen', text: 'Vilken kabel, area och märkning gäller?' },
        { label: '2. Förbered material', text: 'Kontrollera att rätt komponenter finns och är hela.' },
        { label: '3. Dra och fäst', text: 'Förlägg enligt ritning med rätt böjradie och skydd.' },
        { label: '4. Anslut och märk', text: 'Koppla enligt schema och märk upp grupper.' },
        { label: '5. Mät och dokumentera', text: 'Utför egenkontroll och fyll i mätprotokoll.' },
      ],
      note: 'Mät före överlämning, inte efter. Fel som upptäcks sent kostar mycket mer att rätta.',
    },
    example: {
      title: 'Genomfört exempel: nytt uttag i kök',
      steps: [
        { label: '1. Ritningen', text: 'Nytt uttag ska försörjas från befintlig grupp med ledig kapacitet.' },
        { label: '2. Materialet', text: 'Kabel med rätt area och uttag för köksmiljö väljs.' },
        { label: '3. Förläggningen', text: 'Kabeln dras i rör och fästs enligt anvisning.' },
        { label: '4. Anslutningen', text: 'Koppling görs enligt schema och gruppen märks upp.' },
        { label: '5. Kontrollen', text: 'Isolationsmätning och funktionsprov godkänns och dokumenteras.' },
      ],
    },
    misconceptions: [
      { myth: 'Kabelarean kan väljas efter vad som finns hemma.', correction: 'Arean bestäms av ström, spänningsfall och skyddsvillkor.' },
      { myth: 'Dokumentation är något som kan vänta.', correction: 'Dokumentationen ska vara klar vid överlämning och hållas uppdaterad.' },
      { myth: 'Kretsschema och enlinjeschema visar samma sak.', correction: 'De visar olika nivåer: struktur respektive enskild krets.' },
      { myth: 'Egenkontroll behövs bara vid stora projekt.', correction: 'Egenkontroll krävs vid allt installationsarbete.' },
    ],
    exam: [
      'Kunna välja kabeltyp och area utifrån förutsättningarna.',
      'Kunna läsa ett enlinjeschema och ett kretsschema.',
      'Kunna förklara varför märkning behövs.',
      'Kunna beskriva hur kablar ska förläggas.',
      'Kunna ange vilka moment egenkontrollen omfattar.',
      'Kunna redogöra för vad som ska dokumenteras vid överlämning.',
    ],
    inquiry: 'Rita ett enlinjeschema för en enkel grupp och beskriv vilka kontroller som krävs.',
    assessment:
      'Du visar att du kan området när du kan installera enligt ritning och dokumentera arbetet korrekt.',
  },
};

export const automationsteknik1 = {
  'styrteknikens-grunder': {
    title: 'Styrteknikens grunder',
    summary:
      'Kapitlet behandlar styrning av maskiner och processer, sensorer, ställdon, logik och hur ett styrsystem byggs upp.',
    concepts: ['styrsystem', 'sensor', 'ställdon', 'logik', 'återkoppling'],
    intro: [
      'Ett styrsystem läser av en process och påverkar den för att nå ett önskat läge.',
      'Kapitlet behandlar de delar som ingår och hur de samverkar.',
    ],
    parts: [
      {
        heading: '1. Styrsystemets delar',
        paragraphs: [
          'En sensor mäter ett tillstånd, till exempel läge, temperatur eller tryck.',
          'En styrenhet behandlar signalen och fattar beslut enligt ett program.',
          'Ett ställdon utför åtgärden, till exempel en motor eller en ventil.',
        ],
      },
      {
        heading: '2. Digitala och analoga signaler',
        paragraphs: [
          'Digitala signaler är till eller från och används för gränslägen och start/stopp.',
          'Analoga signaler varierar kontinuerligt och används när värdet behöver mätas noggrant.',
          'Signalstandarder gör att komponenter från olika tillverkare kan samverka.',
        ],
      },
      {
        heading: '3. Logik',
        paragraphs: [
          'Och, eller och inte är grundläggande logiska funktioner i ett styrsystem.',
          'Ett förreglingsvillkor hindrar en rörelse tills ett säkerhetsvillkor är uppfyllt.',
          'Sekvensstyrning utför steg i bestämd ordning och kräver att varje steg är klart.',
        ],
      },
      {
        heading: '4. Återkoppling',
        paragraphs: [
          'Reglering innebär att systemet jämför mätvärdet med ett börvärde och korrigerar avvikelsen.',
          'Utan återkoppling kör systemet på utan att veta om målet nås.',
          'För stark korrigering ger svängningar, för svag ger långsam reglering.',
        ],
      },
    ],
    model: {
      title: 'Modell: reglerkretsen',
      formula: 'börvärde − mätvärde = avvikelse → åtgärd',
      symbols: [
        { symbol: 'givare', meaning: 'komponent som mäter ett tillstånd' },
        { symbol: 'börvärde', meaning: 'önskat värde i regleringen' },
        { symbol: 'förregling', meaning: 'villkor som måste vara uppfyllt för att tillåta en rörelse' },
      ],
      note: 'Reglering kräver både mätning och påverkan. En sensor utan ställdon styr ingenting.',
    },
    process: {
      title: 'Bygg en enkel styrning',
      steps: [
        { label: '1. Beskriv funktionen', text: 'Vad ska hända och under vilka villkor?' },
        { label: '2. Välj givare', text: 'Vilket tillstånd ska mätas och med vilken noggrannhet?' },
        { label: '3. Bestäm logiken', text: 'Vilka villkor ska ge vilken åtgärd?' },
        { label: '4. Koppla och programmera', text: 'Koppla in- och utgångar och skriv sekvensen.' },
        { label: '5. Prova och säkra', text: 'Testa alla fall, inklusive fel och nödstopp.' },
      ],
      note: 'Testa alltid vad som händer när en givare fallerar. Säkerheten får inte bero på att allt fungerar.',
    },
    example: {
      title: 'Genomfört exempel: automatisk nivåreglering',
      steps: [
        { label: '1. Funktionen', text: 'En tank ska hållas mellan två nivåer.' },
        { label: '2. Givarna', text: 'Nivåvakt för låg nivå och givare för hög nivå.' },
        { label: '3. Logiken', text: 'Pumpen startar vid låg nivå och stoppas vid hög nivå.' },
        { label: '4. Förreglingen', text: 'Pumpen får inte starta om motorskyddet löst ut.' },
        { label: '5. Provningen', text: 'Nödstopp och givarfel prövas innan drifttagning.' },
      ],
    },
    misconceptions: [
      { myth: 'En givare och en sensor är alltid samma komponent.', correction: 'Begreppen används delvis överlappande, men givaren ger signalen och sensorn mäter storheten.' },
      { myth: 'Digitala signaler är alltid bättre än analoga.', correction: 'Valet beror på om tillstånd eller värde behöver mätas.' },
      { myth: 'Förreglingar är onödiga om operatören är noggrann.', correction: 'Förreglingar skyddar även vid misstag och fel.' },
      { myth: 'Snabbare reglering är alltid bättre.', correction: 'För snabb korrigering ger svängningar och instabilitet.' },
    ],
    exam: [
      'Kunna beskriva ett styrsystems tre huvuddelar.',
      'Kunna skilja på digitala och analoga signaler.',
      'Kunna förklara vad en förregling är.',
      'Kunna beskriva en sekvensstyrning.',
      'Kunna förklara skillnaden mellan styrning och reglering.',
      'Kunna motivera varför fel ska prövas vid drifttagning.',
    ],
    inquiry: 'Beskriv en automatiserad funktion i din vardag och identifiera givare, styrenhet och ställdon.',
    assessment:
      'Du visar att du kan området när du kan förklara hur ett styrsystem mäter, beslutar och påverkar.',
  },

  'plc-och-programmering': {
    title: 'PLC och programmering',
    summary:
      'Kapitlet behandlar hur en PLC arbetar, in- och utgångar, programstruktur, felsökning och säkerhetsfunktioner.',
    concepts: ['PLC', 'I/O', 'programcykel', 'styrspråk', 'felsökning'],
    intro: [
      'En programmerbar styrenhet, PLC, används för att styra maskiner och processer i industrin.',
      'Kapitlet behandlar hur den programmeras och hur fel spåras.',
    ],
    parts: [
      {
        heading: '1. Hur en PLC arbetar',
        paragraphs: [
          'PLC:n läser in- och utgångar, kör programmet och uppdaterar utgångarna i en cykel.',
          'Cykeltiden påverkar hur snabbt systemet reagerar på en förändring.',
          'Programmet körs upprepade gånger så länge styrenheten är i drift.',
        ],
      },
      {
        heading: '2. In- och utgångar',
        paragraphs: [
          'Digitala ingångar läser brytare och gränslägen, digitala utgångar styr reläer och ventiler.',
          'Analoga in- och utgångar hanterar mätvärden som temperatur och varvtal.',
          'Adresser och märkning kopplar programmet till rätt fysisk anslutning.',
        ],
      },
      {
        heading: '3. Programstruktur',
        paragraphs: [
          'Programmet delas in i block med tydligt ansvar, till exempel säkerhet, sekvens och larm.',
          'Ladderdiagram är vanligt för att beskriva logiken grafiskt.',
          'Kommentarer och tydliga variabelnamn gör programmet möjligt att underhålla.',
        ],
      },
      {
        heading: '4. Felsökning och säkerhet',
        paragraphs: [
          'Felsökning börjar med att avgöra om felet ligger i givare, kablage, program eller mekanik.',
          'Onlineläge gör det möjligt att följa signaler och se var sekvensen stannar.',
          'Säkerhetsfunktioner ska ligga i hårdvara eller certifierade system, inte bara i programmet.',
        ],
      },
    ],
    model: {
      title: 'Modell: programcykeln',
      formula: 'läs ingångar → kör logik → sätt utgångar → upprepa',
      symbols: [
        { symbol: 'I/O', meaning: 'in- och utgångar på styrenheten' },
        { symbol: 'cykeltid', meaning: 'tid för en genomkörning av programmet' },
        { symbol: 'ladderdiagram', meaning: 'grafiskt styrspråk med symboler för logik' },
      ],
      note: 'Nödstopp ska bryta kraften direkt och får inte vara beroende av programmets logik.',
    },
    process: {
      title: 'Felsök en automatiserad station',
      steps: [
        { label: '1. Läs larmlistan', text: 'Vilket larm kom först, och vilka följde?' },
        { label: '2. Kontrollera ingångar', text: 'Ger givarna rätt signal vid rätt tillfälle?' },
        { label: '3. Följ sekvensen', text: 'Var i programmet stannar förloppet?' },
        { label: '4. Kontrollera utgångar', text: 'Får ställdonet signal, och rör det sig?' },
        { label: '5. Åtgärda och verifiera', text: 'Rätta orsaken och kör sekvensen igen.' },
      ],
      note: 'Börja alltid med det första larmet. Följdlarm beskriver symptom, inte orsak.',
    },
    example: {
      title: 'Genomfört exempel: transportband som stannar',
      steps: [
        { label: '1. Larmet', text: 'Stationen larmar för uteblivet gränsläge.' },
        { label: '2. Ingången', text: 'Gränsläget ger ingen signal när detaljen är på plats.' },
        { label: '3. Sekvensen', text: 'Programmet väntar på ingången och går inte vidare.' },
        { label: '4. Utgången', text: 'Motorn har signal och går, så felet ligger i givaren.' },
        { label: '5. Åtgärden', text: 'Givaren justeras och sekvensen går igenom.' },
      ],
    },
    misconceptions: [
      { myth: 'Säkerhetsfunktioner kan lösas i programmet.', correction: 'Säkerhetsfunktioner ska vara hårdvarubaserade eller i certifierade säkerhetssystem.' },
      { myth: 'Alla larm ska åtgärdas samtidigt.', correction: 'Det första larmet pekar oftast på orsaken. Följdlarm försvinner när det åtgärdats.' },
      { myth: 'Längre program är mer avancerade.', correction: 'Tydlig struktur med tydligt ansvar per block är lättare att felsöka.' },
      { myth: 'En PLC reagerar omedelbart på en signal.', correction: 'Reaktionen sker i nästa cykel, vilket påverkar snabba förlopp.' },
    ],
    exam: [
      'Kunna beskriva PLC:ns programcykel.',
      'Kunna skilja på digitala och analoga in- och utgångar.',
      'Kunna förklara varför programmet delas i block.',
      'Kunna beskriva hur ladderdiagram används.',
      'Kunna redogöra för en systematisk felsökningsordning.',
      'Kunna förklara varför nödstopp inte får ligga i programlogiken.',
    ],
    inquiry: 'Rita ett enkelt ladderprogram för en sekvens med två givare och en motor.',
    assessment:
      'Du visar att du kan området när du kan följa och felsöka ett PLC-program systematiskt.',
  },

  'robotar-och-rorlighet': {
    title: 'Robotar och rörlighet',
    summary:
      'Kapitlet behandlar industrirobotens delar, koordinatsystem, programmering av rörelser och säkerhet kring automatiserade celler.',
    concepts: ['industrirobot', 'koordinatsystem', 'verktyg', 'rörelsetyp', 'säkerhetszon'],
    intro: [
      'Industrirobotar utför upprepade rörelser med hög precision och används för svetsning, montering och hantering.',
      'Kapitlet behandlar hur en robot styrs och vilka säkerhetskrav som gäller.',
    ],
    parts: [
      {
        heading: '1. Robotens uppbyggnad',
        paragraphs: [
          'En ledad robot har axlar som var för sig rör en del av armen.',
          'Verktyget, eller TCP, är den punkt som programmeras och följer en bestämd bana.',
          'Robotens arbetsområde begränsas av axlarnas rörelseomfång och av kringutrustning.',
        ],
      },
      {
        heading: '2. Koordinatsystem',
        paragraphs: [
          'Rörelser kan programmeras i robotens eget koordinatsystem eller i ett koordinatsystem knutet till arbetsstycket.',
          'Verktygets orientering påverkar vilken rörelse som ger önskat resultat.',
          'Kalibrering säkerställer att roboten vet var arbetsstycket finns.',
        ],
      },
      {
        heading: '3. Programmering',
        paragraphs: [
          'Punkt-till-punkt-rörelse används när vägen mellan punkterna inte spelar roll.',
          'Linjär rörelse används när verktyget måste följa en rak bana, till exempel vid limning.',
          'Cirkulär rörelse används för bågar och kräver tre punkter.',
        ],
      },
      {
        heading: '4. Säkerhet',
        paragraphs: [
          'Automatiserade celler ska vara inhägnade eller försedda med säkerhetszoner.',
          'Nödstopp och säkerhetsdörrar ska bryta rörelsen direkt och vara återstartsäkra.',
          'Vid programmering i rörelse krävs särskilt tillstånd och nedsatt hastighet.',
        ],
      },
    ],
    model: {
      title: 'Modell: robotrörelse',
      formula: 'startpunkt + rörelsetyp + slutpunkt + hastighet',
      symbols: [
        { symbol: 'TCP', meaning: 'den programmerade verktygspunkten' },
        { symbol: 'koordinatsystem', meaning: 'referens för läge och orientering' },
        { symbol: 'säkerhetszon', meaning: 'område där rörelse måste stoppas eller begränsas' },
      ],
      note: 'Rörelsetypen avgör om banan blir rak eller bara målinriktad. Fel val ger kollisioner.',
    },
    process: {
      title: 'Programmera en robotbana',
      steps: [
        { label: '1. Kontrollera cellen', text: 'Är skydd, nödstopp och arbetsområde säkrade?' },
        { label: '2. Bestäm punkterna', text: 'Var ska rörelsen börja, passera och sluta?' },
        { label: '3. Välj rörelsetyp', text: 'Rak bana eller punkt-till-punkt?' },
        { label: '4. Kör i låg hastighet', text: 'Pröva banan steg för steg.' },
        { label: '5. Verifiera', text: 'Kontrollera resultat och cykeltid innan produktion.' },
      ],
      note: 'Kör alltid nya banor i nedsatt hastighet första gången. Kollisioner skadar både robot och utrustning.',
    },
    example: {
      title: 'Genomfört exempel: plocka och placera',
      steps: [
        { label: '1. Uppgiften', text: 'Roboten ska flytta delar från en bana till en låda.' },
        { label: '2. Punkterna', text: 'Gripunkt, lyftpunkt och släpppunkt definieras.' },
        { label: '3. Rörelsetyperna', text: 'Linjär rörelse ned till gripunkten, punkt-till-punkt mellan stationerna.' },
        { label: '4. Provkörningen', text: 'Banan körs i låg hastighet och griparen justeras.' },
        { label: '5. Verifieringen', text: 'Cykeltiden mäts och delarna hamnar rätt i lådan.' },
      ],
    },
    misconceptions: [
      { myth: 'Alla rörelser blir raka om man programmerar två punkter.', correction: 'Endast linjär rörelse ger en rak bana mellan punkterna.' },
      { myth: 'Säkerhetsdörrar kan kopplas bort vid produktion.', correction: 'Säkerhetsfunktioner får aldrig kopplas ur. De skyddar både personer och utrustning.' },
      { myth: 'Roboten vet automatiskt var arbetsstycket finns.', correction: 'Positionen måste kalibreras eller mätas upp.' },
      { myth: 'Hög hastighet förkortar alltid cykeltiden mest.', correction: 'Kollisioner och omarbete kostar mer tid än vad hastigheten sparar.' },
    ],
    exam: [
      'Kunna beskriva en industrirobots huvuddelar.',
      'Kunna förklara vad TCP är.',
      'Kunna skilja på punkt-till-punkt- och linjär rörelse.',
      'Kunna redogöra för säkerhetskraven kring en robotcell.',
      'Kunna beskriva hur en bana programmeras och prövas.',
      'Kunna motivera varför nya banor körs i låg hastighet.',
    ],
    inquiry: 'Beskriv en robotbana för en enkel hanteringsuppgift med punkter, rörelsetyper och säkerhetskrav.',
    assessment:
      'Du visar att du kan området när du kan programmera och säkert pröva en robotbana.',
  },
};
