// Entreprenörskap – nivå 1 (Gy25).
//
// Fyra kapitel: entreprenörens roll, affärsidé och kundbehov, affärsplan och
// finansiering samt vägen från idé till drift.

export const entreprenorskap1 = {
  'entreprenorskapets-grunder': {
    title: 'Entreprenörens roll',
    summary:
      'Kapitlet behandlar vad entreprenörskap är, vilka drivkrafter och förmågor som krävs och hur entreprenörer påverkar ekonomi och samhälle.',
    concepts: ['entreprenör', 'innovation', 'affärsmöjlighet', 'risk', 'drivkraft'],
    intro: [
      'Entreprenörskap handlar om att se en möjlighet, ta risken att pröva den och bygga något som andra vill betala för.',
      'Kapitlet behandlar både individens drivkrafter och de villkor samhället ger för att starta och driva verksamhet.',
    ],
    parts: [
      {
        heading: '1. Vad entreprenörskap är',
        paragraphs: [
          'En entreprenör kombinerar resurser på ett nytt sätt för att skapa värde. Det kan vara en ny produkt, en ny marknad eller ett effektivare arbetssätt.',
          'Innovation är inte samma sak som uppfinning. En uppfinning blir en innovation först när den används och sprids.',
          'Entreprenörskap finns i företag, föreningar och offentlig verksamhet, inte bara i nystartade bolag.',
          'Socialt entreprenörskap löser ett samhällsproblem och mäter framgång i både nytta och ekonomi.',
        ],
      },
      {
        heading: '2. Drivkrafter och förmågor',
        paragraphs: [
          'Vanliga drivkrafter är vilja att bestämma själv, att förverkliga en idé och att skapa ekonomisk trygghet.',
          'Förmågor som ofta lyfts fram är uthållighet, förmåga att prioritera och att kunna sälja in sin idé.',
          'Entreprenören behöver också kunna lyssna på kritik. Idéer som inte prövas motverkas av att ägaren försvarar dem okritiskt.',
          'Riskhantering handlar inte om att undvika risk utan om att veta vilken risk man tar och vad den kan kosta.',
        ],
      },
      {
        heading: '3. Att hitta en möjlighet',
        paragraphs: [
          'En affärsmöjlighet uppstår när ett behov inte är tillfredsställt eller när något kan göras bättre, billigare eller enklare.',
          'Problem man själv mött är en vanlig källa till idéer, men egna behov är inte automatiskt andras behov.',
          'Trender som teknik, demografi och hållbarhet skapar nya marknader och förändrar gamla.',
          'Konkurrens är inte ett hinder utan ett tecken på att det finns en marknad. Frågan är hur erbjudandet skiljer sig.',
        ],
      },
      {
        heading: '4. Villkor och samhälle',
        paragraphs: [
          'Regler för företagande, skatter och sociala avgifter påverkar hur lätt det är att starta och växa.',
          'Tillgång till kapital, kompetens och nätverk avgör ofta om en idé kan förverkligas.',
          'Misslyckade försök är en del av entreprenörskapet. Ett samhälle som tillåter att pröva och lära tjänar på det.',
          'Entreprenörskap skapar arbetstillfällen och driver förnyelse, men kan också ge ojämn fördelning av vinster och risker.',
        ],
      },
    ],
    model: {
      title: 'Modell: från idé till värde',
      formula: 'behov + lösning + resurser + genomförande ⇒ värde',
      symbols: [
        { symbol: 'affärsmöjlighet', meaning: 'ett behov som kan tillfredsställas lönsamt' },
        { symbol: 'innovation', meaning: 'en idé som används och sprids' },
        { symbol: 'risk', meaning: 'osäkerheten om utfallet av ett beslut' },
      ],
      note: 'En bra idé utan genomförande ger inget värde. En svag idé som genomförs snabbt kan däremot förbättras under vägen.',
    },
    process: {
      title: 'Pröva en affärsidé tidigt',
      steps: [
        { label: '1. Formulera problemet', text: 'Vilket problem ska lösas, och för vem?' },
        { label: '2. Prata med möjliga kunder', text: 'Vad gör de i dag, och vad kostar det dem?' },
        { label: '3. Beskriv lösningen', text: 'Vad erbjuder du som är bättre eller billigare?' },
        { label: '4. Testa i liten skala', text: 'Sälj till en första kund eller gör en enkel prototyp.' },
        { label: '5. Lär och justera', text: 'Vad visade testet, och vad ändrar du innan nästa steg?' },
      ],
      note: 'Det billigaste misstaget är det som görs i liten skala innan pengar och tid satsats.',
    },
    example: {
      title: 'Genomfört exempel: lagning av cyklar i området',
      steps: [
        { label: '1. Problemet', text: 'Många i området har cyklar som står trasiga och verkstäderna har lång väntetid.' },
        { label: '2. Kunderna', text: 'Ungdomar och pendlare som behöver cykeln snabbt och billigt.' },
        { label: '3. Lösningen', text: 'Mobilt cykelreparationsservice som kommer hem och lagar på plats.' },
        { label: '4. Testet', text: 'Tio lagningar under en helg för att pröva pris och tidsåtgång.' },
        { label: '5. Lärandet', text: 'Efterfrågan finns men restid kostar. Nästa steg är fasta tider i området.' },
      ],
    },
    misconceptions: [
      { myth: 'En entreprenör är en person som tar stora risker utan att tänka efter.', correction: 'Entreprenörer tar beräknade risker och försöker minska osäkerheten genom att pröva tidigt.' },
      { myth: 'Entreprenörskap kräver en unik uppfinning.', correction: 'De flesta verksamheter bygger på att göra något bättre eller enklare, inte på en ny uppfinning.' },
      { myth: 'Idéer är det värdefulla.', correction: 'Genomförandet är avgörande. Samma idé kan lyckas eller misslyckas beroende på hur den drivs.' },
      { myth: 'Ett misslyckat företag betyder att personen inte passar som entreprenör.', correction: 'Erfarenhet av misslyckanden är ofta en viktig del av att lyckas nästa gång.' },
    ],
    exam: [
      'Kunna förklara skillnaden mellan uppfinning och innovation.',
      'Kunna redogöra för tre drivkrafter bakom entreprenörskap.',
      'Kunna beskriva vad som kännetecknar en affärsmöjlighet.',
      'Kunna förklara vad socialt entreprenörskap är.',
      'Kunna diskutera hur samhällets villkor påverkar företagande.',
      'Kunna pröva en idé med hjälp av kundkontakt och test i liten skala.',
    ],
    inquiry: 'Intervjua en person som driver egen verksamhet om hur idén uppstod och vad som var svårast i starten.',
    assessment:
      'Du visar att du kan området när du kan beskriva en affärsmöjlighet och motivera varför den är värd att pröva.',
  },

  'affarside-och-kundbehov': {
    title: 'Affärsidé och kundbehov',
    summary:
      'Kapitlet behandlar hur en affärsidé formuleras, hur kundbehov kartläggs och hur ett värdeerbjudande och en affärsmodell byggs.',
    concepts: ['affärsidé', 'värdeerbjudande', 'kundsegment', 'affärsmodell', 'konkurrens'],
    intro: [
      'En affärsidé ska på kort tid förklara vad som säljs, till vem och varför kunden ska välja det.',
      'Kapitlet visar hur man går från en vag idé till ett erbjudande som går att pröva mot verkliga kunder.',
    ],
    parts: [
      {
        heading: '1. Affärsidéns tre delar',
        paragraphs: [
          'Erbjudandet beskriver vad kunden får och vilken nytta det ger, inte bara vilken produkt som säljs.',
          'Kundgruppen anger vem erbjudandet riktar sig till. En tydlig grupp gör det möjligt att välja kanal och budskap.',
          'Konkurrensfördelen förklarar varför kunden väljer detta framför alternativen. Den måste vara svår att kopiera för att hålla över tid.',
          'En affärsidé som inte kan sägas i två meningar är oftast för otydlig för att styra beslut.',
        ],
      },
      {
        heading: '2. Kundbehov och kundnytta',
        paragraphs: [
          'Behov kan vara funktionella, som att cykeln ska fungera, eller emotionella, som att känna sig trygg och duktig.',
          'Kundnyttan är skillnaden mellan värdet av lösningen och kostnaden för kunden, inklusive tid och besvär.',
          'Kunder köper inte egenskaper utan resultat. Därför ska erbjudandet beskrivas utifrån vad kunden kan göra efter köpet.',
          'Att fråga kunder vad de vill ha ger begränsad information. Att fråga vad de gjorde senast ger bättre underlag.',
        ],
      },
      {
        heading: '3. Affärsmodell',
        paragraphs: [
          'Affärsmodellen beskriver hur verksamheten skapar, levererar och fångar värde.',
          'Intäktsmodellen kan vara fast pris, abonnemang, provision eller annonsfinansiering. Valet påverkar både kassaflöde och kundrelation.',
          'Kostnadsstrukturen visar vilka kostnader som är avgörande för att kunna leverera erbjudandet.',
          'En affärsmodell ska hålla ihop: intäkterna måste på sikt täcka kostnaderna och ge utrymme för utveckling.',
        ],
      },
      {
        heading: '4. Konkurrens och position',
        paragraphs: [
          'Konkurrens handlar om vilka alternativ kunden faktiskt överväger, även sådana som inte är likadana produkter.',
          'Att välja en nisch innebär att rikta sig till en mindre grupp med tydliga behov. Det ger mindre marknad men starkare position.',
          'Ett varumärke byggs av vad kunden erfar, inte bara av vad företaget säger.',
          'Att kopiera en konkurrent utan att förstå varför kunderna väljer den leder sällan till framgång.',
        ],
      },
    ],
    model: {
      title: 'Modell: affärsmodellen',
      formula: 'värdeerbjudande + intäktsmodell + kostnadsstruktur',
      symbols: [
        { symbol: 'värdeerbjudande', meaning: 'den nytta kunden får av erbjudandet' },
        { symbol: 'intäktsmodell', meaning: 'hur verksamheten får betalt' },
        { symbol: 'nisch', meaning: 'en avgränsad kundgrupp med tydliga behov' },
      ],
      note: 'En affärsmodell som ger intäkter men inte täcker kostnaderna är inte hållbar, oavsett hur många kunder den når.',
    },
    process: {
      title: 'Formulera ett värdeerbjudande',
      steps: [
        { label: '1. Välj kundgrupp', text: 'Vem har problemet, och vilka är de viktigaste kunderna?' },
        { label: '2. Beskriv problemet', text: 'Vad kostar problemet i tid, pengar eller besvär?' },
        { label: '3. Beskriv lösningen', text: 'Vad får kunden gjort som den inte kunde göra tidigare?' },
        { label: '4. Jämför alternativen', text: 'Varför är detta bättre än vad kunden gör i dag?' },
        { label: '5. Skriv en mening', text: 'Formulera erbjudandet så att en kund förstår det direkt.' },
      ],
      note: 'Utgå från kundens ord, inte från branschens. Facktermer gör erbjudandet svårare att förstå.',
    },
    example: {
      title: 'Genomfört exempel: matlådor till studenter',
      steps: [
        { label: '1. Kundgruppen', text: 'Studenter som har lite tid och pengar men vill äta varierat.' },
        { label: '2. Problemet', text: 'Att laga mat tar tid och att köpa lunch blir dyrt varje dag.' },
        { label: '3. Lösningen', text: 'Färdiga lådor som hämtas en gång i veckan till fast pris.' },
        { label: '4. Alternativen', text: 'Frysmat, skolmat och restaurang jämförs på pris, tid och variation.' },
        { label: '5. Meningen', text: 'Varierad mat för hela veckan till studentpris, hämtas på campus.' },
      ],
    },
    misconceptions: [
      { myth: 'En affärsidé måste vara helt ny.', correction: 'De flesta lyckade verksamheter förbättrar något som redan finns, med tydligare kundgrupp eller bättre genomförande.' },
      { myth: 'Alla kunder är lika mycket värda att satsa på.', correction: 'En tydlig kundgrupp gör det möjligt att utforma erbjudandet och nå kunderna effektivt.' },
      { myth: 'Kunder kan själva berätta exakt vad de vill köpa.', correction: 'Kunder beskriver problem bättre än lösningar. Observation och test ger säkrare underlag.' },
      { myth: 'Lågt pris är alltid den starkaste konkurrensfördelen.', correction: 'Lågt pris är lätt att kopiera och ger små marginaler. Andra fördelar är svårare att ta över.' },
    ],
    exam: [
      'Kunna formulera en affärsidé med tre delar.',
      'Kunna skilja på funktionella och emotionella behov.',
      'Kunna förklara vad kundnytta är.',
      'Kunna beskriva en affärsmodell med intäkter och kostnader.',
      'Kunna analysera vilka alternativ en kund jämför.',
      'Kunna motivera valet av en nisch.',
    ],
    inquiry: 'Skriv ett värdeerbjudande för en egen idé och testa det på fem möjliga kunder.',
    assessment:
      'Du visar att du kan området när du kan formulera ett tydligt erbjudande och förklara hur verksamheten får betalt.',
  },

  'affarsplan-och-finansiering': {
    title: 'Affärsplan och finansiering',
    summary:
      'Kapitlet behandlar affärsplanens delar, budgetering, likviditetsplanering, finansieringsformer och hur man bedömer om en satsning bär sig.',
    concepts: ['affärsplan', 'budget', 'likviditet', 'finansiering', 'nollpunkt'],
    intro: [
      'En affärsplan är ett underlag för beslut, både för den som startar och för den som ska låna ut pengar.',
      'Kapitlet visar hur planen byggs upp och hur ekonomin räknas fram och följs upp.',
    ],
    parts: [
      {
        heading: '1. Affärsplanens delar',
        paragraphs: [
          'Planen innehåller vanligen affärsidé, marknadsanalys, organisation, tidsplan och ekonomiska prognoser.',
          'Marknadsdelen ska visa vilka kunder som finns och hur de ska nås, inte bara påstå att marknaden är stor.',
          'Riskdelen ska peka ut vad som kan gå fel och hur verksamheten möter det.',
          'En affärsplan är ett levande dokument som uppdateras när ny information kommer.',
        ],
      },
      {
        heading: '2. Budget och resultatprognos',
        paragraphs: [
          'Resultatbudgeten visar förväntade intäkter och kostnader under en period.',
          'Likviditetsbudgeten visar när pengarna kommer in och ut. Ett företag kan visa vinst och ändå få betalningsproblem.',
          'Budgeten bygger på antaganden om pris, volym och kostnader. Antagandena ska redovisas så att de kan prövas.',
          'Uppföljning mot budget visar avvikelser i tid, innan de blir stora problem.',
        ],
      },
      {
        heading: '3. Finansiering',
        paragraphs: [
          'Eget kapital är ägarnas insats och behöver inte betalas tillbaka, men ger ägarna andel i vinsten.',
          'Lån ger räntekostnader och krav på amortering, men ägarna behåller hela ägandet.',
          'Bidrag från offentliga program kan finansiera delar av starten men kräver ofta motprestation och redovisning.',
          'Finansieringsbehovet beräknas utifrån investeringar, startkostnader och den tid det tar innan intäkterna täcker kostnaderna.',
        ],
      },
      {
        heading: '4. Bedöma lönsamhet',
        paragraphs: [
          'Nollpunktsanalys visar hur stor försäljning som krävs för att täcka kostnaderna.',
          'Återbetalningstid visar hur lång tid det tar innan en investering är intjänad.',
          'Känslighetsanalys prövar vad som händer om priset sjunker eller volymen blir lägre än väntat.',
          'En plan som bara fungerar i bästa fall är en riskfylld plan. Räkna med sämre utfall än prognosen.',
        ],
      },
    ],
    model: {
      title: 'Modell: finansieringsbehov',
      formula: 'investeringar + startkostnader + förlust under uppstart = kapitalbehov',
      symbols: [
        { symbol: 'likviditet', meaning: 'förmåga att betala skulder i tid' },
        { symbol: 'återbetalningstid', meaning: 'tid innan en investering är intjänad' },
        { symbol: 'känslighetsanalys', meaning: 'prövning av hur känsligt resultatet är för ändrade antaganden' },
      ],
      note: 'Kapitalbehovet underskattas nästan alltid. Lägg till en buffert för förseningar och lägre försäljning.',
    },
    process: {
      title: 'Bygg en enkel affärsplan',
      steps: [
        { label: '1. Beskriv idén', text: 'Vad säljs, till vem och varför?' },
        { label: '2. Analysera marknaden', text: 'Vilka kunder finns och vilka är konkurrenterna?' },
        { label: '3. Sätt mål och tidsplan', text: 'Vad ska vara klart och när?' },
        { label: '4. Räkna på ekonomin', text: 'Resultatbudget, likviditetsbudget och kapitalbehov.' },
        { label: '5. Hantera riskerna', text: 'Vad kan gå fel, och vilken buffert behövs?' },
      ],
      note: 'Skriv ekonomin sist men pröva den först. Om kalkylen inte håller behöver idén justeras.',
    },
    example: {
      title: 'Genomfört exempel: start av ett bageri',
      steps: [
        { label: '1. Idén', text: 'Bageri med surdegsbröd till områdets invånare och närliggande caféer.' },
        { label: '2. Investeringen', text: 'Ugn, inredning och lokal kostar 380 000 kr.' },
        { label: '3. Kapitalbehovet', text: 'Investering plus tre månaders fasta kostnader ger ett behov på 520 000 kr.' },
        { label: '4. Finansieringen', text: '180 000 kr eget kapital och 340 000 kr i banklån.' },
        { label: '5. Prövningen', text: 'Vid 25 procent lägre försäljning räcker likviditeten ändå i sex månader.' },
      ],
    },
    misconceptions: [
      { myth: 'Vinst betyder att företaget har pengar.', correction: 'Vinst är ett resultat över tid. Likviditeten kan brista även när resultatet är positivt.' },
      { myth: 'Ett lån är alltid sämre än eget kapital.', correction: 'Lån behåller ägandet men kostar ränta. Vilket som är bäst beror på risk och behov.' },
      { myth: 'En affärsplan behövs bara för att söka finansiering.', correction: 'Planen är främst ett verktyg för att fatta egna beslut och följa upp dem.' },
      { myth: 'Prognoser stämmer om de är noggrant gjorda.', correction: 'Prognoser är antaganden. Därför behövs känslighetsanalys och buffert.' },
    ],
    exam: [
      'Kunna redogöra för affärsplanens viktigaste delar.',
      'Kunna skilja på resultatbudget och likviditetsbudget.',
      'Kunna beräkna ett enkelt kapitalbehov.',
      'Kunna jämföra eget kapital och lån som finansiering.',
      'Kunna förklara varför en buffert behövs.',
      'Kunna göra en känslighetsanalys av ett antagande.',
    ],
    inquiry: 'Gör en enkel affärsplan för en verksamhet du skulle vilja starta, med budget och kapitalbehov.',
    assessment:
      'Du visar att du kan området när du kan räkna fram ett kapitalbehov och motivera en finansieringslösning.',
  },

  'fran-ide-till-drift': {
    title: 'Från idé till drift',
    summary:
      'Kapitlet behandlar projektplanering, team, försäljning, kundbemötande, uppföljning och hållbart företagande i den löpande driften.',
    concepts: ['projektplan', 'team', 'försäljning', 'kundservice', 'hållbarhet'],
    intro: [
      'Att starta är en sak, att driva vidare är en annan. Den löpande driften kräver rutiner, uppföljning och förmåga att hantera motgångar.',
      'Kapitlet behandlar planering, samarbete och de delar av verksamheten som avgör om den håller över tid.',
    ],
    parts: [
      {
        heading: '1. Projektplanering',
        paragraphs: [
          'Ett projekt har ett mål, en tidsram och en avgränsning. Utan avgränsning växer projektet och tiden räcker inte.',
          'Dela upp arbetet i delar med ansvarig person och tydlig deadline.',
          'En milstolpe är en kontrollpunkt där resultatet kan prövas innan arbetet fortsätter.',
          'Planera för det som är osäkert först. Det som kan fälla projektet ska prövas tidigt, inte sist.',
        ],
      },
      {
        heading: '2. Team och samarbete',
        paragraphs: [
          'Ett team fungerar bäst när roller och förväntningar är tydliga och när alla vet vem som beslutar.',
          'Konflikter är inte alltid negativa. Sakkonflikter kan förbättra beslut, medan personkonflikter skadar.',
          'Återkoppling ska vara konkret och handla om beteende och resultat, inte om personen.',
          'Bristande dokumentation gör verksamheten beroende av enskilda personer, vilket är en risk.',
        ],
      },
      {
        heading: '3. Försäljning och kundmöte',
        paragraphs: [
          'Försäljning börjar med att förstå kundens situation. Att presentera lösningen innan behovet är klarlagt ger sällan resultat.',
          'Invändningar ska tas emot som information om vad kunden är osäker på.',
          'Kundservice efter köpet påverkar om kunden återkommer och vad den berättar för andra.',
          'Att hantera reklamationer väl kan stärka förtroendet mer än en felfri affär.',
        ],
      },
      {
        heading: '4. Hållbar drift och uppföljning',
        paragraphs: [
          'Uppföljning ska ske löpande med enkla mått, till exempel försäljning, kundtillströmning och kvarvarande kunder.',
          'Hållbarhet i drift handlar om resursanvändning, arbetsvillkor och långsiktig lönsamhet.',
          'Lagstadgade krav på bokföring, arbetsmiljö och avtal gäller från första dagen.',
          'Att lära av avvikelser är en del av driften. Ett fel som inte analyseras återkommer.',
        ],
      },
    ],
    model: {
      title: 'Modell: projektets delar',
      formula: 'mål + avgränsning + ansvar + tidplan + uppföljning',
      symbols: [
        { symbol: 'milstolpe', meaning: 'kontrollpunkt i projektet' },
        { symbol: 'avgränsning', meaning: 'vad som ingår och inte ingår i uppdraget' },
        { symbol: 'uppföljning', meaning: 'jämförelse mellan plan och utfall' },
      ],
      note: 'Projekt som saknar avgränsning blir aldrig klara. Bestäm vad som inte ska göras.',
    },
    process: {
      title: 'Starta en liten verksamhet',
      steps: [
        { label: '1. Sätt målet', text: 'Vad ska vara uppnått, och när?' },
        { label: '2. Dela upp arbetet', text: 'Vilka delar behövs och vem ansvarar för dem?' },
        { label: '3. Ordna det formella', text: 'Företagsform, försäkringar, avtal och bokföring.' },
        { label: '4. Sälj till de första kunderna', text: 'Börja litet och lär av varje kundmöte.' },
        { label: '5. Följ upp och justera', text: 'Vad fungerade, och vad ändrar du inför nästa månad?' },
      ],
      note: 'Dokumentera rutinerna tidigt. Det gör verksamheten mindre sårbar när någon är borta.',
    },
    example: {
      title: 'Genomfört exempel: en popup-butik',
      steps: [
        { label: '1. Målet', text: 'Sälja för 60 000 kr under fyra veckor och få 200 nya kunder.' },
        { label: '2. Arbetet', text: 'Lokal, sortiment, bemanning och marknadsföring fördelas på tre personer.' },
        { label: '3. Det formella', text: 'Avtal med fastighetsägare, försäkring och kassasystem ordnas.' },
        { label: '4. Försäljningen', text: 'Kampanj före öppning och erbjudande till återkommande kunder.' },
        { label: '5. Uppföljningen', text: 'Försäljningen når 52 000 kr men kundantalet blir 260. Sortimentet justeras.' },
      ],
    },
    misconceptions: [
      { myth: 'Ett bra team behöver inga tydliga roller.', correction: 'Otydliga roller ger dubbelarbete och konflikter, även i team med hög kompetens.' },
      { myth: 'Försäljning handlar om att övertala.', correction: 'Försäljning handlar om att förstå behovet och visa hur lösningen passar det.' },
      { myth: 'Hållbarhet kan vänta tills företaget växt.', correction: 'Krav och rutiner gäller från start, och tidiga val är svåra att ändra senare.' },
      { myth: 'Uppföljning är onödig i små verksamheter.', correction: 'Små verksamheter har mindre marginal och behöver därför tidig upptäckt av avvikelser.' },
    ],
    exam: [
      'Kunna förklara vad en projektplan ska innehålla.',
      'Kunna redogöra för varför avgränsning är viktig.',
      'Kunna beskriva hur roller och ansvar påverkar samarbetet.',
      'Kunna förklara hur man möter en kundinvändning.',
      'Kunna ange vilka formella krav som gäller vid start.',
      'Kunna föreslå mått för löpande uppföljning.',
    ],
    inquiry: 'Planera en liten försäljningsaktivitet med mål, ansvar, tidplan och uppföljning.',
    assessment:
      'Du visar att du kan området när du kan planera ett projekt med tydligt mål och följa upp resultatet.',
  },
};

export const entreprenorskap1Chapters = Object.entries(entreprenorskap1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
