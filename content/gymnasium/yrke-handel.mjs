// Yrkesämnen – Handels- och administrationsprogrammet.
//
// Handel 1 och Handel 2.

export const handel1 = {
  'butiksarbetets-grunder': {
    title: 'Butiksarbetets grunder',
    summary:
      'Kapitlet behandlar butikens uppgifter, arbetsuppgifter under en arbetsdag, kassa och betalningar samt rutiner för säkerhet.',
    concepts: ['butiksarbete', 'kassa', 'betalning', 'rutin', 'säkerhet'],
    intro: [
      'En butik fungerar genom att varor tas emot, exponeras, säljs och följs upp.',
      'Kapitlet behandlar de dagliga arbetsuppgifterna och de rutiner som gör arbetet säkert.',
    ],
    parts: [
      {
        heading: '1. Dagen i butiken',
        paragraphs: [
          'Arbetsdagen börjar med påfyllning, kontroll av varor och genomgång av dagens information.',
          'Under dagen växlar arbetet mellan kundbemötande, kassa och påfyllning.',
          'Vid stängning kontrolleras kassa, varor och larm.',
        ],
      },
      {
        heading: '2. Kassaarbete',
        paragraphs: [
          'Kassan sköts enligt butikens rutin för registrering, betalning och kvitto.',
          'Kortbetalning och kontantbetalning kräver olika kontrollmoment.',
          'Kassaavstämning görs mot redovisade belopp och avvikelser rapporteras.',
        ],
      },
      {
        heading: '3. Säkerhet',
        paragraphs: [
          'Stöldförebyggande arbete handlar om synlighet, ordning och rutiner.',
          'Vid hot ska personalen följa butikens säkerhetsrutin och inte ingripa fysiskt.',
          'Larm, kameror och inventering är en del av säkerhetsarbetet.',
        ],
      },
      {
        heading: '4. Ordning och påfyllning',
        paragraphs: [
          'Varor ska vara framme, prismärkta och i gott skick.',
          'Påfyllning sker enligt butikens ordning och enligt först-in-först-ut vid datumvaror.',
          'En ryddig butik säljer bättre och minskar svinn.',
        ],
      },
    ],
    model: {
      title: 'Modell: butikens flöde',
      formula: 'vara in → exponeras → säljs → följs upp',
      symbols: [
        { symbol: 'påfyllning', meaning: 'att fylla på varor från lager till hylla' },
        { symbol: 'kassaavstämning', meaning: 'kontroll av kassans belopp mot redovisning' },
        { symbol: 'svinn', meaning: 'varor som försvinner utan att säljas' },
      ],
      note: 'Först-in-först-ut gäller vid datumvaror. Äldre varor ska säljas före nyare.',
    },
    process: {
      title: 'Genomför en arbetsdag i butik',
      steps: [
        { label: '1. Läs dagens information', text: 'Kampanjer, leveranser och särskilda ärenden.' },
        { label: '2. Kontrollera butiken', text: 'Ordning, prismärkning och påfyllning.' },
        { label: '3. Bemöt kunder', text: 'Hälsa, hjälp till och avsluta köpet.' },
        { label: '4. Sköt kassan', text: 'Registrera, ta betalt och lämna kvitto.' },
        { label: '5. Avsluta', text: 'Stäm av kassa, larma och rapport till nästa skift.' },
      ],
      note: 'Skriv alltid överlämning till nästa skift. Information som stannar hos en person försvinner.',
    },
    example: {
      title: 'Genomfört exempel: leverans på morgonen',
      steps: [
        { label: '1. Informationen', text: 'En leverans med kylda varor väntas klockan sju.' },
        { label: '2. Mottagningen', text: 'Antal och temperatur kontrolleras mot följesedel.' },
        { label: '3. Påfyllningen', text: 'Varorna läggs in med äldst datum längst fram.' },
        { label: '4. Registreringen', text: 'Avvikelser noteras och rapporteras till ansvarig.' },
        { label: '5. Avslutet', text: 'Kylen kontrolleras igen och temperaturen dokumenteras.' },
      ],
    },
    misconceptions: [
      { myth: 'Kassan behöver inte stämmas av varje dag.', correction: 'Daglig avstämning upptäcker fel och avvikelser i tid.' },
      { myth: 'Personalen ska ingripa vid ett rån.', correction: 'Vid hot ska säkerhetsrutinen följas. Varor är aldrig värda en persons säkerhet.' },
      { myth: 'Nyare varor ska stå längst fram.', correction: 'Vid datumvaror ska äldre varor säljas först.' },
      { myth: 'Prismärkning är bara för kunden.', correction: 'Den krävs även för kassa, inventering och lagervärde.' },
    ],
    exam: [
      'Kunna beskriva en arbetsdag i butik.',
      'Kunna förklara hur kassan sköts och stäms av.',
      'Kunna redogöra för säkerhetsrutiner vid hot.',
      'Kunna förklara principen först-in-först-ut.',
      'Kunna beskriva hur en leverans tas emot.',
      'Kunna motivera varför överlämning mellan skift behövs.',
    ],
    inquiry: 'Följ en arbetsdag i en butik och beskriv vilka rutiner som återkommer.',
    assessment:
      'Du visar att du kan området när du kan utföra butikens dagliga uppgifter enligt rutin.',
  },

  'varuflode-och-lager': {
    title: 'Varuflöde och lager',
    summary:
      'Kapitlet behandlar beställning, mottagning, lagring, inventering och hur svinn och lagernivåer följs upp.',
    concepts: ['varuflöde', 'beställning', 'inventering', 'svinn', 'lagernivå'],
    intro: [
      'Varuflödet avgör om butiken har rätt varor i rätt mängd utan att binda onödigt kapital.',
      'Kapitlet behandlar kedjan från beställning till inventering.',
    ],
    parts: [
      {
        heading: '1. Beställning',
        paragraphs: [
          'Beställning utgår från försäljning, lagernivå och leveranstider.',
          'För litet lager ger tomma hyllor, för stort binder kapital och ökar svinn.',
          'Kampanjer och säsong måste räknas in i beställningen.',
        ],
      },
      {
        heading: '2. Mottagning',
        paragraphs: [
          'Vid mottagning kontrolleras antal, kvalitet och temperatur.',
          'Avvikelser noteras på följesedeln och rapporteras.',
          'Varorna ställs på plats snabbt, särskilt kylda och frysta.',
        ],
      },
      {
        heading: '3. Lagring',
        paragraphs: [
          'Lagret ska vara överskådligt med märkta platser.',
          'Kyl- och frysvaror kräver kontrollerad temperatur och luftcirkulation.',
          'Varor ska skyddas mot fukt, ljus och skadedjur.',
        ],
      },
      {
        heading: '4. Inventering och svinn',
        paragraphs: [
          'Inventering jämför faktiskt lager med redovisat lager.',
          'Svinn delas ofta i varukännedomssvinn, svinn och administrationsfel.',
          'Orsaker till svinn analyseras så att åtgärder kan sättas in.',
        ],
      },
    ],
    model: {
      title: 'Modell: varuflödet',
      formula: 'beställning → mottagning → lagring → försäljning → inventering',
      symbols: [
        { symbol: 'lagernivå', meaning: 'mängd vara i lager vid en given tidpunkt' },
        { symbol: 'svinn', meaning: 'skillnad mellan redovisat och faktiskt lager' },
        { symbol: 'leveranstid', meaning: 'tid från beställning till leverans' },
      ],
      note: 'Svinn är inte bara stöld. Kasserade varor och felregistreringar är vanligare orsaker.',
    },
    process: {
      title: 'Inventera en avdelning',
      steps: [
        { label: '1. Förbered', text: 'Rensa ytor och samla varor på rätt plats.' },
        { label: '2. Räkna', text: 'Räkna i fast ordning och notera på blankett eller i system.' },
        { label: '3. Jämför', text: 'Ställ faktiskt lager mot redovisat lager.' },
        { label: '4. Analysera', text: 'Vilka avvikelser är störst och varför?' },
        { label: '5. Åtgärda', text: 'Föreslå åtgärder för rutiner, märkning och beställning.' },
      ],
      note: 'Räkna alltid i samma ordning. Slumpmässig ordning ger dubbelräkning och fel.',
    },
    example: {
      title: 'Genomfört exempel: svinn i fruktavdelningen',
      steps: [
        { label: '1. Inventeringen', text: 'Faktiskt lager är 40 kg lägre än redovisat.' },
        { label: '2. Analysen', text: 'Mycket frukt kasseras på grund av övermogen vara.' },
        { label: '3. Orsaken', text: 'Beställningen är för stor i förhållande till veckoförsäljningen.' },
        { label: '4. Åtgärden', text: 'Beställningsmängden minskas och påfyllningen blir mindre och oftare.' },
        { label: '5. Uppföljningen', text: 'Svinnet minskar vid nästa mätning.' },
      ],
    },
    misconceptions: [
      { myth: 'Stort lager ger alltid bättre tillgänglighet.', correction: 'Stort lager binder kapital och ökar risken för svinn.' },
      { myth: 'Svinn beror nästan alltid på stöld.', correction: 'Kasserade varor och felregistreringar är vanliga orsaker.' },
      { myth: 'Inventering behövs bara en gång om året.', correction: 'Regelbunden inventering upptäcker avvikelser i tid.' },
      { myth: 'Kylda varor kan ställas på plats senare.', correction: 'Kylda varor ska in i rätt temperatur direkt vid mottagning.' },
    ],
    exam: [
      'Kunna beskriva varuflödets steg.',
      'Kunna förklara hur beställning görs utifrån lager och försäljning.',
      'Kunna ange vad som kontrolleras vid mottagning.',
      'Kunna redogöra för krav på lagring av kylda varor.',
      'Kunna förklara vad svinn är och ge tre orsaker.',
      'Kunna beskriva hur en inventering genomförs.',
    ],
    inquiry: 'Följ varuflödet för en vara i en butik och beskriv var svinn kan uppstå.',
    assessment:
      'Du visar att du kan området när du kan följa varuflödet och analysera avvikelser.',
  },

  'exponering-och-forsaljning': {
    title: 'Exponering och försäljning',
    summary:
      'Kapitlet behandlar hur varor exponeras, hur kunden möts i butiken och hur merförsäljning sker utan att bli påträngande.',
    concepts: ['exponering', 'merförsäljning', 'kundmöte', 'skyltning', 'placering'],
    intro: [
      'Exponering ska hjälpa kunden att hitta och välja, inte bara fylla hyllor.',
      'Kapitlet behandlar hur butiken kan styra uppmärksamhet och hur personalen möter kunden.',
    ],
    parts: [
      {
        heading: '1. Exponering',
        paragraphs: [
          'Varor i ögonhöjd och vid ingången uppmärksammas mest.',
          'Kampanjvaror placeras där kundflödet passerar.',
          'Tydlig skyltning med pris och information underlättar valet.',
        ],
      },
      {
        heading: '2. Kundmötet',
        paragraphs: [
          'Ett enkelt hälsningsord öppnar för frågor utan att kunden känner sig påträngd.',
          'Öppna frågor hjälper kunden att beskriva sitt behov.',
          'Kunden ska kunna avsluta samtalet utan att känna sig tvingad.',
        ],
      },
      {
        heading: '3. Merförsäljning',
        paragraphs: [
          'Merförsäljning innebär att erbjuda kompletterande varor som passar behovet.',
          'Erbjudandet ska bygga på det kunden redan valt.',
          'Påträngande försäljning skadar förtroendet och kan minska återbesöken.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Försäljning per yta och per vara visar vad som fungerar.',
          'Kundernas frågor är information om vad som saknas eller är otydligt.',
          'Exponeringen ändras efter säsong och kampanj.',
        ],
      },
    ],
    model: {
      title: 'Modell: exponeringens grunder',
      formula: 'placering + synlighet + information = försäljning',
      symbols: [
        { symbol: 'exponering', meaning: 'hur varor presenteras i butiken' },
        { symbol: 'merförsäljning', meaning: 'försäljning av kompletterande varor' },
        { symbol: 'kundflöde', meaning: 'vägen kunder vanligtvis går i butiken' },
      ],
      note: 'Exponering ska göra valet enklare. Otydlig placering gör att kunden går vidare.',
    },
    process: {
      title: 'Bygg en exponering',
      steps: [
        { label: '1. Bestäm syftet', text: 'Vilken vara ska lyftas och varför?' },
        { label: '2. Välj plats', text: 'Var passerar kunderna och var syns varan?' },
        { label: '3. Bygg upp', text: 'Mängd, höjd och tydlighet i presentationen.' },
        { label: '4. Skylta', text: 'Pris, information och eventuellt erbjudande.' },
        { label: '5. Följ upp', text: 'Säljer varan bättre, och behöver exponeringen ändras?' },
      ],
      note: 'En exponering som inte fylls på ser stökig ut. Kontrollera den under dagen.',
    },
    example: {
      title: 'Genomfört exempel: kampanj på kaffe',
      steps: [
        { label: '1. Syftet', text: 'Öka försäljningen av en kaffesort under två veckor.' },
        { label: '2. Platsen', text: 'Vid ingången där kundflödet är som störst.' },
        { label: '3. Uppbyggnaden', text: 'Två hyllplan med tydlig prisskylt.' },
        { label: '4. Skyltningen', text: 'Kampanjpris och information om ursprung.' },
        { label: '5. Uppföljningen', text: 'Försäljningen ökar och exponeringen behålls en vecka till.' },
      ],
    },
    misconceptions: [
      { myth: 'Mer exponering ger alltid mer försäljning.', correction: 'För mycket material skapar rörighet och förvirrar kunden.' },
      { myth: 'Merförsäljning handlar om att sälja dyrast möjliga.', correction: 'Det handlar om att erbjuda det som passar kundens behov.' },
      { myth: 'Kunden vill helst vara ifred helt och hållet.', correction: 'En enkel hälsning uppskattas av de flesta och öppnar för frågor.' },
      { myth: 'Skyltning är mindre viktig än placering.', correction: 'Utan tydlig pris- och varuinformation tvekar kunden.' },
    ],
    exam: [
      'Kunna förklara vad som styr en varas synlighet i butik.',
      'Kunna beskriva hur en exponering byggs upp.',
      'Kunna förklara hur kundmötet inleds.',
      'Kunna skilja på merförsäljning och påträngande försäljning.',
      'Kunna ange vilka mått som visar om exponeringen fungerar.',
      'Kunna motivera varför skyltning behövs.',
    ],
    inquiry: 'Bygg en exponering för en vara och följ upp försäljningen under en vecka.',
    assessment:
      'Du visar att du kan området när du kan exponera varor och möta kunder så att försäljningen ökar hållbart.',
  },

  'kassa-och-betalningar': {
    title: 'Kassa och betalningar',
    summary:
      'Kapitlet behandlar kassasystem, betalsätt, kvitton, returer och hur kassaavstämning och säkerhet hanteras.',
    concepts: ['kassasystem', 'betalsätt', 'kvitto', 'retur', 'avstämning'],
    intro: [
      'Kassan är butikens ekonomiska knutpunkt och kräver noggrannhet.',
      'Kapitlet behandlar betalningar, returer och kontroll av kassan.',
    ],
    parts: [
      {
        heading: '1. Kassasystem',
        paragraphs: [
          'Kassasystemet registrerar varor, priser och betalning.',
          'Kampanjpriser och rabatter ska slås in enligt butikens regler.',
          'Systemet ger underlag för försäljningsstatistik och lager.',
        ],
      },
      {
        heading: '2. Betalsätt',
        paragraphs: [
          'Kortbetalning kräver kontroll av belopp och godkänd transaktion.',
          'Kontanter kontrolleras och växlas enligt rutin.',
          'Svanmärkning och presentkort hanteras enligt butikens regler.',
        ],
      },
      {
        heading: '3. Returer och reklamationer',
        paragraphs: [
          'Returer hanteras enligt butikens policy och konsumentregler.',
          'Kvitto eller annat köpbevis efterfrågas.',
          'Reklamationer tas emot sakligt, även när butiken inte kan ge ersättning.',
        ],
      },
      {
        heading: '4. Avstämning och säkerhet',
        paragraphs: [
          'Kassan stäms av mot redovisat belopp vid skiftets slut.',
          'Avvikelser dokumenteras och rapporteras.',
          'Kontanter hanteras enligt säkerhetsrutin för att minska rånrisk.',
        ],
      },
    ],
    model: {
      title: 'Modell: kassans kontroll',
      formula: 'registrering + betalning + kvitto + avstämning',
      symbols: [
        { symbol: 'kassaavstämning', meaning: 'kontroll av kassans innehåll mot redovisning' },
        { symbol: 'köpbevis', meaning: 'kvitto eller annan dokumentation av köpet' },
        { symbol: 'retur', meaning: 'vara som kunden lämnar tillbaka' },
      ],
      note: 'Lämna alltid kvitto. Det är kundens bevis och butikens underlag.',
    },
    process: {
      title: 'Hantera en retur',
      steps: [
        { label: '1. Ta emot kunden', text: 'Lyssna på ärendet och läs eventuellt kvitto.' },
        { label: '2. Kontrollera varan', text: 'Skick, emballage och köpbevis.' },
        { label: '3. Bedöm enligt policy', text: 'Retur, byte eller reklamation?' },
        { label: '4. Registrera', text: 'Returen slås in i kassan enligt rutin.' },
        { label: '5. Avsluta', text: 'Förklara utfallet och tacka kunden.' },
      ],
      note: 'Förklara alltid varför ett beslut fattas. Kunden accepterar ett nej lättare med motivering.',
    },
    example: {
      title: 'Genomfört exempel: reklamation av skor',
      steps: [
        { label: '1. Ärendet', text: 'Kunden har skor som släppt i sulan efter tre veckor.' },
        { label: '2. Kontrollen', text: 'Kvitto finns och skorna är normalt använda.' },
        { label: '3. Bedömningen', text: 'Felet bedöms som ursprungligt och reklamationen godkänns.' },
        { label: '4. Registreringen', text: 'Returen registreras och kunden väljer nya skor.' },
        { label: '5. Avslutet', text: 'Kunden informeras om garantitiden.' },
      ],
    },
    misconceptions: [
      { myth: 'Kvitto behövs inte om kunden är känd.', correction: 'Kvittot är underlag för retur, garanti och bokföring.' },
      { myth: 'Öppet köp är en laglig rättighet.', correction: 'Öppet köp är butikens frivilliga åtagande, till skillnad från ångerrätt vid distansköp.' },
      { myth: 'Kassaavvikelser kan justeras utan att rapporteras.', correction: 'Avvikelser ska dokumenteras och rapporteras enligt rutin.' },
      { myth: 'En reklamation ska alltid avslås om varan är använd.', correction: 'Bedömningen gäller om felet är ursprungligt, inte om varan använts normalt.' },
    ],
    exam: [
      'Kunna beskriva hur ett kassasystem används.',
      'Kunna redogöra för två betalsätt och deras kontroll.',
      'Kunna förklara varför kvitto lämnas.',
      'Kunna beskriva hur en retur hanteras.',
      'Kunna förklara vad kassaavstämning innebär.',
      'Kunna motivera säkerhetsrutiner vid kontanthantering.',
    ],
    inquiry: 'Genomför ett kassaskift i övningsmiljö och stäm av kassan mot redovisat belopp.',
    assessment:
      'Du visar att du kan området när du kan hantera betalningar, returer och avstämning korrekt.',
  },
};

export const handel2 = {
  'sortiment-och-inkop': {
    title: 'Sortiment och inköp',
    summary:
      'Kapitlet behandlar sortimentsbeslut, leverantörsval, inköpsvillkor och hur sortimentet följs upp mot lönsamhet.',
    concepts: ['sortiment', 'leverantör', 'inköpsvillkor', 'marginal', 'lönsamhet'],
    intro: [
      'Sortimentet avgör vilka kunder butiken kan attrahera och hur lönsam den blir.',
      'Kapitlet behandlar hur sortiment och inköp styrs mot butikens mål.',
    ],
    parts: [
      {
        heading: '1. Sortiment',
        paragraphs: [
          'Bredd handlar om antal varugrupper, djup om antal varianter inom en grupp.',
          'Sortimentet ska passa butikens kundgrupp och profil.',
          'Varor med låg omsättning tar plats från varor som säljer bättre.',
        ],
      },
      {
        heading: '2. Leverantörer',
        paragraphs: [
          'Leverantörsval väger pris, kvalitet, leveranssäkerhet och villkor.',
          'Flera leverantörer minskar beroendet men ökar administrationen.',
          'Hållbarhet och arbetsvillkor i leverantörsledet blir allt viktigare krav.',
        ],
      },
      {
        heading: '3. Inköpsvillkor',
        paragraphs: [
          'Betalningsvillkor, rabatter och returrätt påverkar inköpspriset.',
          'Leveranstider styr hur stort lager som behövs.',
          'Avtal ska vara skriftliga så att villkoren går att följa upp.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Försäljning och marginal per vara visar vad som bär sig.',
          'Låg marginal kan kompenseras av hög volym, men inte alltid.',
          'Sortimentet ses över regelbundet och justeras efter resultat.',
        ],
      },
    ],
    model: {
      title: 'Modell: sortimentsbeslut',
      formula: 'kundnytta + marginal + volym + lageromsättning',
      symbols: [
        { symbol: 'sortimentsbredd', meaning: 'antal varugrupper i butiken' },
        { symbol: 'marginal', meaning: 'skillnad mellan försäljningspris och inköpspris' },
        { symbol: 'lageromsättning', meaning: 'hur många gånger lagret säljs per period' },
      ],
      note: 'En vara med låg omsättning kostar hylla, kapital och arbete även om marginalen är hög.',
    },
    process: {
      title: 'Ta in en ny vara',
      steps: [
        { label: '1. Bedöm behovet', text: 'Vilket kundbehov fyller varan?' },
        { label: '2. Jämför leverantörer', text: 'Pris, kvalitet, leverans och villkor.' },
        { label: '3. Räkna på marginalen', text: 'Vad blir kvar efter inköpspris och kostnader?' },
        { label: '4. Provinför', text: 'Börja med litet parti och följ försäljningen.' },
        { label: '5. Utvärdera', text: 'Behåll, justera eller ta bort varan.' },
      ],
      note: 'Prova nya varor i liten skala. Ett stort första inköp binder kapital i en obeprövad vara.',
    },
    example: {
      title: 'Genomfört exempel: nytt ekologiskt sortiment',
      steps: [
        { label: '1. Behovet', text: 'Kunderna efterfrågar ekologiska alternativ.' },
        { label: '2. Leverantörerna', text: 'Två leverantörer jämförs på pris och leveranssäkerhet.' },
        { label: '3. Marginalen', text: 'Marginalen är lägre men volymen förväntas öka.' },
        { label: '4. Provinförandet', text: 'Tio varor provas under tre månader.' },
        { label: '5. Utvärderingen', text: 'Sex varor behålls och fyra byts mot andra alternativ.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett brett sortiment är alltid bättre.', correction: 'Bredd utan efterfrågan tar plats och binder kapital.' },
      { myth: 'Lägsta inköpspris är alltid bäst.', correction: 'Leveranssäkerhet, kvalitet och villkor väger också in.' },
      { myth: 'Hög marginal garanterar lönsamhet.', correction: 'Låg omsättning gör att hyllplatsen inte bär sig.' },
      { myth: 'Leverantörsavtal kan vara muntliga.', correction: 'Skriftliga avtal behövs för att villkoren ska gå att följa upp.' },
    ],
    exam: [
      'Kunna skilja på sortimentsbredd och sortimentsdjup.',
      'Kunna ange vilka faktorer som styr leverantörsval.',
      'Kunna förklara hur inköpsvillkor påverkar priset.',
      'Kunna beräkna marginal på en vara.',
      'Kunna beskriva hur en ny vara provinförs.',
      'Kunna motivera varför sortimentet följs upp.',
    ],
    inquiry: 'Jämför två leverantörer för samma vara och motivera ditt val.',
    assessment:
      'Du visar att du kan området när du kan bedöma sortiment och inköp utifrån lönsamhet och kundbehov.',
  },

  'butiksekonomi': {
    title: 'Butiksekonomi',
    summary:
      'Kapitlet behandlar intäkter, kostnader, bruttovinst, nyckeltal och hur en butik följer upp sitt resultat.',
    concepts: ['bruttovinst', 'kostnad', 'nyckeltal', 'resultat', 'budget'],
    intro: [
      'Butikens resultat avgörs av marginal, volym och kostnader.',
      'Kapitlet behandlar hur ekonomin följs upp med enkla nyckeltal.',
    ],
    parts: [
      {
        heading: '1. Intäkter och kostnader',
        paragraphs: [
          'Intäkter kommer från försäljning, med avdrag för returer och rabatter.',
          'Varukostnad är det största enskilda kostnadsslaget i en butik.',
          'Personalkostnad och lokalhyra är fasta kostnader som måste täckas.',
        ],
      },
      {
        heading: '2. Bruttovinst',
        paragraphs: [
          'Bruttovinst är försäljning minus varukostnad.',
          'Bruttovinsten ska täcka rörelsens kostnader och ge vinst.',
          'Påslag och marginal är olika mått och får inte blandas ihop.',
        ],
      },
      {
        heading: '3. Nyckeltal',
        paragraphs: [
          'Försäljning per kvadratmeter visar hur effektiv ytan är.',
          'Lageromsättning visar hur snabbt varorna säljs.',
          'Genomsnittligt köp visar hur mycket varje kund handlar för.',
        ],
      },
      {
        heading: '4. Uppföljning',
        paragraphs: [
          'Budget jämförs med utfall varje månad.',
          'Avvikelser analyseras innan åtgärder sätts in.',
          'Små förbättringar i marginal och svinn ger stora resultateffekter.',
        ],
      },
    ],
    model: {
      title: 'Modell: resultat',
      formula: 'försäljning − varukostnad = bruttovinst − övriga kostnader = resultat',
      symbols: [
        { symbol: 'bruttovinst', meaning: 'försäljning minus varukostnad' },
        { symbol: 'påslag', meaning: 'vinst som procent av inköpspriset' },
        { symbol: 'marginal', meaning: 'vinst som procent av försäljningspriset' },
      ],
      note: 'Påslag och marginal räknas på olika bas. 50 procent påslag ger 33 procents marginal.',
    },
    process: {
      title: 'Följ upp en butiks månad',
      steps: [
        { label: '1. Sammanställ försäljning', text: 'Per avdelning och jämfört med budget.' },
        { label: '2. Beräkna bruttovinst', text: 'Försäljning minus varukostnad.' },
        { label: '3. Jämför kostnader', text: 'Personal, lokal och övriga poster mot budget.' },
        { label: '4. Analysera avvikelser', text: 'Vilka orsaker finns bakom siffrorna?' },
        { label: '5. Föreslå åtgärder', text: 'Vad ska ändras och följas upp nästa månad?' },
      ],
      note: 'Jämför alltid med föregående period och samma period förra året.',
    },
    example: {
      title: 'Genomfört exempel: månaden i en butik',
      steps: [
        { label: '1. Försäljningen', text: '850 000 kr, vilket är 3 procent under budget.' },
        { label: '2. Bruttovinsten', text: 'Varukostnaden är 560 000 kr, bruttovinsten blir 290 000 kr.' },
        { label: '3. Kostnaderna', text: 'Personal och lokal kostar 240 000 kr.' },
        { label: '4. Avvikelsen', text: 'Svinnet har ökat i en avdelning.' },
        { label: '5. Åtgärden', text: 'Beställning och påfyllning justeras i den avdelningen.' },
      ],
    },
    misconceptions: [
      { myth: 'Påslag och marginal är samma sak.', correction: 'Påslag räknas på inköpspris, marginal på försäljningspris.' },
      { myth: 'Hög försäljning betyder god lönsamhet.', correction: 'Lönsamheten beror på bruttovinst och kostnader.' },
      { myth: 'Budget är onödig i en liten butik.', correction: 'Budget ger underlag för att upptäcka avvikelser i tid.' },
      { myth: 'Svinn påverkar inte resultatet nämnvärt.', correction: 'Svinn slår direkt mot bruttovinsten och kan vara betydande.' },
    ],
    exam: [
      'Kunna beräkna bruttovinst.',
      'Kunna skilja på påslag och marginal.',
      'Kunna förklara tre nyckeltal för butik.',
      'Kunna beskriva hur budget följs upp.',
      'Kunna analysera en avvikelse i försäljning eller kostnad.',
      'Kunna motivera varför svinn mäts.',
    ],
    inquiry: 'Räkna på en butiks månad utifrån givna siffror och föreslå en åtgärd.',
    assessment:
      'Du visar att du kan området när du kan beräkna och tolka butikens resultat med nyckeltal.',
  },

  'e-handel-och-digital-forsaljning': {
    title: 'E-handel och digital försäljning',
    summary:
      'Kapitlet behandlar hur en e-handel byggs upp, hur produkter presenteras digitalt och hur logistik och kundservice fungerar.',
    concepts: ['e-handel', 'produkttext', 'logistik', 'ångerrätt', 'betalning'],
    intro: [
      'E-handel ställer andra krav än butiksförsäljning, särskilt på information, logistik och kundservice.',
      'Kapitlet behandlar grunderna i digital försäljning.',
    ],
    parts: [
      {
        heading: '1. Butiken online',
        paragraphs: [
          'En webbutik kräver struktur med kategorier, sökfunktion och tydliga produkttexter.',
          'Bilder och information ska ge kunden tillräckligt underlag för att välja.',
          'Tillgänglighet och fungerande betalning är avgörande för att kunden ska slutföra köpet.',
        ],
      },
      {
        heading: '2. Produktpresentation',
        paragraphs: [
          'En produkttext ska beskriva egenskaper, mått och användning utan att överdriva.',
          'Brister i information ger fler returer.',
          'Betyg och recensioner påverkar köpbeslut men kräver hantering av falska omdömen.',
        ],
      },
      {
        heading: '3. Logistik',
        paragraphs: [
          'Leveranssätt och fraktkostnad påverkar kundens val.',
          'Returhantering är en stor kostnad i e-handel och ska vara tydlig.',
          'Lager och lagerstatus måste stämma med webbutikens information.',
        ],
      },
      {
        heading: '4. Regler och service',
        paragraphs: [
          'Distansavtal ger konsumenten ångerrätt inom 14 dagar med vissa undantag.',
          'Kundservice via mejl och chatt ska svara tydligt och inom rimlig tid.',
          'Personuppgifter får bara samlas in för angivna ändamål.',
        ],
      },
    ],
    model: {
      title: 'Modell: köpflödet online',
      formula: 'hitta + välja + betala + leverans + retur',
      symbols: [
        { symbol: 'ångerrätt', meaning: 'rätt att ångra köp inom 14 dagar vid distansavtal' },
        { symbol: 'produkttext', meaning: 'beskrivning som ger kunden underlag att välja' },
        { symbol: 'lagerstatus', meaning: 'information om varans tillgänglighet' },
      ],
      note: 'Tydlig information minskar returer och ökar förtroendet mer än låga priser.',
    },
    process: {
      title: 'Publicera en produkt',
      steps: [
        { label: '1. Samla information', text: 'Mått, material, användning och bilder.' },
        { label: '2. Skriv texten', text: 'Tydligt, sakligt och sökbart.' },
        { label: '3. Sätt pris och frakt', text: 'Inkludera alla kostnader kunden möter.' },
        { label: '4. Kontrollera flödet', text: 'Testa köp från varukorg till betalning.' },
        { label: '5. Följ upp', text: 'Returer, frågor och betyg visar vad som behöver förbättras.' },
      ],
      note: 'Testa alltid hela köpflödet själv innan produkten publiceras.',
    },
    example: {
      title: 'Genomfört exempel: ny produkt i webbutik',
      steps: [
        { label: '1. Informationen', text: 'Mått, material och skötselråd samlas in.' },
        { label: '2. Texten', text: 'Beskrivningen utgår från kundens frågor.' },
        { label: '3. Pris och frakt', text: 'Fraktkostnaden visas tidigt i flödet.' },
        { label: '4. Testet', text: 'Köp genomförs med båda betalsätten.' },
        { label: '5. Uppföljningen', text: 'Frågorna handlar om storlek, så måttabellen förtydligas.' },
      ],
    },
    misconceptions: [
      { myth: 'Ångerrätt gäller alla varor.', correction: 'Det finns undantag, till exempel för vissa specialtillverkade varor.' },
      { myth: 'Lägre pris väger alltid tyngst online.', correction: 'Tydlighet, leverans och returvillkor påverkar starkt.' },
      { myth: 'Produkttexten kan vara säljande på bekostnad av fakta.', correction: 'Överdriven text ger fler returer och sämre betyg.' },
      { myth: 'Lagertalet på webben behöver inte stämma exakt.', correction: 'Fel lagerstatus ger sena leveranser och missnöjda kunder.' },
    ],
    exam: [
      'Kunna beskriva vad en webbutik behöver innehålla.',
      'Kunna skriva en saklig produkttext.',
      'Kunna förklara varför returhantering är viktig.',
      'Kunna redogöra för ångerrätt vid distansköp.',
      'Kunna beskriva hur hela köpflödet testas.',
      'Kunna motivera varför lagerstatus måste stämma.',
    ],
    inquiry: 'Skriv en produkttext och kontrollera köpflödet från varukorg till bekräftelse.',
    assessment:
      'Du visar att du kan området när du kan presentera och sälja en produkt digitalt med tydlig information.',
  },

  'hallbarhet-och-etik-i-handeln': {
    title: 'Hållbarhet och etik i handeln',
    summary:
      'Kapitlet behandlar hållbarhet i sortiment och leverantörskedja, cirkulära affärsmodeller och etiska ställningstaganden i butiksarbetet.',
    concepts: ['hållbarhet', 'leverantörskedja', 'cirkularitet', 'etik', 'transparens'],
    intro: [
      'Handeln påverkar miljö och människor genom hela kedjan från produktion till avfall.',
      'Kapitlet behandlar hur butiken kan arbeta hållbart och etiskt.',
    ],
    parts: [
      {
        heading: '1. Leverantörskedjan',
        paragraphs: [
          'Varors miljöpåverkan uppstår i produktion, transport och användning.',
          'Krav på leverantörer kan gälla arbetsvillkor, kemikalier och utsläpp.',
          'Uppföljning av krav kräver revisioner och dokumentation.',
        ],
      },
      {
        heading: '2. Cirkulära modeller',
        paragraphs: [
          'Reparation, återförsäljning och uthyrning förlänger produkters liv.',
          'Förpackningar ska kunna återvinnas och mängden minskas.',
          'Matsvinn kan minskas genom bättre beställning och prissättning av kort datum.',
        ],
      },
      {
        heading: '3. Etik i butiksarbetet',
        paragraphs: [
          'Marknadsföring ska vara korrekt och inte vilseleda kunden.',
          'Personal ska bemöta alla kunder likvärdigt.',
          'Etiska dilemman uppstår när försäljning står mot kundens bästa.',
        ],
      },
      {
        heading: '4. Kommunikation',
        paragraphs: [
          'Hållbarhetspåståenden måste kunna styrkas, annars är de vilseledande.',
          'Tydlig märkning hjälper kunden att välja.',
          'Transparens om brister bygger förtroende på lång sikt.',
        ],
      },
    ],
    model: {
      title: 'Modell: hållbar handel',
      formula: 'produkt + leverantör + livslängd + avfall',
      symbols: [
        { symbol: 'cirkularitet', meaning: 'att material och produkter används igen' },
        { symbol: 'transparens', meaning: 'öppenhet om hur varor produceras och hanteras' },
        { symbol: 'grönmålning', meaning: 'hållbarhetspåståenden som inte kan styrkas' },
      ],
      note: 'Ett påstående om hållbarhet som inte kan styrkas skadar förtroendet mer än att låta bli att påstå något.',
    },
    process: {
      title: 'Bedöm en varas hållbarhet',
      steps: [
        { label: '1. Material', text: 'Vad är varan gjord av och hur påverkar det miljön?' },
        { label: '2. Produktion', text: 'Under vilka villkor har den tillverkats?' },
        { label: '3. Livslängd', text: 'Hur länge håller den och kan den repareras?' },
        { label: '4. Avfall', text: 'Kan den återvinnas eller tas om hand?' },
        { label: '5. Kommunikation', text: 'Vad kan vi säga till kunden utan att överdriva?' },
      ],
      note: 'Jämför alternativ, inte bara enskilda varor. Hållbarhet är relativt.',
    },
    example: {
      title: 'Genomfört exempel: kort datum i butiken',
      steps: [
        { label: '1. Problemet', text: 'Kylda varor kasseras när datumet passerats.' },
        { label: '2. Åtgärden', text: 'Varor med kort datum prismärks ned två dagar i förväg.' },
        { label: '3. Kommunikationen', text: 'Kunden informeras tydligt om datumet.' },
        { label: '4. Resultatet', text: 'Det kasserade beloppet minskar med en tredjedel.' },
        { label: '5. Uppföljningen', text: 'Rutinen införs permanent och följs upp månadsvis.' },
      ],
    },
    misconceptions: [
      { myth: 'Hållbarhet handlar bara om förpackningar.', correction: 'Material, produktion, livslängd och avfall påverkar också.' },
      { myth: 'Hållbara varor är alltid dyrare.', correction: 'Lång livslängd och lägre svinn kan ge lägre totalkostnad.' },
      { myth: 'Hållbarhetspåståenden behöver inte styrkas.', correction: 'Påståenden utan stöd är vilseledande och kan bryta mot marknadsföringsregler.' },
      { myth: 'Etik är något som ligger utanför försäljningen.', correction: 'Etiska val påverkar förtroende, lojalitet och därmed lönsamhet.' },
    ],
    exam: [
      'Kunna beskriva var i kedjan en varas miljöpåverkan uppstår.',
      'Kunna ge tre exempel på cirkulära affärsmodeller.',
      'Kunna redogöra för hur matsvinn kan minskas.',
      'Kunna förklara vad grönmålning innebär.',
      'Kunna beskriva vad transparens betyder i handeln.',
      'Kunna motivera ett etiskt ställningstagande i butiksarbete.',
    ],
    inquiry: 'Jämför två varor i samma kategori ur hållbarhetsperspektiv och motivera ditt val.',
    assessment:
      'Du visar att du kan området när du kan bedöma hållbarhet i sortiment och kommunicera den utan överdrifter.',
  },
};
