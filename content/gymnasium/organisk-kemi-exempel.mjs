// Genomräknade exempel till Organisk kemi och reaktionsmekanismer (Gy25).
// Varje steg motiveras med struktur, stabilitet eller förhållanden – inte bara
// med ett påstått svar.

export const organiskKemiExample = {
  title: 'Genomräknat exempel 1: SN1 eller SN2 för 2-brom-2-metylpropan?',
  prompt:
    '2-brom-2-metylpropan reagerar med vatten (H₂O) i stor mängd. Föreslå dominerande mekanism, bestäm produkten och förklara stereokemin.',
  steps: [
    {
      label: '1. Identifiera substratet',
      text: 'Kolkedjan är (CH₃)₃C–Br. Kolet som bär bromid är bundet till tre kol, alltså tertiärt. En tertiär struktur har mycket steriskt hinder runt kolet.',
    },
    {
      label: '2. Identifiera lämnande grupp och nukleofil',
      text: 'Br⁻ är en bra lämnande grupp eftersom bromidjonen är stabil. H₂O är en svag nukleofil och ett polärt protiskt lösningsmedel som stabiliserar laddningar.',
    },
    {
      label: '3. Jämför SN2 och SN1',
      text: 'SN2 kräver bakre attack från en stark nukleofil, men tertiära kol är för hindrade och H₂O är för svag. SN1 gynnas av tertiära substrat eftersom det bildas en stabil tertiär karbokatjon.',
    },
    {
      label: '4. Rita mekanismen',
      text: 'Steg 1 är långsamt: C–Br-bindningen bryts och elektronparet följer med Br⁻, så (CH₃)₃C⁺ bildas. Steg 2 är snabbt: H₂O attackerar karbokatjonen med sitt fria elektronpar och bildar (CH₃)₃C–OH₂⁺. Därefter avger oxoniumjonen en proton till en vattenmolekyl.',
    },
    {
      label: '5. Bestäm produkten',
      text: 'Produkten är 2-metylpropan-2-ol, (CH₃)₃C–OH, ett tertiärt alkohol. Atombalansen stämmer: bromid har ersatts av en hydroxylgrupp.',
    },
    {
      label: '6. Förklara stereokemin',
      text: 'Karbokatjonen är plan och kan attackeras från båda sidor. Därför blir produkten racemisk om kolet blir kiralt. Här är produkten inte kiral eftersom tre metylgrupper är identiska, men principen gäller för andra tertiära substrat.',
    },
  ],
  answer: 'Huvudmekanism: SN1. Huvudprodukt: 2-metylpropan-2-ol.',
  interpretation:
    'Tertiärt substrat, svag nukleofil och polärt protiskt lösningsmedel är tre oberoende skäl som pekar mot SN1. Slutsatsen bygger på substratets stabilitet, inte på att vatten råkar vara ett vanligt lösningsmedel.',
};

export const organiskKemiExamples = [
  {
    title: 'Genomräknat exempel 2: Substitution eller elimination – 1-brompropan med NaOH',
    prompt:
      '1-brompropan reagerar med natriumhydroxid. I vatten vid 25 °C bildas huvudsakligen en alkohol, medan koncentrerad NaOH i etanol vid uppvärmning ger en alken. Förklara båda resultaten med mekanism och produkt.',
    steps: [
      {
        label: '1. Klassificera substratet',
        text: '1-brompropan är CH₃CH₂CH₂–Br. Kolet som bär bromid är primärt, och grannkolet har två β-väten som kan tas bort vid elimination.',
      },
      {
        label: '2. Klassificera reagenset',
        text: 'OH⁻ är både en stark nukleofil och en stark bas. Vilken roll som dominerar beror på lösningsmedel, koncentration och temperatur.',
      },
      {
        label: '3. Väg 1: SN2 i vatten vid låg temperatur',
        text: 'OH⁻ attackerar det primära kolet från baksidan samtidigt som Br⁻ lämnar. Det ger propan-1-ol, CH₃CH₂CH₂OH. Vatten stabiliserar jonerna och låg temperatur gynnar det samordnade substitutionssteget.',
      },
      {
        label: '4. Väg 2: E2 i etanol med värme',
        text: 'OH⁻ tar i stället ett β-väte från C2 samtidigt som C–Br-bindningen bryts och en C=C-bindning bildas. Produkten blir prop-1-en, CH₃CH=CH₂, plus vatten och bromidjon.',
      },
      {
        label: '5. Förklara varför förhållandena ändrar huvudprodukten',
        text: 'Koncentrerad bas ökar sannolikheten att basen hinner ta β-vätet. Etanol är mindre polärt än vatten och stabiliserar jonerna sämre, vilket gör OH⁻ mer aggressiv som bas. Värme gynnar elimination eftersom gasformiga alkener och fler partiklar ger entropivinst; alkenen kan dessutom avlägsnas med destillation.',
      },
      {
        label: '6. Kontrollera atombalansen',
        text: 'Båda produkterna har tre kol. Propan-1-ol har formeln C₃H₈O och prop-1-en C₃H₆. I båda fallen har Br⁻ lämnat och OH⁻ eller H₂O bildats enligt rätt stökiometri.',
      },
    ],
    answer:
      'I vatten vid 25 °C: SN2 ger propan-1-ol. I koncentrerad NaOH i etanol med värme: E2 ger prop-1-en som huvudprodukt.',
    interpretation:
      'Samma reaktanter kan ge olika huvudprodukter eftersom lösningsmedel, koncentration och temperatur förskjuter konkurrensen mellan SN2 och E2. Svaret måste därför knyta produktvalet till förhållandena.',
  },
  {
    title: 'Genomräknat exempel 3: Propen och HBr – produkt och utbyte',
    prompt:
      '0,50 mol propen reagerar med överskott av HBr. Vilken produkt dominerar och hur många gram av den bildas vid 80 % utbyte? M(2-brompropan) = 123 g/mol.',
    steps: [
      {
        label: '1. Rita alkenen',
        text: 'Propen är CH₂=CH–CH₃ och därmed en asymmetrisk alken: det terminala kolet C1 har två väteatomer, medan C2 har en väteatom och en metylgrupp.',
      },
      {
        label: '2. Ställ upp additionen',
        text: 'HBr adderas över C=C. Antingen binds H till C1 så att laddningen hamnar på C2, eller så binds H till C2 så att laddningen hamnar på C1.',
      },
      {
        label: '3. Jämför karbokatjonerna',
        text: 'H binds till C1 ger den sekundära karbokatjonen CH₃–C⁺H–CH₃, som stabiliseras av två alkylgrupper. Omvänt ger H till C2 en primär karbokatjon, CH₂⁺–CH₂–CH₃, som bara stabiliseras av en alkylgrupp.',
      },
      {
        label: '4. Tillämpa Markovnikovs regel',
        text: 'Vätet hamnar på kolet med flest väteatomer, det vill säga C1. Därför attackerar Br⁻ C2 och huvudprodukten blir 2-brompropan. 1-brompropan bildas bara som mindre biprodukt via den primära karbokatjonen.',
      },
      {
        label: '5. Beräkna teoretisk mängd',
        text: 'Reaktionen är 1:1 mellan propen och 2-brompropan. 0,50 mol propen ger därför teoretiskt 0,50 mol 2-brompropan.',
      },
      {
        label: '6. Räkna om mol till massa',
        text: 'm = n · M = 0,50 mol · 123 g/mol = 61,5 g 2-brompropan vid fullständigt utbyte.',
      },
      {
        label: '7. Ta hänsyn till utbytet',
        text: 'Vid 80 % utbyte blir massan 0,80 · 61,5 g = 49,2 g. Kontrollera att svaret är rimligt: 80 % är mindre än den teoretiska massan och enheten är gram.',
      },
    ],
    answer: '2-Brompropan dominerar. Vid 80 % utbyte bildas 49,2 g (cirka 49 g).',
    interpretation:
      'Produktvalet avgörs av karbokatjonstabilitet och Markovnikovs regel, medan mängden avgörs av stökiometri och utbyte. Håll kvalitativ regiokemi och kvantitativ beräkning åtskilda i svaret.',
  },
  {
    title: 'Genomräknat exempel 4: Esterbildning och jämviktsförskjutning',
    prompt:
      '1,0 mol ättiksyra och 1,0 mol etanol värms med koncentrerad svavelsyra. Reaktionen är en jämvikt: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. Förklara hur du kan öka utbytet av etylacetat och varför hydrolys ger tillbaka reaktanterna.',
    steps: [
      {
        label: '1. Identifiera reaktionstypen',
        text: 'Karboxylgruppen i ättiksyran och hydroxylgruppen i etanol reagerar. En –OH från syran och en –H från alkoholen bildar vatten, så reaktionen är en kondensation.',
      },
      {
        label: '2. Beskriv mekanismen översiktligt',
        text: 'H⁺ protonerar karbonylsyret så att karbonylkolet blir mer elektrofilt. Etanolens syre attackerar detta kol och bildar en tetraedrisk mellanprodukt. Därefter lämnar vatten som lämnande grupp och efter deprotonering bildas esterbindningen.',
      },
      {
        label: '3. Bedöm jämvikten',
        text: 'Reaktionen är reversibel och når en jämvikt. Med ekvimolära mängder av syra och alkohol begränsas utbytet av jämviktsläget; reaktionen går inte till fullständig omvandling av sig själv.',
      },
      {
        label: '4. Förskjut jämvikten mot ester',
        text: 'Enligt Le Chateliers princip kan utbytet ökas genom att avlägsna vatten, till exempel med destillation eller torkmedel, eller genom att använda överskott av etanol eller ättiksyra. Då minskar produkten vatten i jämviktsuttrycket och reaktionen fortsätter åt esterhållet.',
      },
      {
        label: '5. Förklara hydrolysen',
        text: 'Tillsätter man vatten i stället går jämvikten mot vänster: vatten bryter esterbindningen och ättiksyra plus etanol återbildas. I basisk miljö deprotoneras ättiksyran till acetatjon, vilket drar reaktionen nästan fullständigt mot hydrolysprodukterna.',
      },
      {
        label: '6. Kontrollera slutsatsen',
        text: 'Kondensation avger vatten och hydrolys förbrukar vatten. Samma bindning byggs och bryts, och riktningen styrs av vilken sida som gynnas när vatten tillförs eller avlägsnas.',
      },
    ],
    answer:
      'Kondensation ger etylacetat och vatten. Utbytet ökas genom att avlägsna vatten eller använda överskott av en reaktant. Hydrolys med vatten, särskilt basisk hydrolys, går motsatt väg och ger acetat eller ättiksyra plus etanol.',
    interpretation:
      'Esterbildning är en jämviktsreaktion. Ett svar som bara säger "värm med svavelsyra" förklarar inte varför utbytet ökar; du måste koppla åtgärden till vattnets mängd och Le Chateliers princip.',
  },
];
