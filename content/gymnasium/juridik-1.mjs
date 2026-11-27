// Juridik – nivå 1 (Gy25).
//
// Fyra kapitel: rättssystemet, avtal och köp, arbetsrätt samt skadestånd och
// brott.

export const juridik1 = {
  'rattssystemet-och-rattskallor': {
    title: 'Rättssystemet och rättskällor',
    summary:
      'Kapitlet behandlar hur det svenska rättssystemet är uppbyggt, vilka rättskällor som finns och hur domstolar och myndigheter fungerar.',
    concepts: ['rättskälla', 'lag', 'förarbete', 'prejudikat', 'domstol'],
    intro: [
      'Juridik handlar om regler för hur människor och organisationer ska förhålla sig till varandra, och om vad som händer när reglerna inte följs.',
      'Kapitlet ger grunderna i var reglerna finns och vem som avgör tvister.',
    ],
    parts: [
      {
        heading: '1. Rättskällorna',
        paragraphs: [
          'Lag är den viktigaste rättskällan. Lagar beslutas av riksdagen och kompletteras av förordningar från regeringen.',
          'Förarbeten, som propositioner och utredningar, förklarar vad lagstiftaren avsåg. De används när lagtexten är otydlig.',
          'Prejudikat är avgöranden från Högsta domstolen och Högsta förvaltningsdomstolen som vägleder lägre domstolar.',
          'Sedvanerätt och allmänna rättsprinciper kan fylla luckor, men de väger lättare än lag.',
        ],
      },
      {
        heading: '2. Domstolarna',
        paragraphs: [
          'Allmänna domstolar handlar brottmål och tvistemål. Tingsrätt, hovrätt och Högsta domstolen bildar instansordningen.',
          'Förvaltningsdomstolarna prövar beslut som myndigheter fattat, till exempel skatt och socialförsäkring.',
          'Specialdomstolar finns för vissa områden, som arbetsdomstolen och marknadsdomstolen.',
          'Att överklaga innebär att en högre instans prövar avgörandet. Prövningstillstånd krävs i de flesta fall till högsta instans.',
        ],
      },
      {
        heading: '3. Rättsområden',
        paragraphs: [
          'Civilrätt reglerar förhållandet mellan enskilda, som avtal, köp och familjeförhållanden.',
          'Straffrätt handlar om handlingar som staten bestraffar, och offentlig rätt reglerar myndigheternas makt.',
          'EU-rätten påverkar svensk lag på många områden, och EU-domstolens avgöranden är bindande.',
          'Mänskliga rättigheter finns i grundlag och i internationella konventioner som Sverige förbundit sig till.',
        ],
      },
      {
        heading: '4. Juridisk metod',
        paragraphs: [
          'Att lösa en juridisk fråga börjar med att identifiera vilket rättsområde frågan tillhör.',
          'Därefter letas relevant lagtext fram, och bestämmelsen tolkas utifrån ordalydelse, sammanhang och syfte.',
          'Slutligen tillämpas regeln på de faktiska omständigheterna, och slutsatsen motiveras.',
          'Juridik ger inte alltid ett enda svar. Olika tolkningar kan vara rimliga, och då blir argumentationen avgörande.',
        ],
      },
    ],
    model: {
      title: 'Modell: juridisk tillämpning',
      formula: 'fakta + regel + tolkning ⇒ slutsats',
      symbols: [
        { symbol: 'rättskälla', meaning: 'lag, förarbete, prejudikat eller sedvänja som ligger till grund för tolkningen' },
        { symbol: 'prejudikat', meaning: 'vägledande avgörande från högsta instans' },
        { symbol: 'prövningstillstånd', meaning: 'krav för att en högre instans ska ta upp målet' },
      ],
      note: 'Utan fakta finns ingen tillämpning. Juridik kräver att man först klargör vad som faktiskt hänt.',
    },
    process: {
      title: 'Analysera en juridisk fråga',
      steps: [
        { label: '1. Klargör fakta', text: 'Vad har hänt, när och vilka är inblandade?' },
        { label: '2. Bestäm rättsområde', text: 'Är detta avtalsrätt, straffrätt eller offentlig rätt?' },
        { label: '3. Hitta regeln', text: 'Vilken lag eller vilket prejudikat är relevant?' },
        { label: '4. Tolka regeln', text: 'Vad betyder bestämmelsen i detta sammanhang?' },
        { label: '5. Dra slutsats', text: 'Vad följer, och vilka invändningar finns?' },
      ],
      note: 'Redovisa osäkerheten om tolkningen är omstridd. Ett juridiskt svar utan förbehåll är ofta för kategoriskt.',
    },
    example: {
      title: 'Genomfört exempel: överklagande av ett myndighetsbeslut',
      steps: [
        { label: '1. Fakta', text: 'En person har fått avslag på ansökan om ett bidrag.' },
        { label: '2. Rättsområdet', text: 'Frågan hör till förvaltningsrätten.' },
        { label: '3. Regeln', text: 'Beslutet ska överklagas skriftligt inom tre veckor från att personen fick del av det.' },
        { label: '4. Tolkningen', text: 'Tidsfristen räknas från delgivningsdagen, inte från beslutsdagen.' },
        { label: '5. Slutsatsen', text: 'Överklagandet ska lämnas in i tid till den myndighet som fattat beslutet.' },
      ],
    },
    misconceptions: [
      { myth: 'Lagen ger alltid ett entydigt svar.', correction: 'Lagtext kan behöva tolkas, och då väger förarbeten och prejudikat in.' },
      { myth: 'Prejudikat gäller som lag.', correction: 'Prejudikat vägleder men är inte lag. De kan ändras av högsta instans eller av ny lagstiftning.' },
      { myth: 'Man kan överklaga hur många gånger som helst.', correction: 'Prövning i högre instans kräver oftast prövningstillstånd och tidsfristen måste hållas.' },
      { myth: 'Juridik är bara för jurister.', correction: 'Grundläggande juridisk kunskap behövs för att förstå avtal, anställning och myndighetsbeslut.' },
    ],
    exam: [
      'Kunna redogöra för fyra rättskällor och deras vikt.',
      'Kunna beskriva instansordningen i allmän domstol.',
      'Kunna skilja på civilrätt, straffrätt och offentlig rätt.',
      'Kunna förklara vad prövningstillstånd innebär.',
      'Kunna tillämpa en lagbestämmelse på ett enkelt fall.',
      'Kunna motivera en juridisk slutsats med regel och tolkning.',
    ],
    inquiry: 'Välj ett myndighetsbeslut och undersök vilka regler som styr det och hur det kan överklagas.',
    assessment:
      'Du visar att du kan området när du kan hitta rätt regel och tillämpa den på ett konkret fall med motivering.',
  },

  'avtal-och-kop': {
    title: 'Avtal och köp',
    summary:
      'Kapitlet behandlar hur avtal ingås, vad som gör ett avtal ogiltigt, reglerna vid köp av varor och tjänster samt konsumentens skydd.',
    concepts: ['avtal', 'anbud', 'accept', 'hävning', ' konsumentköp'],
    intro: [
      'De flesta avtal ingås utan formaliteter, genom att någon erbjuder något och någon annan accepterar.',
      'Kapitlet visar när ett avtal blir bindande, vad som gäller när en part inte fullföljer och vilket skydd konsumenter har.',
    ],
    parts: [
      {
        heading: '1. Avtalets uppkomst',
        paragraphs: [
          'Ett avtal uppstår genom anbud och accept. Anbudet ska vara bindande och accepten ska motsvara anbudet.',
          'Ett svar med ändringar är ett nytt anbud, inte en accept. Först när parterna är överens om samma villkor finns ett avtal.',
          'Avtalslagen anger att avtal kan ingås skriftligt, muntligt eller genom handling. Skriftlighet underlättar bevisning.',
          'Fullmakt innebär att någon får handla för en annans räkning. Utan behörighet kan den andre inte bindas.',
        ],
      },
      {
        heading: '2. Ogiltighet och jämkning',
        paragraphs: [
          'Ett avtal kan vara ogiltigt om det ingåtts under tvång, svek eller ocker.',
          'Oskäliga avtalsvillkor kan jämkas enligt avtalslagen, särskilt när en part varit i underläge.',
          'Villkor som inte varit tydliga för konsumenten kan underkännas vid tolkning.',
          'Ogiltighet ska skiljas från hävning: ogiltighet gäller från början, hävning avslutar ett giltigt avtal.',
        ],
      },
      {
        heading: '3. Köp av varor',
        paragraphs: [
          'Köplagen gäller mellan näringsidkare och mellan privatpersoner. Konsumentköplagen gäller när en privatperson köper av ett företag.',
          'Säljaren ansvarar för fel som fanns vid köpet. Reklamation ska göras inom skälig tid efter att felet upptäckts.',
          'Vid fel kan köparen kräva avhjälpande, omleverans, prisavdrag eller hävning, beroende på felets betydelse.',
          'Skadestånd kan krävas för ekonomisk förlust som felet orsakat, men köparen måste begränsa sin skada.',
        ],
      },
      {
        heading: '4. Tjänster och distansavtal',
        paragraphs: [
          'Konsumenttjänstlagen reglerar tjänster som utförs åt konsument, till exempel reparation och hantverk.',
          'Vid distansköp och köp utanför affärslokal finns ångerrätt inom 14 dagar. Undantag gäller för vissa varor och tjänster.',
          'Ett avtal om tjänst ska beskriva vad som ingår och vilket pris som gäller. Tilläggsarbete kräver överenskommelse.',
          'Allmänna reklamationsnämnden prövar tvister mellan konsument och företag och kan rekommendera en lösning.',
        ],
      },
    ],
    model: {
      title: 'Modell: avtalets uppkomst',
      formula: 'anbud + accept = avtal',
      symbols: [
        { symbol: 'accept', meaning: 'svar som utan ändring godtar anbudet' },
        { symbol: 'reklamation', meaning: 'meddelande till säljaren om att varan är felaktig' },
        { symbol: 'ångerrätt', meaning: 'rätt att ångra köp inom 14 dagar vid distansavtal' },
      ],
      note: 'Ett svar med ändrade villkor är ett nytt anbud. Avtalet uppstår först när parterna är överens om samma villkor.',
    },
    process: {
      title: 'Hantera ett fel i ett köp',
      steps: [
        { label: '1. Undersök varan', text: 'Vad är felet, och när upptäcktes det?' },
        { label: '2. Reklamera', text: 'Kontakta säljaren skriftligt och beskriv felet.' },
        { label: '3. Ange krav', text: 'Vill du ha avhjälpande, omleverans, prisavdrag eller hävning?' },
        { label: '4. Spara bevis', text: 'Spara kvitto, korrespondens och bilder på felet.' },
        { label: '5. Gå vidare', text: 'Om parterna inte enas kan ärendet prövas av ARN eller domstol.' },
      ],
      note: 'Reklamera tidigt. Väntar man för länge kan rätten till ersättning gå förlorad.',
    },
    example: {
      title: 'Genomfört exempel: en trasig telefon',
      steps: [
        { label: '1. Felet', text: 'Telefonen slutar ladda tre veckor efter köpet.' },
        { label: '2. Reklamationen', text: 'Kunden mejlar butiken och beskriver felet samma dag.' },
        { label: '3. Kravet', text: 'Kunden begär avhjälpande genom reparation utan kostnad.' },
        { label: '4. Bevisen', text: 'Kvitto och bilder på laddporten sparas.' },
        { label: '5. Utfallet', text: 'Butiken reparerar telefonen. Om den inte kan repareras gäller omleverans.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett muntligt avtal gäller inte.', correction: 'Muntliga avtal är bindande, men de är svårare att bevisa än skriftliga.' },
      { myth: 'Man har alltid rätt att ångra ett köp.', correction: 'Ångerrätt gäller främst distansavtal och köp utanför affärslokal, med vissa undantag.' },
      { myth: 'Öppet köp är en laglig rättighet.', correction: 'Öppet köp är en frivillig utfästelse från säljaren, inte en lagstadgad rätt.' },
      { myth: 'Säljaren ansvarar för alla fel som upptäcks.', correction: 'Säljaren ansvarar för fel som fanns vid köpet. Normalt slitage och eget handhavande omfattas inte.' },
    ],
    exam: [
      'Kunna förklara anbud och accept.',
      'Kunna redogöra för när ett avtal kan vara ogiltigt.',
      'Kunna skilja på köplagen och konsumentköplagen.',
      'Kunna ange vilka påföljder ett fel kan ge.',
      'Kunna förklara reglerna om ångerrätt.',
      'Kunna beskriva hur en reklamation bör göras.',
    ],
    inquiry: 'Läs villkoren för ett köp du gjort och undersök vilka rättigheter du har om varan är felaktig.',
    assessment:
      'Du visar att du kan området när du kan bedöma om ett avtal är bindande och vilka krav en köpare kan ställa.',
  },

  'arbetsratt': {
    title: 'Arbetsrätt',
    summary:
      'Kapitlet behandlar anställningsavtal, anställningsformer, arbetstid, uppsägning, arbetsmiljö och fackliga rättigheter.',
    concepts: ['anställningsavtal', 'tillsvidareanställning', 'saklig grund', 'arbetsmiljö', 'fackförening'],
    intro: [
      'Arbetsrätten reglerar förhållandet mellan arbetsgivare och arbetstagare, från anställningens början till dess slut.',
      'Kapitlet ger grunderna i vilka rättigheter och skyldigheter som följer av en anställning.',
    ],
    parts: [
      {
        heading: '1. Anställningen',
        paragraphs: [
          'Ett anställningsavtal kan vara muntligt eller skriftligt. Arbetsgivaren ska lämna skriftlig information om villkoren.',
          'Tillsvidareanställning gäller tills vidare och är den vanligaste formen. Tidsbegränsad anställning får användas enligt lagens regler.',
          'Provanställning får högst vara sex månader och kan avbrytas utan att någon saklig grund krävs.',
          'Semesterlagen ger rätt till betald ledighet, och semesterlönen baseras på intjänad lön.',
        ],
      },
      {
        heading: '2. Uppsägning',
        paragraphs: [
          'En uppsägning från arbetsgivaren kräver saklig grund. Saklig grund kan vara arbetsbrist eller personliga skäl.',
          'Vid uppsägning gäller uppsägningstid som oftast bestäms av anställningstid eller kollektivavtal.',
          'Vid arbetsbrist tillämpas turordningsregler, men avvikelser kan göras genom kollektivavtal.',
          'Avsked är en annan form än uppsägning och kräver allvarligt misskötsel, till exempel brott mot arbetsgivaren.',
        ],
      },
      {
        heading: '3. Arbetstid och ledighet',
        paragraphs: [
          'Arbetstidslagen anger ramar för arbetstid, övertid och dygnsvila.',
          'Föräldraledighetslagen ger rätt till ledighet för vård av barn.',
          'Sjuklön betalas av arbetsgivaren under de första dagarna av sjukdom, därefter kan sjukpenning betalas ut.',
          'Kollektivavtal kan ge bättre villkor än lagen, men aldrig sämre.',
        ],
      },
      {
        heading: '4. Arbetsmiljö och inflytande',
        paragraphs: [
          'Arbetsgivaren ansvarar för arbetsmiljön och ska systematiskt arbeta med att förebygga risker.',
          'Skyddsombud företräder arbetstagarna i arbetsmiljöfrågor och kan i vissa fall stoppa farligt arbete.',
          'Föreningsrätten ger arbetstagare rätt att organisera sig och att förhandla genom fackförening.',
          'Medbestämmandelagen ger arbetstagare inflytande i frågor som rör verksamheten.',
        ],
      },
    ],
    model: {
      title: 'Modell: uppsägning',
      formula: 'saklig grund + uppsägningstid + formkrav',
      symbols: [
        { symbol: 'saklig grund', meaning: 'godtagbart skäl för uppsägning' },
        { symbol: 'turordning', meaning: 'regler för vilka som får stanna vid arbetsbrist' },
        { symbol: 'avsked', meaning: 'omedelbart avslutande vid allvarligt misskötsel' },
      ],
      note: 'Uppsägning ska vara skriftlig och innehålla information om hur den kan överklagas.',
    },
    process: {
      title: 'Granska en uppsägning',
      steps: [
        { label: '1. Läs beslutet', text: 'Vad anges som skäl, och från vilket datum gäller det?' },
        { label: '2. Kontrollera formen', text: 'Är uppsägningen skriftlig och korrekt delgiven?' },
        { label: '3. Pröva grunden', text: 'Finns saklig grund, och är den dokumenterad?' },
        { label: '4. Räkna på tiden', text: 'Vilken uppsägningstid gäller enligt lag eller avtal?' },
        { label: '5. Sök stöd', text: 'Kontakta facket om grunden eller formen kan ifrågasättas.' },
      ],
      note: 'Tidsfrister är korta. Den som vill bestrida en uppsägning måste agera snabbt.',
    },
    example: {
      title: 'Genomfört exempel: uppsägning på grund av arbetsbrist',
      steps: [
        { label: '1. Beslutet', text: 'Företaget säger upp tre anställda på grund av minskad orderingång.' },
        { label: '2. Formen', text: 'Uppsägningen lämnas skriftligt med information om överklagande.' },
        { label: '3. Grunden', text: 'Orderingången har minskat två kvartal i rad, vilket dokumenteras.' },
        { label: '4. Tiden', text: 'Uppsägningstiden bestäms av anställningstid och kollektivavtal.' },
        { label: '5. Stödet', text: 'Facket förhandlar om turordning och omplacering.' },
      ],
    },
    misconceptions: [
      { myth: 'En arbetsgivare kan säga upp vem som helst när som helst.', correction: 'Uppsägning kräver saklig grund eller att arbetsbrist föreligger, och formregler måste följas.' },
      { myth: 'Provanställning ger samma trygghet som tillsvidareanställning.', correction: 'Provanställning kan avbrytas utan saklig grund, vilket gör den mindre trygg.' },
      { myth: 'Kollektivavtal gäller bara för fackmedlemmar.', correction: 'Ett kollektivavtal gäller för alla anställda hos arbetsgivaren som omfattas av avtalet.' },
      { myth: 'Arbetsmiljö är bara fysisk miljö.', correction: 'Arbetsmiljö omfattar också organisatorisk och social miljö, som stress och kränkande särbehandling.' },
    ],
    exam: [
      'Kunna redogöra för tre anställningsformer.',
      'Kunna förklara vad saklig grund innebär.',
      'Kunna skilja på uppsägning och avsked.',
      'Kunna beskriva reglerna om arbetstid och semester.',
      'Kunna förklara arbetsgivarens arbetsmiljöansvar.',
      'Kunna redogöra för fackliga rättigheter.',
    ],
    inquiry: 'Jämför två anställningsformer och bedöm vilken trygghet de ger.',
    assessment:
      'Du visar att du kan området när du kan bedöma om en uppsägning är korrekt och vilka rättigheter en anställd har.',
  },

  'skadestand-och-brott': {
    title: 'Skadestånd och brott',
    summary:
      'Kapitlet behandlar skillnaden mellan straffrätt och skadeståndsrätt, ansvarsformer, brottets delar och hur en rättsprocess går till.',
    concepts: ['skadestånd', 'uppsåt', 'oaktsamhet', 'straffansvar', 'beviskrav'],
    intro: [
      'När någon skadas eller förlorar pengar kan frågan gälla både straff och ersättning. Det är två olika system med olika syften.',
      'Kapitlet visar vilka villkor som gäller för ansvar och hur beviskraven skiljer sig mellan brottmål och tvistemål.',
    ],
    parts: [
      {
        heading: '1. Skadestånd',
        paragraphs: [
          'Skadeståndsrätten syftar till att den skadelidande ska få ersättning för förlusten.',
          'För ansvar krävs vanligen en skadevållande handling, en skada och orsakssamband mellan dem.',
          'Ersättning kan gälla sakskada, personskada och ren förmögenhetsskada. Ideell skada kan ersättas vid kränkning.',
          'Föräldrar kan bli ansvariga för skada som barn orsakar, och arbetsgivare kan ansvara för anställdas handlingar i tjänsten.',
        ],
      },
      {
        heading: '2. Brott och ansvar',
        paragraphs: [
          'Straffrätten syftar till att markera samhällets gränser och förebygga brott.',
          'Ett brott består av en gärning som är straffbelagd och som begåtts med uppsåt eller av oaktsamhet, om lagen kräver det.',
          'Ansvar kräver att personen varit medveten om vad den gjorde, om inte lagen anger oaktsamhet som tillräckligt.',
          'Barn under 15 år kan inte dömas till straff, men kan bli skyldiga att betala skadestånd.',
        ],
      },
      {
        heading: '3. Bevisning',
        paragraphs: [
          'I brottmål krävs att åklagaren bevisar brottet utom rimligt tvivel. Kravet är högt eftersom straff är ingripande.',
          'I tvistemål gäller att den som påstår något ska bevisa det, med en lägre grad av säkerhet.',
          'Bevisningen kan bestå av vittnen, dokument, teknisk bevisning och erkännanden.',
          'Den tilltalade har ingen skyldighet att bevisa sin oskuld, men det kan påverka bedömningen om den tilltalades förklaring är rimlig.',
        ],
      },
      {
        heading: '4. Rättsprocessen',
        paragraphs: [
          'En brottsutredning leds av polis och åklagare. Åklagaren beslutar om åtal.',
          'I domstolen prövas bevisningen av en oberoende domstol, och den tilltalade har rätt till försvarare.',
          'Påföljder kan vara böter, fängelse, villkorlig dom, skyddstillsyn eller särskild vård.',
          'Den som dömts kan överklaga, och den skadelidande kan kräva skadestånd i samband med brottmålet.',
        ],
      },
    ],
    model: {
      title: 'Modell: skadeståndsansvar',
      formula: 'handling + skada + orsakssamband + culpa = skadestånd',
      symbols: [
        { symbol: 'culpa', meaning: 'oaktsamhet eller vållande' },
        { symbol: 'uppsåt', meaning: 'att personen avsiktligt utför gärningen' },
        { symbol: 'beviskrav', meaning: 'hur stark bevisning som krävs för ett visst påstående' },
      ],
      note: 'Straff och skadestånd prövas enligt olika regler. En person kan bli skadeståndsskyldig utan att dömas för brott.',
    },
    process: {
      title: 'Bedöm ett skadeståndsanspråk',
      steps: [
        { label: '1. Vad har hänt', text: 'Beskriv händelsen och vilka som var inblandade.' },
        { label: '2. Vilken skada', text: 'Vilken typ av skada och hur stor är förlusten?' },
        { label: '3. Orsakssamband', text: 'Skulle skadan ha uppstått utan handlingen?' },
        { label: '4. Vållande', text: 'Var handlingen uppsåtlig eller oaktsam?' },
        { label: '5. Bedöm ersättningen', text: 'Vilket belopp kan bli aktuellt, och finns försäkring?' },
      ],
      note: 'Försäkring avgör ofta hur en skada hanteras praktiskt, även när ansvarsfrågan är oklar.',
    },
    example: {
      title: 'Genomfört exempel: cykel som skadats på skolgården',
      steps: [
        { label: '1. Händelsen', text: 'En elev sparkar omkull en annan elevs cykel så att växeln går sönder.' },
        { label: '2. Skadan', text: 'Reparationen kostar 2 400 kr.' },
        { label: '3. Orsakssambandet', text: 'Skadan uppstod direkt av sparken.' },
        { label: '4. Vållandet', text: 'Handlingen var avsiktlig, vilket ger ansvar.' },
        { label: '5. Ersättningen', text: 'Eleven och dennes vårdnadshavare kan bli skyldiga att betala reparationen.' },
      ],
    },
    misconceptions: [
      { myth: 'Skadestånd och straff är samma sak.', correction: 'Straff är en påföljd från samhället, skadestånd är ersättning till den skadelidande.' },
      { myth: 'Den som är under 15 år kan inte bli ansvarig alls.', correction: 'Straff kan inte dömas ut, men skadeståndsansvar kan finnas.' },
      { myth: 'Man måste bevisa sin oskuld i brottmål.', correction: 'Åklagaren bär bevisbördan och ska bevisa brottet utom rimligt tvivel.' },
      { myth: 'En dom i tingsrätten är alltid slutgiltig.', correction: 'Domen kan överklagas till hovrätten, men prövningstillstånd krävs för högsta instans.' },
    ],
    exam: [
      'Kunna skilja på straffrätt och skadeståndsrätt.',
      'Kunna redogöra för villkoren för skadeståndsansvar.',
      'Kunna förklara skillnaden mellan uppsåt och oaktsamhet.',
      'Kunna beskriva beviskraven i brottmål och tvistemål.',
      'Kunna redogöra för vanliga påföljder.',
      'Kunna bedöma ett enkelt skadeståndsanspråk.',
    ],
    inquiry: 'Följ ett rättsfall i media och analysera vilken bevisning som var avgörande.',
    assessment:
      'Du visar att du kan området när du kan skilja på straff och skadestånd och bedöma ansvar utifrån handling, skada och vållande.',
  },
};

export const juridik1Chapters = Object.entries(juridik1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
