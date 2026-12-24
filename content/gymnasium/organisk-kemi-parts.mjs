// Fördjupad förklaring till kapitlet Organisk kemi och reaktionsmekanismer
// (Gy25). Varje del följer standarden: orsak → verkan, jämförande tabell och
// en granskad figur placerad direkt efter stycket som den förklarar.

export const organiskKemiParts = [
  {
    heading: '1. Funktionella grupper och reaktivitet',
    paragraphs: [
      'En funktionell grupp är inte bara en etikett. Den avgör var i molekylen elektronerna är ojämnt fördelade, och därmed vilket kol som är elektronfattigt (elektrofilt) eller elektronrikt (nukleofilt).',
      'Bindningen mellan kol och en mer elektronegativ atom, som syre, kväve eller en halogen, är polar. Kolet får partiell positiv laddning (δ+) och blir en attackpunkt för nukleofiler. Det förklarar varför halogenalkaner och karbonylföreningar reagerar med nukleofiler, medan alkaner är relativt passiva.',
      'För en C=C-dubbelbindning är läget det omvända: π-elektronerna är lätta att komma åt och fungerar som en nukleofil. Därför attackeras alkener av elektrofiler i additionsreaktioner, inte av nukleofiler.',
      'Hydroxylgruppen –OH och karboxylgruppen –COOH ger vätebindningar och gör små molekyler vattenlösliga. Karboxylgruppen är dessutom sur eftersom den kan avge H⁺, medan aminogruppen –NH₂ är basisk och kan ta upp H⁺.',
      'När du löser en uppgift ska du först markera den funktionella gruppen och avgöra om det reaktiva kolet är elektronfattigt eller om det finns en dubbelbindning. Därefter väljer du attacktyp: nukleofil attack på ett δ+ kol, elektrofil addition över C=C eller syra-basreaktion vid –COOH eller –NH₂.',
      'Kedjelängden påverkar framför allt löslighet och kokpunkt, inte vilken typ av reaktion som är möjlig. En lång opolär kedja sänker vattenlösligheten, men den funktionella gruppen bestämmer fortfarande reaktiviteten.',
    ],
    figures: [{ id: 'funktionella-grupper-polaritet', afterParagraph: 3 }],
    table: {
      title: 'Jämförelse: funktionell grupp, polaritet och typisk reaktion',
      head: ['Grupp', 'Exempel', 'Polaritet och bindning', 'Typisk reaktion'],
      rows: [
        ['Hydroxyl –OH', 'Etanol CH₃CH₂OH', 'Polar, vätebindningar; δ− på syret', 'Oxidation; substitution eller elimination efter aktivering'],
        ['Karboxyl –COOH', 'Ättiksyra CH₃COOH', 'Polar och sur; avger H⁺', 'Syra-bas; kondensation med alkohol till ester'],
        ['Amin –NH₂', 'Etylamin CH₃CH₂NH₂', 'Polar och basisk; tar upp H⁺', 'Syra-bas; amidbildning i kondensation'],
        ['Halogenalkan C–X', 'Brometan CH₃CH₂Br', 'Polar C–X; δ+ på kol, X⁻ lämnar', 'Substitution (SN1/SN2) eller elimination (E2)'],
        ['Karbonyl C=O', 'Aceton (CH₃)₂CO', 'Starkt polar; δ+ på kol', 'Nukleofil addition; oxidation och reduktion'],
        ['Alken C=C', 'Propen CH₂=CH–CH₃', 'Opolär men elektronrik π-bindning', 'Elektrofil addition; polymerisation'],
      ],
      note: 'Slutsats: leta efter δ+ kol och C=C innan du väljer reaktionstyp. Den funktionella gruppen pekar ut var reaktionen sker.',
    },
  },
  {
    heading: '2. Isomeri och stereokemi',
    paragraphs: [
      'Isomerer har samma summaformel men olika struktur eller rumslig ordning. Det räcker inte att räkna atomer: kopplingen och placeringen avgör egenskaperna.',
      'Strukturisomerer skiljer sig i vilka atomer som är bundna till varandra, som etanol och dimetyleter. De har olika funktionella grupper och därför olika kokpunkt, löslighet och reaktivitet.',
      'Cis-trans-isomeri uppstår när rotation är blockerad, oftast kring C=C. Varje kol i dubbelbindningen måste ha två olika grupper, annars finns ingen cis-trans-variant. I cis-isomeren ligger lika grupper på samma sida, i trans på motsatta sidor.',
      'Ett kiralt kol har fyra olika grupper bundna till sig. Då finns två spegelbilder, enantiomerer, som inte kan läggas på varandra. De har samma fysikaliska egenskaper i en icke-kiral miljö, men reagerar olika med kirala molekyler i kroppen, till exempel enzymer och receptorer.',
      'Vid SN2 sker attacken från baksidan och konfigurationen inverteras vid det kirala kolet. Vid SN1 bildas en plan karbokatjon, så nukleofilen kan attackera från båda sidor och ge en blandning av enantiomerer (racemat).',
      'Kontrollfråga: rita en spegelbild och försök lägga den över originalet. Går den inte att täcka med originalet är molekylen kiral.',
    ],
    figures: [
      { id: 'cis-trans-isomeri', afterParagraph: 2 },
      { id: 'kiral-enantiomer', afterParagraph: 3 },
    ],
    table: {
      title: 'Jämförelse: tre typer av isomeri',
      head: ['Typ av isomeri', 'Vad som skiljer', 'Exempel', 'Konsekvens'],
      rows: [
        ['Strukturisomeri', 'Annan koppling mellan atomerna', 'Etanol CH₃CH₂OH och dimetyleter CH₃OCH₃', 'Olika funktionella grupper, kokpunkt och reaktivitet'],
        ['Cis-trans-isomeri', 'Olika sida kring en dubbelbindning eller ring', 'cis-but-2-en och trans-but-2-en', 'Olika form och mellanmolekylära krafter; trans är oftast stabilare'],
        ['Enantiomeri', 'Spegelbilder vid ett kiralt kol', '(R)- och (S)-laktat', 'Samma fysikaliska egenskaper i icke-kiral miljö, olika biologisk effekt'],
      ],
      note: 'Cis-trans kräver blockerad rotation och två olika grupper på varje kol i C=C. Enantiomeri kräver ett kol med fyra olika grupper.',
    },
  },
  {
    heading: '3. Substitutionsreaktioner – SN1 och SN2',
    paragraphs: [
      'Vid substitution byter en lämnande grupp X ut mot en nukleofil Nu. Produkten har kvar kolskellet, men kopplingen till X har ersatts. Två mekanismer konkurrerar: SN2, som är en tvåmolekylär reaktion i ett samordnat steg, och SN1, som sker i två steg via en karbokatjon.',
      'SN2: nukleofilen attackerar kolet från sidan motsatt den lämnande gruppen samtidigt som X lämnar. Bindningen bildas och bryts i samma steg. Det ger inversion av konfigurationen vid ett kiralt kol och en hastighet som beror på både substrat och nukleofil: v = k[RX][Nu⁻].',
      'SN1: bindningen till X bryts först så att en karbokatjon bildas, därefter attacker nukleofilen. Det första steget är långsamt och hastighetsbestämmande, så v = k[RX]. Den plana karbokatjonen kan attackeras från båda sidor, vilket ger racemisering.',
      'Vilken mekanism som dominerar beror framför allt på substratet. Tertiära kol bildar stabilast karbokatjoner och gynnar SN1. Primära kol är lättare att nå bakifrån och gynnar SN2. Sekundära kol ligger mitt emellan och kan gå båda vägarna beroende på nukleofil och lösningsmedel.',
      'Nukleofilens styrka och lösningsmedlets polaritet avgör också. En stark nukleofil som OH⁻, CN⁻ eller I⁻ och ett polärt aprotiskt lösningsmedel som DMSO eller aceton gynnar SN2. En svag nukleofil som vatten eller alkohol och ett polärt protiskt lösningsmedel som stabiliserar karbokatjoner gynnar SN1.',
      'Steriskt hinder kan blockera SN2 även när substratet är primärt, till exempel vid neopentylhalogenider. En stark bas kan dessutom göra att elimination tar över i stället för substitution, särskilt vid högre temperatur.',
      'Praktisk tumregel: methyl eller primärt substrat med bra nukleofil ger SN2. Tertiärt substrat med svag nukleofil ger SN1. Sekundärt substrat avgörs av nukleofilens styrka, basens styrka och lösningsmedlet.',
    ],
    figures: [{ id: 'sn1-sn2-mekanism', afterParagraph: 2 }],
    table: {
      title: 'Jämförelse: SN1 mot SN2',
      head: ['Egenskap', 'SN1', 'SN2'],
      rows: [
        ['Antal steg', 'Två steg via karbokatjon', 'Ett samordnat steg'],
        ['Hastighetslag', 'v = k[RX]', 'v = k[RX][Nu⁻]'],
        ['Bäst substrat', 'Tertiärt, därefter sekundärt', 'Methyl och primärt; sekundärt med stark nukleofil'],
        ['Nukleofil', 'Svag räcker, till exempel H₂O', 'Stark krävs, till exempel OH⁻ eller CN⁻'],
        ['Lösningsmedel', 'Polärt protiskt stabiliserar karbokatjonen', 'Polärt aprotiskt håller nukleofilen reaktiv'],
        ['Stereokemi', 'Racemisering via plan karbokatjon', 'Inversion vid kiralt kol'],
        ['När den dominerar', 'Tertiära substrat, svag nukleofil, bra lämnande grupp', 'Primära substrat, stark nukleofil, ringa steriskt hinder'],
      ],
      note: 'Tertiära substrat går i praktiken inte SN2: den bakre attacken blockeras och den tertiära karbokatjonen är dessutom stabil. Vid sekundära substrat avgör förhållandena.',
    },
  },
  {
    heading: '4. Elimination och addition – konkurrens och riktning',
    paragraphs: [
      'Elimination (E2) tar bort den lämnande gruppen X och ett väte från β-kolet bredvid. Elektronerna från C–H-bindningen bildar en C=C-dubbelbindning och HX avges. Reaktionen kräver en bas som tar väteprotonen.',
      'Substitution och elimination konkurrerar för samma substrat. En stark nukleofil som samtidigt är en stark bas kan ge både SN2 och E2. Substratets grad styr: tertiära substrat gynnar elimination med bas, primära gynnar substitution. Högre temperatur, stark bas och steriskt hinderade baser som t-BuO⁻ gynnar E2.',
      'Enligt Zaitsevs regel bildas huvudsakligen den mest substituerade alkenen vid elimination från ett asymmetriskt substrat, eftersom den är mest stabil. Undantaget är steriskt hindrade baser som kan ge Hofmann-produkten, den minst substituerade alkenen.',
      'E2 kräver dessutom att väteatomen och den lämnande gruppen ligger antiperplanärt, det vill säga nästan mitt emot varandra. Det förklarar varför vissa stereoisomerer eliminerar lättare än andra.',
      'Addition är motsatsen till elimination: HX eller X₂ adderas över C=C så att dubbelbindningen blir en enkelbindning. Eten plus Br₂ ger dibrometan och avfärgar bromvatten, ett klassiskt test för omättade bindningar.',
      'Vid addition av HX till en asymmetrisk alken avgör karbokatjonstabiliteten riktningen. Enligt Markovnikovs regel binds H till det kol som redan har flest väteatomer, så att den stabilaste karbokatjonen bildas. Därför ger propen plus HBr huvudsakligen 2-brompropan och inte 1-brompropan.',
      'Undantag: vid radikaladdition med HBr i närvaro av peroxider styrs steget av radikalstabilitet och ger anti-Markovnikov-produkten 1-brompropan. Undantaget gäller HBr med peroxid, inte HCl eller HI under vanliga joniska förhållanden.',
    ],
    figures: [{ id: 'markovnikov-addition', afterParagraph: 5 }],
    table: {
      title: 'När dominerar vilket?',
      head: ['Förhållande', 'Vad som gynnas', 'Varför'],
      rows: [
        ['Primärt substrat och stark nukleofil, låg temperatur', 'SN2, substitution', 'Lätt att nå bakifrån och litet steriskt hinder'],
        ['Tertiärt substrat och svag nukleofil som H₂O', 'SN1, substitution', 'Stabil tertiär karbokatjon'],
        ['Sekundärt eller tertiärt substrat, stark bas och värme', 'E2, elimination', 'Basen tar β-vätet; högre temperatur gynnar alken och HX'],
        ['Hinderad stark bas som t-BuO⁻', 'E2 med Hofmann-produkt', 'Basen når inte de inre β-vätet lika lätt'],
        ['Alken och HX under joniska förhållanden', 'Markovnikov-addition', 'Den mest stabila karbokatjonen bildas först'],
        ['Alken, HBr och peroxid', 'Anti-Markovnikov-addition', 'Radikalreaktionens stabilitet styr i stället för karbokatjonen'],
      ],
      note: 'Bestäm alltid substratets grad först, därefter basens eller nukleofilens styrka och temperaturen. Reagensets namn ensamt räcker inte.',
    },
  },
  {
    heading: '5. Kondensation och hydrolys – jämvikt och utbyte',
    paragraphs: [
      'Kondensation kopplar samman två molekyler och avger en liten molekyl, oftast vatten. Molekylerna bygger en ny bindning mellan sig, och vattnet bildas av en –OH-grupp från den ena reaktanten och en –H från den andra.',
      'Esterbildning sker mellan en karboxylsyra och en alkohol: karboxylsyra plus alkohol ger ester plus vatten under inverkan av koncentrerad svavelsyra. Syran protonerar karbonylgruppen så att alkoholen kan attackera, vatten lämnar och esterbindningen bildas. Reaktionen är reversibel.',
      'Jämviktsläget kan förskjutas med Le Chateliers princip. Tar man bort vatten genom destillation eller torkmedel, eller använder överskott av alkohol eller syra, flyttas jämvikten mot ester och utbytet ökar. Utbytet blir inte 100 % om vattnet inte avlägsnas kontinuerligt.',
      'Hydrolys är motsatt process: vatten adderas över esterbindningen så att karboxylsyra och alkohol återbildas. I basisk miljö med NaOH drivs hydrolysen nästan fullständigt eftersom karboxylsyran deprotoneras till en karboxylatjon och inte lika lätt kan reagera tillbaka. Det kallas saponifiering.',
      'Samma mönster gäller amider och peptider: kondensation bildar en amidbindning mellan aminosyror och hydrolys bryter den. Proteiner hydrolyseras till aminosyror med vatten och enzym, syra eller bas.',
      'Vid stegvis polymerisation avger varje ny bindning vatten. Därför måste vattnet avlägsnas för att bygga långa kedjor, till exempel vid framställning av PET eller nylon.',
      'När du löser en uppgift: avgör riktningen, identifiera vilka atomer som bildar den lilla molekylen och använd jämviktsregler för att motivera hur utbytet ändras.',
    ],
    figures: [{ id: 'ester-kondensation', afterParagraph: 3 }],
    table: {
      title: 'Jämförelse: kondensation och hydrolys',
      head: ['Fråga', 'Kondensation', 'Hydrolys'],
      rows: [
        ['Riktning', 'Bygger en bindning och avger vatten', 'Bryter en bindning och förbrukar vatten'],
        ['Typiska reaktanter', 'Karboxylsyra plus alkohol eller amin', 'Ester eller amid plus vatten'],
        ['Katalysator', 'Sur katalysator, till exempel H₂SO₄', 'Syra, bas eller enzym'],
        ['Jämvikt', 'Reversibel; drivs mot ester om vatten avlägsnas', 'Drivs mot hydrolysprodukterna med överskott av vatten eller bas'],
        ['Exempel', 'Ättiksyra plus etanol ger etylacetat och vatten', 'Etylacetat plus vatten ger ättiksyra och etanol'],
      ],
      note: 'Samma bindning kan byggas och brytas. Vattnets mängd är den faktor som oftast avgör åt vilket håll jämvikten går.',
    },
  },
];
