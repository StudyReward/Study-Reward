// Lgr22-ämnen som har gemensamt centralt innehåll för en årskursband.
// Områdena nedan är hämtade från det uppladdade Lgr22-dokumentet och
// återanvänds för varje årskurs i bandet så att eleven får rätt nivå.

const a = (slug, title, summary, concepts) => ({ slug, title, summary, concepts });
const subject = (id, name, icon, band, areas) => ({ id, name, icon, band, areas });

export const bandSubjects = [
  subject('samhallskunskap', 'Samhällskunskap', '🏛️', [4, 6], [
    a('demokrati-paverkan', 'Demokrati och påverkan', 'Vi undersöker vad demokrati är, hur beslut fattas och hur elever kan påverka genom elevråd, val och opinion.', ['demokrati', 'elevråd', 'opinion']),
    a('privatekonomi-skatter', 'Privatekonomi och skatter', 'Vi lär oss hur arbete, inkomst, konsumtion och skatter hänger ihop i vardagen.', ['inkomst', 'konsumtion', 'skatt']),
    a('sociala-roller-skyddsnat', 'Sociala roller och skyddsnät', 'Vi samtalar om roller, normer och vilket stöd barn och unga kan få i skolan och samhället.', ['roll', 'norm', 'skyddsnät']),
    a('rättigheter-lagar', 'Rättigheter och lagar', 'Vi undersöker varför samhället behöver lagar och vad barnets rättigheter och mänskliga rättigheter betyder.', ['lag', 'rättighet', 'barnkonventionen']),
    a('medier-kallkritik', 'Medier och källkritik', 'Vi granskar hur medier förmedlar information och hur vi kan värdera avsändare, budskap och källor.', ['medium', 'avsändare', 'källkritik']),
    a('riksdag-regering', 'Riksdag och regering', 'Vi lär oss vilka uppgifter riksdagen och regeringen har och hur politiska val och partier fungerar.', ['riksdag', 'regering', 'politiskt parti']),
  ]),
  subject('samhallskunskap', 'Samhällskunskap', '🏛️', [7, 9], [
    a('demokrati-diktatur', 'Demokrati och diktatur', 'Vi jämför demokratiska och odemokratiska styrelseskick och undersöker hur makt kan begränsas.', ['demokrati', 'diktatur', 'maktfördelning']),
    a('valfard-ekonomi', 'Välfärd och samhällsekonomi', 'Vi analyserar hur hushåll, företag, banker och offentlig sektor påverkar varandra och hur välfärd finansieras.', ['välfärd', 'samhällsekonomi', 'skattefinansiering']),
    a('politik-ideologier', 'Politiska idéer och partier', 'Vi undersöker politiska ideologier, skiljelinjer och hur partier i Sverige formar sina förslag.', ['ideologi', 'skiljelinje', 'partisystem']),
    a('rattssystem-rattigheter', 'Rättssystem och mänskliga rättigheter', 'Vi lär oss hur det svenska rättssystemet fungerar och diskuterar rättigheter, skyldigheter och rättssäkerhet.', ['rättssäkerhet', 'domstol', 'mänsklig rättighet']),
    a('medier-demokrati', 'Medier och demokrati', 'Vi granskar mediers roll, nyhetsvärdering och hur framställningar kan påverka människors bild av samhället.', ['nyhetsvärdering', 'granskning', 'mediepåverkan']),
    a('globalisering-ojamlikhet', 'Globalisering och ojämlikhet', 'Vi analyserar globala beroenden, migration, ekonomisk ojämlikhet och olika förutsättningar mellan länder.', ['globalisering', 'migration', 'ojämlikhet']),
  ]),
  subject('religionskunskap', 'Religionskunskap', '🕊️', [4, 6], [
    a('religioner-ritualer', 'Religioner och ritualer', 'Vi lär oss om ritualer, levnadsregler och heliga platser i kristendom, islam och judendom samt om hinduism och buddhism.', ['ritual', 'helig plats', 'levnadsregel']),
    a('heliga-skrifter', 'Heliga skrifter och berättelser', 'Vi jämför heliga texter och berättelser i världsreligionerna och undersöker hur de läses och förs vidare.', ['helig skrift', 'tradition', 'liknelse']),
    a('hogtider-firande', 'Högtider och firande', 'Vi undersöker varför religioner firar högtider och hur helger, fastor och fester ser ut i olika traditioner.', ['högtid', 'fasta', 'helg']),
    a('religion-samhalle', 'Religion och samhälle', 'Vi undersöker hur religion framställs i medier och vilken betydelse kristendomen har haft för svensk kultur och samhälle.', ['representation', 'kulturarv', 'religionsmångfald']),
    a('religion-konst-musik', 'Religion i konst, musik och byggnader', 'Vi undersöker hur religion uttrycks i byggnader, bilder, musik och kläder och vad uttrycken betyder.', ['arkitektur', 'symbol', 'kulturarv']),
    a('etik-livsfragor', 'Etik och livsfrågor', 'Vi samtalar om ansvar, utanförskap, jämställdhet och andra moraliska frågor utifrån egna tankar och religiösa tolkningar.', ['etik', 'ansvar', 'livsfråga']),
  ]),
  subject('religionskunskap', 'Religionskunskap', '🕊️', [7, 9], [
    a('religioner-livsaskadningar', 'Religioner och livsåskådningar', 'Vi fördjupar oss i centrala tankegångar, symbolik och skillnader inom världsreligionerna samt i sekulära livsåskådningar.', ['symbolik', 'tolkning', 'sekularisering']),
    a('skrifter-tolkning-auktoritet', 'Skrifter, tolkning och auktoritet', 'Vi analyserar hur heliga texter tolkas, vilka som har tolkningsföreträde och hur tolkningar påverkar människors liv.', ['tolkning', 'auktoritet', 'fundamentalism']),
    a('religion-samhalle-7-9', 'Religion, samhälle och sekularisering', 'Vi analyserar religionens roll i Sverige och världen, religionsfrihet och mötet mellan religiösa och sekulära synsätt.', ['religionsfrihet', 'sekularisering', 'samförstånd']),
    a('religion-politik-konflikt', 'Religion, politik och konflikt', 'Vi undersöker hur religion samspelar med politik, lagstiftning och konflikter och vad religionsfrihet innebär i praktiken.', ['religionsfrihet', 'sekularism', 'religiös konflikt']),
    a('etik-modeller', 'Etiska modeller och livsfrågor', 'Vi använder konsekvensetik och pliktetik för att analysera frågor om frihet, rättvisa, solidaritet och identitet.', ['konsekvensetik', 'pliktetik', 'rättvisa']),
    a('livsaskadningar-identitet', 'Livsåskådningar och identitet', 'Vi jämför religiösa och sekulära livsåskådningar och undersöker hur de formar identitet, etik och synen på mening.', ['livsåskådning', 'humanism', 'existentialism']),
  ]),
  subject('historia', 'Historia', '🏺', [4, 6], [
    a('forntiden-jordbruket', 'Forntiden och jordbrukets början', 'Vi undersöker stenålderns jägare och samlare, jordbrukets genombrott och brons- och järnålderns samhällen i Norden.', ['forntid', 'jordbruksrevolution', 'hällristning']),
    a('vikingatid-medeltid', 'Vikingatid och medeltid', 'Vi undersöker kulturmöten, handel och statsbildning i Norden från cirka 800 till 1500.', ['vikingatid', 'medeltid', 'statsbildning']),
    a('makt-1500-1800', 'Makt och levnadsvillkor 1500–1800', 'Vi följer kampen om makten i Norden, reformationen och det svenska Östersjöväldet.', ['reformation', 'kungamakt', 'ståndssamhälle']),
    a('folkokning-emigration', 'Folkökning och emigration', 'Vi undersöker jordbrukets omvandling, industrialiseringen och varför många lämnade Sverige under 1800-talet.', ['folkökning', 'industrialisering', 'emigration']),
    a('kallor-historiskt-bruk', 'Källor och historiebruk', 'Vi lär oss skilja på olika slags historiska källor och undersöker hur historia används i filmer, minnesmärken och läroböcker.', ['historisk källa', 'historiebruk', 'källkritik']),
    a('1900-talet-demokrati-valfard', '1900-talets Sverige: demokrati och välfärd', 'Vi följer hur Sverige förändrades under 1900-talet genom rösträtt, folkhem, världskrig och migration.', ['rösträtt', 'folkhem', 'välfärdssamhälle']),
  ]),
  subject('historia', 'Historia', '🏺', [7, 9], [
    a('civilisationer-industrialisering', 'Civilisationer och industrialisering', 'Vi studerar högkulturer, antiken, kolonisation och industrialiseringens konsekvenser för människor och miljö.', ['högkultur', 'kolonisation', 'industrialisering']),
    a('upplysning-revolutioner', 'Upplysning och revolutioner', 'Vi analyserar upplysningens idéer och hur de bidrog till revolutionerna i Amerika och Frankrike samt till synen på mänskliga rättigheter.', ['upplysning', 'samhällskontrakt', 'revolution']),
    a('imperialism-varldskrig', 'Imperialism och världskrig', 'Vi analyserar nationalism, imperialism, demokrati och diktatur samt de båda världskrigen och Förintelsen.', ['imperialism', 'nationalism', 'folkmord']),
    a('demokratisering-globalisering', 'Demokratisering och globalisering', 'Vi undersöker demokratins framväxt, välfärdssamhället, kalla kriget och globaliseringens utmaningar.', ['demokratisering', 'välfärdsstat', 'kalla kriget']),
    a('kalla-kriget-avkolonisering', 'Kalla kriget och avkolonisering', 'Vi undersöker konfrontationen mellan USA och Sovjetunionen och hur kolonier i Afrika och Asien blev självständiga stater.', ['avkolonisering', 'ställföreträdarkrig', 'alliansfrihet']),
    a('historiebruk-kallkritik', 'Historiebruk och källkritik i praktiken', 'Vi granskar hur historia används i politik, reklam, museer och sociala medier och tränar källkritik på konkreta exempel.', ['historiebruk', 'källkritik', 'anakronism']),
  ]),
  subject('geografi', 'Geografi', '🌍', [4, 6], [
    a('jordens-processer', 'Jordens processer och landskap', 'Vi undersöker hur endogena och exogena processer formar landskap och hur naturresurser fördelas över jorden.', ['endogen process', 'exogen process', 'naturresurs']),
    a('vatten-kretslopp', 'Vatten och kretslopp', 'Vi följer vattnets väg genom avdunstning, nederbörd och grundvatten och undersöker varför tillgången på rent vatten varierar.', ['vattenkretslopp', 'grundvatten', 'avrinningsområde']),
    a('varldsdelar-regioner', 'Världsdelar och regioner', 'Vi lär oss jordens världsdelar och hav och undersöker vad som kännetecknar olika regioner.', ['världsdel', 'region', 'klimatzon']),
    a('befolkning-boende', 'Befolkning och boende', 'Vi undersöker var människor bor, varför befolkningen fördelas ojämnt och hur städer och landsbygd förändras.', ['befolkningstäthet', 'urbanisering', 'infrastruktur']),
    a('hallbar-utveckling-geo', 'Hållbar utveckling', 'Vi diskuterar hur val på individ- och samhällsnivå påverkar miljön och människors levnadsvillkor.', ['hållbarhet', 'miljöpåverkan', 'levnadsvillkor']),
    a('kartor-faltstudier', 'Kartor och fältstudier', 'Vi lär oss läsa kartor med gradnät, symboler och skala och undersöker landskap i fält.', ['karta', 'skala', 'fältstudie']),
  ]),
  subject('geografi', 'Geografi', '🌍', [7, 9], [
    a('jordens-processer-7-9', 'Jordens processer och sårbara platser', 'Vi analyserar naturprocesser, sårbara platser, befolkningsmönster och globala produktionsflöden.', ['sårbarhet', 'befolkningsmönster', 'produktionsflöde']),
    a('naturkatastrofer-risk', 'Naturkatastrofer och risk', 'Vi undersöker varför jordbävningar, vulkanutbrott, översvämningar och torka drabbar olika hårt och hur samhällen kan minska riskerna.', ['naturkatastrof', 'risk', 'resiliens']),
    a('klimat-resurser', 'Klimat och naturresurser', 'Vi undersöker klimatfaktorer, klimatförändringar och intressekonflikter kring förnybara och icke-förnybara resurser.', ['klimat', 'naturresurs', 'intressekonflikt']),
    a('befolkning-urbanisering', 'Befolkning, migration och urbanisering', 'Vi analyserar befolkningsförändringar, migration och urbanisering och vad de betyder för länder och städer.', ['befolkningspyramid', 'migration', 'försörjningskvot']),
    a('globala-floden-handel', 'Globala flöden och handel', 'Vi analyserar hur varor, pengar, information och människor rör sig mellan länder och vad det betyder för platser och människor.', ['globalt flöde', 'värdekedja', 'containerisering']),
    a('gis-geografiska-metoder', 'GIS och geografiska metoder', 'Vi använder kartor, GIS och fältstudier för att beskriva och analysera platser och regioner.', ['GIS', 'kartprojektion', 'platsanalys']),
  ]),
];

export function bandSubjectsFor(grade) {
  return bandSubjects.filter((s) => grade >= s.band[0] && grade <= s.band[1]);
}

export function getBandSubject(grade, subjectId) {
  return bandSubjectsFor(grade).find((s) => s.id === subjectId) ?? null;
}
