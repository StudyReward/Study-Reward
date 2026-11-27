// Kapitel och delkapitel för grundskolan.
// Ett kapitel är ett ämnesområde enligt Lgr22:s centrala innehåll (t.ex.
// Taluppfattning eller Geometri). Delkapitlen är de befintliga studieområdena,
// vars area-nycklar är oförändrade så att poäng, quiz och resultat fortsätter
// att fungera. Varje område hör till exakt ett kapitel.
//
// Kapitelnyckeln används för att spara resultat per kapitel:
//   grund:g3:matematik:kap:taluppfattning

export const SUBJECT_CHAPTERS = {
  matematik: [
    {
      id: 'taluppfattning',
      title: 'Taluppfattning och tals användning',
      description: 'Tal, positionssystem, de fyra räknesätten, bråk, decimaltal och procent – hur tal byggs upp och används.',
      areas: [
        'taluppfattning', 'taluppfattning-100', 'taluppfattning-1000', 'talsymboler',
        'positionssystemet', 'talsystem-historien', 'talsystemets-utveckling',
        'pengar-tabeller', 'addition-subtraktion', 'addition-subtraktion-tiotal',
        'uppstallning', 'fyra-raknesatt', 'dubbelt-halften', 'multiplikation-intro',
        'multiplikation-division', 'brak-delar', 'brak-decimal', 'brak-decimal-procent',
        'brak-decimaltal', 'negativa-tal', 'negativa-tal-rakna', 'stora-tal-avrundning',
        'reella-tal', 'tal-olika-former', 'potenser-grundpotensform', 'rakneregler-potenslagar',
      ],
    },
    {
      id: 'algebra',
      title: 'Algebra',
      description: 'Likhetstecknet, obekanta tal, mönster, uttryck, ekvationer, funktioner och programmering.',
      areas: [
        'likhetstecknet', 'obekanta-tal', 'monster-sortering', 'stegvisa-instruktioner',
        'algebra-monster', 'algebraiska-uttryck', 'ekvationer', 'algebra-ekvationer',
        'ekvationssystem', 'andragradsekvationer', 'talfoljder', 'funktioner-grafer',
        'funktioner-linjara-modeller', 'programmering-algoritmer-4', 'programmering-text',
      ],
    },
    {
      id: 'geometri',
      title: 'Geometri',
      description: 'Former, lägesord, mätning, omkrets, area, volym, skala, symmetri, vinklar, konstruktion och Pythagoras sats.',
      areas: [
        'geometriska-former', 'lagesord', 'geometri-matning', 'symmetri-monster',
        'omkrets-area', 'vinklar-former', 'matning-enheter',
        'area-volym', 'symmetri-planet', 'geometri-area-omkrets',
        'volym', 'geometri-vinklar', 'geometriska-konstruktioner', 'pythagoras',
        'pythagoras-trigonometri', 'geometri-area-volym-skala', 'kongruens', 'harledda-enheter',
      ],
    },
    {
      id: 'sannolikhet-statistik',
      title: 'Sannolikhet och statistik',
      description: 'Slump, chans och risk, tabeller, diagram, medelvärde, undersökningar och kombinatorik.',
      areas: [
        'slump-chans', 'statistik-tabeller', 'tabeller-diagram', 'kombinatorik-4',
        'sannolikhet-statistik', 'statistik-medelvarde', 'slump-risk',
        'statistik-sannolikhet', 'kombinatorik-9', 'statistik-sannolikhet-9',
      ],
    },
    {
      id: 'samband-forandring',
      title: 'Samband och förändring',
      description: 'Tid, klockan, koordinatsystem, proportionalitet, procentuell förändring, ränta och lån.',
      areas: [
        'tid-klockan', 'klockan-kalendern', 'skala-forminskning', 'skala-ritning',
        'koordinatsystem-grafer-4', 'procent-forandring', 'procent-forandring-8',
        'procent-ranta-lan', 'proportionalitet', 'proportionella-samband',
      ],
    },
    {
      id: 'problemlosning',
      title: 'Problemlösning',
      description: 'Egna frågor, strategier, resonemang och att lösa problem med matematik i vardagliga situationer.',
      areas: ['egna-fragor', 'problemlosning-5', 'problemlosning-9', 'matematiska-resonemang', 'fragor-6', 'fragor-9'],
    },
  ],

  svenska: [
    {
      id: 'lasa-och-skriva',
      title: 'Läsa och skriva',
      description: 'Bokstäver och ljud, läsning, läsförståelse, stavning, skrivprocess och att skriva egna texter.',
      areas: [
        'bokstaver-ljud', 'lasa-enkla-texter', 'skriva-meningar', 'lasforstaelse',
        'stavning', 'lasforstaelse-slutledning', 'skrivprocessen', 'stavning-skiljetecken',
        'stavning-ordkunskap', 'lasforstaelse-kallor', 'stavning-skrivregler',
        'lasforstaelse-texttyper',
      ],
    },
    {
      id: 'tala-lyssna-samtala',
      title: 'Tala, lyssna och samtala',
      description: 'Muntligt berättande, samtal, presentationer, retorik och att argumentera inför andra.',
      areas: [
        'beratta-lyssna', 'samtal', 'muntlig-presentation', 'muntlig-framstallning',
        'argumentera-muntligt', 'retorik', 'retorik-argumentation', 'retorik-muntligt',
      ],
    },
    {
      id: 'texter',
      title: 'Texter',
      description: 'Berättande, faktatexter, argumenterande texter, sakprosa och skönlitterär analys.',
      areas: [
        'skriva-berattelser', 'skriva-berattande', 'skriva-faktatext', 'argumenterande-text',
        'utredande-text', 'sakprosa-tolkning', 'skriva-reportage', 'skonlitteratur-begrepp',
        'litteraturanalys', 'lasforstaelse-sakprosa', 'lasforstaelse-analys',
      ],
    },
    {
      id: 'sprakbruk',
      title: 'Språkbruk',
      description: 'Ordklasser, satsdelar, grammatik, språkriktighet, ord och begrepp samt språkets historia.',
      areas: [
        'rim-ramsor', 'ordklasser-substantiv-verb', 'ord-begrepp', 'grammatik-ordklasser',
        'satsdelar', 'ordklasser-satsdelar', 'sprakbruk-stil', 'grammatik-sprakriktighet',
        'spraklig-variation', 'grammatik-satsanalys', 'grammatik-sprakriktighet-9', 'sprakhistoria',
      ],
    },
    {
      id: 'informationssokning-kallkritik',
      title: 'Informationssökning och källkritik',
      description: 'Att söka information, granska källor, värdera medicinnehåll och skriva vetenskapligt.',
      areas: ['argumentation-kallkritik', 'kallkritik-medieanalys', 'vetenskaplig-text'],
    },
  ],

  engelska: [
    {
      id: 'kommunikationens-innehall',
      title: 'Kommunikationens innehåll',
      description: 'Ord och fraser för vardag, familj, skola, fritid, resor och kultur.',
      areas: [
        'enkla-ord', 'halsningar', 'siffror-farger', 'vardagsord', 'enkla-fragor',
        'familj-vanner', 'klader-vader', 'vardagliga-samtal', 'skola-fritid',
        'fritid-intressen', 'resor-kultur', 'samhalle-kultur', 'kulturella-perspektiv',
      ],
    },
    {
      id: 'lyssna-och-lasa',
      title: 'Lyssna och läsa – reception',
      description: 'Alfabet och uttal, sånger, hörförståelse och att läsa och tolka texter på engelska.',
      areas: [
        'alfabetet-uttal', 'sanger-ramsor', 'lasa-korta-texter', 'lasa-forsta',
        'lasa-sammanfatta', 'lasa-skonlitteratur', 'lasa-analysera', 'lasa-tolka',
        'lasforstaelse-prov', 'skonlitteratur-analys', 'horforstaelse-uttal',
      ],
    },
    {
      id: 'tala-skriva-samtala',
      title: 'Tala, skriva och samtala – produktion och interaktion',
      description: 'Grammatik, verb och tider, samtal, meddelanden, e-post, berättelser och uppsatser.',
      areas: [
        'enkla-samtal', 'skriva-meddelanden', 'skriva-epost', 'skriva-berattelser-en',
        'verb-enkel-grammatik', 'presens-datid', 'verb-tider', 'adjektiv-adverb',
        'sprakets-strukturer', 'skriva-formella-texter', 'tala-samtala', 'ordkunskap-idiom',
        'skriva-argumenterande', 'grammatik-tider-modala', 'skriva-uppsats',
        'grammatik-passiv-villkor', 'tala-infor-grupp',
      ],
    },
  ],

  biologi: [
    {
      id: 'natur-och-miljo',
      title: 'Natur och miljö',
      description: 'Ekosystem, näringskedjor, fotosyntes, växter, djur, mångfald, evolution och hållbar utveckling.',
      areas: [
        'naturen-ekosystem', 'naringskedjor-naringsvavar', 'vaxter-fotosyntes',
        'djur-anpassningar', 'livscykler-fortplantning', 'biologisk-mangfald-kretslopp',
        'ekosystem-ekologiska-samband', 'naringskedjor-vavar-5', 'fotosyntes-cellandning',
        'vaxter-uppbyggnad-liv', 'djurens-anpassningar-overlevnad', 'mangfald-hotade-arter',
        'naturens-kretslopp', 'hallbar-utveckling-paverkan', 'evolution-naturligt-urval',
        'livets-historia-fossil', 'ekosystem-energi-kretslopp', 'ekologi-populationer-7',
        'ekosystem-energiflode-7', 'biologisk-mangfald-7', 'evolution-urval-7',
        'artbildning-slaktskap', 'livets-historia-7', 'manniskan-ekosystem-7',
        'hallbar-utveckling-7', 'ekologi-samspel-8', 'mangfald-naturvard',
        'fotosyntes-cellandning-8', 'populationsgenetik-8', 'livets-utveckling-systematik',
        'manniskan-miljon-8', 'evolution-artbildning-9', 'manniskans-evolution-9',
        'bevarandebiologi-9', 'ekosystemtjanster-9', 'jordbruk-livsmedel-9',
      ],
    },
    {
      id: 'kropp-och-halsa',
      title: 'Kropp och hälsa',
      description: 'Celler, organ, mat och näring, blod och andning, hormoner, arv, immunförsvar och hälsa.',
      areas: [
        'manniskokroppen-organ', 'mat-naring-halsa', 'manniskokroppen-organsystem',
        'matspjalkning-naringsamnen', 'blodomlopp-andning', 'fortplantning-utveckling',
        'celler-cellens-delar-6', 'vavnader-organ-6', 'matsmaltning-naringsupptagning',
        'blod-hjarta-kretslopp', 'andning-gasutbyte', 'skelett-muskler-rorelse',
        'nervsystem-hjarnan-sinnen', 'hormoner-pubertet', 'befruktning-graviditet',
        'bakterier-virus-immunforsvar', 'antibiotika-vaccin-resistens', 'celler-vavnader-7',
        'blod-immunforsvar-7', 'hormoner-signalsystem', 'genetik-dna-7',
        'arftlighet-korsningsschema', 'narningsamnen-kretslopp', 'cellmembran-transport',
        'cirkulation-gasutbyte-8', 'immunforsvar-sjukdomar', 'hormoner-reproduktion',
        'replikation-proteinsyntes', 'nedarvning-genetiska-sjukdomar', 'genteknik-etik',
        'nervsystem-sinnen-9', 'matsmaltning-amnesomsattning-9', 'njurar-vatskebalans-9',
        'skelett-muskler-rorelse-9', 'cancer-celldelning-9', 'halsa-folkhalsa-9',
        'bioteknik-bioetik-9',
      ],
    },
    {
      id: 'systematiska-undersokningar',
      title: 'Systematiska undersökningar och granskning av information',
      description: 'Naturvetenskapligt arbetssätt, undersökningar, mätningar och källkritik.',
      areas: ['vetenskapligt-arbetssatt-biologi', 'biologins-metoder-8'],
    },
  ],

  kemi: [
    {
      id: 'materiens-uppbyggnad',
      title: 'Materiens uppbyggnad och material',
      description: 'Materia, fast, flytande och gas, blandningar, atomer, bindningar och material vi använder.',
      areas: [
        'vad-ar-materia', 'fast-flytande-gasform', 'vattnets-egenskaper-kretslopp',
        'blandningar-losningar', 'separationsmetoder', 'material-omkring-oss',
        'metaller-plaster', 'luft-vatten-miljo', 'materiens-uppbyggnad-atomer',
        'grundamnen-foreningar-5', 'symboler-formler', 'luftens-sammansattning',
        'vattnets-egenskaper-kretslopp-5', 'losningar-blandningar-5', 'separationsmetoder-5',
        'material-egenskaper', 'atomens-uppbyggnad-6', 'kemiska-bindningar-6',
        'atomstruktur-7', 'bindningar-egenskaper-7', 'atom-periodiska-8',
        'bindningar-egenskaper-8', 'polymerer-material-7', 'polymerer-material-8',
        'material-hallbarhet-9',
      ],
    },
    {
      id: 'kemiska-reaktioner',
      title: 'Kemiska reaktioner och kemi i samhället',
      description: 'Reaktioner, syror och baser, förbränning, organiska föreningar, mol, energi och kemi i vardagen.',
      areas: [
        'kemiska-forandringar-vardagen', 'kemiska-reaktioner-5', 'syror-baser-vardagen',
        'forbranning-fotosyntes', 'reaktioner-balansering-6', 'syror-baser-ph-fordjupning',
        'salter-neutralisation', 'metaller-reaktivitet', 'oxidation-reduktion-rost',
        'forbranning-branslen-6', 'kolets-kretslopp-klimat', 'vattnets-kemi-6',
        'organiska-foreningar', 'loslighet-koncentration', 'kemi-hallbarhet-6',
        'mol-molmassa', 'koncentration-mol', 'stokiometri-7', 'syror-baser-ph-7',
        'redox-elektrokemi-7', 'reaktionshastighet-7', 'reaktionsenergi-7', 'kolvaten-7',
        'alkoholer-syror-estrar', 'miljokemi-7', 'reaktioner-energi-8', 'mol-stokiometri-8',
        'losningar-koncentration-8', 'syror-baser-ph-8', 'salter-fallning-8', 'redox-8',
        'elektrokemi-8', 'reaktionshastighet-katalys-8', 'jamvikt-8', 'organisk-kemi-8',
        'kemi-samhalle-industri-8', 'organisk-kemi-9', 'biokemi-naringsamnen-9',
        'berakningar-titrering-9', 'gaser-gaslagen-9', 'termokemi-9', 'syra-bas-jamvikt-9',
        'elektrokemi-korrosion-9', 'lakemedelskemi-9', 'kemikalier-vardagen-9', 'gron-kemi-9',
      ],
    },
    {
      id: 'systematiska-undersokningar',
      title: 'Systematiska undersökningar och granskning av information',
      description: 'Säkerhet i laboratoriet, analysmetoder och att granska kemisk information.',
      areas: [
        'sakerhet-kemilaboratoriet', 'kemikalier-miljo-sakerhet', 'kemiska-analysmetoder',
        'analytisk-kemi-7', 'analytisk-kemi-8', 'analysmetoder-9',
      ],
    },
  ],

  fysik: [
    {
      id: 'krafter-och-rorelse',
      title: 'Krafter och rörelse',
      description: 'Krafter, tyngd, friktion, hastighet, acceleration, Newtons lagar och gravitation.',
      areas: [
        'krafter-rorelser', 'tyngdkraft-friktion', 'massa-tyngd', 'rorelse-hastighet-6',
        'acceleration-kraft-6', 'newtons-lagar', 'rorelse-acceleration-7', 'kraft-rorelse-8',
        'rorelse-grafer-8', 'rorelse-krafter-2d-9', 'cirkelrorelse-gravitation-9',
        'gravitation-rymdfysik', 'tyngdkraft-gravitation', 'krafter-rorelse-friktion',
      ],
    },
    {
      id: 'energi',
      title: 'Energi',
      description: 'Energiformer, energiomvandling, arbete, effekt, energikällor och hållbar energianvändning.',
      areas: [
        'olika-energiformer', 'energiomvandlingar-5', 'energikallor-anvandning',
        'arbete-effekt-6', 'energi-system-verkningsgrad', 'energi-vardagen-4', 'arbete-effekt-7',
        'energiprinciper-7', 'energikallor-system-7', 'arbete-energi-effekt-8',
        'energikallor-elproduktion-8', 'energi-system-9', 'energisystem-9',
        'radioaktivitet-8', 'karnfysik-9',
      ],
    },
    {
      id: 'el-magnetism-ljus-ljud',
      title: 'El, magnetism, ljus och ljud',
      description: 'Elektriska kretsar, spänning och resistans, magnetism, vågor, ljus, ljud och optik.',
      areas: [
        'elektricitet-kretsar', 'magnetism-4', 'elektriska-kretsar-5',
        'strom-spanning-resistans', 'magnetism-elektromagneter', 'ljus-skuggor', 'ljus-reflektion',
        'ljud-vibrationer', 'el-i-hemmet-6', 'ljusets-brytning-6', 'farg-ljus-6',
        'ljud-buller-6', 'magnetism-kompass-6', 'vagor-signaler', 'ohms-lag',
        'serie-parallell-7', 'magnetism-induktion', 'vagor-ljud-7',
        'ljus-reflektion-brytning', 'optik-avbildning', 'ljud-vagrorelse-8',
        'ljus-speglar-linser-8', 'kretsar-ohms-lag-8', 'magnetism-elektromagnetism-8',
        'vagor-ljus-ljud-9', 'optik-instrument-9', 'ellara-vaxelstrom-9', 'induktion-9',
      ],
    },
    {
      id: 'varme-tryck-rymden',
      title: 'Värme, tryck och rymden',
      description: 'Temperatur, värme, fasomvandling, tryck, väder, solsystemet, stjärnor och klimat.',
      areas: [
        'varme-temperatur', 'varme-temperatur-6', 'tryck-vatskor-gaser',
        'varme-termodynamik', 'tryck-arkimedes', 'varme-fasomvandling-8',
        'tryck-vatskor-gaser-8', 'termodynamik-9', 'solen-jorden-manen', 'solsystemet',
        'rymden-stjarnor-6', 'vader-vattnets-kretslopp', 'stralningsbalans-klimat-8',
        'fysik-teknik-samhalle-9',
      ],
    },
    {
      id: 'systematiska-undersokningar',
      title: 'Systematiska undersökningar och granskning av information',
      description: 'Fysikens arbetssätt, mätningar, mätosäkerhet och granskning av information.',
      areas: [
        'fysikens-arbetssatt-6', 'fysikens-arbetssatt-7', 'matningar-matosakerhet-8',
        'fysikens-arbetssatt-8', 'fysikens-metoder-9',
      ],
    },
  ],

  samhallskunskap: [
    {
      id: 'individer-gemenskaper',
      title: 'Individer och gemenskaper',
      description: 'Sociala roller, grupper, identitet och skyddsnät i samhället.',
      areas: ['sociala-roller-skyddsnat'],
    },
    {
      id: 'samhallsresurser-fordelning',
      title: 'Samhällsresurser och fördelning',
      description: 'Privatekonomi, skatter, välfärd och hur samhällets resurser fördelas.',
      areas: ['privatekonomi-skatter', 'valfard-ekonomi'],
    },
    {
      id: 'beslutsfattande-politik',
      title: 'Beslutsfattande och politiska idéer',
      description: 'Demokrati, riksdag och regering, diktatur och politiska ideologier.',
      areas: ['demokrati-paverkan', 'riksdag-regering', 'demokrati-diktatur', 'politik-ideologier'],
    },
    {
      id: 'rattigheter-rattsskipning',
      title: 'Rättigheter och rättsskipning',
      description: 'Lagar, rättigheter och hur rättssystemet fungerar.',
      areas: ['rättigheter-lagar', 'rattssystem-rattigheter'],
    },
    {
      id: 'information-kommunikation',
      title: 'Information och kommunikation',
      description: 'Medier, källkritik och mediernas roll i demokratin.',
      areas: ['medier-kallkritik', 'medier-demokrati'],
    },
    {
      id: 'granskning-samhallsfragor',
      title: 'Granskning av samhällsfrågor',
      description: 'Globalisering, ojämlikhet och att granska samhällsfrågor med belägg.',
      areas: ['globalisering-ojamlikhet'],
    },
  ],

  religionskunskap: [
    {
      id: 'religioner-livsaskadningar',
      title: 'Religioner och andra livsåskådningar',
      description: 'Religioner, ritualer, heliga skrifter, högtider, konst och tolkning av skrifter.',
      areas: [
        'religioner-ritualer', 'heliga-skrifter', 'hogtider-firande', 'religion-konst-musik',
        'religioner-livsaskadningar', 'skrifter-tolkning-auktoritet',
      ],
    },
    {
      id: 'religion-och-samhalle',
      title: 'Religion och samhälle',
      description: 'Religionens plats i samhället, i politiken och i konflikter.',
      areas: ['religion-samhalle', 'religion-samhalle-7-9', 'religion-politik-konflikt'],
    },
    {
      id: 'etik-och-livsfragor',
      title: 'Etik och livsfrågor',
      description: 'Etiska modeller, livsåskådningar, identitet och svåra livsfrågor.',
      areas: ['etik-livsfragor', 'etik-modeller', 'livsaskadningar-identitet'],
    },
  ],

  historia: [
    {
      id: 'forntid-medeltid',
      title: 'Forntid och medeltid',
      description: 'Jordbrukets början, vikingatid, medeltid och möten mellan kulturer.',
      areas: ['forntiden-jordbruket', 'vikingatid-medeltid'],
    },
    {
      id: 'makt-och-samhalle',
      title: 'Makt och samhällsförändring',
      description: 'Maktförhållanden 1500–1900, folkökning, emigration, civilisationer och revolutioner.',
      areas: ['makt-1500-1800', 'folkokning-emigration', 'civilisationer-industrialisering', 'upplysning-revolutioner'],
    },
    {
      id: 'modern-tid',
      title: 'Modern tid',
      description: '1900-talet, världskrig, demokratisering, välfärd och globalisering.',
      areas: ['1900-talet-demokrati-valfard', 'imperialism-varldskrig', 'demokratisering-globalisering', 'kalla-kriget-avkolonisering'],
    },
    {
      id: 'historiebruk-kallkritik',
      title: 'Historiebruk och källkritik',
      description: 'Att använda historiska källor, granska dem och förstå hur historia används.',
      areas: ['kallor-historiskt-bruk', 'historiebruk-kallkritik'],
    },
  ],

  geografi: [
    {
      id: 'geografiska-forhallanden',
      title: 'Geografiska förhållanden, mönster och processer',
      description: 'Jordens processer, vatten, världsdelar, befolkning, klimat och globala flöden.',
      areas: [
        'jordens-processer', 'vatten-kretslopp', 'varldsdelar-regioner', 'befolkning-boende',
        'jordens-processer-7-9', 'klimat-resurser', 'befolkning-urbanisering',
        'globala-floden-handel',
      ],
    },
    {
      id: 'hallbar-utveckling',
      title: 'Hållbar utveckling',
      description: 'Resurser, risker, naturkatastrofer och hur människan påverkar jorden.',
      areas: ['hallbar-utveckling-geo', 'naturkatastrofer-risk'],
    },
    {
      id: 'geografins-metoder',
      title: 'Geografins metoder och verktyg',
      description: 'Kartor, fältstudier och geografiska informationssystem.',
      areas: ['kartor-faltstudier', 'gis-geografiska-metoder'],
    },
  ],
};

// Moderna språk har tio områden som blir fyra kapitel med tydlig progression.
const LANGUAGE_CHAPTERS = [
  {
    id: 'sprakstruktur',
    title: 'Språkstruktur',
    description: 'Grammatik och uttal – hur språket är uppbyggt och låter.',
    areas: ['grammatik', 'uttal'],
  },
  {
    id: 'ord-och-fraser',
    title: 'Ord och fraser',
    description: 'Ordförråd och dialoger för att förstå och använda språket i vardagen.',
    areas: ['ordforrad', 'dialoger'],
  },
  {
    id: 'kommunikation',
    title: 'Kommunikation',
    description: 'Läsa, lyssna, skriva och tala – att använda språket i olika situationer.',
    areas: ['lasforstaelse', 'horforstaelse', 'skrivformaga', 'muntlig-kommunikation'],
  },
  {
    id: 'kultur-och-repetition',
    title: 'Kultur och repetition',
    description: 'Kultur, samhälle och repetition av nivåns viktigaste kunskaper.',
    areas: ['kultur', 'repetition'],
  },
];

for (const language of ['spanska', 'franska', 'tyska', 'italienska']) {
  SUBJECT_CHAPTERS[language] = LANGUAGE_CHAPTERS;
}

/** Kapiteldefinitionerna för ett ämne. */
export function chapterDefs(subjectId) {
  return SUBJECT_CHAPTERS[subjectId] ?? [];
}

/** Kapitlet som ett område hör till, eller null. */
export function chapterForArea(subjectId, areaSlug) {
  const def = chapterDefs(subjectId).find((chapter) => chapter.areas.includes(areaSlug));
  return def ? { id: def.id, title: def.title, description: def.description } : null;
}

/** Stabil nyckel för ett kapitel i en årskurs. */
export function chapterKey(grade, subjectId, chapterId) {
  return `grund:g${grade}:${subjectId}:kap:${chapterId}`;
}

/** Tolkar en kapitelnyckel, eller null om den inte är giltig. */
export function parseChapterKey(key) {
  const match = /^grund:g([1-9]):([a-z-]+):kap:([a-z-]+)$/.exec(String(key ?? ''));
  if (!match) return null;
  const [, grade, subjectId, chapterId] = match;
  const def = chapterDefs(subjectId).find((chapter) => chapter.id === chapterId);
  if (!def) return null;
  return { grade: Number(grade), subjectId, chapterId, def };
}

/**
 * Grupperar en årskurs områden i kapitel, i läroplanens ordning.
 * Områden som saknas i årskursen tas bort, och tomma kapitel visas inte.
 */
export function chaptersFor(grade, subjectId, areas) {
  const bySlug = new Map(areas.map((area) => [area.slug, area]));
  return chapterDefs(subjectId)
    .map((def, index) => ({
      id: def.id,
      title: def.title,
      description: def.description,
      order: index + 1,
      key: chapterKey(grade, subjectId, def.id),
      areas: def.areas.map((slug) => bySlug.get(slug)).filter(Boolean),
    }))
    .filter((chapter) => chapter.areas.length);
}

/** Alla kapitelnycklar som finns, för validering och uppslag. */
export function allChapterKeys() {
  const keys = [];
  for (let grade = 1; grade <= 9; grade++) {
    for (const subjectId of Object.keys(SUBJECT_CHAPTERS)) {
      for (const def of SUBJECT_CHAPTERS[subjectId]) {
        keys.push(chapterKey(grade, subjectId, def.id));
      }
    }
  }
  return keys;
}
