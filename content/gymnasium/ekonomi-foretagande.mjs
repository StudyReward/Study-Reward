// Ekonomiprogrammet – Entreprenörskap och företagande 1 samt Juridik 2 och 3 (Gy25).
//
// Innehållet följer ämnenas centrala innehåll: entreprenörskap och företagande
// (ENTP1000X), juridik nivå 2 och juridik nivå 3.

export const entreprenorskapOchForetagande1 = {
  'affarsiden-och-ideutveckling': {
    title: 'Affärsidén och idéutveckling',
    summary:
      'Kapitlet behandlar idégenerering, hur en affärsidé värderas och förverkligas samt vägen från idé till företag.',
    concepts: ['affärsidé', 'idégenerering', 'innovation', 'kundnytta', 'affärsmöjlighet'],
    intro: [
      'En affärsidé beskriver vad företaget erbjuder, till vem och varför kunden väljer det.',
      'Kapitlet behandlar hur idéer tas fram, prövas och utvecklas till bärkraftiga affärsidéer.',
    ],
    parts: [
      {
        heading: '1. Idégenerering',
        paragraphs: [
          'Idéer uppstår ofta ur problem, brister eller ouppfyllda behov hos en grupp människor.',
          'Metoder som brainstorming, omvärldsspaning och kundintervjuer ger fler och bättre idéer än att vänta på inspiration.',
          'Många idéer ska tas fram innan en väljs, eftersom den första sällan är den starkaste.',
        ],
      },
      {
        heading: '2. Värdera en idé',
        paragraphs: [
          'En idé ska prövas mot kundnytta, marknadens storlek, genomförbarhet och lönsamhet.',
          'Kundnyttan svarar på frågan varför någon betalar för lösningen.',
          'Innovationshöjd är inte detsamma som affärsmässig styrka. Små förbättringar kan vara nog så lönsamma.',
        ],
      },
      {
        heading: '3. Affärsidéns utformning',
        paragraphs: [
          'En affärsidé anger erbjudande, kundgrupp, marknad och det som skiljer företaget från konkurrenterna.',
          'Den ska vara kort nog att komma ihåg och konkret nog att styra beslut.',
          'Otydliga affärsidéer leder till spridda satsningar och svag lönsamhet.',
        ],
      },
      {
        heading: '4. Från idé till företag',
        paragraphs: [
          'Vägen dit omfattar prövning, planering, finansiering och registrering av verksamheten.',
          'Ett första steg kan vara att testa idén i liten skala innan stora kostnader tas.',
          'Entreprenören behöver både uthållighet och beredskap att överge en idé som inte håller.',
        ],
      },
    ],
    model: {
      title: 'Modell: affärsidén',
      formula: 'erbjudande + kundgrupp + nytta + särprägel',
      symbols: [
        { symbol: 'kundnytta', meaning: 'det värde kunden får av erbjudandet' },
        { symbol: 'affärsmöjlighet', meaning: 'ett behov som kan mötas lönsamt' },
        { symbol: 'innovation', meaning: 'en ny lösning som når användning' },
      ],
      note: 'En affärsidé utan tydlig kundgrupp blir ingen affär. Vem som betalar måste gå att peka ut.',
    },
    process: {
      title: 'Utveckla och pröva en affärsidé',
      steps: [
        { label: '1. Kartlägg behov', text: 'Vilket problem finns och hos vem?' },
        { label: '2. Generera idéer', text: 'Flera förslag med olika angreppssätt.' },
        { label: '3. Värdera', text: 'Kundnytta, marknad, genomförbarhet och lönsamhet.' },
        { label: '4. Formulera affärsidén', text: 'Erbjudande, kundgrupp och särprägel i kort form.' },
        { label: '5. Pröva i liten skala', text: 'Testa med verkliga kunder innan stora beslut.' },
      ],
      note: 'Prata med tänkta kunder tidigt. Deras svar avgör idéns värde mer än din egen övertygelse.',
    },
    example: {
      title: 'Genomfört exempel: tjänst för hemleverans av matlådor',
      steps: [
        { label: '1. Behovet', text: 'Småbarnsföräldrar saknar tid att laga mat efter jobbet.' },
        { label: '2. Idéerna', text: 'Matlådor, receptkassar och färdiga måltider jämförs.' },
        { label: '3. Värderingen', text: 'Matlådor har hög kundnytta men kräver kylkedja och personal.' },
        { label: '4. Affärsidén', text: 'Veckomeny med fem matlådor till hushåll i närområdet.' },
        { label: '5. Prövningen', text: 'Tio hushåll testar i fyra veckor och svarar på frågor om pris och innehåll.' },
      ],
    },
    misconceptions: [
      { myth: 'En unik idé är alltid en bra affär.', correction: 'Flera har ofta samma idé. Genomförandet avgör lönsamheten.' },
      { myth: 'Affärsidén ska beskriva alla detaljer.', correction: 'Den ska vara kort och styra beslut, detaljerna hör till affärsplanen.' },
      { myth: 'Kunderna finns automatiskt om produkten är bra.', correction: 'Kundgrupp och betalningsvilja måste undersökas.' },
      { myth: 'En idé som inte lyckas är bortkastad tid.', correction: 'Avbrutna idéer ger kunskap som förbättrar nästa försök.' },
    ],
    exam: [
      'Kunna beskriva metoder för idégenerering.',
      'Kunna förklara vad kundnytta innebär.',
      'Kunna formulera en affärsidé med erbjudande och kundgrupp.',
      'Kunna värdera en idé utifrån marknad och genomförbarhet.',
      'Kunna beskriva vägen från idé till företag.',
      'Kunna motivera varför idén prövas i liten skala först.',
    ],
    inquiry: 'Ta fram tre affärsidéer för en vald kundgrupp och värdera dem mot kundnytta och lönsamhet.',
    assessment:
      'Du visar att du kan området när du kan utveckla, värdera och formulera en bärkraftig affärsidé.',
  },

  'affarsplan-och-marknad': {
    title: 'Affärsplan och marknad',
    summary:
      'Kapitlet behandlar affärsplanens innehåll, marknadsundersökning, omvärldsanalys och affärsmässig presentation.',
    concepts: ['affärsplan', 'marknadsundersökning', 'omvärldsanalys', 'målgrupp', 'presentation'],
    intro: [
      'Affärsplanen samlar företagets mål, marknad, ekonomi och risker på ett ställe.',
      'Kapitlet behandlar hur planen byggs upp och hur marknaden undersöks.',
    ],
    parts: [
      {
        heading: '1. Affärsplanens delar',
        paragraphs: [
          'Planen omfattar affärsidé, mål, marknad, konkurrenter, organisation, ekonomi och risker.',
          'Budget och finansieringsplan visar om verksamheten är genomförbar ekonomiskt.',
          'Planen är ett arbetsredskap som uppdateras när förutsättningarna ändras.',
        ],
      },
      {
        heading: '2. Marknadsundersökning',
        paragraphs: [
          'Undersökningen kartlägger kundernas behov, betalningsvilja och konkurrenternas erbjudanden.',
          'Enkäter, intervjuer och observationer ger olika typer av information.',
          'Urvalet påverkar resultatets tillförlitlighet. Ett litet eller snedvridet urval ger osäkra slutsatser.',
        ],
      },
      {
        heading: '3. Omvärldsanalys',
        paragraphs: [
          'Omvärlden omfattar kunder, konkurrenter, leverantörer, lagstiftning, teknik och ekonomi.',
          'Bevakning gör att företaget upptäcker förändringar innan de blir akuta.',
          'Trender ska skiljas från tillfälliga svängningar.',
        ],
      },
      {
        heading: '4. Presentation',
        paragraphs: [
          'Affärsidén ska kunna presenteras kort för kunder, samarbetspartner och finansiärer.',
          'Budskapet anpassas efter mottagaren. En finansiär frågar efter lönsamhet, en kund efter nytta.',
          'Tydliga siffror och ett konkret exempel gör presentationen trovärdig.',
        ],
      },
    ],
    model: {
      title: 'Modell: affärsplanen',
      formula: 'affärsidé + marknad + ekonomi + risk',
      symbols: [
        { symbol: 'målgrupp', meaning: 'den grupp kunder erbjudandet riktar sig till' },
        { symbol: 'omvärldsanalys', meaning: 'kartläggning av faktorer utanför företaget' },
        { symbol: 'finansieringsplan', meaning: 'hur verksamheten ska finansieras' },
      ],
      note: 'En affärsplan utan riskanalys ger en falsk bild av säkerheten i satsningen.',
    },
    process: {
      title: 'Bygg en affärsplan',
      steps: [
        { label: '1. Sammanfatta idén', text: 'Erbjudande, kundgrupp och marknad.' },
        { label: '2. Undersök marknaden', text: 'Behov, betalningsvilja och konkurrenter.' },
        { label: '3. Räkna på ekonomin', text: 'Intäkter, kostnader och finansiering.' },
        { label: '4. Identifiera risker', text: 'Vad kan hindra målen och hur hanteras det?' },
        { label: '5. Presentera och revidera', text: 'Anpassa budskapet och uppdatera planen.' },
      ],
      note: 'Räkna med tre scenarier: försiktigt, troligt och optimistiskt. Då syns känsligheten.',
    },
    example: {
      title: 'Genomfört exempel: plan för en cykelverkstad',
      steps: [
        { label: '1. Idén', text: 'Service och reparation av cyklar i stadsdelen.' },
        { label: '2. Marknaden', text: 'Undersökning visar 40 potentiella kunder i närområdet per månad.' },
        { label: '3. Ekonomin', text: 'Fast lokal och verktyg kräver 15 reparationer per vecka.' },
        { label: '4. Riskerna', text: 'Säsongsvariation ger låg efterfrågan på vintern.' },
        { label: '5. Presentationen', text: 'Vinterförvaring erbjuds som kompletterande intäkt.' },
      ],
    },
    misconceptions: [
      { myth: 'Affärsplanen skrivs en gång och gäller.', correction: 'Den ska uppdateras när marknad och förutsättningar förändras.' },
      { myth: 'En enkät till vänner ger en tillförlitlig marknadsbild.', correction: 'Snedvridet urval ger missvisande resultat.' },
      { myth: 'Omvärldsanalys behövs bara vid start.', correction: 'Bevakning behövs löpande i alla företag.' },
      { myth: 'Presentationen ska vara lika för alla mottagare.', correction: 'Budskapet anpassas efter vad mottagaren behöver veta.' },
    ],
    exam: [
      'Kunna redogöra för affärsplanens innehåll.',
      'Kunna beskriva metoder för marknadsundersökning.',
      'Kunna förklara varför urvalet påverkar resultatet.',
      'Kunna genomföra en enkel omvärldsanalys.',
      'Kunna räkna på intäkter och kostnader i en plan.',
      'Kunna motivera hur risker hanteras.',
    ],
    inquiry: 'Skriv en affärsplan för ett fiktivt företag och presentera den för en tänkt finansiär.',
    assessment:
      'Du visar att du kan området när du kan ta fram en affärsplan som håller för granskning.',
  },

  'hallbart-och-ansvarsfullt-foretagande': {
    title: 'Hållbart och ansvarsfullt företagande',
    summary:
      'Kapitlet behandlar företagens ansvar för ekonomisk, social och miljömässig hållbarhet, etik och skydd av idéer.',
    concepts: ['hållbarhet', 'företagsansvar', 'etik', 'upphovsrätt', 'varumärke'],
    intro: [
      'Företag påverkar människor och miljö genom sina val. Ansvarstagande är både ett etiskt krav och en affärsfaktor.',
      'Kapitlet behandlar hållbarhet, etik och regler som skyddar idéer och kunder.',
    ],
    parts: [
      {
        heading: '1. Tre hållbarhetsdimensioner',
        paragraphs: [
          'Ekonomisk hållbarhet innebär att verksamheten bär sina kostnader över tid.',
          'Social hållbarhet handlar om arbetsvillkor, mångfald och påverkan på människor.',
          'Miljömässig hållbarhet gäller resursanvändning, utsläpp och avfall.',
        ],
      },
      {
        heading: '2. Hållbarhet som affärsfaktor',
        paragraphs: [
          'Hållbarhetsarbete påverkar varumärke, kundlojalitet och tillgång till finansiering.',
          'Krav från kunder, leverantörer och lagstiftning ökar.',
          'Påståenden om hållbarhet måste kunna styrkas, annars skadas förtroendet.',
        ],
      },
      {
        heading: '3. Etik',
        paragraphs: [
          'Etik handlar om vad som är rimligt att göra även när det är tillåtet.',
          'Intressekonflikter, mutor och vilseledande marknadsföring skadar både kunder och företag.',
          'Etiska riktlinjer behöver vara kända och följas upp i vardagen.',
        ],
      },
      {
        heading: '4. Skydd av idéer',
        paragraphs: [
          'Upphovsrätt skyddar verk, patent skyddar tekniska lösningar och varumärken skyddar kännetecken.',
          'Skyddet ger ensamrätt under en tid och gör det möjligt att satsa på utveckling.',
          'Registrering och avtal minskar risken för att idéer används utan tillstånd.',
        ],
      },
    ],
    model: {
      title: 'Modell: hållbart företagande',
      formula: 'ekonomi + socialt ansvar + miljö + etik',
      symbols: [
        { symbol: 'företagsansvar', meaning: 'företagets ansvar för sin påverkan' },
        { symbol: 'upphovsrätt', meaning: 'skydd för litterära och konstnärliga verk' },
        { symbol: 'varumärke', meaning: 'kännetecken som identifierar företagets produkter' },
      ],
      note: 'Hållbarhet utan belägg blir grönmålning. Påståenden ska kunna styrkas med data.',
    },
    process: {
      title: 'Bedöm ett företags ansvarstagande',
      steps: [
        { label: '1. Kartlägg påverkan', text: 'Var påverkar företaget människor och miljö?' },
        { label: '2. Kontrollera kraven', text: 'Vilka lagar och avtal gäller?' },
        { label: '3. Bedöm etiken', text: 'Finns handlingar som är tillåtna men tveksamma?' },
        { label: '4. Föreslå åtgärder', text: 'Vad kan förbättras och följas upp?' },
        { label: '5. Redovisa', text: 'Vad görs, vad återstår och hur mäts det?' },
      ],
      note: 'Ställ frågan om påverkan även utanför den egna verksamheten, till exempel hos leverantörer.',
    },
    example: {
      title: 'Genomfört exempel: klädbutik och hållbarhet',
      steps: [
        { label: '1. Påverkan', text: 'Varuinköp, transporter och förpackningar står för störst påverkan.' },
        { label: '2. Kraven', text: 'Krav på kemikalier och arbetsvillkor gäller i leverantörsledet.' },
        { label: '3. Etiken', text: 'Påståenden om ekologiska material saknar dokumentation.' },
        { label: '4. Åtgärderna', text: 'Krav i avtal och spårbarhet införs för de tre största leverantörerna.' },
        { label: '5. Redovisningen', text: 'Butiken publicerar andel ekologiska material med källa.' },
      ],
    },
    misconceptions: [
      { myth: 'Hållbarhet är bara en miljöfråga.', correction: 'Ekonomiska och sociala dimensioner väger lika tungt.' },
      { myth: 'Det som är lagligt är alltid etiskt.', correction: 'Etik rör även handlingar som är tillåtna men tveksamma.' },
      { myth: 'En idé är skyddad så fort man berättar om den.', correction: 'Skydd krävs genom upphovsrätt, patent eller registrering.' },
      { myth: 'Hållbarhetsarbete kostar utan att ge något tillbaka.', correction: 'Det kan stärka varumärke och sänka kostnader över tid.' },
    ],
    exam: [
      'Kunna redogöra för tre hållbarhetsdimensioner.',
      'Kunna förklara hur hållbarhet påverkar ett företags varumärke.',
      'Kunna ge exempel på etiska dilemman i företagande.',
      'Kunna skilja på upphovsrätt, patent och varumärke.',
      'Kunna beskriva hur idéer kan skyddas.',
      'Kunna motivera varför hållbarhetspåståenden måste styrkas.',
    ],
    inquiry: 'Granska ett företags hållbarhetsarbete och föreslå två förbättringar med uppföljning.',
    assessment:
      'Du visar att du kan området när du kan bedöma hållbarhet, etik och skydd av idéer i företagande.',
  },
};

export const juridik2 = {
  'avtalsratt-och-kop': {
    title: 'Avtalsrätt och köp',
    summary:
      'Kapitlet behandlar hur avtal ingås, vad som gäller vid bristande uppfyllelse och hur köplagens regler tillämpas.',
    concepts: ['avtal', 'anbud', 'accept', 'dröjsmål', 'fel i vara'],
    intro: [
      'Avtal är grunden för affärer och vardagliga transaktioner. Reglerna avgör vad som gäller när parterna inte är överens.',
      'Kapitlet behandlar avtalsrätt och köprättsliga regler.',
    ],
    parts: [
      {
        heading: '1. Avtalets uppkomst',
        paragraphs: [
          'Ett avtal uppstår genom anbud och accept, det vill säga att parterna är överens.',
          'Ett bindande avtal kräver inte skriftlig form, men skriftlighet underlättar bevisning.',
          'Oskäliga avtalsvillkor kan jämkas med stöd av avtalslagen.',
        ],
      },
      {
        heading: '2. Ogiltighet',
        paragraphs: [
          'Avtal kan vara ogiltiga vid tvång, svek eller ocker.',
          'Förklaringsmisstag kan leda till att avtalet inte anses ingånget.',
          'Omyndigas avtal kräver i vissa fall godkännande av företrädare.',
        ],
      },
      {
        heading: '3. Köp av vara',
        paragraphs: [
          'Köplagen reglerar köp mellan näringsidkare och mellan näringsidkare och konsument.',
          'Varan ska stämma med avtalet i fråga om art, kvalitet och mängd.',
          'Vid fel får köparen i första hand kräva avhjälpande eller omleverans.',
        ],
      },
      {
        heading: '4. Dröjsmål och påföljder',
        paragraphs: [
          'Vid dröjsmål kan köparen kräva fullgörelse, häva köpet eller kräva skadestånd.',
          'Hävning kräver att dröjsmålet är av väsentlig betydelse.',
          'Prisavdrag och skadestånd är vanliga påföljder vid fel.',
        ],
      },
    ],
    model: {
      title: 'Modell: avtalet',
      formula: 'anbud + accept = avtal',
      symbols: [
        { symbol: 'anbud', meaning: 'bindande förslag om att ingå avtal' },
        { symbol: 'accept', meaning: 'godkännande som stämmer med anbudet' },
        { symbol: 'jämkning', meaning: 'ändring av oskäligt avtalsvillkor' },
      ],
      note: 'Ett svar som ändrar i anbudet är ett nytt anbud, inte en accept.',
    },
    process: {
      title: 'Bedöm ett köprättsligt problem',
      steps: [
        { label: '1. Bestäm parterna', text: 'Är köparen konsument eller näringsidkare?' },
        { label: '2. Kontrollera avtalet', text: 'Vad har parterna kommit överens om?' },
        { label: '3. Bedöm felet', text: 'Är varan felaktig eller är det dröjsmål?' },
        { label: '4. Välj påföljd', text: 'Avhjälpande, omleverans, prisavdrag, hävning eller skadestånd.' },
        { label: '5. Motivera', text: 'Vilka regler stöder slutsatsen?' },
      ],
      note: 'Konsumentköp ger starkare skydd än köp mellan företag. Börja med att avgöra vem köparen är.',
    },
    example: {
      title: 'Genomfört exempel: trasig vara vid leverans',
      steps: [
        { label: '1. Parterna', text: 'En konsument har köpt en vara i butik.' },
        { label: '2. Avtalet', text: 'Varan skulle vara ny och fungerande.' },
        { label: '3. Felet', text: 'Varan är defekt redan vid leverans.' },
        { label: '4. Påföljden', text: 'Konsumenten får först avhjälpande eller omleverans.' },
        { label: '5. Motiveringen', text: 'Skadan fanns vid köpet och säljaren ansvarar enligt konsumentköplagen.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett avtal måste vara skriftligt för att gälla.', correction: 'Muntliga avtal är bindande men svårare att bevisa.' },
      { myth: 'Man kan alltid häva ett köp vid minsta fel.', correction: 'Hävning kräver att felet är av väsentlig betydelse.' },
      { myth: 'Alla avtalsvillkor gäller oavsett innehåll.', correction: 'Oskäliga villkor kan jämkas.' },
      { myth: 'Konsument- och företagsköp regleras likadant.', correction: 'Konsumentskyddet är starkare genom särskild lagstiftning.' },
    ],
    exam: [
      'Kunna förklara hur avtal uppstår.',
      'Kunna ge exempel på när ett avtal kan vara ogiltigt.',
      'Kunna redogöra för när en vara är felaktig.',
      'Kunna skilja på fel och dröjsmål.',
      'Kunna redogöra för köparens påföljder vid fel.',
      'Kunna motivera en juridisk slutsats i ett köpfall.',
    ],
    inquiry: 'Analysera ett köpfall och motivera vilken påföljd som är rimlig.',
    assessment:
      'Du visar att du kan området när du kan tillämpa avtals- och köprättsliga regler på ett fall.',
  },

  'arbetsratt': {
    title: 'Arbetsrätt',
    summary:
      'Kapitlet behandlar anställningsformer, arbetsgivarens och arbetstagarens skyldigheter samt regler vid uppsägning och konflikt.',
    concepts: ['anställningsavtal', 'uppsägning', 'arbetsmiljö', 'MBL', 'facklig organisation'],
    intro: [
      'Arbetsrätten reglerar förhållandet mellan arbetsgivare och arbetstagare.',
      'Kapitlet behandlar anställning, skyldigheter och regler vid avslut och konflikt.',
    ],
    parts: [
      {
        heading: '1. Anställning',
        paragraphs: [
          'Anställning kan vara tillsvidare eller tidsbegränsad enligt lagens regler.',
          'Provanställning får användas under begränsad tid.',
          'Kollektivavtal kompletterar lagen med villkor för lön, arbetstid och semester.',
        ],
      },
      {
        heading: '2. Skyldigheter',
        paragraphs: [
          'Arbetstagaren ska utföra arbetet, följa instruktioner och visa lojalitet.',
          'Arbetsgivaren ska betala lön, ordna arbetsmiljö och följa lagar och avtal.',
          'Arbetsmiljölagen kräver systematiskt arbetsmiljöarbete.',
        ],
      },
      {
        heading: '3. Avslut',
        paragraphs: [
          'Uppsägning från arbetsgivaren kräver saklig grund.',
          'Avskedande är möjligt vid grova överträdelser.',
          'Turordning och uppsägningstid regleras i lag och kollektivavtal.',
        ],
      },
      {
        heading: '4. Facklig verksamhet',
        paragraphs: [
          'Föreningsrätten ger arbetstagare rätt att organisera sig.',
          'MBL reglerar förhandlingsskyldighet och medbestämmande.',
          'Konfliktåtgärder som strejk och lockout följer särskilda regler.',
        ],
      },
    ],
    model: {
      title: 'Modell: anställningens villkor',
      formula: 'lag + kollektivavtal + individuellt avtal',
      symbols: [
        { symbol: 'saklig grund', meaning: 'godtagbart skäl för uppsägning' },
        { symbol: 'turordning', meaning: 'regler för vem som får vara kvar vid uppsägning' },
        { symbol: 'medbestämmande', meaning: 'arbetstagarnas inflytande enligt MBL' },
      ],
      note: 'Avtal får förbättra men inte försämra det som lagen eller kollektivavtalet anger som miniminivå.',
    },
    process: {
      title: 'Bedöm ett arbetsrättsligt fall',
      steps: [
        { label: '1. Bestäm anställningsformen', text: 'Tillsvidare, tidsbegränsad eller provanställning?' },
        { label: '2. Kontrollera villkoren', text: 'Vad säger lag, kollektivavtal och anställningsavtal?' },
        { label: '3. Identifiera skyldigheten', text: 'Vilken part har brustit och i vad?' },
        { label: '4. Bedöm påföljden', text: 'Varning, uppsägning, avskedande eller skadestånd?' },
        { label: '5. Motivera', text: 'Vilka regler och avtal stöder slutsatsen?' },
      ],
      note: 'Kontrollera alltid om det finns kollektivavtal. Det ändrar ofta bedömningen.',
    },
    example: {
      title: 'Genomfört exempel: upprepad försening',
      steps: [
        { label: '1. Anställningen', text: 'Arbetstagaren är tillsvidareanställd.' },
        { label: '2. Villkoren', text: 'Kollektivavtal anger arbetstid och rutiner för frånvaro.' },
        { label: '3. Skyldigheten', text: 'Arbetstagaren har upprepade gånger kommit sent utan skäl.' },
        { label: '4. Påföljden', text: 'Arbetsgivaren ger skriftlig varning och följer upp.' },
        { label: '5. Motiveringen', text: 'Saklig grund kan finnas först efter dokumenterade åtgärder.' },
      ],
    },
    misconceptions: [
      { myth: 'En arbetsgivare kan säga upp utan skäl under provanställning.', correction: 'Provanställning kan avbrytas, men regler och avtal ska följas.' },
      { myth: 'Kollektivavtal gäller bara fackligt anslutna.', correction: 'Avtalet gäller på arbetsplatsen där det tillämpas.' },
      { myth: 'Muntliga överenskommelser om lön gäller inte.', correction: 'De kan gälla, men skriftlighet underlättar bevisning.' },
      { myth: 'Arbetsmiljöansvar ligger bara på skyddsombudet.', correction: 'Arbetsgivaren har huvudansvaret för arbetsmiljön.' },
    ],
    exam: [
      'Kunna redogöra för vanliga anställningsformer.',
      'Kunna beskriva arbetstagarens och arbetsgivarens skyldigheter.',
      'Kunna förklara vad saklig grund innebär.',
      'Kunna skilja på uppsägning och avskedande.',
      'Kunna redogöra för MBL:s huvudprinciper.',
      'Kunna motivera en bedömning i ett arbetsrättsligt fall.',
    ],
    inquiry: 'Analysera ett fall med uppsägning och bedöm om saklig grund finns.',
    assessment:
      'Du visar att du kan området när du kan tillämpa arbetsrättsliga regler på ett konkret fall.',
  },

  'skadestand-och-ersattning': {
    title: 'Skadestånd och ersättning',
    summary:
      'Kapitlet behandlar skadeståndsrättsliga grunder, ansvar för person- och sakskada samt hur ersättning beräknas.',
    concepts: ['skadestånd', 'culpa', 'personskada', 'sakskada', 'försäkring'],
    intro: [
      'Skadestånd innebär att den som orsakat en skada kan bli skyldig att ersätta den.',
      'Kapitlet behandlar ansvarsgrunder och hur ersättning bestäms.',
    ],
    parts: [
      {
        heading: '1. Ansvarsgrunder',
        paragraphs: [
          'Skadestånd kan grunda sig på vållande, strikt ansvar eller avtal.',
          'Vållande innebär att någon varit oaktsam och skadan varit förutsebar.',
          'Strikt ansvar gäller utan oaktsamhet, till exempel vid vissa farliga verksamheter.',
        ],
      },
      {
        heading: '2. Skadetyper',
        paragraphs: [
          'Personskada omfattar kostnader för sjukvård, inkomstförlust och ideell skada.',
          'Sakskada gäller egendom och dess värde.',
          'Ren förmögenhetsskada är ekonomisk förlust utan att någon skadats eller egendom förstörts.',
        ],
      },
      {
        heading: '3. Ersättningens beräkning',
        paragraphs: [
          'Ersättningen ska sätta den skadade i samma ekonomiska situation som om skadan inte inträffat.',
          'Inkomstförlust beräknas utifrån faktisk och förväntad inkomst.',
          'Ideell ersättning kan utgå vid personskada och kränkning.',
        ],
      },
      {
        heading: '4. Försäkring och regress',
        paragraphs: [
          'Försäkringar fördelar risker och täcker skador enligt villkoren.',
          'Försäkringsbolaget kan kräva ersättning av den som vållat skadan.',
          'Ansvarsförsäkring skyddar den försäkrade mot skadeståndskrav.',
        ],
      },
    ],
    model: {
      title: 'Modell: skadestånd',
      formula: 'skada + oaktsamhet + orsakssamband = ansvar',
      symbols: [
        { symbol: 'culpa', meaning: 'oaktsamhet som grund för ansvar' },
        { symbol: 'orsakssamband', meaning: 'samband mellan handling och skada' },
        { symbol: 'regress', meaning: 'försäkringsbolagets krav mot den vållande' },
      ],
      note: 'Alla tre delar krävs. Utan orsakssamband faller ansvaret även om någon varit oaktsam.',
    },
    process: {
      title: 'Bedöm ett skadeståndsanspråk',
      steps: [
        { label: '1. Beskriv skadan', text: 'Vilken typ av skada och hur stor är den?' },
        { label: '2. Pröva oaktsamheten', text: 'Var någon vårdslös och var skadan förutsebar?' },
        { label: '3. Pröva orsakssambandet', text: 'Skulle skadan ha uppstått ändå?' },
        { label: '4. Beräkna ersättningen', text: 'Kostnader, inkomstförlust och ideell skada.' },
        { label: '5. Kontrollera försäkring', text: 'Täcker försäkring och vem krävs på ersättning?' },
      ],
      note: 'Jämkning kan ske om ersättningen blir oskäligt betungande för den skadeståndsskyldige.',
    },
    example: {
      title: 'Genomfört exempel: skada i butik',
      steps: [
        { label: '1. Skadan', text: 'En kund halkar på en spilld vätska och bryter handleden.' },
        { label: '2. Oaktsamheten', text: 'Spillet var känt men markerades inte.' },
        { label: '3. Orsakssambandet', text: 'Skadan hade undvikits med skylt eller avspärrning.' },
        { label: '4. Ersättningen', text: 'Sjukvårdskostnader, inkomstförlust och ideell ersättning.' },
        { label: '5. Försäkringen', text: 'Butikens ansvarsförsäkring täcker kravet.' },
      ],
    },
    misconceptions: [
      { myth: 'Den som skadat något betalar alltid.', correction: 'Skadestånd kräver ansvarsgrund och orsakssamband.' },
      { myth: 'Ideell ersättning gäller all egendom.', correction: 'Ideell ersättning är knuten till personskada och kränkning.' },
      { myth: 'Försäkring ersätter alltid hela förlusten.', correction: 'Ersättningen följer villkor, självrisk och tak.' },
      { myth: 'Ersättning ska ge den skadade en vinst.', correction: 'Ersättningen ska återställa den ekonomiska situationen.' },
    ],
    exam: [
      'Kunna redogöra för ansvarsgrunderna inom skadeståndsrätten.',
      'Kunna förklara vad oaktsamhet innebär.',
      'Kunna skilja på person-, sak- och förmögenhetsskada.',
      'Kunna beskriva hur ersättning beräknas.',
      'Kunna förklara vad regress innebär.',
      'Kunna motivera en bedömning i ett skadeståndsfall.',
    ],
    inquiry: 'Bedöm ett skadeståndsfall och beräkna en rimlig ersättning.',
    assessment:
      'Du visar att du kan området när du kan pröva ansvar och beräkna ersättning i ett skadefall.',
  },
};

export const juridik3 = {
  'straffratt-och-brott': {
    title: 'Straffrätt och brott',
    summary:
      'Kapitlet behandlar brottsbegreppet, uppsåt och oaktsamhet, ansvarsfrihet och påföljder i svensk straffrätt.',
    concepts: ['brott', 'uppsåt', 'oaktsamhet', 'ansvarsfrihet', 'påföljd'],
    intro: [
      'Straffrätten avgör vilka handlingar som är brottsliga och vilka påföljder de kan leda till.',
      'Kapitlet behandlar brottets uppbyggnad och påföljdssystemet.',
    ],
    parts: [
      {
        heading: '1. Brottsbegreppet',
        paragraphs: [
          'Ett brott består av en otillåten gärning som begåtts med uppsåt eller oaktsamhet.',
          'Rekvisiten i brottsbeskrivningen måste vara uppfyllda för att handlingen ska vara brottslig.',
          'Legalitetsprincipen innebär att ingen får straffas för handlingar som inte var brottsliga när de begicks.',
        ],
      },
      {
        heading: '2. Uppsåt och oaktsamhet',
        paragraphs: [
          'Uppsåt innebär avsikt, insikt eller likgiltighet inför följden.',
          'Oaktsamhet är att vara vårdslös utan att vilja skada.',
          'Vissa brott kräver uppsåt, andra kan begås av oaktsamhet.',
        ],
      },
      {
        heading: '3. Ansvarsfrihet',
        paragraphs: [
          'Nödvärn och nöd ger rätt att handla i en akut fara.',
          'Samtycke och straffrättsligt ansvarsålder påverkar ansvaret.',
          'Psykisk störning kan leda till andra påföljder än fängelse.',
        ],
      },
      {
        heading: '4. Påföljder',
        paragraphs: [
          'Påföljder omfattar böter, fängelse, villkorlig dom, skyddstillsyn och ungdomspåföljder.',
          'Straffmätningen utgår från brottets straffvärde.',
          'Återfall och försvårande omständigheter kan höja straffet.',
        ],
      },
    ],
    model: {
      title: 'Modell: brottet',
      formula: 'otillåten gärning + uppsåt/oaktsamhet + avsaknad av ansvarsfrihet',
      symbols: [
        { symbol: 'rekvisit', meaning: 'villkor som måste vara uppfyllda för ett brott' },
        { symbol: 'uppsåt', meaning: 'avsiktlighet eller likgiltighet inför följden' },
        { symbol: 'straffvärde', meaning: 'brottets svårighetsgrad vid straffmätning' },
      ],
      note: 'Rekvisit, uppsåt och ansvarsfrihet prövas i tur och ordning. Alla tre steg måste hålla.',
    },
    process: {
      title: 'Pröva om ett brott begåtts',
      steps: [
        { label: '1. Identifiera brottet', text: 'Vilken brottsbeskrivning är aktuell?' },
        { label: '2. Pröva rekvisiten', text: 'Är alla villkor uppfyllda?' },
        { label: '3. Pröva uppsåtet', text: 'Fanns avsikt, insikt eller likgiltighet?' },
        { label: '4. Pröva ansvarsfrihet', text: 'Nödvärn, nöd eller annan grund?' },
        { label: '5. Bedöm påföljden', text: 'Straffvärde och omständigheter i övrigt.' },
      ],
      note: 'Börja med rekvisiten. Saknas ett rekvisit är handlingen inte brottslig, oavsett uppsåt.',
    },
    example: {
      title: 'Genomfört exempel: stöld i butik',
      steps: [
        { label: '1. Brottet', text: 'Stöld enligt brottsbalken är aktuell.' },
        { label: '2. Rekvisiten', text: 'Personen har tagit annans egendom utan lov.' },
        { label: '3. Uppsåtet', text: 'Personen visste att varan tillhörde butiken.' },
        { label: '4. Ansvarsfriheten', text: 'Ingen grund för ansvarsfrihet finns.' },
        { label: '5. Påföljden', text: 'Straffvärdet är lågt och böter kan bli aktuellt.' },
      ],
    },
    misconceptions: [
      { myth: 'Man kan dömas för en handling som inte var brottslig när den begicks.', correction: 'Legalitetsprincipen förbjuder det.' },
      { myth: 'Oavsiktliga handlingar kan aldrig vara brottsliga.', correction: 'Vissa brott kan begås av oaktsamhet.' },
      { myth: 'Nödvärn ger rätt till vilka åtgärder som helst.', correction: 'Nödvärn får inte vara uppenbart oskäligt i förhållande till faran.' },
      { myth: 'Straffet beror bara på brottstypen.', correction: 'Straffmätningen väger in omständigheter i det enskilda fallet.' },
    ],
    exam: [
      'Kunna redogöra för brottets tre delar.',
      'Kunna förklara skillnaden mellan uppsåt och oaktsamhet.',
      'Kunna ge exempel på ansvarsfrihetsgrunder.',
      'Kunna beskriva vanliga påföljder.',
      'Kunna förklara vad straffvärde innebär.',
      'Kunna motivera en bedömning i ett straffrättsligt fall.',
    ],
    inquiry: 'Analysera ett brottsfall utifrån rekvisit, uppsåt och ansvarsfrihet.',
    assessment:
      'Du visar att du kan området när du kan pröva brottsrekvisit och resonera om påföljd.',
  },

  'processratt-och-rattens-gang': {
    title: 'Processrätt och rättens gång',
    summary:
      'Kapitlet behandlar hur ett ärende går genom domstolarna, bevisning, roller och rättsmedel.',
    concepts: ['process', 'bevisbörda', 'domstol', 'överklagande', 'rättskraft'],
    intro: [
      'Processrätten reglerar hur tvister och brottmål handläggs.',
      'Kapitlet behandlar domstolarnas organisation och hur en rättegång går till.',
    ],
    parts: [
      {
        heading: '1. Domstolar',
        paragraphs: [
          'Tingsrätt, hovrätt och Högsta domstol är de allmänna domstolarna.',
          'Förvaltningsdomstolarna prövar ärenden mot myndigheter.',
          'Specialdomstolar och nämnder hanterar särskilda typer av ärenden.',
        ],
      },
      {
        heading: '2. Parternas roller',
        paragraphs: [
          'I tvistemål för parterna sin talan och domstolen är opartisk.',
          'I brottmål är åklagaren motpart till den tilltalade, som har försvarare.',
          'Dispositionsprincipen innebär att parterna i tvistemål bestämmer över tvistens omfattning.',
        ],
      },
      {
        heading: '3. Bevisning',
        paragraphs: [
          'Bevisbördan anger vilken part som måste styrka sitt påstående.',
          'Beviskravet är högre i brottmål än i tvistemål.',
          'Skriftlig bevisning, vittnen och sakkunniga används som underlag.',
        ],
      },
      {
        heading: '4. Rättsmedel',
        paragraphs: [
          'Domar kan överklagas till högre instans inom bestämd tid.',
          'Prövningstillstånd krävs ofta i hovrätt och Högsta domstolen.',
          'En dom som vunnit rättskraft kan som huvudregel inte prövas igen.',
        ],
      },
    ],
    model: {
      title: 'Modell: rättens gång',
      formula: 'ansökan/stämning → förhandling → dom → överklagande',
      symbols: [
        { symbol: 'bevisbörda', meaning: 'vem som måste styrka ett påstående' },
        { symbol: 'prövningstillstånd', meaning: 'krav för prövning i högre instans' },
        { symbol: 'rättskraft', meaning: 'att en dom inte längre kan ändras' },
      ],
      note: 'Högre beviskrav i brottmål betyder att det ska vara ställt utom rimligt tvivel.',
    },
    process: {
      title: 'Följ ett tvistemål',
      steps: [
        { label: '1. Ansökan', text: 'Käranden lämnar in stämningsansökan.' },
        { label: '2. Förberedelse', text: 'Parterna byter skriftligt material.' },
        { label: '3. Huvudförhandling', text: 'Parterna för talan och lägger fram bevis.' },
        { label: '4. Dom', text: 'Domstolen bedömer bevisning och tillämpar regler.' },
        { label: '5. Överklagande', text: 'Beslut om att överklaga inom överklagandetiden.' },
      ],
      note: 'Tidsfristen för överklagande är kort. Missas den vinner domen rättskraft.',
    },
    example: {
      title: 'Genomfört exempel: tvist om betalning',
      steps: [
        { label: '1. Ansökan', text: 'Säljaren kräver betalning för en leverans.' },
        { label: '2. Förberedelsen', text: 'Köparen hävdar att varan var felaktig.' },
        { label: '3. Huvudförhandlingen', text: 'Avtal, fakturor och vittnen läggs fram.' },
        { label: '4. Domen', text: 'Tingsrätten bedömer att felet var av mindre betydelse.' },
        { label: '5. Överklagandet', text: 'Köparen överklagar inom tre veckor.' },
      ],
    },
    misconceptions: [
      { myth: 'Domstolen utreder allt själv i tvistemål.', correction: 'Parterna ansvarar i stor utsträckning för bevisningen.' },
      { myth: 'En dom kan alltid överklagas hur sent som helst.', correction: 'Överklagande krävs inom bestämd tid och ofta med prövningstillstånd.' },
      { myth: 'Beviskravet är detsamma i alla mål.', correction: 'Brottmål kräver starkare bevisning än tvistemål.' },
      { myth: 'Förvaltningsdomstolar är samma som allmänna domstolar.', correction: 'De prövar andra typer av ärenden enligt egen lagstiftning.' },
    ],
    exam: [
      'Kunna redogöra för domstolarnas ordning.',
      'Kunna beskriva parternas roller i tvistemål och brottmål.',
      'Kunna förklara vad bevisbörda innebär.',
      'Kunna redogöra för skillnaden i beviskrav.',
      'Kunna beskriva hur överklagande går till.',
      'Kunna motivera betydelsen av rättskraft.',
    ],
    inquiry: 'Följ ett rättsfall från tingsrätt till hovrätt och redogör för turerna.',
    assessment:
      'Du visar att du kan området när du kan beskriva rättens gång och bevisningens roll.',
  },

  'eu-ratt-och-internationell-ratt': {
    title: 'EU-rätt och internationell rätt',
    summary:
      'Kapitlet behandlar EU:s rättsordning, förhållandet till svensk rätt och grunderna i folkrätten.',
    concepts: ['EU-rätt', 'förordning', 'direktiv', 'folkrätt', 'suveränitet'],
    intro: [
      'Svensk rätt påverkas av EU-rätt och internationella åtaganden.',
      'Kapitlet behandlar hur EU:s regler fungerar och vad folkrätten omfattar.',
    ],
    parts: [
      {
        heading: '1. EU:s rättskällor',
        paragraphs: [
          'Förordningar gäller direkt i medlemsstaterna.',
          'Direktiv ska genomföras i nationell lag inom en viss tid.',
          'Domstolen i Luxemburg tolkar EU-rätten.',
        ],
      },
      {
        heading: '2. Förhållandet till svensk rätt',
        paragraphs: [
          'EU-rätten har företräde framför nationell rätt inom sitt område.',
          'Svenska domstolar ska tolka nationell rätt i enlighet med EU-rätten.',
          'Principen om lojalt samarbete ställer krav på medlemsstaterna.',
        ],
      },
      {
        heading: '3. Folkrätt',
        paragraphs: [
          'Folkrätten reglerar förhållandet mellan stater och bygger på avtal och sedvanerätt.',
          'Förenta nationerna och andra organisationer skapar ramar för samarbete.',
          'Mänskliga rättigheter skyddas genom både internationella och regionala instrument.',
        ],
      },
      {
        heading: '4. Tillämpning i praktiken',
        paragraphs: [
          'Näringsidkare påverkas av EU-regler om konkurrens, konsumentskydd och dataskydd.',
          'Tolkning av EU-rätt kan få genomslag i svenska tvister.',
          'Internationella avtal påverkar handel, miljö och mänskliga rättigheter.',
        ],
      },
    ],
    model: {
      title: 'Modell: EU:s regelhierarki',
      formula: 'fördrag → förordning/direktiv → nationell lag',
      symbols: [
        { symbol: 'direktiv', meaning: 'EU-regel som ska genomföras i nationell lag' },
        { symbol: 'direkt effekt', meaning: 'att en EU-regel kan åberopas direkt' },
        { symbol: 'suveränitet', meaning: 'statens självständiga beslutanderätt' },
      ],
      note: 'En förordning gäller direkt. Ett direktiv måste först införlivas i svensk lagstiftning.',
    },
    process: {
      title: 'Analysera ett EU-rättsligt fall',
      steps: [
        { label: '1. Bestäm området', text: 'Vilket EU-regelverk är relevant?' },
        { label: '2. Kontrollera rättsakten', text: 'Är det förordning, direktiv eller beslut?' },
        { label: '3. Jämför med svensk rätt', text: 'Har reglerna genomförts korrekt?' },
        { label: '4. Tolkning', text: 'Hur har EU-domstolen tolkat regeln?' },
        { label: '5. Slutsats', text: 'Vilken regel gäller vid konflikt?' },
      ],
      note: 'Kontrollera om regeln har direkt effekt. Det avgör om den kan åberopas direkt i en tvist.',
    },
    example: {
      title: 'Genomfört exempel: dataskyddsregler',
      steps: [
        { label: '1. Området', text: 'Behandling av personuppgifter i ett företag.' },
        { label: '2. Rättsakten', text: 'En EU-förordning gäller direkt i Sverige.' },
        { label: '3. Jämförelsen', text: 'Kompletterande svensk lag reglerar tillsyn och sanktioner.' },
        { label: '4. Tolkningen', text: 'Vägledning hämtas från tillsynsmyndighet och praxis.' },
        { label: '5. Slutsatsen', text: 'Företaget måste följa förordningen direkt, oavsett svensk lag.' },
      ],
    },
    misconceptions: [
      { myth: 'Direktiv gäller direkt i alla situationer.', correction: 'De ska genomföras i nationell rätt, även om direkt effekt kan finnas i vissa fall.' },
      { myth: 'Svensk lag gäller alltid före EU-rätt.', correction: 'EU-rätten har företräde inom sitt tillämpningsområde.' },
      { myth: 'Folkrätt är samma sak som EU-rätt.', correction: 'Folkrätt reglerar förhållandet mellan stater, EU-rätten är en egen rättsordning.' },
      { myth: 'EU-domstolen dömer i nationella brottmål.', correction: 'Den tolkar EU-rätten, ofta efter frågor från nationella domstolar.' },
    ],
    exam: [
      'Kunna skilja på förordning och direktiv.',
      'Kunna förklara EU-rättens förhållande till svensk rätt.',
      'Kunna redogöra för folkrättens grunder.',
      'Kunna beskriva hur EU-rätt tolkas.',
      'Kunna ge exempel på EU-regler som påverkar företag.',
      'Kunna motivera vilken regel som gäller vid konflikt.',
    ],
    inquiry: 'Välj ett EU-regelverk och redogör för hur det påverkar en svensk verksamhet.',
    assessment:
      'Du visar att du kan området när du kan förklara EU-rättens och folkrättens betydelse för svensk rätt.',
  },
};
