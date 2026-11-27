// Områdesegna texter för kemi. Varje område öppnar i en egen observation och
// har en egen kärnidé och en egen missuppfattning.

export const kemiAreas = {
  'g4:Materia och material': {
    open:
      'Du jämför en glasmugg och en pappersmugg med varmt vatten i. Varför blir den ena het att hålla i och den andra inte?',
    idea:
      'Material väljs efter egenskaper som ledningsförmåga, hållfasthet och hur de reagerar med värme och vatten. Råvaror som metall och plast förädlas till produkter och kan sedan återvinnas.',
    pitfall: {
      myth: 'Att ett material är bättre ju starkare det är.',
      correction:
        'Egenskaper passar olika användningar. Glas är hållfast men sprött, medan plast tål stötar men smälter lättare.',
    },
  },
  'g4:Vatten och luft': {
    open:
      'Ett glas vatten står framme och vattennivån sjunker. Vart tar vattnet vägen, och varför syns det inte?',
    idea:
      'Vatten och luft är ämnen som kan byta form och blandas, och vattenånga är vatten i gasform som är osynlig. Vattnet rör sig i ett kretslopp genom avdunstning, moln och regn, luftens sammansättning avgör vad som kan brinna, och fossila och förnybara bränslen påverkar klimatet när de förbränns.',
    pitfall: {
      myth: 'Att vatten som försvinner har förstörts.',
      correction:
        'Vattnet har avdunstat och finns kvar som ånga i luften. Om ångan kyls ner blir den vatten igen.',
    },
  },
  'g4:Säkerhet i kemisalen': {
    open:
      'Du ska värma en vätska över en låga i kemisalen. Vilka tre saker kontrollerar du innan du tänder?',
    idea:
      'Säkerhet i kemisalen bygger på att känna till riskerna innan arbetet börjar och att använda skydd och rutiner. Samma sak gäller vanliga kemikalier i hemmet: de är märkta med farosymboler och ska hanteras efter sin märkning.',
    pitfall: {
      myth: 'Att skyddsglasögon bara behövs vid farliga experiment.',
      correction:
        'Olyckor sker ofta med vardagliga ämnen. Skyddsglasögon ska användas vid allt laborativt arbete, inte bara vid starka kemikalier.',
    },
  },
  'g5:Materiens egenskaper': {
    open:
      'Du häller salt i vatten och det försvinner, men sand blir kvar. Vad skiljer ämnena åt, och hur kan du få tillbaka saltet?',
    idea:
      'Ämnens egenskaper avgör hur de beter sig i blandningar, och löslighet och smältpunkt är exempel på sådana egenskaper. Matens innehåll av näringsämnen avgör också vad kroppen kan använda.',
    pitfall: {
      myth: 'Att ett ämne som löses upp har försvunnit.',
      correction:
        'Ämnet finns kvar som partiklar i lösningen. Du kan visa det genom att låta vattnet avdunsta så att saltet blir kvar.',
    },
  },
  'g5:Blandningar och lösningar': {
    open:
      'Du rör socker i varmt och kallt vatten och märker att det löser sig snabbare i det varma. Varför går det fortare?',
    idea:
      'I en lösning är partiklarna jämnt fördelade, och temperatur och rörelse påverkar hur snabbt ett ämne löses upp.',
    pitfall: {
      myth: 'Att en lösning alltid är en kemisk reaktion.',
      correction:
        'Att lösa upp är oftast en blandning, inte en reaktion. Sockret kan återvinnas genom avdunstning, vilket inte gäller efter en reaktion.',
    },
  },
  'g6:Atomer och grundämnen': {
    open:
      'Vatten består av väte och syre, men varken väte eller syre liknar vatten. Hur kan ett ämne få helt andra egenskaper än sina beståndsdelar?',
    idea:
      'Atomer är grundämnenas byggstenar, och när atomer binds samman till molekyler uppstår nya egenskaper. Upptäckter inom kemin har flera gånger förändrat människans syn på naturen.',
    pitfall: {
      myth: 'Att en molekyl är en blandning av grundämnen.',
      correction:
        'I en molekyl sitter atomerna bundna i ett bestämt mönster. Det är en ny enhet, inte en blandning som kan sorteras isär.',
    },
  },
  'g6:Kemiska reaktioner': {
    open:
      'En rostig spik väger lite mer än den blanka. Hur kan massa tillkomma i en reaktion, och vad säger det om atomerna?',
    idea:
      'I en kemisk reaktion byter atomerna partner men bevaras, och massan ökar bara om ett ämne från omgivningen har tagits upp.',
    pitfall: {
      myth: 'Att massa kan försvinna när något brinner upp.',
      correction:
        'Atomerna finns kvar i rök och gaser. Väger du allt som bildas blir massan densamma som före reaktionen.',
    },
  },
  'g6:Syror och baser': {
    open:
      'Du testar citronsaft och tvål med en indikator och får olika färger. Vad betyder färgerna, och vad händer om du blandar dem?',
    idea:
      'Syror och baser beskrivs med pH, och när de blandas neutraliseras de genom att reagera med varandra. Om ett ämne är surt eller basiskt avgörs av pH-värdet.',
    pitfall: {
      myth: 'Att stark syra alltid är farligare än svag syra, oavsett mängd.',
      correction:
        'Farligheten beror på både styrka och mängd. En stark syra i liten mängd kan vara mindre skadlig än en stor mängd svag syra.',
    },
  },
  'g6:Kemins arbetsmetoder': {
    open:
      'Du vill veta om varmt vatten löser socker snabbare. Hur bygger du en rättvis jämförelse?',
    idea:
      'En laboration prövar en fråga genom att ändra en faktor i taget och hålla allt annat lika. Resultatet dokumenteras med tabeller och bilder, dokumentation med ord och tabeller krävs för att andra ska kunna följa arbetet, och kritisk granskning av information hör till arbetet.',
    pitfall: {
      myth: 'Att det räcker att göra försöket en gång om resultatet är tydligt.',
      correction:
        'Ett enskilt försök kan påverkas av slump och mätfel. Upprepade försök gör slutsatsen säkrare.',
    },
  },
  'g7:Atoms uppbyggnad': {
    open:
      'Ett grundämne har atomnummer 11. Vad säger numret om atomens byggnad, och varför är atomen neutral?',
    idea:
      'Atomen består av protoner och neutroner i kärnan och elektroner utanför, och atomnumret anger antalet protoner. Kärnpartiklar som protoner och neutroner sitter samlade i kärnan, och materiens oförstörbarhet syns i att atomerna bevaras i varje reaktion.',
    pitfall: {
      myth: 'Att atomnumret anger hur många neutroner atomen har.',
      correction:
        'Atomnumret är antalet protoner. Antalet neutroner kan variera mellan isotoper av samma grundämne.',
    },
  },
  'g7:Periodiska systemet': {
    open:
      'Natrium och kalium står i samma grupp och reagerar båda häftigt med vatten. Vad är det som gör att de liknar varandra?',
    idea:
      'Periodiska systemet ordnar grundämnena efter atomnummer, och ämnen i samma grupp har liknande kemiska egenskaper. Kemiska förklaringsmodeller har vuxit fram historiskt, och deras föränderlighet syns i hur systemet byggts om när nya grundämnen hittats.',
    pitfall: {
      myth: 'Att grundämnen som står nära varandra i systemet alltid liknar varandra.',
      correction:
        'Likheten följer grupperna, inte avståndet i tabellen. Ämnen i samma period kan ha mycket olika egenskaper.',
    },
  },
  'g7:Kemiska reaktioner och energi': {
    open:
      'En kemisk handvärmare blir varm när du knäcker en metallbricka. Var kommer värmen ifrån, och varför stannar den av?',
    idea:
      'Kemiska reaktioner tar upp eller avger energi, och en exoterm reaktion frigör energi när bindningar ändras.',
    pitfall: {
      myth: 'Att värme skapas ur ingenting i en exoterm reaktion.',
      correction:
        'Energin kommer från kemisk energi som lagrats i bindningarna. När bindningarna ändras frigörs en del av den som värme.',
    },
  },
  'g8:Kemiska bindningar': {
    open:
      'Salt löses i vatten och leder ström, medan socker löses utan att leda. Vad skiljer sig i hur ämnena är uppbyggda?',
    idea:
      'Jonbindningar håller samman laddade joner medan kovalenta bindningar delar elektroner, och bindningstypen avgör ämnets egenskaper. Jonföreningar som salt bildar ett fast kristallgitter som först leds när det löses i vatten.',
    pitfall: {
      myth: 'Att alla ämnen som löses i vatten leder elektricitet.',
      correction:
        'Strömledning kräver fria laddningar. Socker löses som neutrala molekyler och leder därför inte ström.',
    },
  },
  'g8:Reaktioner och energiflöden': {
    open:
      'Du balanserar en reaktionsformel och får fler syreatomer på ena sidan. Vad måste du göra, och varför får du inte ändra index?',
    idea:
      'Balansering bygger på att atomslagen bevaras, och koefficienter framför formlerna ändras medan index i formlerna är fasta.',
    pitfall: {
      myth: 'Att man får ändra H₂O till H₂O₂ för att få formeln att stämma.',
      correction:
        'Då byter du ämne. Du får bara sätta koefficienter framför formlerna, som 2 H₂ + O₂ → 2 H₂O.',
    },
  },
  'g8:Lösningar och koncentration': {
    open:
      'Ett recept kräver 0,5 mol socker per liter vatten men du har bara 250 ml. Hur mycket socker behöver du?',
    idea:
      'Koncentration anger mängd ämne per volym, och en ändrad volym ändrar mängden men inte koncentrationen om förhållandet hålls.',
    pitfall: {
      myth: 'Att koncentrationen ökar när man häller ut en del av lösningen.',
      correction:
        'Koncentrationen är densamma i hela lösningen. Häller du ut hälften försvinner hälften av ämnet och hälften av volymen.',
    },
  },
  'g8:Laborativt arbete och säkerhet': {
    open:
      'Du ska blanda två vätskor som kan stänka. Vilka risker identifierar du, och vilka skyddsåtgärder vidtar du?',
    idea:
      'Riskbedömning innebär att identifiera faror, bedöma konsekvenser och välja åtgärder innan arbetet börjar.',
    pitfall: {
      myth: 'Att riskbedömning är pappersarbete som inte påverkar själva laborationen.',
      correction:
        'Riskbedömningen styr hur du arbetar: mängder, skydd, ventilation och beredskap. Utan den är laborationen inte planerad.',
    },
  },
  'g9:Organisk kemi': {
    open:
      'Metan, etanol och ättiksyra innehåller alla kol och väte men beter sig olika. Vad beror skillnaderna på?',
    idea:
      'Organiska molekyler byggs kring kol som kan bilda kedjor och ringar, och funktionella grupper avgör molekylens egenskaper. Kolatomens fyra bindningar bygger kolhydrater, proteiner och fetter, och läkemedel är ofta små organiska molekyler som påverkar kroppen.',
    pitfall: {
      myth: 'Att alla ämnen med kol är organiska och brinner på samma sätt.',
      correction:
        'Kolatomens bindningar och vilka andra grupper som sitter på molekylen avgör egenskaperna. Koldioxid räknas inte som organiskt.',
    },
  },
  'g9:Kemiska reaktioner och beräkningar': {
    open:
      'Du vill veta hur mycket koldioxid som bildas när 10 g krita reagerar med syra. Vilka steg behöver du gå igenom?',
    idea:
      'Kemiska beräkningar kopplar massa till substansmängd via molmassa och använder reaktionsformelns förhållanden.',
    pitfall: {
      myth: 'Att man kan räkna med massor direkt i reaktionsformeln.',
      correction:
        'Formeln anger förhållanden i mol, inte gram. Du måste räkna om massa till mol och tillbaka igen.',
    },
  },
  'g9:Syror, baser och pH': {
    open:
      'Du späder en stark syra med vatten tio gånger. Hur ändras pH, och varför blir ändringen inte proportionell?',
    idea:
      'pH är en logaritmisk skala för vätejonkoncentrationen, så en spädning ändrar pH i steg som motsvarar tiofaldig koncentration.',
    pitfall: {
      myth: 'Att pH halveras när koncentrationen halveras.',
      correction:
        'pH är logaritmiskt. Tiofaldig spädning sänker vätejonkoncentrationen till en tiondel och höjer pH med ungefär 1.',
    },
  },
  'g9:Energi och hållbarhet i kemin': {
    open:
      'Ett batteri, en solpanel och en återvunnen aluminiumburk är alla exempel på kemins roll i energiomställningen. Vad är gemensamt?',
    idea:
      'Kemiska processer lagrar och frigör energi, och hållbarhet handlar om att väga energibehov mot resurser och miljöpåverkan. Produkters livscykler, växthuseffekten och vattenrening är exempel på kemins roll, batterier lagrar energi i sina reaktioner, och informationssökning och argumentation behövs för att ta ställning.',
    pitfall: {
      myth: 'Att återvinning alltid är energimässigt bättre än nyproduktion.',
      correction:
        'Oftast är det bättre, men det beror på material och process. Aluminium vinner mycket på återvinning, medan andra material kräver mer energi att samla in.',
    },
  },
  'g9:Laborativa metoder': {
    open:
      'Ditt försök gav ett resultat som avviker från det förväntade. Hur avgör du om felet ligger i metoden, mätningen eller slutsatsen?',
    idea:
      'Laborativt arbete utvärderas genom att granska metod, mätosäkerhet och felkällor och skilja dem från själva slutsatsen. Undersökningsbara frågor styr planeringen, resultatet sammanställs i rapporter, och separationsmetoder som fällning och identifikation av ämnen avgör vad en lösning innehåller.',
    pitfall: {
      myth: 'Att ett avvikande resultat betyder att försöket misslyckades.',
      correction:
        'Avvikelser kan vara information. Systematiska fel och slumpfel säger något om metoden och kan leda till bättre försök.',
    },
  },
};
