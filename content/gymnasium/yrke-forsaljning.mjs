// Yrkesämnen – Handels- och administrationsprogrammet.
//
// Försäljning och kundservice 1, 2 och 3.

export const forsaljningOchKundservice1 = {
  'kundmotet': {
    title: 'Kundmötet',
    summary:
      'Kapitlet behandlar hur ett kundmöte inleds, hur behov kartläggs och hur bemötandet påverkar kundens upplevelse och köpbeslut.',
    concepts: ['kundmöte', 'behovsanalys', 'bemötande', 'lyssnande', 'förväntan'],
    intro: [
      'Kunden bedömer både varan och bemötandet. Ett bra möte kan rädda en affär, ett dåligt kan förstöra den.',
      'Kapitlet behandlar hur mötet öppnas och hur kundens behov ringas in.',
    ],
    parts: [
      {
        heading: '1. Öppningen',
        paragraphs: [
          'En hälsning och ögonkontakt visar att kunden är välkommen.',
          'Kunden ska få tid att orientera sig innan personalen närmar sig med frågor.',
          'Kroppsspråk och tonläge påverkar mer än orden.',
        ],
      },
      {
        heading: '2. Behovsanalys',
        paragraphs: [
          'Öppna frågor ger kunden möjlighet att beskriva sin situation.',
          'Aktiva följdfrågor visar att du lyssnat och hjälper kunden att precisera behovet.',
          'Att sammanfatta behovet innan förslag ges undviker missförstånd.',
        ],
      },
      {
        heading: '3. Bemötande',
        paragraphs: [
          'Alla kunder ska bemötas likvärdigt oavsett ärende och köpkraft.',
          'Kunden ska kunna tacka nej utan att känna sig pressad.',
          'Vid kö ska kunden få besked om väntetiden och vad som händer.',
        ],
      },
      {
        heading: '4. Avslut',
        paragraphs: [
          'Ett tydligt avslut bekräftar vad som sagts och vad som händer härnäst.',
          'Även en kund som inte köper ska lämnas med en bra upplevelse.',
          'Kundens frågor är information om vad butiken kan bli bättre på.',
        ],
      },
    ],
    model: {
      title: 'Modell: kundmötet',
      formula: 'hälsa + lyssna + sammanfatta + föreslå + avsluta',
      symbols: [
        { symbol: 'behovsanalys', meaning: 'kartläggning av vad kunden faktiskt behöver' },
        { symbol: 'öppen fråga', meaning: 'fråga som inte kan besvaras med ja eller nej' },
        { symbol: 'förväntan', meaning: 'vad kunden tror ska hända i mötet' },
      ],
      note: 'Den som lyssnar färdigt säljer bättre än den som presenterar snabbt.',
    },
    process: {
      title: 'Genomför ett kundmöte',
      steps: [
        { label: '1. Hälsa', text: 'Se kunden, hälsa och ge tid.' },
        { label: '2. Fråga', text: 'Öppna frågor om behov och situation.' },
        { label: '3. Sammanfatta', text: 'Bekräfta att du förstått behovet.' },
        { label: '4. Föreslå', text: 'Presentera ett alternativ som passar behovet.' },
        { label: '5. Avsluta', text: 'Bekräfta köp eller tacka för besöket.' },
      ],
      note: 'Sammanfatta behovet högt. Kunden rättar dig direkt om du missuppfattat.',
    },
    example: {
      title: 'Genomfört exempel: kund som söker jacka',
      steps: [
        { label: '1. Hälsningen', text: 'Personal hälsar och låter kunden titta en stund.' },
        { label: '2. Frågorna', text: 'Vad ska jackan användas till och vilken säsong?' },
        { label: '3. Sammanfattningen', text: 'En varm, vattentålig jacka för pendling i regn.' },
        { label: '4. Förslaget', text: 'Två modeller provas och skillnaderna förklaras.' },
        { label: '5. Avslutet', text: 'Kunden väljer en modell och får skötselråd med sig.' },
      ],
    },
    misconceptions: [
      { myth: 'Personalen ska närma sig kunden direkt vid dörren.', correction: 'Kunden behöver ofta en stund innan den vill bli tilltalad.' },
      { myth: 'Stängda frågor är effektivare.', correction: 'Öppna frågor ger information som gör det möjligt att föreslå rätt.' },
      { myth: 'Ett nej från kunden är ett misslyckande.', correction: 'Ett bra möte kan ge återbesök även utan köp.' },
      { myth: 'Bemötandet spelar mindre roll än priset.', correction: 'Bemötandet avgör ofta om kunden återkommer.' },
    ],
    exam: [
      'Kunna beskriva hur ett kundmöte inleds.',
      'Kunna skilja på öppna och stängda frågor.',
      'Kunna förklara varför behovet sammanfattas.',
      'Kunna redogöra för vad likvärdigt bemötande innebär.',
      'Kunna beskriva ett tydligt avslut på mötet.',
      'Kunna motivera varför kundens frågor är viktig information.',
    ],
    inquiry: 'Genomför tre kundmöten i rollspel och jämför hur behovsanalysen påverkade förslaget.',
    assessment:
      'Du visar att du kan området när du kan öppna ett kundmöte och ringa in kundens behov.',
  },

  'saljsamtalets-struktur': {
    title: 'Säljsamtalets struktur',
    summary:
      'Kapitlet behandlar hur ett säljsamtal byggs upp, hur lösningar presenteras och hur invändningar bemöts sakligt.',
    concepts: ['säljsamtal', 'lösning', 'invändning', 'argument', 'avslut'],
    intro: [
      'Ett säljsamtal är en struktur, inte en monolog. Kunden ska hela tiden veta varför samtalet är relevant.',
      'Kapitlet behandlar hur lösningen knyts till behovet och hur invändningar hanteras.',
    ],
    parts: [
      {
        heading: '1. Från behov till lösning',
        paragraphs: [
          'Lösningen ska presenteras som ett svar på det behov kunden beskrivit.',
          'Egenskaper ska kopplas till nytta: vad innebär det för kunden?',
          'Flera alternativ kan jämföras så att kunden själv kan välja.',
        ],
      },
      {
        heading: '2. Invändningar',
        paragraphs: [
          'En invändning är information om vad kunden är osäker på.',
          'Invändningen ska tas emot och förtydligas innan den besvaras.',
          'Pris är sällan den verkliga invändningen, ofta handlar det om osäkerhet om värdet.',
        ],
      },
      {
        heading: '3. Argumentation',
        paragraphs: [
          'Argument ska bygga på fakta om produkten, inte på överdrifter.',
          'Jämförelser med andra alternativ ska vara korrekta.',
          'Att erkänna en begränsning gör resten av argumentationen trovärdig.',
        ],
      },
      {
        heading: '4. Avslut',
        paragraphs: [
          'Ett avslut ska vara tydligt: vad köper kunden, till vilket pris och hur går det vidare?',
          'Tvekan ska tas om hand med en fråga, inte med påtryckning.',
          'Ett köp som kunden ångrar kostar mer i returer och förtroende än det gav.',
        ],
      },
    ],
    model: {
      title: 'Modell: säljsamtalet',
      formula: 'behov + lösning + nytta + invändning + avslut',
      symbols: [
        { symbol: 'nytta', meaning: 'vad egenskapen betyder för kunden' },
        { symbol: 'invändning', meaning: 'kundens tvekan eller motargument' },
        { symbol: 'påtryckning', meaning: 'försäljning som pressar kunden mot sin vilja' },
      ],
      note: 'En invändning som besvaras med ett argument kunden inte efterfrågat skapar ny tvekan.',
    },
    process: {
      title: 'Hantera en invändning',
      steps: [
        { label: '1. Lyssna färdigt', text: 'Låt kunden beskriva sin tvekan.' },
        { label: '2. Förtydliga', text: 'Vad menar kunden egentligen – pris, kvalitet eller något annat?' },
        { label: '3. Bekräfta', text: 'Visa att du förstår invändningen.' },
        { label: '4. Svara med relevant information', text: 'Knyt svaret till kundens behov.' },
        { label: '5. Kontrollera', text: 'Är kunden nöjd med svaret, eller finns mer tvekan?' },
      ],
      note: 'Svara aldrig på en invändning du inte förstått. Fråga först.',
    },
    example: {
      title: 'Genomfört exempel: invändning om pris',
      steps: [
        { label: '1. Invändningen', text: 'Kunden tycker att jackan är för dyr.' },
        { label: '2. Förtydligandet', text: 'Kunden jämför med en billigare jacka som håller kortare.' },
        { label: '3. Bekräftelsen', text: 'Det är en stor skillnad i pris, det stämmer.' },
        { label: '4. Svaret', text: 'Materialet och garantin förklaras i förhållande till användning.' },
        { label: '5. Kontrollen', text: 'Kunden väljer den dyrare jackan med motiverat beslut.' },
      ],
    },
    misconceptions: [
      { myth: 'Invändningar ska överröstas med fler argument.', correction: 'De ska förtydligas och besvaras med relevant information.' },
      { myth: 'Alla kunder vill höra om alla egenskaper.', correction: 'Endast egenskaper som svarar mot kundens behov är relevanta.' },
      { myth: 'Ett snabbt avslut är alltid bra.', correction: 'Ett avslut som känns pressat ger ånger och returer.' },
      { myth: 'Man ska aldrig säga något negativt om produkten.', correction: 'Att erkänna en begränsning ökar trovärdigheten.' },
    ],
    exam: [
      'Kunna beskriva säljsamtalets struktur.',
      'Kunna skilja på egenskap och nytta.',
      'Kunna förklara hur en invändning tas emot.',
      'Kunna ge exempel på saklig argumentation.',
      'Kunna beskriva ett tydligt avslut.',
      'Kunna motivera varför påtryckning skadar på sikt.',
    ],
    inquiry: 'Genomför ett säljsamtal med en kamrat som invänder och dokumentera hur du bemötte invändningen.',
    assessment:
      'Du visar att du kan området när du kan knyta lösningen till behovet och bemöta invändningar sakligt.',
  },

  'service-och-reklamation': {
    title: 'Service och reklamation',
    summary:
      'Kapitlet behandlar service efter köpet, hantering av reklamationer, ersättningsformer och hur man behåller förtroendet vid problem.',
    concepts: ['service', 'reklamation', 'ersättning', 'förtroende', 'dokumentation'],
    intro: [
      'Service efter köpet avgör om kunden återkommer. En väl hanterad reklamation kan stärka förtroendet mer än en felfri affär.',
      'Kapitlet behandlar service och reklamationshantering.',
    ],
    parts: [
      {
        heading: '1. Service efter köp',
        paragraphs: [
          'Information om skötsel, garanti och retur gör att kunden kan använda varan rätt.',
          'Uppföljning visar att butiken bryr sig och fångar problem tidigt.',
          'Enkel och tydlig returprocess ökar förtroendet.',
        ],
      },
      {
        heading: '2. Reklamation',
        paragraphs: [
          'Reklamationen ska tas emot sakligt och dokumenteras.',
          'Butiken bedömer om felet är ursprungligt eller uppkommet vid användning.',
          'Kunden ska få besked om handläggningstid och nästa steg.',
        ],
      },
      {
        heading: '3. Ersättningsformer',
        paragraphs: [
          'Beroende på felet kan avhjälpande, omleverans, prisavdrag eller hävning bli aktuellt.',
          'Butikens policy får inte ge sämre villkor än lagens minimikrav.',
          'Ersättning ska dokumenteras i kassasystemet.',
        ],
      },
      {
        heading: '4. Förtroende',
        paragraphs: [
          'Ett nej ska motiveras tydligt och med hänvisning till reglerna.',
          'Kunden ska känna sig lyssnad på även när ärendet avslås.',
          'Återkommande reklamationer på samma vara är information till inköp.',
        ],
      },
    ],
    model: {
      title: 'Modell: reklamationsflöde',
      formula: 'ta emot + bedöm + åtgärda + dokumentera',
      symbols: [
        { symbol: 'ursprungligt fel', meaning: 'fel som fanns när varan levererades' },
        { symbol: 'prisavdrag', meaning: 'nedsättning av priset vid fel' },
        { symbol: 'hävning', meaning: 'att köpet går tillbaka och pengarna återbetalas' },
      ],
      note: 'Dokumentera varje reklamation. Mönster i ärenden är underlag för att byta leverantör eller vara.',
    },
    process: {
      title: 'Hantera en reklamation',
      steps: [
        { label: '1. Ta emot', text: 'Lyssna, visa förståelse och be om köpbevis.' },
        { label: '2. Undersök', text: 'Bedöm felet och hur varan använts.' },
        { label: '3. Besluta', text: 'Vilken ersättningsform gäller enligt policy och lag?' },
        { label: '4. Genomför', text: 'Byt vara, reparera eller återbetala.' },
        { label: '5. Dokumentera', text: 'Registrera ärendet och följ upp om det återkommer.' },
      ],
      note: 'Förklara beslutet även när det är negativt. En motivering gör att kunden lättare accepterar det.',
    },
    example: {
      title: 'Genomfört exempel: defekt laddare',
      steps: [
        { label: '1. Mottagandet', text: 'Kunden visar laddaren som slutat fungera efter två veckor.' },
        { label: '2. Undersökningen', text: 'Inga yttre skador, felet bedöms som ursprungligt.' },
        { label: '3. Beslutet', text: 'Omleverans enligt konsumentköplagen.' },
        { label: '4. Genomförandet', text: 'Ny laddare lämnas och den defekta tas tillbaka.' },
        { label: '5. Dokumentationen', text: 'Ärendet registreras och fler reklamationer följs upp.' },
      ],
    },
    misconceptions: [
      { myth: 'Butiken kan alltid välja att bara reparera.', correction: 'Ersättningsformen beror på felets art och vad som är rimligt för kunden.' },
      { myth: 'Reklamationer ska avslås om kunden saknar kvitto.', correction: 'Andra köpbevis kan godtas. Bedömningen gäller felet.' },
      { myth: 'Kunden ska alltid få rätt.', correction: 'Bedömningen ska följa reglerna, inte undvika konflikt.' },
      { myth: 'Reklamationer är bara en kostnad.', correction: 'De ger information som kan förbättra sortiment och rutiner.' },
    ],
    exam: [
      'Kunna beskriva innebörden av service efter köp.',
      'Kunna förklara hur en reklamation tas emot.',
      'Kunna skilja på avhjälpande, omleverans, prisavdrag och hävning.',
      'Kunna förklara varför köpbevis efterfrågas.',
      'Kunna beskriva hur ett negativt beslut motiveras.',
      'Kunna motivera varför reklamationer dokumenteras.',
    ],
    inquiry: 'Hantera tre reklamationsärenden i rollspel och dokumentera bedömning och beslut.',
    assessment:
      'Du visar att du kan området när du kan hantera service och reklamationer enligt regler och med gott bemötande.',
  },

  'forsaljning-i-digitala-kanaler': {
    title: 'Försäljning i digitala kanaler',
    summary:
      'Kapitlet behandlar kundservice via telefon, chatt och mejl, digital försäljning och hur språket anpassas i skriftliga kanaler.',
    concepts: ['distanssamtal', 'chatt', 'mejl', 'tonläge', 'svarstid'],
    intro: [
      'Digital kundservice saknar kroppsspråk, vilket gör språket och tonläget avgörande.',
      'Kapitlet behandlar hur kunder bemöts i skriftliga och digitala kanaler.',
    ],
    parts: [
      {
        heading: '1. Telefon',
        paragraphs: [
          'Ett tydligt svar med namn och företag skapar trygghet.',
          'Kunden ska få veta vad som händer och hur lång tid det tar.',
          'Anteckningar under samtalet gör det möjligt att följa upp ärendet.',
        ],
      },
      {
        heading: '2. Chatt och mejl',
        paragraphs: [
          'Svar ska vara tydliga och korta utan att bli korthuggna.',
          'Tonläget ska vara professionellt och vänligt, med korrekt språk.',
          'Svarstid är en del av servicen och ska hållas enligt utfästelse.',
        ],
      },
      {
        heading: '3. Digital försäljning',
        paragraphs: [
          'Produktinformation ska vara fullständig nog att kunden kan välja själv.',
          'Uppföljning efter köp minskar returer och ökar återköp.',
          'Kampanjer i digitala kanaler ska vara tydliga om villkor och tidsgräns.',
        ],
      },
      {
        heading: '4. Hantering av svåra ärenden',
        paragraphs: [
          'Klagomål ska besvaras sakligt även när tonen är upprörd.',
          'Personangrepp ska inte besvaras i samma ton.',
          'Ärenden som kräver återkoppling ska dokumenteras och följas upp.',
        ],
      },
    ],
    model: {
      title: 'Modell: digitalt kundmöte',
      formula: 'tydlighet + tonläge + svarstid + uppföljning',
      symbols: [
        { symbol: 'tonläge', meaning: 'hur ett meddelande uppfattas känslomässigt' },
        { symbol: 'svarstid', meaning: 'tid från kundens fråga till svar' },
        { symbol: 'ärendeanteckning', meaning: 'dokumentation som gör uppföljning möjlig' },
      ],
      note: 'Skrift saknar tonfall. Det som är kort kan uppfattas som otrevligt.',
    },
    process: {
      title: 'Svara på ett kundärende',
      steps: [
        { label: '1. Läs noga', text: 'Vad frågar kunden egentligen?' },
        { label: '2. Kontrollera fakta', text: 'Vilka uppgifter behöver verifieras?' },
        { label: '3. Skriv svaret', text: 'Tydligt, vänligt och med nästa steg.' },
        { label: '4. Kontrollera tonen', text: 'Låter svaret som du skulle vilja bli bemött?' },
        { label: '5. Följ upp', text: 'Registrera ärendet och återkom om det behövs.' },
      ],
      note: 'Läs igenom innan du skickar. Ett snabbt svar med fel innehåll skapar merarbete.',
    },
    example: {
      title: 'Genomfört exempel: klagomål via chatt',
      steps: [
        { label: '1. Frågan', text: 'Kunden har fått fel vara och är upprörd.' },
        { label: '2. Fakta', text: 'Ordernummer kontrolleras och felet bekräftas.' },
        { label: '3. Svaret', text: 'Ursäkt, förklaring av nästa steg och ny leverans.' },
        { label: '4. Tonen', text: 'Svaret är kort men vänligt och utan försvar.' },
        { label: '5. Uppföljningen', text: 'Ärendet registreras och kunden får spårningsnummer.' },
      ],
    },
    misconceptions: [
      { myth: 'Korta svar är alltid effektiva.', correction: 'Korta svar kan uppfattas som otrevliga utan ett vänligt tonläge.' },
      { myth: 'Chatt kräver inte samma noggrannhet som mejl.', correction: 'All skriftlig kommunikation representerar företaget.' },
      { myth: 'Upprörda kunder ska bemötas med samma ton.', correction: 'Professionalism kräver att tonen hålls saklig.' },
      { myth: 'Svarstid spelar mindre roll än innehåll.', correction: 'Lång väntan minskar förtroendet även om svaret är korrekt.' },
    ],
    exam: [
      'Kunna beskriva hur ett telefonsamtal inleds professionellt.',
      'Kunna förklara varför tonläget är viktigt i skrift.',
      'Kunna ange vad ett svar ska innehålla.',
      'Kunna beskriva hur klagomål hanteras sakligt.',
      'Kunna redogöra för varför ärenden dokumenteras.',
      'Kunna motivera varför svarstider hålls.',
    ],
    inquiry: 'Skriv svar på tre kundärenden i olika kanaler och jämför ton och tydlighet.',
    assessment:
      'Du visar att du kan området när du kan bemöta kunder professionellt i digitala kanaler.',
  },
};

export const forsaljningOchKundservice2 = {
  'merforsaljning-och-mervarde': {
    title: 'Merförsäljning och mervärde',
    summary:
      'Kapitlet behandlar hur kompletterande erbjudanden ökar kundnyttan, hur påslag och paket används och hur påträngande försäljning undviks.',
    concepts: ['merförsäljning', 'mervärde', 'paketerbjudande', 'påslag', 'kundnytta'],
    intro: [
      'Merförsäljning ska öka kundens nytta, inte bara kvittots belopp.',
      'Kapitlet behandlar hur erbjudanden byggs som kunden uppfattar som relevanta.',
    ],
    parts: [
      {
        heading: '1. Vad merförsäljning är',
        paragraphs: [
          'Merförsäljning är kompletterande varor eller tjänster som hör ihop med köpet.',
          'Uppsäljning innebär att erbjuda en högre kvalitet eller större förpackning.',
          'Båda bygger på att kundens behov är klarlagt.',
        ],
      },
      {
        heading: '2. Mervärde',
        paragraphs: [
          'Mervärde kan vara garanti, montering, leverans eller service.',
          'Tydliga villkor gör att kunden förstår vad som ingår.',
          'Mervärde som inte efterfrågas kan uppfattas som påtryckning.',
        ],
      },
      {
        heading: '3. Paketerbjudanden',
        paragraphs: [
          'Paket kan förenkla valet när kunden saknar kunskap.',
          'Rabatt i paket ska räknas igenom så att marginalen håller.',
          'Paketet ska vara möjligt att förstå utan att jämföra varje del.',
        ],
      },
      {
        heading: '4. Gränser',
        paragraphs: [
          'Ett nej ska respekteras direkt.',
          'Erbjudanden ska komma en gång, inte upprepas tills kunden ger med sig.',
          'Kunder som känner sig pressade återkommer inte.',
        ],
      },
    ],
    model: {
      title: 'Modell: merförsäljning',
      formula: 'behov + komplettering + nytta + respekt för nej',
      symbols: [
        { symbol: 'merförsäljning', meaning: 'försäljning av kompletterande vara' },
        { symbol: 'uppsäljning', meaning: 'erbjudande om högre kvalitet eller större mängd' },
        { symbol: 'mervärde', meaning: 'nytta utöver själva varan' },
      ],
      note: 'Ett erbjudande som kunden inte behöver sänker förtroendet för hela samtalet.',
    },
    process: {
      title: 'Bygg ett merförsäljningserbjudande',
      steps: [
        { label: '1. Utgå från köpet', text: 'Vad behöver kunden för att använda varan?' },
        { label: '2. Välj ett tillägg', text: 'Endast det mest relevanta.' },
        { label: '3. Förklara nyttan', text: 'Vad löser tillägget för kunden?' },
        { label: '4. Erbjud', text: 'Ett tydligt erbjudande med pris.' },
        { label: '5. Acceptera svaret', text: 'Fortsätt utan att upprepa erbjudandet.' },
      ],
      note: 'Ett tillägg som presenteras med nytta säljer bättre än tre som rabblas upp.',
    },
    example: {
      title: 'Genomfört exempel: skor och impregnering',
      steps: [
        { label: '1. Köpet', text: 'Kunden köper vandringsskor för höstbruk.' },
        { label: '2. Tillägget', text: 'Impregnering föreslås för att skydda mot väta.' },
        { label: '3. Nyttan', text: 'Skorna håller längre och blir vattentåliga.' },
        { label: '4. Erbjudandet', text: 'Ett paketpris presenteras tydligt.' },
        { label: '5. Svaret', text: 'Kunden tackar nej, och samtalet avslutas utan upprepning.' },
      ],
    },
    misconceptions: [
      { myth: 'Merförsäljning handlar om att sälja så mycket som möjligt.', correction: 'Den ska utgå från kundens behov och öka nyttan.' },
      { myth: 'Ett nej kan följas av ett nytt erbjudande.', correction: 'Ett nej ska respekteras direkt.' },
      { myth: 'Paket är alltid lönsamma.', correction: 'Rabatten måste räknas igenom så att marginalen räcker.' },
      { myth: 'Mervärde behöver inte förklaras.', correction: 'Kunden måste förstå vad som ingår för att värdet ska uppfattas.' },
    ],
    exam: [
      'Kunna skilja på merförsäljning och uppsäljning.',
      'Kunna ge exempel på mervärde.',
      'Kunna förklara hur ett paketpris ska beräknas.',
      'Kunna beskriva hur ett erbjudande presenteras.',
      'Kunna förklara varför ett nej ska respekteras.',
      'Kunna motivera varför påträngande försäljning skadar på sikt.',
    ],
    inquiry: 'Genomför ett säljsamtal med ett merförsäljningserbjudande och utvärdera kundens reaktion.',
    assessment:
      'Du visar att du kan området när du kan erbjuda kompletterande varor som ökar kundens nytta.',
  },

  'kundrelationer-och-lojalitet': {
    title: 'Kundrelationer och lojalitet',
    summary:
      'Kapitlet behandlar hur kundrelationer byggs, hur kunddata används ansvarsfullt och hur lojalitetsprogram och återköp fungerar.',
    concepts: ['kundrelation', 'lojalitet', 'kunddata', 'återköp', 'personuppgift'],
    intro: [
      'Det är billigare att behålla en kund än att hitta en ny. Lojalitet byggs av upprepade bra upplevelser.',
      'Kapitlet behandlar relationsbyggande och ansvarsfull användning av kunddata.',
    ],
    parts: [
      {
        heading: '1. Lojalitet',
        paragraphs: [
          'Lojalitet uppstår när kunden upplever att den får värde varje gång.',
          'Personlig service och igenkänning stärker relationen.',
          'Lojalitetsprogram ska ge verklig nytta, inte bara samla data.',
        ],
      },
      {
        heading: '2. Kunddata',
        paragraphs: [
          'Kunddata får bara samlas in för tydliga ändamål.',
          'Uppgifterna ska skyddas och inte användas utanför ändamålet.',
          'Kunden har rätt att få information om hur uppgifterna används.',
        ],
      },
      {
        heading: '3. Återköp',
        paragraphs: [
          'Uppföljning efter köp visar att butiken bryr sig.',
          'Påminnelser om service och påfyllning kan vara uppskattade om de är relevanta.',
          'För många utskick gör att kunden avregistrerar sig.',
        ],
      },
      {
        heading: '4. Hantera missnöje',
        paragraphs: [
          'Missnöjda kunder som får snabb hjälp kan bli lojala.',
          'Klagomål ska följas upp så att kunden ser att åtgärden genomfördes.',
          'Att inte svara på klagomål är det snabbaste sättet att förlora en kund.',
        ],
      },
    ],
    model: {
      title: 'Modell: lojalitet',
      formula: 'upplevelse + relevans + förtroende = återköp',
      symbols: [
        { symbol: 'lojalitetsprogram', meaning: 'system som belönar återkommande kunder' },
        { symbol: 'kunddata', meaning: 'uppgifter om kunder som samlas in för ett ändamål' },
        { symbol: 'återköp', meaning: 'att kunden handlar igen' },
      ],
      note: 'Lojalitet byggs av det som händer vid problem, inte bara vid köp.',
    },
    process: {
      title: 'Arbeta med kundrelationer',
      steps: [
        { label: '1. Identifiera stamkunder', text: 'Vilka återkommer och vad handlar de?' },
        { label: '2. Skapa relevans', text: 'Vilka erbjudanden passar deras behov?' },
        { label: '3. Följ upp köp', text: 'Fråga hur varan fungerar.' },
        { label: '4. Hantera klagomål snabbt', text: 'Svara och åtgärda inom utlovad tid.' },
        { label: '5. Mät', text: 'Återköpsfrekvens och kundnöjdhet.' },
      ],
      note: 'Behandla kunddata som ett förtroende, inte som en tillgång att sälja vidare.',
    },
    example: {
      title: 'Genomfört exempel: servicepåminnelse',
      steps: [
        { label: '1. Identifieringen', text: 'Kunder som köpt vandringsskor för ett år sedan.' },
        { label: '2. Relevansen', text: 'Påminnelse om impregnering inför säsongen.' },
        { label: '3. Uppföljningen', text: 'Kunden får ett kort mejl med tips.' },
        { label: '4. Klagomålet', text: 'En kund svarar att skon läcker och får hjälp.' },
        { label: '5. Mätningen', text: 'Fler återköp bland de kunder som fick påminnelsen.' },
      ],
    },
    misconceptions: [
      { myth: 'Lojalitetsprogram skapar lojalitet automatiskt.', correction: 'Lojalitet kommer av upplevelsen. Programmet är ett stöd.' },
      { myth: 'All kunddata kan användas för marknadsföring.', correction: 'Data får bara användas för det ändamål den samlades in för.' },
      { myth: 'Fler utskick ger fler köp.', correction: 'Irrelevanta utskick leder till avregistrering.' },
      { myth: 'En missnöjd kund är förlorad.', correction: 'Snabb och bra hantering kan göra kunden mer lojal än tidigare.' },
    ],
    exam: [
      'Kunna förklara vad som bygger kundlojalitet.',
      'Kunna redogöra för regler kring kunddata.',
      'Kunna beskriva hur återköp kan stimuleras.',
      'Kunna förklara varför relevanta utskick fungerar bättre.',
      'Kunna beskriva hur klagomål följs upp.',
      'Kunna motivera varför kunddata ska skyddas.',
    ],
    inquiry: 'Föreslå ett lojalitetsupplägg för en butik och motivera vilken data som behövs.',
    assessment:
      'Du visar att du kan området när du kan bygga kundrelationer och hantera kunddata ansvarsfullt.',
  },

  'analys-och-uppfoljning': {
    title: 'Analys och uppföljning',
    summary:
      'Kapitlet behandlar hur försäljningsstatistik läses, hur mål följs upp och hur avvikelser analyseras för att förbättra arbetet.',
    concepts: ['försäljningsstatistik', 'mål', 'avvikelse', 'nyckeltal', 'uppföljning'],
    intro: [
      'Uppföljning gör det möjligt att veta om arbetet ger resultat.',
      'Kapitlet behandlar hur statistik och mål används i det dagliga arbetet.',
    ],
    parts: [
      {
        heading: '1. Statistik',
        paragraphs: [
          'Försäljning per vara, avdelning och tid visar mönster.',
          'Genomsnittligt köp och antal kunder förklarar förändringar.',
          'Siffror ska jämföras med en relevant period, inte läsas ensamma.',
        ],
      },
      {
        heading: '2. Mål',
        paragraphs: [
          'Mål ska vara tydliga, mätbara och möjliga att påverka.',
          'Mål per person måste hänga ihop med butikens mål.',
          'Mål som enbart mäter volym kan leda till sämre kvalitet.',
        ],
      },
      {
        heading: '3. Avvikelser',
        paragraphs: [
          'En avvikelse kan bero på volym, pris eller kundantal.',
          'Orsaken ska analyseras innan åtgärder föreslås.',
          'Små avvikelser som upprepas är oftast strukturella.',
        ],
      },
      {
        heading: '4. Åtgärder',
        paragraphs: [
          'Åtgärder ska vara konkreta och ha ansvarig person och tidpunkt.',
          'Effekten följs upp nästa period.',
          'Erfarenheter förs vidare till kollegor och nästa kampanj.',
        ],
      },
    ],
    model: {
      title: 'Modell: uppföljning',
      formula: 'mål + utfall + avvikelse + åtgärd',
      symbols: [
        { symbol: 'genomsnittligt köp', meaning: 'försäljning delat med antal köp' },
        { symbol: 'avvikelse', meaning: 'skillnad mellan mål och utfall' },
        { symbol: 'nyckeltal', meaning: 'mått som sammanfattar en viktig del av verksamheten' },
      ],
      note: 'Ett mål utan uppföljning är en önskan. Uppföljning utan åtgärd är en rapport.',
    },
    process: {
      title: 'Följ upp ett försäljningsmål',
      steps: [
        { label: '1. Läs målet', text: 'Vad mäts, över vilken period och av vem?' },
        { label: '2. Jämför utfall', text: 'Hur ligger det mot mål och föregående period?' },
        { label: '3. Dela upp avvikelsen', text: 'Volym, pris eller kundantal?' },
        { label: '4. Föreslå åtgärd', text: 'Vad ska göras, av vem och när?' },
        { label: '5. Följ upp igen', text: 'Gav åtgärden effekt?' },
      ],
      note: 'Jämför alltid med samma period förra året. Säsong förklarar många avvikelser.',
    },
    example: {
      title: 'Genomfört exempel: försäljning under en kampanj',
      steps: [
        { label: '1. Målet', text: 'Kampanjen ska ge 20 procent mer försäljning än samma vecka i fjol.' },
        { label: '2. Utfallet', text: 'Försäljningen ökar 12 procent.' },
        { label: '3. Avvikelsen', text: 'Antalet kunder ökar men genomsnittligt köp sjunker.' },
        { label: '4. Åtgärden', text: 'Merförsäljning tränas och exponeringen för tillbehör förbättras.' },
        { label: '5. Uppföljningen', text: 'Nästa kampanj når 18 procents ökning.' },
      ],
    },
    misconceptions: [
      { myth: 'Hög försäljning bevisar att kampanjen lyckades.', correction: 'Jämförelse med relevant period krävs för att veta effekten.' },
      { myth: 'Alla mål ska mäta volym.', correction: 'Mål bör även fånga kvalitet och kundnöjdhet.' },
      { myth: 'Avvikelser förklaras bäst av personalens insats.', correction: 'Orsaken kan vara volym, pris, säsong eller sortiment.' },
      { myth: 'Uppföljning är ledningens ansvar enbart.', correction: 'Alla som arbetar mot målet behöver se resultatet.' },
    ],
    exam: [
      'Kunna läsa försäljningsstatistik för en avdelning.',
      'Kunna förklara vad genomsnittligt köp visar.',
      'Kunna formulera ett mätbart mål.',
      'Kunna dela upp en avvikelse i orsaker.',
      'Kunna föreslå en konkret åtgärd.',
      'Kunna motivera varför effekten följs upp.',
    ],
    inquiry: 'Analysera en veckas försäljningsdata och föreslå en åtgärd med uppföljning.',
    assessment:
      'Du visar att du kan området när du kan följa upp ett mål och föreslå åtgärder utifrån statistik.',
  },
};

export const forsaljningOchKundservice3 = {
  'planering-av-forsaljningsarbete': {
    title: 'Planering av försäljningsarbete',
    summary:
      'Kapitlet behandlar bemanning, schemaläggning, kampanjplanering och hur resurser fördelas över dagar och säsonger.',
    concepts: ['bemanning', 'schema', 'kampanj', 'resurs', 'kundflöde'],
    intro: [
      'Försäljning kräver planering av tid, personal och aktiviteter.',
      'Kapitlet behandlar hur arbete planeras utifrån kundflöde och mål.',
    ],
    parts: [
      {
        heading: '1. Bemanning',
        paragraphs: [
          'Bemanningen ska följa kundflödet över dagen och veckan.',
          'För lite personal ger köer och sämre service, för mycket ger onödiga kostnader.',
          'Kompetens ska matcha de uppgifter som ska lösas.',
        ],
      },
      {
        heading: '2. Schema',
        paragraphs: [
          'Schemat ska ge tillräcklig bemanning vid toppar och täcka öppning och stängning.',
          'Pauser och arbetstidsregler måste följas.',
          'Ändringar ska meddelas i god tid.',
        ],
      },
      {
        heading: '3. Kampanjer',
        paragraphs: [
          'En kampanj planeras med mål, budskap, exponering och uppföljning.',
          'Varor och material ska vara på plats innan kampanjen startar.',
          'Kampanjens effekt mäts mot jämförbar period.',
        ],
      },
      {
        heading: '4. Resurser',
        paragraphs: [
          'Tid, personal och material är begränsade resurser som ska prioriteras.',
          'Aktiviteter som inte bidrar till målet ska kunna tas bort.',
          'Planeringen ska lämna utrymme för oväntade händelser.',
        ],
      },
    ],
    model: {
      title: 'Modell: planering',
      formula: 'kundflöde + kompetens + tid + uppföljning',
      symbols: [
        { symbol: 'bemanning', meaning: 'hur många och vilka som arbetar' },
        { symbol: 'kundflöde', meaning: 'när och hur många kunder som kommer' },
        { symbol: 'kampanjmål', meaning: 'vad kampanjen ska uppnå' },
      ],
      note: 'Planera efter det faktiska kundflödet, inte efter hur det brukar kännas.',
    },
    process: {
      title: 'Planera en kampanjvecka',
      steps: [
        { label: '1. Sätt mål', text: 'Vad ska kampanjen uppnå och hur mäts det?' },
        { label: '2. Planera bemanning', text: 'När behövs extra personal?' },
        { label: '3. Säkerställ varor', text: 'Finns lager och material på plats?' },
        { label: '4. Informera', text: 'Alla i teamet ska känna till budskap och erbjudande.' },
        { label: '5. Följ upp', text: 'Utfall mot mål och lärdomar till nästa kampanj.' },
      ],
      note: 'Informera teamet i god tid. En kampanj som personalen inte känner till tappar effekt.',
    },
    example: {
      title: 'Genomfört exempel: helgkampanj',
      steps: [
        { label: '1. Målet', text: 'Öka helgens försäljning med 15 procent.' },
        { label: '2. Bemanningen', text: 'Två extra personer under lördagens topp.' },
        { label: '3. Varorna', text: 'Kampanjvarorna kontrolleras i lager två dagar före.' },
        { label: '4. Informationen', text: 'Teamet får genomgång av erbjudandet.' },
        { label: '5. Uppföljningen', text: 'Utfallet blir 17 procent och rutinen upprepas.' },
      ],
    },
    misconceptions: [
      { myth: 'Mer personal ger alltid bättre försäljning.', correction: 'Bemanningen ska matcha kundflödet, annars ökar bara kostnaden.' },
      { myth: 'Kampanjer behöver inte mätas.', correction: 'Utan mätning går det inte att veta om kampanjen gav effekt.' },
      { myth: 'Schema kan ändras med kort varsel.', correction: 'Ändringar ska meddelas i god tid och följa regler och avtal.' },
      { myth: 'Alla aktiviteter är lika viktiga.', correction: 'Resurser ska prioriteras mot målet.' },
    ],
    exam: [
      'Kunna förklara hur bemanning anpassas efter kundflöde.',
      'Kunna ange vad som ska finnas med i ett schema.',
      'Kunna beskriva hur en kampanj planeras.',
      'Kunna förklara varför kampanjer mäts.',
      'Kunna prioritera mellan resurser.',
      'Kunna motivera varför teamet ska informeras tidigt.',
    ],
    inquiry: 'Planera en kampanjvecka med mål, bemanning och uppföljning.',
    assessment:
      'Du visar att du kan området när du kan planera försäljningsarbete utifrån flöde, mål och resurser.',
  },

  'coachning-och-team': {
    title: 'Coachning och team',
    summary:
      'Kapitlet behandlar hur medarbetare introduceras, följs upp och utvecklas samt hur ett team arbetar mot gemensamma mål.',
    concepts: ['coachning', 'återkoppling', 'introduktion', 'team', 'ansvar'],
    intro: [
      'En säljare blir bättre av tydliga förväntningar och återkoppling som bygger på observation.',
      'Kapitlet behandlar hur team utvecklas och hur ansvar fördelas.',
    ],
    parts: [
      {
        heading: '1. Introduktion',
        paragraphs: [
          'Nyanställda behöver kunskap om rutiner, produkter och bemötande.',
          'En tydlig introduktion kortar tiden till självständigt arbete.',
          'En mentor under första tiden ger trygghet och snabbare inlärning.',
        ],
      },
      {
        heading: '2. Återkoppling',
        paragraphs: [
          'Återkoppling ska vara konkret och handla om beteende och resultat.',
          'Beröm som är specifikt är mer användbart än allmänt beröm.',
          'Kritik ska ges enskilt och kopplas till vad som kan förbättras.',
        ],
      },
      {
        heading: '3. Team',
        paragraphs: [
          'Tydliga roller och ansvar minskar dubbelarbete.',
          'Gemensamma mål gör att arbetsuppgifter kan lösas flexibelt.',
          'Konflikter ska tas upp tidigt och sakligt.',
        ],
      },
      {
        heading: '4. Utveckling',
        paragraphs: [
          'Utvecklingssamtal kopplar medarbetarens mål till verksamhetens.',
          'Utbildning ska följas upp i praktiken.',
          'Medarbetare som får utvecklas stannar längre.',
        ],
      },
    ],
    model: {
      title: 'Modell: utveckling i team',
      formula: 'förväntan + observation + återkoppling + uppföljning',
      symbols: [
        { symbol: 'coachning', meaning: 'stöd som hjälper någon att utvecklas själv' },
        { symbol: 'specifik återkoppling', meaning: 'återkoppling som beskriver vad som hände' },
        { symbol: 'rollfördelning', meaning: 'vem som ansvarar för vad' },
      ],
      note: 'Coaching ger frågor och stöd, inte färdiga svar. Den som själv hittar lösningen lär sig mer.',
    },
    process: {
      title: 'Ge utvecklande återkoppling',
      steps: [
        { label: '1. Observera', text: 'Vad hände konkret i situationen?' },
        { label: '2. Beskriv', text: 'Berätta vad du såg utan att värdera personen.' },
        { label: '3. Fråga', text: 'Hur upplevde medarbetaren situationen?' },
        { label: '4. Kom överens', text: 'Vad ska göras annorlunda nästa gång?' },
        { label: '5. Följ upp', text: 'Följ upp att förändringen sker och ge stöd.' },
      ],
      note: 'Ge återkoppling nära händelsen. Efter en vecka är situationen svår att minnas.',
    },
    example: {
      title: 'Genomfört exempel: ny medarbetare i kassan',
      steps: [
        { label: '1. Observationen', text: 'Den nyanställda hälsar inte på kunder i kön.' },
        { label: '2. Beskrivningen', text: 'Chefen beskriver vad som sågs utan kritik av personen.' },
        { label: '3. Frågan', text: 'Medarbetaren upplever osäkerhet vid stress.' },
        { label: '4. Överenskommelsen', text: 'En enkel hälsningsfras tränas under en vecka.' },
        { label: '5. Uppföljningen', text: 'Efter en vecka hälsar medarbetaren självständigt.' },
      ],
    },
    misconceptions: [
      { myth: 'Återkoppling ska sparas till utvecklingssamtalet.', correction: 'Den ska ges nära händelsen för att vara användbar.' },
      { myth: 'Beröm behöver inte vara specifikt.', correction: 'Specifikt beröm visar vad som ska upprepas.' },
      { myth: 'Konflikter löser sig av sig själva.', correction: 'De växer oftast om de inte tas upp tidigt.' },
      { myth: 'Coachning innebär att ge färdiga instruktioner.', correction: 'Coaching hjälper medarbetaren att hitta lösningen själv.' },
    ],
    exam: [
      'Kunna beskriva hur en introduktion läggs upp.',
      'Kunna förklara vad som kännetecknar användbar återkoppling.',
      'Kunna ge exempel på rollfördelning i ett team.',
      'Kunna beskriva hur en konflikt tas upp sakligt.',
      'Kunna förklara syftet med utvecklingssamtal.',
      'Kunna motivera varför uppföljning behövs efter utbildning.',
    ],
    inquiry: 'Genomför ett coachande samtal i rollspel och dokumentera överenskommelsen.',
    assessment:
      'Du visar att du kan området när du kan stödja medarbetare med tydlig återkoppling och uppföljning.',
  },

  'affarsutveckling-i-butik': {
    title: 'Affärsutveckling i butik',
    summary:
      'Kapitlet behandlar hur en butik kan utvecklas genom kundinsikt, sortimentsförändringar, digitala kanaler och långsiktig lönsamhet.',
    concepts: ['affärsutveckling', 'kundinsikt', 'konkurrens', 'lönsamhet', 'förändring'],
    intro: [
      'Butiker som inte utvecklas tappar kunder till alternativ som gör det.',
      'Kapitlet behandlar hur kundinsikt kan omsättas i förändring.',
    ],
    parts: [
      {
        heading: '1. Kundinsikt',
        paragraphs: [
          'Kundinsikt kommer från statistik, samtal och observation.',
          'Kunders frågor och klagomål visar vad som saknas.',
          'Antaganden om kunder ska prövas mot data innan stora beslut.',
        ],
      },
      {
        heading: '2. Konkurrens',
        paragraphs: [
          'Konkurrenter kan vara butiker, e-handel och helt andra lösningar.',
          'En tydlig position gör det lättare att välja vad butiken ska vara bra på.',
          'Att kopiera allt konkurrenter gör leder sällan till lönsamhet.',
        ],
      },
      {
        heading: '3. Förändring',
        paragraphs: [
          'Förändringar bör provas i liten skala innan de införs fullt ut.',
          'Medarbetarna behöver vara delaktiga för att förändringen ska hålla.',
          'Uppföljning visar om förändringen gav avsedd effekt.',
        ],
      },
      {
        heading: '4. Lönsamhet',
        paragraphs: [
          'Utveckling ska leda till bättre lönsamhet, inte bara fler aktiviteter.',
          'Investeringar ska värderas mot förväntad effekt och risk.',
          'Långsiktighet väger tyngre än kortsiktiga kampanjvinster.',
        ],
      },
    ],
    model: {
      title: 'Modell: utvecklingsarbete',
      formula: 'insikt + idé + test + uppföljning',
      symbols: [
        { symbol: 'kundinsikt', meaning: 'kunskap om kunders behov och beteende' },
        { symbol: 'position', meaning: 'vad butiken vill vara känd för' },
        { symbol: 'pilottest', meaning: 'försök i liten skala innan full införing' },
      ],
      note: 'En förändring utan uppföljning blir en gissning som kostar pengar.',
    },
    process: {
      title: 'Driv en utvecklingsfråga',
      steps: [
        { label: '1. Beskriv problemet', text: 'Vad tappar vi kunder på, och hur vet vi det?' },
        { label: '2. Ta fram förslag', text: 'Vilka möjliga åtgärder finns?' },
        { label: '3. Välj och prioritera', text: 'Vilken åtgärd ger störst effekt för insatsen?' },
        { label: '4. Testa', text: 'Pröva i liten skala under en begränsad tid.' },
        { label: '5. Utvärdera', text: 'Behåll, justera eller avsluta.' },
      ],
      note: 'Testa med ett tydligt mått. Utan mått går det inte att avgöra om försöket lyckades.',
    },
    example: {
      title: 'Genomfört exempel: färre kunder på vardagar',
      steps: [
        { label: '1. Problemet', text: 'Kundantalet på tisdagar har sjunkit under ett år.' },
        { label: '2. Förslagen', text: 'Kvällsöppet, paketerbjudande eller lokal marknadsföring.' },
        { label: '3. Prioriteringen', text: 'Kvällsöppet en dag i veckan provas under sex veckor.' },
        { label: '4. Testet', text: 'Öppettiden förlängs på tisdagar och annonseras lokalt.' },
        { label: '5. Utvärderingen', text: 'Kundantalet ökar men kostnaden äter upp vinsten, så försöket avslutas.' },
      ],
    },
    misconceptions: [
      { myth: 'Utveckling kräver stora investeringar.', correction: 'Många förbättringar kan göras inom befintliga resurser.' },
      { myth: 'Kundernas önskemål ska följas utan analys.', correction: 'Önskemål ska prövas mot lönsamhet och genomförbarhet.' },
      { myth: 'Om konkurrenten gör något är det rätt väg.', correction: 'Butikens position och kundgrupp avgör vad som passar.' },
      { myth: 'En lyckad förändring behöver inte följas upp.', correction: 'Uppföljning visar om effekten håller över tid.' },
    ],
    exam: [
      'Kunna beskriva hur kundinsikt samlas in.',
      'Kunna ge exempel på konkurrerande alternativ.',
      'Kunna förklara varför en position behövs.',
      'Kunna beskriva hur en förändring provas i liten skala.',
      'Kunna värdera en åtgärd mot lönsamhet.',
      'Kunna motivera varför uppföljning är avgörande.',
    ],
    inquiry: 'Ta fram ett utvecklingsförslag för en butik med mål, test och uppföljning.',
    assessment:
      'Du visar att du kan området när du kan omsätta kundinsikt i en prövad och uppföljd förändring.',
  },
};
