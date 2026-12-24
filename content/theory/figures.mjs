/**
 * Figurbank för teorikapitlen.
 *
 * Kapitlen refererar till en figur med sitt id (t.ex. figure: 'cell-djur').
 * Lektionsmotorn hämtar då hela figuren med rubrik, förklaring, delar och det
 * eleven ska kunna läsa ut. Varje figur är en egen SVG med svenska beteckningar.
 */

const FONT = 'font-family="system-ui,Segoe UI,Arial,sans-serif"';

function svg(label, inner) {
  return `<svg viewBox="0 0 340 210" role="img" aria-label="${label}" ${FONT} style="width:100%;height:auto;display:block">${inner}</svg>`;
}

const cellDjur = {
  title: 'Djurcellens uppbyggnad',
  svg: svg(
    'Djurcell med cellmembran, cellkärna, mitokondrier och ribosomer',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbf7" stroke="#cfe3d3"/>
     <ellipse cx="170" cy="108" rx="120" ry="78" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="3"/>
     <text x="170" y="26" text-anchor="middle" font-size="9" fill="#31618f">cellmembran</text>
     <circle cx="132" cy="102" r="33" fill="#dfe8ff" stroke="#4a5fa8" stroke-width="2.5"/>
     <circle cx="132" cy="102" r="10" fill="#8fa4e0"/>
     <text x="132" y="148" text-anchor="middle" font-size="9" fill="#33468a">cellkärna</text>
     <ellipse cx="240" cy="68" rx="25" ry="12" fill="#ffe6d5" stroke="#d97b46" stroke-width="2" transform="rotate(-18 240 68)"/>
     <text x="284" y="56" text-anchor="middle" font-size="9" fill="#b25c2b">mitokondrie</text>
     <ellipse cx="72" cy="152" rx="23" ry="11" fill="#ffe6d5" stroke="#d97b46" stroke-width="2" transform="rotate(14 72 152)"/>
     <text x="66" y="182" text-anchor="middle" font-size="9" fill="#b25c2b">mitokondrie</text>
     <g fill="#7a4fa3">
       <circle cx="206" cy="132" r="4"/><circle cx="224" cy="150" r="4"/>
       <circle cx="192" cy="160" r="4"/><circle cx="248" cy="114" r="4"/>
     </g>
     <text x="252" y="176" text-anchor="middle" font-size="9" fill="#5f3c80">ribosomer</text>
     <text x="152" y="70" text-anchor="middle" font-size="9" fill="#2c6b4f">cytoplasma</text>`
  ),
  caption:
    'Djurcellen avgränsas av ett cellmembran. Inuti finns cellkärnan med arvsmassan och organeller som mitokondrier och ribosomer i cytoplasman.',
  readout:
    'Peka ut membranet, cellkärnan, mitokondrierna och ribosomerna och förklara att mitokondrierna frigör energi medan ribosomerna bygger proteiner.',
  parts: [
    { label: 'cellmembran', text: 'Tunn hinna som bestämmer vad som släpps in i och ut ur cellen.' },
    { label: 'cellkärna', text: 'Innehåller DNA och styr vilka proteiner cellen bildar.' },
    { label: 'mitokondrie', text: 'Här sker cellandningen som ger cellen energi i form av ATP.' },
    { label: 'ribosom', text: 'Bygger proteiner utifrån instruktioner från cellkärnan.' },
    { label: 'cytoplasma', text: 'Vätskan där organellerna ligger och många reaktioner sker.' },
  ],
};

const dna = {
  title: 'DNA – dubbelspiral och baspar',
  svg: svg(
    'DNA-stege där adenin parar sig med tymin och guanin med cytosin',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf8ff" stroke="#ded3f0"/>
     <text x="170" y="24" text-anchor="middle" font-size="10" fill="#4b3b6b">Två strängar hålls samman av baspar</text>
     <path d="M70 44 C40 80, 40 130, 70 166" fill="none" stroke="#7a5bb5" stroke-width="3"/>
     <path d="M270 44 C300 80, 300 130, 270 166" fill="none" stroke="#7a5bb5" stroke-width="3"/>
     <line x1="66" y1="72" x2="274" y2="72" stroke="#b9a6d8" stroke-width="2"/>
     <line x1="60" y1="100" x2="280" y2="100" stroke="#b9a6d8" stroke-width="2"/>
     <line x1="58" y1="128" x2="282" y2="128" stroke="#b9a6d8" stroke-width="2"/>
     <line x1="64" y1="156" x2="276" y2="156" stroke="#b9a6d8" stroke-width="2"/>
     <circle cx="66" cy="72" r="7" fill="#8ec7a9"/><text x="66" y="75" text-anchor="middle" font-size="8" fill="#204c36">A</text>
     <circle cx="274" cy="72" r="7" fill="#f2b6a0"/><text x="274" y="75" text-anchor="middle" font-size="8" fill="#7a3520">T</text>
     <circle cx="60" cy="100" r="7" fill="#8ec7a9"/><text x="60" y="103" text-anchor="middle" font-size="8" fill="#204c36">G</text>
     <circle cx="280" cy="100" r="7" fill="#f2b6a0"/><text x="280" y="103" text-anchor="middle" font-size="8" fill="#7a3520">C</text>
     <circle cx="58" cy="128" r="7" fill="#8ec7a9"/><text x="58" y="131" text-anchor="middle" font-size="8" fill="#204c36">T</text>
     <circle cx="282" cy="128" r="7" fill="#f2b6a0"/><text x="282" y="131" text-anchor="middle" font-size="8" fill="#7a3520">A</text>
     <circle cx="64" cy="156" r="7" fill="#8ec7a9"/><text x="64" y="159" text-anchor="middle" font-size="8" fill="#204c36">C</text>
     <circle cx="276" cy="156" r="7" fill="#f2b6a0"/><text x="276" y="159" text-anchor="middle" font-size="8" fill="#7a3520">G</text>
     <text x="170" y="72" text-anchor="middle" font-size="8" fill="#5d4a80">A–T</text>
     <text x="170" y="100" text-anchor="middle" font-size="8" fill="#5d4a80">G–C</text>
     <text x="170" y="128" text-anchor="middle" font-size="8" fill="#5d4a80">T–A</text>
     <text x="170" y="156" text-anchor="middle" font-size="8" fill="#5d4a80">C–G</text>
     <text x="40" y="190" text-anchor="middle" font-size="8" fill="#5d4a80">sträng</text>
     <text x="300" y="190" text-anchor="middle" font-size="8" fill="#5d4a80">sträng</text>`
  ),
  caption:
    'DNA består av två strängar som hålls samman av baspar: adenin (A) med tymin (T) och guanin (G) med cytosin (C).',
  readout:
    'Förklara varför basparningen gör att en sträng kan användas som mall vid kopiering och varför basernas ordning bär information.',
  parts: [
    { label: 'sträng', text: 'Kedja av socker och fosfat med baser som sticker inåt.' },
    { label: 'baspar', text: 'A–T och G–C hålls samman av vätebindningar.' },
    { label: 'ordning', text: 'Basernas följd är den genetiska koden.' },
  ],
};

const atomSkal = {
  title: 'Atomens uppbyggnad och elektronskal',
  svg: svg(
    'Atom med kärna av protoner och neutroner samt två elektronskal',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f5faff" stroke="#cfe0f2"/>
     <circle cx="170" cy="108" r="86" fill="none" stroke="#9dc3e6" stroke-width="1.5" stroke-dasharray="4 4"/>
     <circle cx="170" cy="108" r="58" fill="none" stroke="#9dc3e6" stroke-width="1.5" stroke-dasharray="4 4"/>
     <circle cx="170" cy="108" r="20" fill="#ffd9d9" stroke="#c0504d" stroke-width="2"/>
     <circle cx="163" cy="101" r="4" fill="#c0504d"/><circle cx="178" cy="101" r="4" fill="#c0504d"/>
     <circle cx="163" cy="115" r="4" fill="#c0504d"/><circle cx="178" cy="115" r="4" fill="#8c8c8c"/>
     <text x="170" y="144" text-anchor="middle" font-size="9" fill="#a33f3c">kärna (p⁺ och n⁰)</text>
     <circle cx="170" cy="22" r="5" fill="#3f6fb5"/><circle cx="226" cy="108" r="5" fill="#3f6fb5"/>
     <circle cx="170" cy="194" r="5" fill="#3f6fb5"/><circle cx="114" cy="108" r="5" fill="#3f6fb5"/>
     <g fill="#3f6fb5">
       <circle cx="195" cy="50" r="5"/><circle cx="255" cy="65" r="5"/><circle cx="283" cy="108" r="5"/>
       <circle cx="255" cy="151" r="5"/><circle cx="195" cy="166" r="5"/><circle cx="145" cy="166" r="5"/>
       <circle cx="85" cy="151" r="5"/><circle cx="57" cy="108" r="5"/><circle cx="85" cy="65" r="5"/>
       <circle cx="145" cy="50" r="5"/>
     </g>
     <text x="290" y="30" text-anchor="end" font-size="9" fill="#2c5b96">elektron (e⁻)</text>
     <text x="290" y="44" text-anchor="end" font-size="8" fill="#2c5b96">i skal</text>
     <line x1="24" y1="180" x2="46" y2="180" stroke="#9dc3e6" stroke-width="1.5" stroke-dasharray="4 4"/>
     <text x="52" y="183" font-size="8" fill="#2c5b96">yttre skal</text>
     <line x1="24" y1="196" x2="46" y2="196" stroke="#9dc3e6" stroke-width="1.5" stroke-dasharray="4 4"/>
     <text x="52" y="199" font-size="8" fill="#2c5b96">inre skal</text>`
  ),
  caption:
    'Atomen har en liten kärna med protoner och neutroner. Elektronerna finns i skal runt kärnan, och det yttersta skalet styr de kemiska egenskaperna.',
  readout:
    'Förklara att grundämnet bestäms av antalet protoner, att en neutral atom har lika många elektroner och att yttersta skalet avgör reaktiviteten.',
  parts: [
    { label: 'proton', text: 'Positivt laddad partikel i kärnan; antalet bestämmer grundämnet.' },
    { label: 'neutron', text: 'Neutral partikel i kärnan som påverkar massan.' },
    { label: 'elektron', text: 'Negativt laddad partikel i skalet runt kärnan.' },
    { label: 'valenselektron', text: 'Elektron i yttersta skalet som deltar i bindningar.' },
  ],
};

const partikelmodell = {
  title: 'Partikelmodell: fast, flytande och gas',
  svg: svg(
    'Tre rutor som visar partiklarnas ordning i fast form, vätska och gas',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfdfb" stroke="#d7e6da"/>
     <text x="62" y="24" text-anchor="middle" font-size="9" fill="#2c6b4f">fast</text>
     <text x="170" y="24" text-anchor="middle" font-size="9" fill="#2c6b4f">flytande</text>
     <text x="278" y="24" text-anchor="middle" font-size="9" fill="#2c6b4f">gas</text>
     <rect x="22" y="34" width="80" height="120" rx="8" fill="#eef7f0" stroke="#b9d8c2"/>
     <rect x="130" y="34" width="80" height="120" rx="8" fill="#eef7f0" stroke="#b9d8c2"/>
     <rect x="238" y="34" width="80" height="120" rx="8" fill="#eef7f0" stroke="#b9d8c2"/>
     <g fill="#5b8fd6">
       <circle cx="38" cy="50" r="6"/><circle cx="58" cy="50" r="6"/><circle cx="78" cy="50" r="6"/>
       <circle cx="38" cy="70" r="6"/><circle cx="58" cy="70" r="6"/><circle cx="78" cy="70" r="6"/>
       <circle cx="38" cy="90" r="6"/><circle cx="58" cy="90" r="6"/><circle cx="78" cy="90" r="6"/>
       <circle cx="38" cy="110" r="6"/><circle cx="58" cy="110" r="6"/><circle cx="78" cy="110" r="6"/>
       <circle cx="38" cy="130" r="6"/><circle cx="58" cy="130" r="6"/><circle cx="78" cy="130" r="6"/>
       <circle cx="146" cy="128" r="6"/><circle cx="162" cy="136" r="6"/><circle cx="178" cy="126" r="6"/>
       <circle cx="194" cy="134" r="6"/><circle cx="150" cy="112" r="6"/><circle cx="168" cy="118" r="6"/>
       <circle cx="186" cy="110" r="6"/><circle cx="200" cy="120" r="6"/><circle cx="156" cy="96" r="6"/>
       <circle cx="176" cy="100" r="6"/>
       <circle cx="252" cy="56" r="6"/><circle cx="300" cy="64" r="6"/><circle cx="262" cy="96" r="6"/>
       <circle cx="306" cy="118" r="6"/><circle cx="250" cy="132" r="6"/><circle cx="290" cy="148" r="6"/>
       <circle cx="276" cy="78" r="6"/><circle cx="258" cy="110" r="6"/>
     </g>
     <text x="62" y="172" text-anchor="middle" font-size="8" fill="#3a6b4f">ordnade</text>
     <text x="170" y="172" text-anchor="middle" font-size="8" fill="#3a6b4f">nära men rörliga</text>
     <text x="278" y="172" text-anchor="middle" font-size="8" fill="#3a6b4f">fria och snabba</text>
     <text x="170" y="194" text-anchor="middle" font-size="8" fill="#557a63">Uppvärmning ökar partiklarnas rörelse</text>`
  ),
  caption:
    'I fast form sitter partiklarna ordnade. I vätska ligger de nära men kan glida. I gas rör de sig fritt och fyller behållaren.',
  readout:
    'Koppla partiklarnas rörelse och avstånd till smältning, kokning, diffusion och tryck.',
  parts: [
    { label: 'fast form', text: 'Partiklarna har fasta platser och formen är beständig.' },
    { label: 'vätska', text: 'Partiklarna kan glida men volymen är nästan konstant.' },
    { label: 'gas', text: 'Partiklarna rör sig fritt och fyller hela behållaren.' },
  ],
};

const kraftdiagram = {
  title: 'Kraftdiagram för en låda som dras',
  svg: svg(
    'Låda med pilar för dragkraft, friktion, tyngdkraft och normalkraft',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fdf9f4" stroke="#ecdcc8"/>
     <line x1="26" y1="164" x2="314" y2="164" stroke="#8a7358" stroke-width="3"/>
     <rect x="120" y="98" width="100" height="66" fill="#e8d5bb" stroke="#8a7358" stroke-width="2"/>
     <line x1="220" y1="131" x2="292" y2="131" stroke="#2f6fb0" stroke-width="3"/>
     <path d="M292 131 l-9 -5 v10 z" fill="#2f6fb0"/>
     <text x="256" y="122" text-anchor="middle" font-size="9" fill="#2f6fb0">dragkraft F</text>
     <line x1="120" y1="131" x2="60" y2="131" stroke="#b04a3f" stroke-width="3"/>
     <path d="M60 131 l9 -5 v10 z" fill="#b04a3f"/>
     <text x="88" y="122" text-anchor="middle" font-size="9" fill="#b04a3f">friktion</text>
     <line x1="170" y1="164" x2="170" y2="198" stroke="#4b7b4f" stroke-width="3"/>
     <path d="M170 198 l-5 -9 h10 z" fill="#4b7b4f"/>
     <text x="196" y="190" font-size="9" fill="#4b7b4f">tyngdkraft</text>
     <line x1="170" y1="98" x2="170" y2="54" stroke="#7a5bb5" stroke-width="3"/>
     <path d="M170 54 l-5 9 h10 z" fill="#7a5bb5"/>
     <text x="196" y="64" font-size="9" fill="#7a5bb5">normalkraft</text>
     <text x="24" y="30" font-size="9" fill="#5c4a36">Resultanten bestämmer rörelsen</text>`
  ),
  caption:
    'Alla krafter på lådan ritas som pilar från dess mitt: dragkraft framåt, friktion bakåt, tyngdkraft nedåt och normalkraft uppåt.',
  readout:
    'Bestäm resultanten genom att summera krafterna med riktning och avgör om lådan accelererar, bromsar eller rör sig jämnt.',
  parts: [
    { label: 'dragkraft', text: 'Kraften som drar lådan framåt.' },
    { label: 'friktion', text: 'Kraft som motverkar rörelsen mellan ytor.' },
    { label: 'tyngdkraft', text: 'Dragning nedåt från jorden.' },
    { label: 'normalkraft', text: 'Underlagets kraft uppåt, vinkelrät mot ytan.' },
  ],
};

const krets = {
  title: 'Sluten elektrisk krets',
  svg: svg(
    'Krets med batteri, lampa, motstånd och strömbrytare samt strömriktning',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <path d="M60 62 H280 V152 H60 Z" fill="none" stroke="#3b6b8a" stroke-width="3"/>
     <line x1="86" y1="50" x2="86" y2="74" stroke="#c0504d" stroke-width="3"/>
     <line x1="96" y1="46" x2="96" y2="78" stroke="#c0504d" stroke-width="3"/>
     <text x="52" y="94" font-size="9" fill="#a33f3c">batteri</text>
     <circle cx="170" cy="62" r="14" fill="#fff4c2" stroke="#b8912f" stroke-width="2"/>
     <path d="M164 56 l12 6 -12 6 z" fill="#b8912f"/>
     <text x="170" y="38" text-anchor="middle" font-size="9" fill="#8a6b1f">lampa</text>
     <rect x="232" y="50" width="34" height="24" rx="3" fill="#e6eef4" stroke="#3b6b8a" stroke-width="2"/>
     <text x="249" y="38" text-anchor="middle" font-size="9" fill="#2f5a75">motstånd R</text>
     <line x1="96" y1="152" x2="120" y2="152" stroke="#3b6b8a" stroke-width="3"/>
     <line x1="150" y1="152" x2="176" y2="152" stroke="#3b6b8a" stroke-width="3"/>
     <circle cx="135" cy="152" r="4" fill="#3b6b8a"/>
     <text x="135" y="178" text-anchor="middle" font-size="9" fill="#2f5a75">strömbrytare</text>
     <line x1="200" y1="86" x2="252" y2="86" stroke="#2f6fb0" stroke-width="2"/>
     <path d="M252 86 l-8 -4 v8 z" fill="#2f6fb0"/>
     <text x="226" y="102" text-anchor="middle" font-size="9" fill="#2f6fb0">ström I</text>
     <text x="24" y="198" font-size="9" fill="#2f5a75">Sluten krets: strömmen går från pluspol till minuspol</text>`
  ),
  caption:
    'I en sluten krets driver batteriet en ström genom lampan och motståndet. Utanför batteriet går strömmen från pluspol till minuspol.',
  readout:
    'Förklara att kretsen måste vara sluten, att spänningen fördelas över komponenterna och att resistansen begränsar strömmen enligt Ohms lag.',
  parts: [
    { label: 'spänning U', text: 'Skillnad i elektrisk energi per laddning, i volt.' },
    { label: 'ström I', text: 'Laddning per tid som passerar en punkt, i ampere.' },
    { label: 'resistans R', text: 'Motstånd mot ström, i ohm.' },
    { label: 'strömbrytare', text: 'Öppnar eller sluter kretsen.' },
  ],
};

const phSkala = {
  title: 'pH-skalan från 0 till 14',
  svg: svg(
    'Färgad skala från pH 0 till 14 med surt, neutralt och basiskt område',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <defs>
       <linearGradient id="phgrad" x1="0" x2="1">
         <stop offset="0" stop-color="#d94b3b"/>
         <stop offset="0.5" stop-color="#7fb069"/>
         <stop offset="1" stop-color="#3f6fb5"/>
       </linearGradient>
     </defs>
     <rect x="24" y="56" width="292" height="26" rx="6" fill="url(#phgrad)"/>
     <g stroke="#7b7b8a">
       <line x1="24" y1="82" x2="24" y2="90"/><line x1="44.9" y1="82" x2="44.9" y2="90"/>
       <line x1="65.7" y1="82" x2="65.7" y2="90"/><line x1="86.6" y1="82" x2="86.6" y2="90"/>
       <line x1="107.4" y1="82" x2="107.4" y2="90"/><line x1="128.3" y1="82" x2="128.3" y2="90"/>
       <line x1="149.1" y1="82" x2="149.1" y2="90"/><line x1="170" y1="82" x2="170" y2="90"/>
       <line x1="190.9" y1="82" x2="190.9" y2="90"/><line x1="211.7" y1="82" x2="211.7" y2="90"/>
       <line x1="232.6" y1="82" x2="232.6" y2="90"/><line x1="253.4" y1="82" x2="253.4" y2="90"/>
       <line x1="274.3" y1="82" x2="274.3" y2="90"/><line x1="295.1" y1="82" x2="295.1" y2="90"/>
       <line x1="316" y1="82" x2="316" y2="90"/>
     </g>
     <g font-size="9" fill="#4a4a5a" text-anchor="middle">
       <text x="24" y="104">0</text><text x="65.7" y="104">2</text><text x="107.4" y="104">4</text>
       <text x="149.1" y="104">6</text><text x="170" y="104">7</text><text x="190.9" y="104">8</text>
       <text x="232.6" y="104">10</text><text x="274.3" y="104">12</text><text x="316" y="104">14</text>
     </g>
     <text x="24" y="126" font-size="9" fill="#a33f3c">surt (hög halt av H⁺)</text>
     <text x="170" y="126" text-anchor="middle" font-size="9" fill="#3f7a4f">neutralt</text>
     <text x="316" y="126" text-anchor="end" font-size="9" fill="#2f5a9a">basiskt (låg halt av H⁺)</text>
     <text x="24" y="150" font-size="8" fill="#5a5a6a">magsaft ~1–2</text>
     <text x="120" y="168" font-size="8" fill="#5a5a6a">ättika ~3</text>
     <text x="206" y="150" font-size="8" fill="#5a5a6a">rent vatten 7</text>
     <text x="246" y="168" font-size="8" fill="#5a5a6a">tvål ~9–10</text>
     <text x="24" y="194" font-size="8" fill="#5a5a6a">Ett steg på skalan = tio gånger ändrad H⁺-halt</text>`
  ),
  caption:
    'pH-skalan går från 0 till 14. Låga värden är sura, 7 är neutralt och höga värden är basiska. Skalan är logaritmisk.',
  readout:
    'Avgör om en lösning är sur eller basisk, förklara att ett pH-steg motsvarar tio gånger ändrad vätejonhalt och placera vanliga lösningar på skalan.',
  parts: [
    { label: 'pH', text: 'Negativ tiologaritm av vätejonkoncentrationen.' },
    { label: 'surt', text: 'pH under 7, hög halt av vätejoner.' },
    { label: 'basiskt', text: 'pH över 7, låg halt av vätejoner.' },
    { label: 'logaritmisk', text: 'Varje steg motsvarar en tiofaldig ändring.' },
  ],
};

const energikedja = {
  title: 'Energikedja med förluster',
  svg: svg(
    'Kedja från kemisk energi via motor till rörelseenergi med värmeförluster',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fdfbf5" stroke="#e6ddc6"/>
     <rect x="18" y="54" width="86" height="46" rx="8" fill="#eef2fb" stroke="#5b7bb5"/>
     <text x="61" y="74" text-anchor="middle" font-size="9" fill="#33507f">kemisk energi</text>
     <text x="61" y="88" text-anchor="middle" font-size="8" fill="#33507f">100 %</text>
     <rect x="126" y="54" width="86" height="46" rx="8" fill="#fdf0e8" stroke="#c47a4a"/>
     <text x="169" y="74" text-anchor="middle" font-size="9" fill="#8f4f24">motor</text>
     <text x="169" y="88" text-anchor="middle" font-size="8" fill="#8f4f24">35 % nyttig</text>
     <rect x="234" y="54" width="86" height="46" rx="8" fill="#eef7f0" stroke="#5b9b6f"/>
     <text x="277" y="74" text-anchor="middle" font-size="9" fill="#2f6b47">rörelse</text>
     <text x="277" y="88" text-anchor="middle" font-size="8" fill="#2f6b47">35 %</text>
     <line x1="104" y1="77" x2="124" y2="77" stroke="#8a7358" stroke-width="2"/>
     <path d="M124 77 l-7 -4 v8 z" fill="#8a7358"/>
     <line x1="212" y1="77" x2="232" y2="77" stroke="#8a7358" stroke-width="2"/>
     <path d="M232 77 l-7 -4 v8 z" fill="#8a7358"/>
     <line x1="78" y1="100" x2="78" y2="134" stroke="#c0504d" stroke-width="2"/>
     <path d="M78 134 l-4 -7 h8 z" fill="#c0504d"/>
     <text x="92" y="122" font-size="8" fill="#a33f3c">65 % värme</text>
     <line x1="188" y1="100" x2="188" y2="134" stroke="#c0504d" stroke-width="2"/>
     <path d="M188 134 l-4 -7 h8 z" fill="#c0504d"/>
     <text x="202" y="122" font-size="8" fill="#a33f3c">förluster</text>
     <text x="18" y="166" font-size="9" fill="#5c4a36">Energin försvinner inte – den sprids som värme</text>
     <text x="18" y="184" font-size="8" fill="#5c4a36">Verkningsgrad = nyttig energi / tillförd energi</text>`
  ),
  caption:
    'Energikedjor visar hur energi omvandlas steg för steg. I varje steg lämnar en del energi systemet som värme, vilket sänker den totala verkningsgraden.',
  readout:
    'Räkna ut verkningsgraden för en kedja, förklara varför förlusterna blir värme och varför energin ändå bevaras.',
  parts: [
    { label: 'nyttig energi', text: 'Den del av energin som utför det vi vill.' },
    { label: 'förlust', text: 'Energi som blir värme och inte kan användas till arbetet.' },
    { label: 'verkningsgrad', text: 'Nyttig energi dividerad med tillförd energi, ofta i procent.' },
  ],
};

const naringsvav = {
  title: 'Näringsväv i ett ekosystem',
  svg: svg(
    'Näringsväv med sol, producenter, växtätare, rovdjur och nedbrytare',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbf4" stroke="#d8e6cf"/>
     <circle cx="48" cy="46" r="18" fill="#ffe9a8" stroke="#d9b43e" stroke-width="2"/>
     <text x="48" y="50" text-anchor="middle" font-size="8" fill="#8a6b1f">sol</text>
     <rect x="20" y="92" width="72" height="34" rx="6" fill="#e3f2d9" stroke="#5b9b6f"/>
     <text x="56" y="113" text-anchor="middle" font-size="9" fill="#2f6b47">gräs</text>
     <rect x="128" y="92" width="72" height="34" rx="6" fill="#e3f2d9" stroke="#5b9b6f"/>
     <text x="164" y="113" text-anchor="middle" font-size="9" fill="#2f6b47">blomma</text>
     <rect x="128" y="34" width="72" height="34" rx="6" fill="#fdf0e8" stroke="#c47a4a"/>
     <text x="164" y="55" text-anchor="middle" font-size="9" fill="#8f4f24">kanin</text>
     <rect x="244" y="34" width="72" height="34" rx="6" fill="#eef2fb" stroke="#5b7bb5"/>
     <text x="280" y="55" text-anchor="middle" font-size="9" fill="#33507f">räv</text>
     <rect x="128" y="152" width="72" height="34" rx="6" fill="#f2eef9" stroke="#7a5bb5"/>
     <text x="164" y="173" text-anchor="middle" font-size="9" fill="#5f3c80">nedbrytare</text>
     <g stroke="#8a7358" stroke-width="2" fill="none">
       <line x1="56" y1="92" x2="56" y2="64"/>
       <line x1="128" y1="109" x2="100" y2="109"/>
       <line x1="164" y1="92" x2="164" y2="70"/>
       <line x1="200" y1="51" x2="242" y2="51"/>
       <line x1="164" y1="126" x2="164" y2="150"/>
       <line x1="280" y1="68" x2="240" y2="152"/>
     </g>
     <text x="244" y="196" font-size="8" fill="#6b5a45">Pilar visar energins väg; nedbrytare återför näring</text>`
  ),
  caption:
    'Näringsväven visar vem som äter vem. Energin går från solen via producenter till konsumenter, och nedbrytarna återför näringsämnen till marken.',
  readout:
    'Följ en näringskedja i väven, förklara varför energin minskar i varje led och vad som händer om en art försvinner.',
  parts: [
    { label: 'producent', text: 'Växt som bildar sin näring med fotosyntes.' },
    { label: 'konsument', text: 'Djur som äter växter eller andra djur.' },
    { label: 'nedbrytare', text: 'Organismer som bryter ned döda rester och frigör näring.' },
  ],
};

const fotosyntes = {
  title: 'Fotosyntes och cellandning som kretslopp',
  svg: svg(
    'Växt som tar upp koldioxid och vatten och bildar socker och syre, samt cellandning som gör motsatsen',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f6fbf6" stroke="#cfe3cf"/>
     <circle cx="170" cy="102" r="46" fill="#e6f6e2" stroke="#4f8f57" stroke-width="2"/>
     <text x="170" y="98" text-anchor="middle" font-size="10" fill="#2f6b47">fotosyntes</text>
     <text x="170" y="114" text-anchor="middle" font-size="8" fill="#2f6b47">i kloroplast</text>
     <text x="40" y="52" font-size="9" fill="#33507f">ljus</text>
     <text x="24" y="74" font-size="9" fill="#33507f">CO₂</text>
     <text x="24" y="132" font-size="9" fill="#33507f">H₂O</text>
     <text x="250" y="52" font-size="9" fill="#8f4f24">O₂</text>
     <text x="242" y="74" font-size="9" fill="#8f4f24">socker</text>
     <g stroke="#4f8f57" stroke-width="2" fill="none">
       <line x1="60" y1="48" x2="124" y2="82"/><path d="M124 82 l-9 -1 3 -7 z" fill="#4f8f57"/>
       <line x1="44" y1="70" x2="120" y2="94"/><path d="M120 94 l-9 -1 3 -7 z" fill="#4f8f57"/>
       <line x1="46" y1="128" x2="122" y2="112"/><path d="M122 112 l-9 1 3 7 z" fill="#4f8f57"/>
       <line x1="216" y1="92" x2="292" y2="70"/><path d="M292 70 l-9 1 3 7 z" fill="#4f8f57"/>
       <line x1="216" y1="108" x2="290" y2="122"/><path d="M290 122 l-9 -1 3 -7 z" fill="#4f8f57"/>
     </g>
     <rect x="96" y="160" width="148" height="34" rx="6" fill="#fdf0e8" stroke="#c47a4a"/>
     <text x="170" y="175" text-anchor="middle" font-size="9" fill="#8f4f24">cellandning i mitokondrie</text>
     <text x="170" y="188" text-anchor="middle" font-size="8" fill="#8f4f24">socker + O₂ → CO₂ + H₂O + energi</text>`
  ),
  caption:
    'Fotosyntesen lagrar ljusenergi i socker och bildar syre. Cellandningen gör motsatsen: socker och syre blir koldioxid, vatten och användbar energi.',
  readout:
    'Förklara att de två processerna är motsatta men sammankopplade och att kolet cirkulerar mellan luft, växt och djur.',
  parts: [
    { label: 'fotosyntes', text: 'Ljus + koldioxid + vatten ger socker och syre i kloroplasten.' },
    { label: 'cellandning', text: 'Socker och syre ger energi, koldioxid och vatten i mitokondrien.' },
    { label: 'kretslopp', text: 'Kolet vandrar mellan luft, växter, djur och mark.' },
  ],
};

const magnetfalt = {
  title: 'Magnetfält runt en stavmagnet',
  svg: svg(
    'Stavmagnet med fältlinjer från nordpol till sydpol och en kompassnål',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7f8fd" stroke="#d8dcf0"/>
     <rect x="110" y="92" width="60" height="26" fill="#c0504d"/>
     <rect x="170" y="92" width="60" height="26" fill="#3f6fb5"/>
     <text x="140" y="110" text-anchor="middle" font-size="9" fill="#ffffff">N</text>
     <text x="200" y="110" text-anchor="middle" font-size="9" fill="#ffffff">S</text>
     <g stroke="#5b7bb5" stroke-width="1.6" fill="none">
       <path d="M112 92 C60 60, 40 120, 112 118"/>
       <path d="M112 92 C50 40, 20 150, 112 118"/>
       <path d="M228 92 C280 60, 300 120, 228 118"/>
       <path d="M228 92 C290 40, 320 150, 228 118"/>
     </g>
     <g fill="#5b7bb5">
       <path d="M60 62 l-2 8 8 -2 z"/><path d="M280 62 l2 8 -8 -2 z"/>
     </g>
     <circle cx="170" cy="58" r="0"/>
     <text x="40" y="30" font-size="9" fill="#33507f">fältlinjer går från N till S</text>
     <g transform="translate(286 168)">
       <circle r="14" fill="#ffffff" stroke="#8a8a9a"/>
       <path d="M0 0 L-4 -12 L4 -12 z" fill="#c0504d"/>
       <path d="M0 0 L-4 12 L4 12 z" fill="#3f6fb5"/>
     </g>
     <text x="286" y="196" text-anchor="middle" font-size="8" fill="#4a4a5a">kompassnål</text>
     <text x="24" y="150" font-size="8" fill="#4a4a5a">Utanför magneten: N → S</text>`
  ),
  caption:
    'Magnetfältet är starkast vid polerna. Utanför magneten går fältlinjerna från nordpolen till sydpolen, och en kompassnål ställer in sig längs linjerna.',
  readout:
    'Förklara att lika poler stöter bort varandra, att fältet avtar med avståndet och att en kompass visar fältets riktning.',
  parts: [
    { label: 'nordpol', text: 'Den pol som en kompassnål pekar mot.' },
    { label: 'fältlinje', text: 'Tänkt linje som visar fältets riktning och styrka.' },
    { label: 'kompassnål', text: 'Liten magnet som ställer in sig längs fältet.' },
  ],
};

const brytning = {
  title: 'Ljusets brytning vid vattenytan',
  svg: svg(
    'Ljusstråle som böjs mot normalen när den går från luft till vatten',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <rect x="20" y="104" width="300" height="92" fill="#dff0fb" stroke="#8fbdd8"/>
     <line x1="20" y1="104" x2="320" y2="104" stroke="#5b8fd6" stroke-width="2"/>
     <text x="292" y="98" text-anchor="end" font-size="9" fill="#31618f">vattenyta</text>
     <line x1="170" y1="30" x2="170" y2="190" stroke="#9a9aa8" stroke-dasharray="4 4"/>
     <text x="176" y="42" font-size="8" fill="#6a6a78">normal</text>
     <line x1="90" y1="30" x2="170" y2="104" stroke="#d9b43e" stroke-width="3"/>
     <path d="M170 104 l-10 -4 2 9 z" fill="#d9b43e"/>
     <line x1="170" y1="104" x2="222" y2="190" stroke="#d9b43e" stroke-width="3"/>
     <path d="M222 190 l-10 -4 2 9 z" fill="#d9b43e"/>
     <path d="M170 104 A 40 40 0 0 1 196 92" fill="none" stroke="#8f4f24" stroke-width="1.5"/>
     <text x="196" y="86" font-size="8" fill="#8f4f24">infallsvinkel</text>
     <path d="M170 104 A 40 40 0 0 1 188 124" fill="none" stroke="#8f4f24" stroke-width="1.5"/>
     <text x="196" y="132" font-size="8" fill="#8f4f24">brytningsvinkel</text>
     <text x="24" y="30" font-size="9" fill="#8a6b1f">ljus från luft</text>
     <text x="24" y="188" font-size="8" fill="#31618f">I tätare medium böjs strålen mot normalen</text>`
  ),
  caption:
    'När ljus går från luft till vatten minskar hastigheten och strålen böjs mot normalen. Vinklarna mäts alltid mot normalen, inte mot ytan.',
  readout:
    'Förklara varför en pinne ser bruten ut i vatten, varför linser kan samla ljus och vad som händer vid totalreflektion.',
  parts: [
    { label: 'normal', text: 'Tänkt linje vinkelrät mot ytan som vinklarna mäts mot.' },
    { label: 'infallsvinkel', text: 'Vinkeln mellan inkommande stråle och normalen.' },
    { label: 'brytningsvinkel', text: 'Vinkeln mellan bruten stråle och normalen.' },
  ],
};

const reaktion = {
  title: 'Kemisk reaktion före och efter',
  svg: svg(
    'Två ämnen före reaktionen och ett nytt ämne efter, med partiklar i olika färger',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfaf7" stroke="#e6ddc6"/>
     <rect x="20" y="48" width="120" height="110" rx="8" fill="#ffffff" stroke="#b9a98f"/>
     <text x="80" y="40" text-anchor="middle" font-size="9" fill="#5c4a36">före reaktionen</text>
     <circle cx="52" cy="80" r="9" fill="#c0504d"/><circle cx="80" cy="80" r="9" fill="#c0504d"/>
     <circle cx="108" cy="80" r="9" fill="#c0504d"/>
     <circle cx="52" cy="118" r="9" fill="#3f6fb5"/><circle cx="80" cy="118" r="9" fill="#3f6fb5"/>
     <circle cx="108" cy="118" r="9" fill="#3f6fb5"/>
     <text x="80" y="146" text-anchor="middle" font-size="8" fill="#5c4a36">två ämnen, 6 partiklar</text>
     <line x1="146" y1="100" x2="196" y2="100" stroke="#8a7358" stroke-width="2"/>
     <path d="M196 100 l-9 -5 v10 z" fill="#8a7358"/>
     <text x="171" y="92" text-anchor="middle" font-size="8" fill="#8a7358">reaktion</text>
     <rect x="202" y="48" width="120" height="110" rx="8" fill="#ffffff" stroke="#b9a98f"/>
     <text x="262" y="40" text-anchor="middle" font-size="9" fill="#5c4a36">efter reaktionen</text>
     <circle cx="228" cy="76" r="9" fill="#c0504d"/><circle cx="242" cy="76" r="9" fill="#3f6fb5"/>
     <circle cx="256" cy="76" r="9" fill="#c0504d"/><circle cx="270" cy="76" r="9" fill="#3f6fb5"/>
     <circle cx="284" cy="76" r="9" fill="#c0504d"/>
     <circle cx="240" cy="112" r="9" fill="#3f6fb5"/><circle cx="270" cy="112" r="9" fill="#c0504d"/>
     <text x="262" y="146" text-anchor="middle" font-size="8" fill="#5c4a36">nytt ämne, samma 6 partiklar</text>
     <text x="20" y="188" font-size="8" fill="#5c4a36">Atomerna är desamma – bara grupperingen ändras</text>`),
  caption:
    'I en kemisk reaktion bildas nya ämnen. Antalet atomer av varje slag är detsamma före och efter, men atomerna sitter ihop på ett nytt sätt.',
  readout:
    'Jämför rutorna: räkna atomerna av varje färg och förklara varför massan bevaras trots att ämnena har nya egenskaper.',
  parts: [
    { label: 'reaktanter', text: 'Ämnena som finns före reaktionen.' },
    { label: 'produkter', text: 'De nya ämnen som bildas.' },
    { label: 'massbevarande', text: 'Antalet atomer av varje slag är oförändrat.' },
  ],
};

const losning = {
  title: 'Partiklar i en lösning',
  svg: svg(
    'Bägare med vatten där sockerpartiklar är jämnt utspridda mellan vattenmolekylerna',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <path d="M70 34 V178 H230 V34" fill="none" stroke="#5b8fd6" stroke-width="3"/>
     <rect x="70" y="70" width="160" height="108" fill="#dff0fb"/>
     <line x1="70" y1="70" x2="230" y2="70" stroke="#5b8fd6" stroke-width="2"/>
     <g fill="#3f6fb5">
       <circle cx="94" cy="96" r="5"/><circle cx="130" cy="118" r="5"/><circle cx="176" cy="98" r="5"/>
       <circle cx="208" cy="130" r="5"/><circle cx="110" cy="150" r="5"/><circle cx="160" cy="158" r="5"/>
       <circle cx="200" cy="82" r="5"/><circle cx="146" cy="82" r="5"/><circle cx="86" cy="122" r="5"/>
     </g>
     <g fill="#c98a2e">
       <rect x="116" y="104" width="10" height="10" rx="2"/><rect x="182" y="140" width="10" height="10" rx="2"/>
       <rect x="146" y="134" width="10" height="10" rx="2"/><rect x="96" y="166" width="10" height="10" rx="2"/>
       <rect x="212" y="104" width="10" height="10" rx="2"/>
     </g>
     <text x="150" y="28" text-anchor="middle" font-size="9" fill="#31618f">bägare med vatten</text>
     <text x="246" y="112" font-size="8" fill="#31618f">vattenmolekyler</text>
     <text x="246" y="126" font-size="8" fill="#a5701f">sockerpartiklar</text>
     <text x="20" y="192" font-size="8" fill="#4a5a6a">Jämnt fördelade partiklar = lösning</text>`),
  caption:
    'I en lösning är partiklarna av det upplösta ämnet jämnt utspridda mellan lösningsmedlets partiklar. Blandningen är genomskinlig och partiklarna sjunker inte.',
  readout:
    'Förklara skillnaden mellan lösning och suspension, vad som händer när lösningen blir mättad och hur temperatur påverkar lösligheten.',
  parts: [
    { label: 'lösningsmedel', text: 'Ämnet som löser upp, oftast vatten.' },
    { label: 'löst ämne', text: 'Ämnet som fördelas som partiklar i lösningen.' },
    { label: 'mättad lösning', text: 'Lösning där inget mer kan lösas vid den temperaturen.' },
  ],
};

const filtrering = {
  title: 'Filtrering av en suspension',
  svg: svg(
    'Hällning genom tratt med filterpapper där fasta partiklar stannar och klar vätska rinner ned',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfaf7" stroke="#e6ddc6"/>
     <path d="M96 40 H204 L162 104 H138 Z" fill="#ffffff" stroke="#8a7358" stroke-width="2"/>
     <path d="M140 62 H160 L152 96 H148 Z" fill="#efe3cf"/>
     <path d="M162 104 V128" stroke="#8a7358" stroke-width="3"/>
     <rect x="112" y="132" width="100" height="54" rx="4" fill="#eef6fb" stroke="#8fbdd8" stroke-width="2"/>
     <rect x="112" y="132" width="100" height="20" fill="#d9cfbc"/>
     <circle cx="130" cy="58" r="4" fill="#b08a4a"/><circle cx="150" cy="72" r="4" fill="#b08a4a"/>
     <circle cx="172" cy="56" r="4" fill="#b08a4a"/><circle cx="160" cy="86" r="4" fill="#b08a4a"/>
     <text x="150" y="30" text-anchor="middle" font-size="9" fill="#5c4a36">blandning hälls i tratten</text>
     <text x="216" y="80" font-size="8" fill="#8a6b2f">fasta partiklar stannar i filtret</text>
     <text x="216" y="150" font-size="8" fill="#31618f">klar vätska = filtrat</text>
     <text x="20" y="198" font-size="8" fill="#5c4a36">Filtret släpper igenom vätska men håller kvar fasta partiklar</text>`),
  caption:
    'Vid filtrering hälls blandningen genom ett filter. Fasta partiklar stannar i filterpapperet medan vätskan passerar och samlas som filtrat.',
  readout:
    'Avgör när filtrering fungerar (suspension) och när den inte gör det (lösning), samt vilken metod som passar för att separera två vätskor.',
  parts: [
    { label: 'filter', text: 'Poröst material som håller kvar fasta partiklar.' },
    { label: 'filtrat', text: 'Vätskan som passerat filtret.' },
    { label: 'rest', text: 'Det som stannar kvar i filtret.' },
  ],
};

const vattenkretslopp = {
  title: 'Vattnets kretslopp',
  svg: svg(
    'Hav, avdunstning, moln, nederbörd, grundvatten och transpiration i ett kretslopp',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <rect x="4" y="150" width="332" height="56" fill="#dff0fb"/>
     <path d="M4 150 q60 -14 120 0 t120 0 t92 0 V206 H4 Z" fill="#a8d5f2"/>
     <text x="40" y="176" font-size="9" fill="#1f5378">hav</text>
     <ellipse cx="140" cy="44" rx="38" ry="16" fill="#eef6fb" stroke="#8fbdd8"/>
     <ellipse cx="180" cy="38" rx="28" ry="14" fill="#eef6fb" stroke="#8fbdd8"/>
     <text x="160" y="24" text-anchor="middle" font-size="9" fill="#31618f">moln</text>
     <g stroke="#2f6fb0" stroke-width="2" fill="none">
       <path d="M60 128 C70 96, 100 80, 126 56"/><path d="M126 56 l-8 2 4 8 z" fill="#2f6fb0"/>
       <path d="M150 58 C170 84, 200 104, 232 128"/><path d="M232 128 l-2 -8 -8 4 z" fill="#2f6fb0"/>
       <path d="M240 74 C262 96, 280 112, 296 126"/><path d="M296 126 l-2 -8 -8 3 z" fill="#2f6fb0"/>
     </g>
     <text x="66" y="112" font-size="8" fill="#2f6fb0">avdunstning</text>
     <text x="196" y="112" font-size="8" fill="#2f6fb0">nederbörd</text>
     <path d="M96 150 v22" stroke="#5b8fd6" stroke-width="2"/>
     <path d="M96 172 l-4 -8 h8 z" fill="#5b8fd6"/>
     <text x="24" y="144" font-size="8" fill="#1f5378">grundvatten</text>
     <path d="M268 150 v-16" stroke="#4f8f57" stroke-width="2"/>
     <path d="M268 134 l-4 8 h8 z" fill="#4f8f57"/>
     <rect x="256" y="112" width="24" height="24" fill="#dff0d9" stroke="#4f8f57"/>
     <text x="288" y="106" font-size="8" fill="#2f6b47">transpiration</text>
     <text x="20" y="196" font-size="8" fill="#1f5378">Samma vatten cirkulerar – det försvinner inte</text>`),
  caption:
    'Vatten avdunstar från hav och mark, bildar moln, faller som nederbörd och rinner tillbaka via mark, grundvatten och vattendrag. Växterna lämnar också ifrån sig vattenånga genom transpiration.',
  readout:
    'Följ en vattendroppe genom alla steg, förklara vad som driver avdunstningen och varför mängden vatten på jorden är i stort sett konstant.',
  parts: [
    { label: 'avdunstning', text: 'Vatten övergår till gas när det värms upp.' },
    { label: 'kondensering', text: 'Vattenånga kyls och bildar små droppar i molnen.' },
    { label: 'nederbörd', text: 'Regn eller snö som faller tillbaka till marken.' },
    { label: 'grundvatten', text: 'Vatten som trängt ned i marken och lagras där.' },
  ],
};

const atervinning = {
  title: 'Materialets kretslopp vid återvinning',
  svg: svg(
    'Cirkel från råvara via produkt och insamling till ny råvara',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbf4" stroke="#d8e6cf"/>
     <circle cx="170" cy="104" r="62" fill="none" stroke="#8aa87f" stroke-width="2" stroke-dasharray="6 5"/>
     <rect x="126" y="24" width="88" height="30" rx="6" fill="#eef2e8" stroke="#7c9a71"/>
     <text x="170" y="43" text-anchor="middle" font-size="9" fill="#3f5f37">råvara</text>
     <rect x="240" y="88" width="86" height="30" rx="6" fill="#fdf0e8" stroke="#c47a4a"/>
     <text x="283" y="107" text-anchor="middle" font-size="9" fill="#8f4f24">produkt</text>
     <rect x="126" y="150" width="88" height="30" rx="6" fill="#eef4fb" stroke="#5b7bb5"/>
     <text x="170" y="169" text-anchor="middle" font-size="9" fill="#33507f">insamling</text>
     <rect x="18" y="88" width="90" height="30" rx="6" fill="#f5eef9" stroke="#7a5bb5"/>
     <text x="63" y="107" text-anchor="middle" font-size="9" fill="#5f3c80">återvinning</text>
     <g fill="#8aa87f">
       <path d="M214 39 l10 6 -10 6 z"/><path d="M283 118 l-4 10 -8 -6 z"/>
       <path d="M170 150 l-8 -6 8 -6 z"/><path d="M63 88 l6 -10 6 10 z"/>
     </g>
     <text x="20" y="196" font-size="8" fill="#3f5f37">Återvinning ersätter ny råvara och sparar energi</text>`),
  caption:
    'I ett materialkretslopp blir en använd produkt råvara igen. Återvinning minskar behovet av att bryta ny råvara och sparar ofta mycket energi jämfört med att tillverka materialet från grunden.',
  readout:
    'Förklara varför sortering är avgörande, vad som skiljer materialåtervinning från energiåtervinning och vilka material som är svåra att återvinna.',
  parts: [
    { label: 'råvara', text: 'Material som tas från naturen, till exempel malm eller olja.' },
    { label: 'materialåtervinning', text: 'Materialet smälts om eller bearbetas till nytt material.' },
    { label: 'energiåtervinning', text: 'Materialet bränns och energin används, men materialet försvinner.' },
  ],
};

const faropiktogram = {
  title: 'Faropiktogram på kemikalier',
  svg: svg(
    'Fyra rödramade faropiktogram: brandfarligt, frätande, giftigt och miljöfarligt',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fffdfa" stroke="#e6ddc6"/>
     <g stroke="#c0392b" stroke-width="3" fill="#ffffff">
       <path d="M46 34 h52 l26 45 -26 45 h-52 l-26 -45 z"/>
       <path d="M136 34 h52 l26 45 -26 45 h-52 l-26 -45 z"/>
       <path d="M226 34 h52 l26 45 -26 45 h-52 l-26 -45 z"/>
     </g>
     <path d="M58 96 q8 -26 20 -30 q-4 18 10 30 q6 16 -10 18 q-18 0 -20 -18 z" fill="#c0392b"/>
     <path d="M150 60 v34 M150 104 v6" stroke="#c0392b" stroke-width="4"/>
     <path d="M150 116 l10 14 h-20 z" fill="#c0392b"/>
     <circle cx="236" cy="70" r="9" fill="#c0392b"/>
     <path d="M236 84 v22 M236 92 l-12 10 M236 92 l12 10" stroke="#c0392b" stroke-width="4"/>
     <text x="46" y="150" text-anchor="middle" font-size="8" fill="#7a2a22">brandfarligt</text>
     <text x="150" y="150" text-anchor="middle" font-size="8" fill="#7a2a22">frätande</text>
     <text x="236" y="150" text-anchor="middle" font-size="8" fill="#7a2a22">giftigt</text>
     <rect x="264" y="54" width="44" height="44" rx="4" fill="#ffffff" stroke="#c0392b" stroke-width="3"/>
     <path d="M272 90 q6 -14 12 -8 q4 6 10 -6 q6 10 12 2" fill="none" stroke="#2f6f4f" stroke-width="3"/>
     <text x="286" y="150" text-anchor="middle" font-size="8" fill="#7a2a22">miljöfarligt</text>
     <text x="20" y="176" font-size="8" fill="#5c4a36">Piktogrammen är rödramade och gäller hela EU</text>
     <text x="20" y="192" font-size="8" fill="#5c4a36">Läs alltid texten på etiketten före användning</text>`),
  caption:
    'Faropiktogram är rödramade symboler som varnar för kemikaliers risker. De är gemensamma inom EU och sitter alltid tillsammans med en text om faror och skyddsåtgärder.',
  readout:
    'Koppla varje piktogram till en konkret risk, förklara varför flera piktogram kan sitta på samma flaska och vilken skyddsutrustning som krävs.',
  parts: [
    { label: 'brandfarligt', text: 'Ämnet kan antändas lätt, till exempel etanol.' },
    { label: 'frätande', text: 'Ämnet skadar hud och ögon, till exempel starka syror och baser.' },
    { label: 'giftigt', text: 'Ämnet kan skada hälsan även i små mängder.' },
    { label: 'miljöfarligt', text: 'Ämnet skadar organismer i vatten och mark.' },
  ],
};

const massaTyngd = {
  title: 'Massa och tyngd mäts olika',
  svg: svg(
    'Balansvåg som visar massa i kilogram och dynamometer som visar tyngd i newton',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfaf7" stroke="#e6ddc6"/>
     <line x1="60" y1="60" x2="180" y2="60" stroke="#8a7358" stroke-width="3"/>
     <line x1="120" y1="60" x2="120" y2="120" stroke="#8a7358" stroke-width="3"/>
     <path d="M96 120 h48 l-8 18 h-32 z" fill="#e8d5bb" stroke="#8a7358"/>
     <line x1="60" y1="60" x2="60" y2="86" stroke="#8a7358" stroke-width="2"/>
     <rect x="44" y="86" width="32" height="20" rx="3" fill="#cfe0ea" stroke="#5b8fd6"/>
     <text x="60" y="100" text-anchor="middle" font-size="8" fill="#31618f">1 kg</text>
     <line x1="180" y1="60" x2="180" y2="86" stroke="#8a7358" stroke-width="2"/>
     <rect x="164" y="86" width="32" height="20" rx="3" fill="#dfe8d4" stroke="#5b9b6f"/>
     <text x="180" y="100" text-anchor="middle" font-size="8" fill="#2f6b47">1 kg</text>
     <text x="120" y="156" text-anchor="middle" font-size="9" fill="#5c4a36">balansvåg: massa i kg</text>
     <rect x="240" y="40" width="10" height="60" rx="4" fill="#cfd6df" stroke="#7a8695"/>
     <circle cx="245" cy="42" r="10" fill="#ffffff" stroke="#7a8695"/>
     <path d="M245 52 v6" stroke="#7a8695" stroke-width="2"/>
     <rect x="232" y="100" width="26" height="20" rx="3" fill="#fdf0e8" stroke="#c47a4a"/>
     <line x1="245" y1="120" x2="245" y2="140" stroke="#7a8695" stroke-width="2"/>
     <rect x="234" y="140" width="22" height="24" rx="3" fill="#e8d5bb" stroke="#8a7358"/>
     <text x="270" y="126" font-size="8" fill="#8f4f24">9,8 N</text>
     <text x="270" y="70" font-size="8" fill="#4a5a6a">dynamometer</text>
     <text x="24" y="186" font-size="8" fill="#5c4a36">Samma föremål: massan är 1 kg och tyngden är ca 9,8 N på jorden</text>`),
  caption:
    'Massan är hur mycket materia föremålet innehåller och mäts i kilogram med en balansvåg. Tyngden är den kraft som jorden drar föremålet med och mäts i newton med en dynamometer.',
  readout:
    'Förklara varför massan är densamma på månen men tyngden mindre, och räkna ut tyngden för en massa på 2 kg med 9,8 N per kg.',
  parts: [
    { label: 'massa (m)', text: 'Mängden materia, mäts i kilogram, kg.' },
    { label: 'tyngd (F)', text: 'Dragningskraften från jorden, mäts i newton, N.' },
    { label: 'tyngdacceleration (g)', text: 'Ungefär 9,8 N per kg nära jordens yta.' },
  ],
};

const skugga = {
  title: 'Skugga från en punktformig ljuskälla',
  svg: svg(
    'Ljusstrålar från en lampa som träffar ett föremål och bildar en skugga på en skärm',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fffdf6" stroke="#e6ddc6"/>
     <circle cx="46" cy="104" r="14" fill="#ffe9a8" stroke="#d9b43e" stroke-width="2"/>
     <text x="46" y="80" text-anchor="middle" font-size="8" fill="#8a6b1f">lampa</text>
     <rect x="140" y="80" width="26" height="48" fill="#c9b79c" stroke="#8a7358" stroke-width="2"/>
     <text x="153" y="74" text-anchor="middle" font-size="8" fill="#5c4a36">föremål</text>
     <g stroke="#d9b43e" stroke-width="1.6" fill="none">
       <line x1="58" y1="96" x2="300" y2="42"/>
       <line x1="58" y1="112" x2="300" y2="166"/>
       <line x1="140" y1="104" x2="300" y2="104"/>
     </g>
     <line x1="300" y1="20" x2="300" y2="186" stroke="#b9a98f" stroke-width="2"/>
     <rect x="300" y="42" width="6" height="124" fill="#8a7f6d"/>
     <text x="286" y="200" text-anchor="end" font-size="8" fill="#5c4a36">skärm</text>
     <text x="240" y="112" font-size="8" fill="#8a6b1f">skugga</text>
     <text x="20" y="186" font-size="8" fill="#5c4a36">Skuggan blir större när föremålet flyttas närmare lampan</text>`),
  caption:
    'Ljuset går rakt fram från lampan. Där föremålet stoppar ljuset bildas en skugga på skärmen, och skuggans form följer föremålets form.',
  readout:
    'Förklara varför skuggan blir större när föremålet flyttas mot ljuset och varför en skugga har en mörk kärna och en ljusare kant.',
  parts: [
    { label: 'ljuskälla', text: 'Föremål som sänder ut ljus, till exempel en lampa eller solen.' },
    { label: 'ogenomskinlig', text: 'Material som ljuset inte kan passera, till exempel en bok.' },
    { label: 'skugga', text: 'Området bakom föremålet dit ljuset inte når.' },
  ],
};

const ljudvag = {
  title: 'Ljud som tryckvågor i luften',
  svg: svg(
    'Högtalare som sänder ut täta och glesa luftpartiklar och en trumhinna som tar emot',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfaf9" stroke="#e6e0da"/>
     <rect x="24" y="78" width="36" height="52" rx="4" fill="#cfd6df" stroke="#7a8695"/>
     <path d="M60 88 l18 16 -18 16 z" fill="#7a8695"/>
     <text x="42" y="70" text-anchor="middle" font-size="8" fill="#4a4a5a">högtalare</text>
     <g fill="#7a8695">
       <circle cx="96" cy="104" r="3"/><circle cx="96" cy="86" r="3"/><circle cx="96" cy="122" r="3"/>
       <circle cx="112" cy="104" r="3"/><circle cx="112" cy="86" r="3"/><circle cx="112" cy="122" r="3"/>
       <circle cx="136" cy="104" r="3"/><circle cx="136" cy="86" r="3"/><circle cx="136" cy="122" r="3"/>
       <circle cx="160" cy="104" r="3"/><circle cx="160" cy="86" r="3"/><circle cx="160" cy="122" r="3"/>
       <circle cx="184" cy="104" r="3"/><circle cx="184" cy="86" r="3"/><circle cx="184" cy="122" r="3"/>
     </g>
     <g fill="#b9c4ce">
       <circle cx="126" cy="95" r="3"/><circle cx="126" cy="113" r="3"/>
       <circle cx="150" cy="95" r="3"/><circle cx="150" cy="113" r="3"/>
       <circle cx="174" cy="95" r="3"/><circle cx="174" cy="113" r="3"/>
     </g>
     <path d="M196 60 q10 44 0 88" fill="none" stroke="#c0504d" stroke-width="2"/>
     <path d="M210 66 q8 38 0 76" fill="none" stroke="#d0908a" stroke-width="2"/>
     <text x="238" y="70" font-size="8" fill="#a33f3c">tät luft</text>
     <text x="238" y="140" font-size="8" fill="#5b7bb5">gles luft</text>
     <text x="20" y="186" font-size="8" fill="#4a4a5a">Ljud behöver ett medium – i vakuum hörs ingenting</text>`),
  caption:
    'En högtalare får luftpartiklarna att svänga fram och tillbaka. Områden med tätt packade partiklar och områden med glesare partiklar bildar en tryckvåg som färdas genom luften.',
  readout:
    'Förklara vad frekvens och amplitud betyder i bilden, varför ljud behöver luft eller annat material och hur ljudets hastighet skiljer sig i luft och vatten.',
  parts: [
    { label: 'tryckvåg', text: 'Områden av tätare och glesare partiklar som rör sig genom luften.' },
    { label: 'frekvens', text: 'Antal svängningar per sekund, mäts i hertz, Hz.' },
    { label: 'amplitud', text: 'Storleken på svängningen, bestämmer ljudstyrkan.' },
  ],
};

const varmeledning = {
  title: 'Värmeledning genom en metallsked',
  svg: svg(
    'Skedskaft av metall i varm dryck där värme leds uppåt och handtaget blir varmt, med isolerande trähandtag',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfaf6" stroke="#e6ddc6"/>
     <path d="M40 120 H180 Q200 120 200 138 Q200 156 180 156 H40 Z" fill="#f6e0c2" stroke="#c47a4a" stroke-width="2"/>
     <text x="110" y="146" text-anchor="middle" font-size="8" fill="#8f4f24">varm dryck 80 °C</text>
     <rect x="150" y="52" width="14" height="80" rx="6" fill="#cfd6df" stroke="#7a8695"/>
     <text x="196" y="52" font-size="8" fill="#4a4a5a">metallskaft</text>
     <rect x="200" y="40" width="60" height="16" rx="7" fill="#c9a26a" stroke="#8a6b3f"/>
     <text x="230" y="32" text-anchor="middle" font-size="8" fill="#7a5a2f">trähandtag</text>
     <g fill="#c0504d">
       <circle cx="157" cy="120" r="4"/><circle cx="157" cy="104" r="4"/>
       <circle cx="157" cy="88" r="3"/><circle cx="157" cy="72" r="2.5"/>
     </g>
     <path d="M170 112 q18 -22 34 -46" fill="none" stroke="#c0504d" stroke-width="2" stroke-dasharray="5 4"/>
     <path d="M204 66 l-8 0 4 -8 z" fill="#c0504d"/>
     <text x="176" y="182" font-size="8" fill="#a33f3c">energi leds från varmt till kallt</text>
     <text x="24" y="182" font-size="8" fill="#5c4a36">Trä isolerar och håller handtaget svalt</text>`),
  caption:
    'Värme leds genom metallen från den varma änden mot den kallare. Partiklarna i metallen vibrerar kraftigare och för vibrationen vidare. Trähandtaget leder värme dåligt och skyddar handen.',
  readout:
    'Förklara varför metall känns kall att ta i, varför träisolering fungerar och varför värmen alltid går från varmt till kallt.',
  parts: [
    { label: 'värmeledning', text: 'Värme som flyttas genom ett material genom partiklarnas vibrationer.' },
    { label: 'isolator', text: 'Material som leder värme dåligt, till exempel trä eller luft.' },
    { label: 'värmeströmning', text: 'Energi rör sig alltid från varmare till kallare område.' },
  ],
};

const manfas = {
  title: 'Månens faser sedda från jorden',
  svg: svg(
    'Solen till vänster, jorden i mitten och fyra månlägen med halva ytan belyst',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f8f9fd" stroke="#d8dcf0"/>
     <circle cx="24" cy="104" r="12" fill="#ffe9a8" stroke="#d9b43e" stroke-width="2"/>
     <text x="24" y="80" text-anchor="middle" font-size="8" fill="#8a6b1f">solen</text>
     <circle cx="166" cy="104" r="20" fill="#cfe0ea" stroke="#5b8fd6" stroke-width="2"/>
     <text x="166" y="132" text-anchor="middle" font-size="8" fill="#31618f">jorden</text>
     <g>
       <circle cx="60" cy="46" r="9" fill="#e8e8ee" stroke="#8a8a9a"/><path d="M51 46 a9 9 0 0 0 18 0 z" fill="#f5f5f8"/>
       <text x="60" y="30" text-anchor="middle" font-size="7" fill="#4a4a5a">nysmåne</text>
       <circle cx="272" cy="46" r="9" fill="#8a8a9a" stroke="#6a6a7a"/>
       <text x="272" y="30" text-anchor="middle" font-size="7" fill="#4a4a5a">fullmåne</text>
       <circle cx="60" cy="162" r="9" fill="#8a8a9a" stroke="#6a6a7a"/>
       <text x="60" y="186" text-anchor="middle" font-size="7" fill="#4a4a5a">fullmåne</text>
       <circle cx="272" cy="162" r="9" fill="#e8e8ee" stroke="#8a8a9a"/><path d="M263 162 a9 9 0 0 1 18 0 z" fill="#f5f5f8"/>
       <text x="272" y="186" text-anchor="middle" font-size="7" fill="#4a4a5a">nysmåne</text>
     </g>
     <text x="166" y="196" text-anchor="middle" font-size="8" fill="#4a4a5a">Halva månen är alltid belyst – vi ser olika delar</text>`),
  caption:
    'Månen är alltid till hälften belyst av solen. När månen rör sig runt jorden ser vi olika delar av den belysta halvan, och det är det vi kallar månens faser.',
  readout:
    'Förklara varför det är fullmåne respektive nysmåne, och varför månens fas inte beror på jordens skugga.',
  parts: [
    { label: 'rotation', text: 'Jordens snurrning kring sin egen axel, ger dag och natt.' },
    { label: 'kretslopp', text: 'Månens rörelse runt jorden, tar omkring 29,5 dygn.' },
    { label: 'månfas', text: 'Den del av månens belysta halva som syns från jorden.' },
  ],
};

const vaxterDelar = {
  title: 'Kärlväxtens delar och deras uppgifter',
  svg: svg(
    'Växt med blomma, blad, stjälk och rot med namngivna delar och pilar för vattnets väg',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f6fbf4" stroke="#cfe3cf"/>
     <line x1="120" y1="186" x2="120" y2="66" stroke="#5b8a4a" stroke-width="4"/>
     <circle cx="120" cy="52" r="14" fill="#f3c9d8" stroke="#c77f9c" stroke-width="2"/>
     <circle cx="120" cy="52" r="5" fill="#e0b23c"/>
     <text x="76" y="34" font-size="8" fill="#8a4b63">blomma</text>
     <path d="M120 98 q-38 -14 -44 8 q30 16 44 -8 z" fill="#8fc07a" stroke="#4f8f57"/>
     <path d="M120 124 q38 -14 44 8 q-30 16 -44 -8 z" fill="#8fc07a" stroke="#4f8f57"/>
     <text x="196" y="120" font-size="8" fill="#2f6b47">blad</text>
     <text x="132" y="112" font-size="8" fill="#2f6b47">stjälk</text>
     <g stroke="#3f6fb5" stroke-width="2" fill="none">
       <line x1="120" y1="176" x2="120" y2="76"/>
       <path d="M120 76 l-3 8 h6 z" fill="#3f6fb5"/>
     </g>
     <text x="132" y="150" font-size="8" fill="#31618f">vatten uppåt</text>
     <g stroke="#8a7358" stroke-width="2" fill="none">
       <path d="M120 186 q-28 4 -34 12"/><path d="M120 186 q28 4 34 12"/>
       <path d="M110 186 q-14 8 -16 14"/><path d="M130 186 q14 8 16 14"/>
     </g>
     <text x="176" y="200" font-size="8" fill="#5c4a36">rot: vatten och mineralämnen</text>
     <text x="20" y="196" font-size="8" fill="#2f6b47">Fotosyntes i blad, transport i stjälk, upptag i rot</text>`),
  caption:
    'Kärlväxten har blomma för fortplantning, blad för fotosyntes, stjälk för transport och rot för upptag av vatten och mineralämnen. Alla delar arbetar tillsammans.',
  readout:
    'Förklara vilken del som gör vad, hur vattnet tar sig från rot till blad och vad som händer med växten om bladen skuggas.',
  parts: [
    { label: 'blad', text: 'Här sitter klorofyllet som fångar ljuset och gör fotosyntesen.' },
    { label: 'stjälk', text: 'Transporterar vatten uppåt och socker nedåt, och håller upp bladen mot ljuset.' },
    { label: 'rot', text: 'Förankrar växten och tar upp vatten och mineralämnen ur marken.' },
    { label: 'klyvöppning', text: 'Liten öppning i bladets undersida där gaser byts ut.' },
  ],
};

const anpassning = {
  title: 'Näbbar och föda – anpassning hos fåglar',
  svg: svg(
    'Tre fågelhuvuden med olika näbbar: fröätare, insektsätare och rovfågel',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf9f4" stroke="#e6ddc6"/>
     <g stroke="#8a7358" stroke-width="2" fill="#e8d5bb">
       <circle cx="60" cy="80" r="20"/>
       <circle cx="180" cy="80" r="20"/>
       <circle cx="296" cy="80" r="20"/>
     </g>
     <path d="M80 74 l20 6 -20 8 z" fill="#c9a26a" stroke="#8a6b3f"/>
     <path d="M200 76 l26 4 -26 6 z" fill="#8a8f99" stroke="#5c6470"/>
     <path d="M316 76 l18 4 -18 6 z" fill="#8a5a3a" stroke="#5c3a24"/>
     <path d="M318 86 q10 6 4 12 q-10 -2 -12 -8 z" fill="#8a5a3a" stroke="#5c3a24"/>
     <text x="60" y="126" text-anchor="middle" font-size="8" fill="#5c4a36">kraftig, kort näbb</text>
     <text x="60" y="138" text-anchor="middle" font-size="8" fill="#5c4a36">frön och nötter</text>
     <text x="180" y="126" text-anchor="middle" font-size="8" fill="#5c4a36">tunn, spetsig näbb</text>
     <text x="180" y="138" text-anchor="middle" font-size="8" fill="#5c4a36">insekter i bark</text>
     <text x="296" y="126" text-anchor="middle" font-size="8" fill="#5c4a36">krokig näbb</text>
     <text x="296" y="138" text-anchor="middle" font-size="8" fill="#5c4a36">rov och slita kött</text>
     <text x="20" y="170" font-size="8" fill="#5c4a36">Näbbens form visar vad fågeln äter</text>
     <text x="20" y="186" font-size="8" fill="#5c4a36">Anpassningen har uppstått genom naturligt urval</text>`),
  caption:
    'Näbbens form är en anpassning till födan. En kraftig näbb kan knäcka frön, en tunn näbb kan plocka insekter ur bark och en krokig näbb kan hålla byte.',
  readout:
    'Koppla varje näbb till en födokälla, förklara varför formen passar uppgiften och vad som händer med populationen om födan försvinner.',
  parts: [
    { label: 'anpassning', text: 'Egenskap som gör att en organism klarar sin miljö bättre.' },
    { label: 'naturligt urval', text: 'Individer med fördelaktiga egenskaper får fler ungar.' },
    { label: 'konkurrens', text: 'Fler individer än vad miljön har resurser för.' },
  ],
};

const organsystem = {
  title: 'Kroppens organsystem i samverkan',
  svg: svg(
    'Kroppssilhuett med hjärta, lungor, matsmältning och muskler samt pilar mellan dem',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fdf8f6" stroke="#e6d8d2"/>
     <path d="M120 22 q22 0 22 24 v22 q0 10 10 18 q18 14 18 40 v60 q0 12 -12 12 h-76 q-12 0 -12 -12 v-60 q0 -26 18 -40 q10 -8 10 -18 v-22 q0 -24 22 -24 z" fill="#f3e4de" stroke="#c9a79a" stroke-width="2"/>
     <path d="M114 66 q10 -10 18 0 q8 -10 18 0 q6 12 -18 24 q-24 -12 -18 -24 z" fill="#c0504d"/>
     <text x="150" y="72" font-size="8" fill="#a33f3c">hjärta</text>
     <path d="M100 78 q-14 6 -8 22 q14 -2 18 -14 z" fill="#e8b7c9" stroke="#c77f9c"/>
     <path d="M140 78 q14 6 8 22 q-14 -2 -18 -14 z" fill="#e8b7c9" stroke="#c77f9c"/>
     <text x="40" y="112" font-size="8" fill="#8a4b63">lungor</text>
     <path d="M112 112 q10 8 20 0 q6 18 -10 30 q-16 -12 -10 -30 z" fill="#e0c9a8" stroke="#b08a4a"/>
     <text x="150" y="128" font-size="8" fill="#8a6b2f">magsäck</text>
     <path d="M108 146 q16 8 28 0 M106 162 q16 8 32 0" stroke="#b08a4a" stroke-width="5" fill="none"/>
     <text x="150" y="162" font-size="8" fill="#8a6b2f">tarm</text>
     <g stroke="#5b7bb5" stroke-width="2" fill="none">
       <path d="M186 76 q22 -18 44 -8"/><path d="M230 68 l-8 -1 2 -8 z" fill="#5b7bb5"/>
       <path d="M186 140 q24 6 44 -32"/>
     </g>
     <text x="200" y="52" font-size="8" fill="#33507f">syre till cellerna</text>
     <text x="200" y="176" font-size="8" fill="#33507f">näring till cellerna</text>
     <text x="20" y="196" font-size="8" fill="#5c4a36">Inget organsystem arbetar ensamt</text>`),
  caption:
    'Kroppens organsystem är kopplade till varandra: lungorna hämtar syre, hjärtat pumpar blodet, matsmältningen tar upp näring och cellerna använder båda delarna.',
  readout:
    'Förklara vad som händer i kroppen vid ansträngning och vilka system som då samverkar, samt vad begreppet homeostas betyder.',
  parts: [
    { label: 'organ', text: 'Del av kroppen med en bestämd uppgift, till exempel hjärtat.' },
    { label: 'vävnad', text: 'Grupp av liknande celler med samma uppgift.' },
    { label: 'homeostas', text: 'Kroppens strävan att hålla inre miljö stabil.' },
  ],
};

const matsmaltning = {
  title: 'Matsmältningens väg genom kroppen',
  svg: svg(
    'Schematisk bild av matstrupe, magsäck, tunntarm och grovtarm med pilar för matens väg',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fdf8f4" stroke="#e6d8cf"/>
     <path d="M76 30 v54" stroke="#c9a79a" stroke-width="10" fill="none"/>
     <text x="86" y="40" font-size="8" fill="#8a4b3c">matstrupe</text>
     <path d="M76 84 q-16 4 -14 22 q2 20 20 22 q20 2 24 -18 q2 -18 -14 -26 z" fill="#e8c9b7" stroke="#b0897a" stroke-width="2"/>
     <text x="100" y="106" font-size="8" fill="#8a4b3c">magsäck</text>
     <path d="M86 128 q30 4 34 22 q4 20 -16 28 q-18 8 -26 -6" stroke="#b0897a" stroke-width="8" fill="none"/>
     <text x="120" y="140" font-size="8" fill="#8a4b3c">tunntarm</text>
     <path d="M96 178 h64 q12 0 12 -10" stroke="#a88a6a" stroke-width="10" fill="none"/>
     <text x="150" y="196" font-size="8" fill="#6b543f">grovtarm</text>
     <g stroke="#5b7bb5" stroke-width="2" fill="none">
       <path d="M150 116 q26 -8 44 -26"/><path d="M194 90 l-8 0 3 -8 z" fill="#5b7bb5"/>
       <path d="M150 150 q26 6 44 -8"/><path d="M194 142 l-8 1 2 -8 z" fill="#5b7bb5"/>
     </g>
     <text x="206" y="76" font-size="8" fill="#33507f">näring till blodet</text>
     <text x="206" y="150" font-size="8" fill="#33507f">vatten återtas</text>
     <text x="20" y="196" font-size="8" fill="#6b543f">Nedbrytning sker med enzymer, upptag sker i tunntarmen</text>`),
  caption:
    'Maten passerar matstrupe, magsäck, tunntarm och grovtarm. I tunntarmen bryts näringsämnena ned till så små delar att de kan tas upp i blodet.',
  readout:
    'Förklara varför tarmluddet ger stor yta, vilka enzymer som verkar var och varför galla behövs för fettnedbrytning.',
  parts: [
    { label: 'matsmältning', text: 'Nedbrytning av mat till upptagbara ämnen.' },
    { label: 'enzym', text: 'Ämne som snabbar på nedbrytningen utan att förbrukas.' },
    { label: 'tarmludd', text: 'Små utskott i tunntarmen som ger stor upptagsyta.' },
  ],
};

const blodomlopp = {
  title: 'Blodomloppet: lungkrets och kroppskrets',
  svg: svg(
    'Hjärta i mitten med lungor till vänster och kroppens vävnader till höger, syrerikt blod rött och syrefattigt blått',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fdf7f8" stroke="#e8d2d6"/>
     <path d="M150 76 q12 -12 22 0 q10 -12 22 0 q8 18 -22 34 q-30 -16 -22 -34 z" fill="#c0504d"/>
     <text x="172" y="122" text-anchor="middle" font-size="8" fill="#a33f3c">hjärta</text>
     <path d="M56 58 q-16 8 -8 30 q16 -2 22 -18 z" fill="#e8b7c9" stroke="#c77f9c"/>
     <path d="M56 108 q-16 8 -8 30 q16 -2 22 -18 z" fill="#e8b7c9" stroke="#c77f9c"/>
     <text x="40" y="96" font-size="8" fill="#8a4b63">lungor</text>
     <g stroke="#c0392b" stroke-width="2" fill="none">
       <path d="M74 80 q30 -14 60 -6"/><path d="M134 74 l-7 -3 2 -7 z" fill="#c0392b"/>
     </g>
     <g stroke="#3f6fb5" stroke-width="2" fill="none">
       <path d="M150 96 q-40 6 -70 18"/><path d="M80 114 l7 -3 -2 -7 z" fill="#3f6fb5"/>
     </g>
     <g stroke="#c0392b" stroke-width="2" fill="none">
       <path d="M196 84 q40 -6 76 -8"/><path d="M272 76 l-7 -3 2 -7 z" fill="#c0392b"/>
     </g>
     <g stroke="#3f6fb5" stroke-width="2" fill="none">
       <path d="M272 100 q-40 0 -76 -6"/><path d="M196 94 l7 -3 -2 -7 z" fill="#3f6fb5"/>
     </g>
     <rect x="276" y="62" width="40" height="44" rx="6" fill="#f3e4de" stroke="#c9a79a"/>
     <text x="296" y="120" text-anchor="middle" font-size="8" fill="#5c4a36">kroppens celler</text>
     <text x="90" y="66" font-size="7" fill="#a33f3c">syrerikt</text>
     <text x="90" y="128" font-size="7" fill="#2f5a9a">syrefattigt</text>
     <text x="20" y="188" font-size="8" fill="#5c4a36">Lilla kretsen: hjärta–lungor. Stora kretsen: hjärta–kropp</text>
     <text x="20" y="198" font-size="8" fill="#5c4a36">Två kretsar gör att blodet får nytt syre innan det går ut i kroppen</text>`),
  caption:
    'Blodet går i två kretsar. I lungkretsen hämtar det syre i lungorna, i kroppskretsen lämnar det syre och näring till cellerna och tar upp koldioxid.',
  readout:
    'Förklara varför blodet passerar hjärtat två gånger per varv, skillnaden mellan artär och ven och var gasutbytet sker.',
  parts: [
    { label: 'lungkrets', text: 'Blodets väg mellan hjärta och lungor, där syre tas upp.' },
    { label: 'kroppskrets', text: 'Blodets väg mellan hjärta och kroppens vävnader.' },
    { label: 'kapillär', text: 'Hårfint blodkärl där utbytet med cellerna sker.' },
    { label: 'hemoglobin', text: 'Ämne i röda blodkroppar som binder syre.' },
  ],
};

const foster = {
  title: 'Fostrets utveckling under graviditeten',
  svg: svg(
    'Tre stadier: cellklump, foster med tydliga anlag och färdigt foster i livmodern',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fdf7f8" stroke="#e8d2d6"/>
     <circle cx="56" cy="96" r="26" fill="#fbe9ee" stroke="#c77f9c" stroke-width="2"/>
     <g fill="#e8a5bb">
       <circle cx="48" cy="90" r="6"/><circle cx="62" cy="88" r="6"/><circle cx="54" cy="102" r="6"/>
       <circle cx="66" cy="102" r="6"/>
     </g>
     <text x="56" y="140" text-anchor="middle" font-size="8" fill="#8a4b63">vecka 1–4</text>
     <text x="56" y="152" text-anchor="middle" font-size="7" fill="#8a4b63">celldelning</text>
     <path d="M144 72 q26 0 26 30 q0 26 -26 26 q-22 0 -22 -24 q0 -22 22 -32 z" fill="#fbe9ee" stroke="#c77f9c" stroke-width="2"/>
     <circle cx="150" cy="92" r="9" fill="#e8a5bb"/>
     <path d="M138 108 q10 12 -4 20" stroke="#c77f9c" stroke-width="3" fill="none"/>
     <text x="144" y="152" text-anchor="middle" font-size="8" fill="#8a4b63">vecka 8</text>
     <text x="144" y="164" text-anchor="middle" font-size="7" fill="#8a4b63">anlag bildas</text>
     <path d="M250 60 q40 0 40 44 q0 36 -40 36 q-34 0 -34 -36 q0 -34 34 -44 z" fill="#fbe9ee" stroke="#c77f9c" stroke-width="2"/>
     <path d="M250 78 q18 10 14 34 q-4 18 -22 14 q-18 -4 -14 -24 q4 -18 22 -24 z" fill="#e8a5bb"/>
     <path d="M262 104 q10 12 4 26" stroke="#c77f9c" stroke-width="2" fill="none"/>
     <text x="250" y="164" text-anchor="middle" font-size="8" fill="#8a4b63">vecka 20–40</text>
     <text x="250" y="176" text-anchor="middle" font-size="7" fill="#8a4b63">organen mognar</text>
     <text x="20" y="192" font-size="8" fill="#6b4a55">Näring och syre kommer via moderkakan och navelsträngen</text>`),
  caption:
    'Från befruktning till förlossning delar cellen sig, anlagen till organ bildas och fostret mognar. Näring och syre överförs från mamman genom moderkakan och navelsträngen.',
  readout:
    'Förklara vad som sker i varje trimester, vilken roll moderkakan har och varför alkohol och vissa läkemedel påverkar fostret.',
  parts: [
    { label: 'befruktning', text: 'Äggcell och spermie smälter samman till en zygot.' },
    { label: 'moderkaka', text: 'Organ som för över näring och syre mellan mamma och foster.' },
    { label: 'trimester', text: 'Graviditetens tre perioder om cirka tretton veckor.' },
  ],
};

const koletsKretslopp = {
  title: 'Kolets kretslopp i naturen',
  svg: svg(
    'Växt, djur, luft, mark och förbränning med pilar som visar kolets väg',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f8fbf5" stroke="#d8e6cf"/>
     <text x="120" y="30" text-anchor="middle" font-size="9" fill="#5c4a36">koldioxid i luften</text>
     <rect x="70" y="40" width="100" height="26" rx="6" fill="#eef6fb" stroke="#8fbdd8"/>
     <rect x="30" y="96" width="76" height="34" rx="6" fill="#e3f2d9" stroke="#5b9b6f"/>
     <text x="68" y="117" text-anchor="middle" font-size="8" fill="#2f6b47">växt</text>
     <rect x="130" y="96" width="76" height="34" rx="6" fill="#fdf0e8" stroke="#c47a4a"/>
     <text x="168" y="117" text-anchor="middle" font-size="8" fill="#8f4f24">djur</text>
     <rect x="230" y="96" width="80" height="34" rx="6" fill="#f2eef9" stroke="#7a5bb5"/>
     <text x="270" y="117" text-anchor="middle" font-size="8" fill="#5f3c80">nedbrytare</text>
     <rect x="130" y="160" width="90" height="30" rx="6" fill="#efe8dd" stroke="#a89a86"/>
     <text x="175" y="179" text-anchor="middle" font-size="8" fill="#6b5a45">förbränning</text>
     <g stroke="#5b7bb5" stroke-width="2" fill="none">
       <path d="M96 74 q-18 10 -18 20"/><path d="M78 94 l3 -8 -8 -1 z" fill="#5b7bb5"/>
       <path d="M106 96 q20 -18 22 -30"/><path d="M128 66 l-7 2 1 -8 z" fill="#5b7bb5"/>
       <path d="M106 108 q14 4 24 0"/><path d="M130 108 l-7 -3 1 -7 z" fill="#5b7bb5"/>
       <path d="M206 118 q30 10 26 20"/><path d="M232 138 l-8 -2 2 -7 z" fill="#5b7bb5"/>
       <path d="M270 96 q-20 -30 -40 -44"/><path d="M230 52 l8 2 -2 7 z" fill="#5b7bb5"/>
       <path d="M220 176 q-40 8 -60 -24"/><path d="M160 152 l8 2 -2 7 z" fill="#5b7bb5"/>
     </g>
     <text x="20" y="200" font-size="8" fill="#6b5a45">Fotosyntes binder kol, andning och förbränning frigör det</text>`),
  caption:
    'Växterna binder koldioxid genom fotosyntes. Djur och nedbrytare frigör kolet genom cellandning, och förbränning av bränsle frigör kol som varit bundet länge.',
  readout:
    'Följ en kolatom genom alla steg, förklara varför koldioxidhalten ökar vid förbränning och vad som menas med en kolsänka.',
  parts: [
    { label: 'fotosyntes', text: 'Binder koldioxid och bygger socker med hjälp av ljus.' },
    { label: 'cellandning', text: 'Frigör energi ur socker och bildar koldioxid.' },
    { label: 'kolsänka', text: 'Plats som lagrar kol under lång tid, till exempel skog eller torv.' },
  ],
};

const periodiskaSystemet = {
  title: 'Periodiska systemets uppbyggnad',
  svg: svg(
    'Förenklad tabell med rader och kolumner där metaller, icke-metaller och ädelgaser är markerade',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <text x="20" y="26" font-size="9" fill="#4a4a5a">perioder (rader) och grupper (kolumner)</text>
     <g stroke="#9a9aa8" stroke-width="1">
       <rect x="20" y="36" width="26" height="22" fill="#eef2fb"/><rect x="48" y="36" width="26" height="22" fill="#fdf0e8"/>
       <rect x="104" y="36" width="26" height="22" fill="#fdf0e8"/><rect x="132" y="36" width="26" height="22" fill="#fdf0e8"/>
       <rect x="160" y="36" width="26" height="22" fill="#fdf0e8"/><rect x="188" y="36" width="26" height="22" fill="#fdf0e8"/>
       <rect x="216" y="36" width="26" height="22" fill="#fdf0e8"/><rect x="244" y="36" width="26" height="22" fill="#fdf0e8"/>
       <rect x="272" y="36" width="26" height="22" fill="#f2eef9"/>
       <rect x="20" y="60" width="26" height="22" fill="#eef2fb"/><rect x="48" y="60" width="26" height="22" fill="#eef2fb"/>
       <rect x="104" y="60" width="26" height="22" fill="#fdf0e8"/><rect x="132" y="60" width="26" height="22" fill="#fdf0e8"/>
       <rect x="160" y="60" width="26" height="22" fill="#fdf0e8"/><rect x="188" y="60" width="26" height="22" fill="#fdf0e8"/>
       <rect x="216" y="60" width="26" height="22" fill="#fdf0e8"/><rect x="244" y="60" width="26" height="22" fill="#fdf0e8"/>
       <rect x="272" y="60" width="26" height="22" fill="#f2eef9"/>
       <rect x="20" y="84" width="26" height="22" fill="#eef2fb"/><rect x="48" y="84" width="26" height="22" fill="#eef2fb"/>
       <rect x="104" y="84" width="26" height="22" fill="#eef2fb"/><rect x="132" y="84" width="26" height="22" fill="#eef2fb"/>
       <rect x="160" y="84" width="26" height="22" fill="#eef2fb"/><rect x="188" y="84" width="26" height="22" fill="#eef2fb"/>
       <rect x="216" y="84" width="26" height="22" fill="#eef2fb"/><rect x="244" y="84" width="26" height="22" fill="#eef2fb"/>
       <rect x="272" y="84" width="26" height="22" fill="#f2eef9"/>
     </g>
     <g font-size="7" fill="#4a4a5a" text-anchor="middle">
       <text x="33" y="51">H</text><text x="61" y="51">He</text><text x="117" y="51">C</text><text x="145" y="51">N</text>
       <text x="173" y="51">O</text><text x="201" y="51">F</text><text x="229" y="51">Ne</text><text x="257" y="51">Na</text><text x="285" y="51">Ar</text>
       <text x="33" y="75">Li</text><text x="61" y="75">Be</text><text x="117" y="75">Si</text><text x="145" y="75">P</text>
       <text x="173" y="75">S</text><text x="201" y="75">Cl</text><text x="229" y="75">Br</text><text x="257" y="75">K</text><text x="285" y="75">Kr</text>
       <text x="33" y="99">Na</text><text x="61" y="99">Mg</text><text x="117" y="99">Al</text><text x="145" y="99">Fe</text>
       <text x="173" y="99">Cu</text><text x="201" y="99">Zn</text><text x="229" y="99">Ag</text><text x="257" y="99">Sn</text><text x="285" y="99">Xe</text>
     </g>
     <rect x="20" y="122" width="14" height="10" fill="#eef2fb" stroke="#9a9aa8"/><text x="40" y="131" font-size="8" fill="#33507f">metall</text>
     <rect x="120" y="122" width="14" height="10" fill="#fdf0e8" stroke="#9a9aa8"/><text x="140" y="131" font-size="8" fill="#8f4f24">icke-metall</text>
     <rect x="230" y="122" width="14" height="10" fill="#f2eef9" stroke="#9a9aa8"/><text x="250" y="131" font-size="8" fill="#5f3c80">ädelgas</text>
     <text x="20" y="160" font-size="8" fill="#4a4a5a">Kolumnen avgör antal elektronskal, raden avgör skalens fyllnad</text>
     <text x="20" y="176" font-size="8" fill="#4a4a5a">Grundämnen i samma grupp reagerar liknande</text>`),
  caption:
    'Periodiska systemet ordnar grundämnena efter ökande atomnummer. Rader kallas perioder och kolumner grupper. Grundämnen i samma grupp har liknande egenskaper eftersom de har lika många elektroner i det yttersta skalet.',
  readout:
    'Hitta syre, järn och en ädelgas i tabellen, förklara varför ädelgaser reagerar lite och varför natrium och kalium beter sig liknande.',
  parts: [
    { label: 'period', text: 'Rad i tabellen, bestäms av hur många elektronskal atomen har.' },
    { label: 'grupp', text: 'Kolumn i tabellen, bestäms av antalet elektroner i det yttersta skalet.' },
    { label: 'ädelgas', text: 'Grundämne med fullt yttersta skal, reagerar därför mycket lite.' },
  ],
};

const molekyler = {
  title: 'Molekyler och kemiska formler',
  svg: svg(
    'Tre molekylmodeller: vatten H2O, koldioxid CO2 och syrgas O2 med atombeteckningar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <circle cx="52" cy="70" r="14" fill="#c0504d"/><circle cx="34" cy="96" r="9" fill="#eef2fb" stroke="#7a8695"/><circle cx="70" cy="96" r="9" fill="#eef2fb" stroke="#7a8695"/>
     <line x1="46" y1="80" x2="38" y2="90" stroke="#7a8695" stroke-width="2"/><line x1="58" y1="80" x2="66" y2="90" stroke="#7a8695" stroke-width="2"/>
     <text x="52" y="74" text-anchor="middle" font-size="8" fill="#ffffff">O</text>
     <text x="34" y="100" text-anchor="middle" font-size="7" fill="#4a4a5a">H</text>
     <text x="70" y="100" text-anchor="middle" font-size="7" fill="#4a4a5a">H</text>
     <text x="52" y="130" text-anchor="middle" font-size="9" fill="#4a4a5a">H₂O</text>
     <text x="52" y="146" text-anchor="middle" font-size="7" fill="#4a4a5a">vatten</text>
     <circle cx="170" cy="82" r="13" fill="#3f6fb5"/><circle cx="140" cy="82" r="9" fill="#c0504d"/><circle cx="200" cy="82" r="9" fill="#c0504d"/>
     <line x1="149" y1="82" x2="157" y2="82" stroke="#7a8695" stroke-width="2"/><line x1="183" y1="82" x2="191" y2="82" stroke="#7a8695" stroke-width="2"/>
     <text x="170" y="86" text-anchor="middle" font-size="8" fill="#ffffff">C</text>
     <text x="140" y="86" text-anchor="middle" font-size="7" fill="#ffffff">O</text>
     <text x="200" y="86" text-anchor="middle" font-size="7" fill="#ffffff">O</text>
     <text x="170" y="130" text-anchor="middle" font-size="9" fill="#4a4a5a">CO₂</text>
     <text x="170" y="146" text-anchor="middle" font-size="7" fill="#4a4a5a">koldioxid</text>
     <circle cx="278" cy="70" r="13" fill="#c0504d"/><circle cx="278" cy="98" r="13" fill="#c0504d"/>
     <line x1="278" y1="83" x2="278" y2="85" stroke="#7a8695" stroke-width="3"/>
     <text x="278" y="74" text-anchor="middle" font-size="8" fill="#ffffff">O</text>
     <text x="278" y="102" text-anchor="middle" font-size="8" fill="#ffffff">O</text>
     <text x="278" y="130" text-anchor="middle" font-size="9" fill="#4a4a5a">O₂</text>
     <text x="278" y="146" text-anchor="middle" font-size="7" fill="#4a4a5a">syrgas</text>
     <text x="20" y="178" font-size="8" fill="#4a4a5a">Indexsiffran anger antalet atomer av det slaget</text>
     <text x="20" y="192" font-size="8" fill="#4a4a5a">Bindningarna kan vara olika starka, men formeln visar sammansättningen</text>`),
  caption:
    'En molekyl består av atomer som hålls samman av kemiska bindningar. Formeln visar vilka atomer som ingår och hur många, med indexsiffror efter atomsymbolen.',
  readout:
    'Läs ut antalet atomer av varje slag i H₂O, CO₂ och O₂, och förklara vad skillnaden mellan en molekyl och en blandning är.',
  parts: [
    { label: 'molekyl', text: 'Den minsta enheten av ett ämne som består av två eller fler atomer.' },
    { label: 'kemisk bindning', text: 'Kraften som håller atomerna ihop i en molekyl.' },
    { label: 'indexsiffra', text: 'Liten siffra efter symbolen som anger antal atomer.' },
  ],
};

const luft = {
  title: 'Luftens sammansättning',
  svg: svg(
    'Cirkeldiagram som visar kväve 78 procent, syre 21 procent och övriga gaser 1 procent',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <circle cx="100" cy="100" r="62" fill="#eef6fb" stroke="#8fbdd8" stroke-width="2"/>
     <path d="M100 100 L100 38 A62 62 0 0 1 159 81 Z" fill="#cfe0ea" stroke="#ffffff" stroke-width="2"/>
     <path d="M100 100 L159 81 A62 62 0 0 1 158 122 Z" fill="#e8d5bb" stroke="#ffffff" stroke-width="2"/>
     <text x="120" y="70" font-size="8" fill="#31618f">kväve 78 %</text>
     <text x="163" y="104" font-size="8" fill="#8a6b2f">syre 21 %</text>
     <text x="120" y="140" font-size="7" fill="#6b543f">övriga 1 %</text>
     <rect x="196" y="52" width="14" height="10" fill="#eef6fb" stroke="#8fbdd8"/><text x="216" y="61" font-size="8" fill="#31618f">N₂ kväve</text>
     <rect x="196" y="74" width="14" height="10" fill="#cfe0ea" stroke="#8fbdd8"/><text x="216" y="83" font-size="8" fill="#31618f">O₂ syre</text>
     <rect x="196" y="96" width="14" height="10" fill="#e8d5bb" stroke="#b08a4a"/><text x="216" y="105" font-size="8" fill="#8a6b2f">Ar argon</text>
     <rect x="196" y="118" width="14" height="10" fill="#dfe8d4" stroke="#7c9a71"/><text x="216" y="127" font-size="8" fill="#3f5f37">CO₂ koldioxid</text>
     <text x="20" y="176" font-size="8" fill="#31618f">Luft är en blandning, inte ett enda ämne</text>
     <text x="20" y="192" font-size="8" fill="#31618f">Koldioxidens andel är liten men avgörande för klimatet</text>`),
  caption:
    'Torr luft består till största delen av kväve och syre. Argon, koldioxid och andra gaser utgör tillsammans ungefär en procent, men koldioxiden påverkar klimatet trots den lilla andelen.',
  readout:
    'Förklara hur man kan visa att luft är en blandning, varför syrehalten sjunker i ett slutet rum med ett brinnande ljus, och vad partiklar i luften gör med hälsan.',
  parts: [
    { label: 'kväve', text: 'Största beståndsdelen, används av växter via markens bakterier.' },
    { label: 'syre', text: 'Behövs för förbränning och cellandning.' },
    { label: 'koldioxid', text: 'Liten andel, bildas vid förbränning och andning, används i fotosyntesen.' },
  ],
};

const energiformer = {
  title: 'Fem former av energi',
  svg: svg(
    'Fem rutor med symboler för rörelseenergi, lägesenergi, kemisk energi, elektrisk energi och strålningsenergi',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <g stroke="#c3c9d6" fill="#f4f6fb">
       <rect x="16" y="20" width="60" height="70" rx="8"/><rect x="84" y="20" width="60" height="70" rx="8"/>
       <rect x="152" y="20" width="60" height="70" rx="8"/><rect x="220" y="20" width="60" height="70" rx="8"/>
       <rect x="288" y="20" width="32" height="70" rx="8"/>
     </g>
     <circle cx="46" cy="48" r="9" fill="#3f6fb5"/>
     <line x1="58" y1="48" x2="70" y2="48" stroke="#3f6fb5" stroke-width="2"/><path d="M70 44 L76 48 L70 52 Z" fill="#3f6fb5"/>
     <text x="46" y="78" text-anchor="middle" font-size="6" fill="#4a4a5a">rörelse</text>
     <line x1="88" y1="54" x2="140" y2="54" stroke="#8a8f9c" stroke-width="2"/>
     <circle cx="114" cy="44" r="8" fill="#c0504d"/>
     <line x1="114" y1="44" x2="114" y2="54" stroke="#c0504d" stroke-width="1" stroke-dasharray="2 2"/>
     <text x="114" y="78" text-anchor="middle" font-size="6" fill="#4a4a5a">läge</text>
     <rect x="166" y="40" width="30" height="18" rx="3" fill="#dfe8d4" stroke="#7c9a71"/>
     <line x1="174" y1="40" x2="174" y2="34" stroke="#7c9a71" stroke-width="2"/><line x1="188" y1="40" x2="188" y2="34" stroke="#7c9a71" stroke-width="2"/>
     <text x="182" y="78" text-anchor="middle" font-size="6" fill="#4a4a5a">kemisk</text>
     <path d="M246 32 L236 54 L244 54 L238 70 L252 46 L244 46 Z" fill="#e0a92e"/>
     <text x="250" y="78" text-anchor="middle" font-size="6" fill="#4a4a5a">elektrisk</text>
     <circle cx="304" cy="44" r="8" fill="#e0a92e"/>
     <g stroke="#e0a92e" stroke-width="1.4">
       <line x1="304" y1="30" x2="304" y2="26"/><line x1="304" y1="58" x2="304" y2="62"/>
       <line x1="290" y1="44" x2="286" y2="44"/><line x1="318" y1="44" x2="322" y2="44"/>
       <line x1="294" y1="34" x2="291" y2="31"/><line x1="314" y1="54" x2="317" y2="57"/>
     </g>
     <text x="304" y="78" text-anchor="middle" font-size="5.5" fill="#4a4a5a">strålning</text>
     <text x="18" y="112" font-size="8" fill="#4a4a5a">Energi kan byta form men aldrig försvinna</text>
     <rect x="16" y="126" width="304" height="1" fill="#dcdce8"/>
     <text x="18" y="146" font-size="7.5" fill="#4a4a5a">Rörelseenergi och lägesenergi kallas mekanisk energi</text>
     <text x="18" y="162" font-size="7.5" fill="#4a4a5a">Kemisk energi finns i mat, bränsle och batterier</text>
     <text x="18" y="178" font-size="7.5" fill="#4a4a5a">Elektrisk energi transporteras i ledningar, strålning i ljus</text>
     <text x="18" y="194" font-size="7.5" fill="#4a4a5a">All energi mäts i joule, J</text>`),
  caption:
    'Energi finns i flera former: rörelseenergi hos ett föremål i rörelse, lägesenergi hos något som lyfts, kemisk energi i bränsle och mat, elektrisk energi i en krets och strålningsenergi i ljus. Formerna kan omvandlas till varandra men energimängden bevaras.',
  readout:
    'Peka ut vilken energiform som finns i varje ruta och beskriv en vardagshändelse där minst två av formerna ingår.',
  parts: [
    { label: 'rörelseenergi', text: 'Energi hos ett föremål som rör sig, större ju högre hastighet och massa.' },
    { label: 'lägesenergi', text: 'Energi som ett föremål har på grund av sin höjd eller sitt läge.' },
    { label: 'kemisk energi', text: 'Energi lagrad i bindningar i mat, bränsle och batterier.' },
    { label: 'strålningsenergi', text: 'Energi som färdas som ljus eller annan strålning.' },
  ],
};

const energikallor = {
  title: 'Förnybara och icke-förnybara energikällor',
  svg: svg(
    'Två kolumner som jämför förnybara energikällor med icke-förnybara',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="16" y="18" width="150" height="170" rx="8" fill="#f1f8f2" stroke="#9dc3a4"/>
     <rect x="180" y="18" width="150" height="170" rx="8" fill="#fbf3ef" stroke="#d3ad9c"/>
     <text x="91" y="38" text-anchor="middle" font-size="9" fill="#3f6f4a">förnybara</text>
     <text x="255" y="38" text-anchor="middle" font-size="9" fill="#8a4f38">icke-förnybara</text>
     <circle cx="34" cy="58" r="7" fill="#e0a92e"/><text x="48" y="62" font-size="8" fill="#3f6f4a">solenergi</text>
     <path d="M34 76 v10 M28 80 h12" stroke="#3f6f4a" stroke-width="1.5"/>
     <text x="48" y="86" font-size="8" fill="#3f6f4a">vindkraft</text>
     <path d="M26 108 q8 -8 16 0 q-8 8 -16 0" fill="none" stroke="#3f6fb5" stroke-width="1.6"/>
     <text x="48" y="110" font-size="8" fill="#3f6f4a">vattenkraft</text>
     <rect x="26" y="124" width="16" height="10" fill="#dfe8d4" stroke="#7c9a71"/><text x="48" y="133" font-size="8" fill="#3f6f4a">bioenergi</text>
     <text x="26" y="156" font-size="7" fill="#3f6f4a">fylls på hela tiden av naturen</text>
     <text x="26" y="170" font-size="7" fill="#3f6f4a">ger lite utsläpp vid användning</text>
     <rect x="192" y="52" width="16" height="10" fill="#5c5c66"/><text x="214" y="61" font-size="8" fill="#8a4f38">kol</text>
     <rect x="192" y="74" width="16" height="10" fill="#7a5c3c"/><text x="214" y="83" font-size="8" fill="#8a4f38">olja</text>
     <path d="M192 104 q8 -6 16 0 v6 q-8 6 -16 0 z" fill="#9aa8b5"/><text x="214" y="107" font-size="8" fill="#8a4f38">naturgas</text>
     <circle cx="200" cy="126" r="6" fill="#c8b03c"/><text x="214" y="130" font-size="8" fill="#8a4f38">uran</text>
     <text x="192" y="156" font-size="7" fill="#8a4f38">bildas mycket långsamt, tar slut</text>
     <text x="192" y="170" font-size="7" fill="#8a4f38">fossila bränslen ger koldioxid</text>
     <text x="18" y="200" font-size="7" fill="#4a4a5a">Båda slagen behövs, men bara de förnybara räcker på lång sikt</text>`),
  caption:
    'Förnybara energikällor fylls på hela tiden av naturen, medan icke-förnybara bildas så långsamt att de tar slut. Fossila bränslen som kol, olja och gas ger koldioxid när de används.',
  readout:
    'Jämför de två kolumnerna och förklara varför ett elsystem med mycket sol och vind behöver lagring eller annan produktion när det är mörkt och vindstilla.',
  parts: [
    { label: 'förnybar', text: 'Energikälla som fylls på i samma takt som den används, till exempel sol och vind.' },
    { label: 'icke-förnybar', text: 'Energikälla som tar slut, till exempel kol, olja, naturgas och uran.' },
    { label: 'fossilt bränsle', text: 'Kol, olja och naturgas bildade av döda organismer under miljontals år.' },
  ],
};

const kretsOhm = {
  title: 'Ström, spänning och resistans i en krets',
  svg: svg(
    'Sluten krets med batteri, lampa, amperemeter i serie och voltmeter parallellt över lampan',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="26" y="46" width="270" height="90" rx="6" fill="none" stroke="#5c6b7a" stroke-width="2"/>
     <line x1="46" y1="46" x2="46" y2="36" stroke="#5c6b7a" stroke-width="2"/>
     <line x1="40" y1="36" x2="52" y2="36" stroke="#5c6b7a" stroke-width="3"/>
     <line x1="40" y1="30" x2="52" y2="30" stroke="#5c6b7a" stroke-width="1.5"/>
     <text x="60" y="34" font-size="8" fill="#4a4a5a">batteri</text>
     <circle cx="176" cy="46" r="13" fill="#fdf6d8" stroke="#c8a93c" stroke-width="2"/>
     <line x1="170" y1="46" x2="182" y2="46" stroke="#c8a93c"/><line x1="176" y1="40" x2="176" y2="52" stroke="#c8a93c"/>
     <text x="196" y="42" font-size="8" fill="#4a4a5a">lampa</text>
     <circle cx="112" cy="46" r="11" fill="#ffffff" stroke="#3f6fb5" stroke-width="2"/>
     <text x="112" y="49" text-anchor="middle" font-size="9" fill="#3f6fb5">A</text>
     <text x="112" y="24" text-anchor="middle" font-size="8" fill="#3f6fb5">ström, ampere</text>
     <circle cx="176" cy="158" r="11" fill="#ffffff" stroke="#c0504d" stroke-width="2"/>
     <text x="176" y="161" text-anchor="middle" font-size="9" fill="#c0504d">V</text>
     <line x1="165" y1="70" x2="165" y2="147" stroke="#c0504d" stroke-width="1.6"/>
     <line x1="187" y1="70" x2="187" y2="147" stroke="#c0504d" stroke-width="1.6"/>
     <line x1="165" y1="70" x2="176" y2="70" stroke="#c0504d" stroke-width="1.6"/>
     <line x1="176" y1="70" x2="187" y2="70" stroke="#c0504d" stroke-width="1.6"/>
     <text x="176" y="182" text-anchor="middle" font-size="8" fill="#c0504d">spänning, volt</text>
     <text x="26" y="120" font-size="7" fill="#4a4a5a">amperemeter kopplas i serie</text>
     <text x="26" y="132" font-size="7" fill="#4a4a5a">voltmeter kopplas parallellt</text>`),
  caption:
    'Spänningen från batteriet driver strömmen genom kretsen, och resistansen i lampan bromsar den. Strömmen mäts i ampere med en amperemeter i serie, spänningen i volt med en voltmeter parallellt över komponenten.',
  readout:
    'Följ strömmen runt kretsen, förklara varför amperemetern sitter i serie och varför voltmetern sitter parallellt över lampan.',
  parts: [
    { label: 'ström (A)', text: 'Hur många laddningar som passerar en punkt per sekund, mäts i ampere.' },
    { label: 'spänning (V)', text: 'Skillnaden i elektrisk energi mellan två punkter, mäts i volt.' },
    { label: 'resistans (Ω)', text: 'Motstånd mot strömmen i en komponent, mäts i ohm.' },
  ],
};

const solsystemet = {
  title: 'Solsystemets åtta planeter',
  svg: svg(
    'Solen och planeterna i ordning från Merkurius till Neptunus med namn',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f5f8fc" stroke="#cfd9e6"/>
     <circle cx="24" cy="70" r="22" fill="#e0a92e"/>
     <text x="24" y="104" text-anchor="middle" font-size="7" fill="#8a6b2f">solen</text>
     <line x1="10" y1="70" x2="330" y2="70" stroke="#c3ccd8" stroke-width="1" stroke-dasharray="4 3"/>
     <circle cx="66" cy="70" r="3.5" fill="#8a8f9c"/><text x="66" y="58" text-anchor="middle" font-size="5.5" fill="#4a4a5a">Merkurius</text>
     <circle cx="92" cy="70" r="5" fill="#c8a97a"/><text x="92" y="58" text-anchor="middle" font-size="5.5" fill="#4a4a5a">Venus</text>
     <circle cx="120" cy="70" r="5.5" fill="#3f6fb5"/><text x="120" y="58" text-anchor="middle" font-size="5.5" fill="#4a4a5a">jorden</text>
     <circle cx="148" cy="70" r="4.5" fill="#c0504d"/><text x="148" y="58" text-anchor="middle" font-size="5.5" fill="#4a4a5a">Mars</text>
     <circle cx="190" cy="70" r="14" fill="#d1a86a"/><text x="190" y="52" text-anchor="middle" font-size="5.5" fill="#4a4a5a">Jupiter</text>
     <circle cx="234" cy="70" r="11" fill="#d9c48f"/><g stroke="#b39a63" stroke-width="1.2"><line x1="223" y1="70" x2="245" y2="70"/></g>
     <text x="234" y="52" text-anchor="middle" font-size="5.5" fill="#4a4a5a">Saturnus</text>
     <circle cx="278" cy="70" r="7.5" fill="#8fc0cf"/><text x="278" y="54" text-anchor="middle" font-size="5.5" fill="#4a4a5a">Uranus</text>
     <circle cx="312" cy="70" r="7" fill="#4a6fb0"/><text x="312" y="54" text-anchor="middle" font-size="5.5" fill="#4a4a5a">Neptunus</text>
     <rect x="16" y="112" width="304" height="1" fill="#cfd9e6"/>
     <text x="18" y="132" font-size="7.5" fill="#31618f">Planeterna rör sig i banor runt solen och lyser med lånat ljus</text>
     <text x="18" y="148" font-size="7.5" fill="#31618f">Storlekarna är inte skalenliga, avstånden är kraftigt sammanpressade</text>
     <text x="18" y="164" font-size="7.5" fill="#31618f">Jorden roterar ett varv per dygn och kretsar ett varv per år</text>
     <text x="18" y="180" font-size="7.5" fill="#31618f">Månens läge runt jorden ger månfaserna</text>
     <text x="18" y="196" font-size="7.5" fill="#31618f">Solen är en stjärna, planeterna kallas också himlakroppar</text>`),
  caption:
    'Solsystemet består av solen och åtta planeter i banor runt den. Planeterna lyser inte själva utan reflekterar ljus från solen. Avstånd och storlekar går inte att visa skalenligt i en figur.',
  readout:
    'Rangordna planeterna efter avstånd från solen och förklara varför jorden har dygn och år men månen har faser.',
  parts: [
    { label: 'planet', text: 'Himlakropp som kretsar runt solen och har rensat sin bana från annat material.' },
    { label: 'bana', text: 'Den elliptiska väg en himlakropp följer runt en annan.' },
    { label: 'månfas', text: 'Den del av månen som är upplyst och synlig från jorden.' },
  ],
};

const andning = {
  title: 'Gasutbyte i lungblåsorna',
  svg: svg(
    'Lungblåsa omgiven av blodkapillärer där syre går in i blodet och koldioxid ut',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <path d="M40 40 q40 -10 60 20 q20 30 -10 50 q-30 20 -60 -10 q-20 -30 10 -60" fill="#eaf4fb" stroke="#8fbdd8" stroke-width="2"/>
     <text x="70" y="86" text-anchor="middle" font-size="8" fill="#31618f">lungblåsa</text>
     <path d="M100 60 q30 -12 56 6 q26 18 18 44 q-8 26 -50 22" fill="none" stroke="#c0504d" stroke-width="2"/>
     <path d="M100 60 q30 40 74 72" fill="none" stroke="#c0504d" stroke-width="1.4"/>
     <text x="184" y="52" font-size="8" fill="#c0504d">blodkapillär</text>
     <text x="120" y="70" font-size="8" fill="#c0504d">O₂ in</text>
     <line x1="132" y1="74" x2="112" y2="82" stroke="#c0504d" stroke-width="1.4"/><path d="M112 82 L118 78 L117 86 Z" fill="#c0504d"/>
     <text x="120" y="112" font-size="8" fill="#3f6f4a">CO₂ ut</text>
     <line x1="112" y1="96" x2="132" y2="106" stroke="#3f6f4a" stroke-width="1.4"/><path d="M132 106 L126 102 L127 110 Z" fill="#3f6f4a"/>
     <rect x="200" y="82" width="120" height="104" rx="8" fill="#ffffff" stroke="#c3ccd8"/>
     <text x="210" y="98" font-size="7.5" fill="#4a4a5a">Syrehalten är hög i</text>
     <text x="210" y="110" font-size="7.5" fill="#4a4a5a">lungblåsan och låg i blodet</text>
     <text x="210" y="126" font-size="7.5" fill="#4a4a5a">Koldioxiden är hög i blodet</text>
     <text x="210" y="138" font-size="7.5" fill="#4a4a5a">och låg i lungblåsan</text>
     <text x="210" y="156" font-size="7.5" fill="#4a4a5a">Gaserna rör sig från hög</text>
     <text x="210" y="168" font-size="7.5" fill="#4a4a5a">till låg koncentration</text>
     <text x="24" y="182" font-size="7.5" fill="#31618f">Väggarna är bara en cell tjocka, vilket gör utbytet snabbt</text>`),
  caption:
    'I lungblåsorna möter luften ett tunt lager blod i kapillärerna. Syre diffunderar in i blodet eftersom halten är högre i luften, och koldioxid diffunderar ut eftersom halten är högre i blodet.',
  readout:
    'Följ pilarna och förklara varför utbytet går snabbt trots att lungblåsorna är små, och vad som händer med gasutbytet vid en lungsjukdom.',
  parts: [
    { label: 'lungblåsa', text: 'Liten blåsa i lungan där gasutbytet sker, omgiven av kapillärer.' },
    { label: 'diffusion', text: 'Rörelse av partiklar från hög till låg koncentration.' },
    { label: 'kapillär', text: 'Tunnaste blodkärlet, där blodet ligger nära vävnaden.' },
  ],
};

const skelett = {
  title: 'Ben, led och muskler i samverkan',
  svg: svg(
    'Två ben som möts i en led med en böjmuskel och en sträckmuskel fästa med senor',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="60" y="28" width="22" height="80" rx="10" fill="#f2efe6" stroke="#b9b09a" stroke-width="2"/>
     <rect x="60" y="132" width="22" height="56" rx="10" fill="#f2efe6" stroke="#b9b09a" stroke-width="2"/>
     <circle cx="71" cy="118" r="12" fill="#dce8f7" stroke="#7a9cc4" stroke-width="2"/>
     <text x="98" y="122" font-size="8" fill="#4a4a5a">led</text>
     <text x="98" y="52" font-size="8" fill="#4a4a5a">ben</text>
     <path d="M52 44 q-26 36 0 70" fill="none" stroke="#c0504d" stroke-width="4"/>
     <text x="16" y="36" font-size="7.5" fill="#c0504d">böjmuskel</text>
     <path d="M92 44 q26 36 0 70" fill="none" stroke="#3f6f4a" stroke-width="4"/>
     <text x="118" y="36" font-size="7.5" fill="#3f6f4a">sträckmuskel</text>
     <line x1="52" y1="114" x2="62" y2="118" stroke="#8a8f9c" stroke-width="2"/>
     <text x="30" y="132" font-size="7" fill="#8a8f9c">sena</text>
     <rect x="180" y="34" width="140" height="152" rx="8" fill="#ffffff" stroke="#c3ccd8"/>
     <text x="190" y="52" font-size="7.5" fill="#4a4a5a">Muskeln kan bara dra ihop</text>
     <text x="190" y="64" font-size="7.5" fill="#4a4a5a">sig, aldrig skjuta ut sig</text>
     <text x="190" y="82" font-size="7.5" fill="#4a4a5a">Därför arbetar musklerna</text>
     <text x="190" y="94" font-size="7.5" fill="#4a4a5a">i par kring en led</text>
     <text x="190" y="112" font-size="7.5" fill="#4a4a5a">Senan fäster muskeln i benet</text>
     <text x="190" y="130" font-size="7.5" fill="#4a4a5a">Leden fördelar rörelsen och</text>
     <text x="190" y="142" font-size="7.5" fill="#4a4a5a">hålls ihop av ledband</text>
     <text x="190" y="160" font-size="7.5" fill="#4a4a5a">Brosk minskar friktionen</text>
     <text x="190" y="178" font-size="7.5" fill="#4a4a5a">mellan benändarna</text>`),
  caption:
    'Ett ben par musklerna via senor. När böjmuskeln drar ihop sig böjs leden, och när sträckmuskeln drar ihop sig sträcks den ut. Muskler kan bara dra ihop sig, därför krävs ett par för att rörelsen ska gå åt båda hållen.',
  readout:
    'Förklara vad som händer i figuren när armen böjs respektive sträcks, och varför en muskel som går av gör armen svår att använda.',
  parts: [
    { label: 'sena', text: 'Stark bindväv som fäster muskeln vid benet.' },
    { label: 'led', text: 'Mötet mellan två ben där rörelse kan ske.' },
    { label: 'böjmuskel', text: 'Muskel som böjer en led när den drar ihop sig.' },
  ],
};

const neuron = {
  title: 'Nervcellens signalväg',
  svg: svg(
    'Nervcell med cellkropp, dendriter, axon och synaps som skickar signal till en muskelcell',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <circle cx="60" cy="86" r="18" fill="#e6eef9" stroke="#3f6fb5" stroke-width="2"/>
     <text x="60" y="90" text-anchor="middle" font-size="7" fill="#3f6fb5">cell</text>
     <g stroke="#3f6fb5" stroke-width="1.6">
       <line x1="46" y1="72" x2="26" y2="54"/><line x1="42" y1="84" x2="20" y2="82"/><line x1="48" y1="98" x2="30" y2="114"/>
     </g>
     <text x="18" y="46" font-size="7" fill="#4a4a5a">dendriter</text>
     <line x1="78" y1="86" x2="196" y2="86" stroke="#3f6fb5" stroke-width="3"/>
     <rect x="104" y="78" width="56" height="16" rx="8" fill="#fdf6d8" stroke="#c8a93c" stroke-width="1.5"/>
     <text x="132" y="72" text-anchor="middle" font-size="7" fill="#8a6b2f">myelinskida</text>
     <text x="140" y="104" text-anchor="middle" font-size="7" fill="#3f6fb5">axon</text>
     <path d="M196 86 q14 0 14 14 q0 14 -14 14" fill="none" stroke="#3f6fb5" stroke-width="2"/>
     <text x="214" y="82" font-size="7" fill="#4a4a5a">synaps</text>
     <rect x="222" y="96" width="70" height="34" rx="6" fill="#f3ecec" stroke="#c0504d" stroke-width="1.6"/>
     <text x="257" y="116" text-anchor="middle" font-size="7" fill="#c0504d">muskelcell</text>
     <line x1="204" y1="100" x2="220" y2="108" stroke="#8a8f9c" stroke-width="1.4"/><path d="M220 108 L213 106 L215 114 Z" fill="#8a8f9c"/>
     <text x="24" y="140" font-size="7.5" fill="#4a4a5a">Signalen går alltid åt ett håll: dendrit → cellkropp → axon → synaps</text>
     <text x="24" y="156" font-size="7.5" fill="#4a4a5a">I synapsen frigörs signalsubstans som för signalen vidare</text>
     <text x="24" y="172" font-size="7.5" fill="#4a4a5a">En nervimpuls är en elektrisk signal längs axonet</text>
     <text x="24" y="188" font-size="7.5" fill="#4a4a5a">Reflexer går via ryggmärgen utan att först passera hjärnan</text>`),
  caption:
    'En nervcell tar emot signaler via dendriterna, för den vidare som en elektrisk impuls längs axonet och skickar den vidare över synapsen med signalsubstans. Signalen går bara i en riktning.',
  readout:
    'Rita en pil för signalens väg genom nervcellen och förklara varför en reflex kan ske innan du hinner tänka.',
  parts: [
    { label: 'dendrit', text: 'Utlöpare som tar emot signaler från andra nervceller.' },
    { label: 'axon', text: 'Lång utlöpare som leder impulsen vidare mot synapsen.' },
    { label: 'synaps', text: 'Kontaktpunkt där signalen överförs med signalsubstans.' },
  ],
};

const hormoner = {
  title: 'Hormonsystemet och puberteten',
  svg: svg(
    'Hjärnans hypofys skickar hormoner via blodet till sköldkörtel, binjurar och könskörtlar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <circle cx="66" cy="46" r="18" fill="#e6eef9" stroke="#3f6fb5" stroke-width="2"/>
     <text x="66" y="50" text-anchor="middle" font-size="7" fill="#3f6fb5">hypofys</text>
     <path d="M66 66 v14" stroke="#c0504d" stroke-width="2"/><path d="M66 78 L62 72 L70 72 Z" fill="#c0504d"/>
     <path d="M28 92 q38 -10 76 0 q-38 10 -76 0" fill="#fdf1f1" stroke="#c0504d" stroke-width="1.4"/>
     <text x="66" y="108" text-anchor="middle" font-size="7" fill="#c0504d">blodet</text>
     <rect x="18" y="124" width="56" height="26" rx="6" fill="#f4f6fb" stroke="#7a8695"/><text x="46" y="140" text-anchor="middle" font-size="6.5" fill="#4a4a5a">sköldkörtel</text>
     <rect x="86" y="124" width="52" height="26" rx="6" fill="#f4f6fb" stroke="#7a8695"/><text x="112" y="140" text-anchor="middle" font-size="6.5" fill="#4a4a5a">binjurar</text>
     <rect x="150" y="124" width="64" height="26" rx="6" fill="#f8f1e8" stroke="#b08a4a"/><text x="182" y="140" text-anchor="middle" font-size="6.5" fill="#8a6b2f">könskörtlar</text>
     <g stroke="#c0504d" stroke-width="1.2" stroke-dasharray="3 2">
       <line x1="46" y1="110" x2="46" y2="124"/><line x1="112" y1="110" x2="112" y2="124"/><line x1="182" y1="110" x2="182" y2="124"/>
     </g>
     <rect x="226" y="26" width="94" height="160" rx="8" fill="#ffffff" stroke="#c3ccd8"/>
     <text x="236" y="44" font-size="7" fill="#4a4a5a">Hormoner är kemiska</text>
     <text x="236" y="56" font-size="7" fill="#4a4a5a">budbärare i blodet</text>
     <text x="236" y="74" font-size="7" fill="#4a4a5a">De verkar långsamt och</text>
     <text x="236" y="86" font-size="7" fill="#4a4a5a">under lång tid</text>
     <text x="236" y="104" font-size="7" fill="#4a4a5a">Hypofysen styr de andra</text>
     <text x="236" y="116" font-size="7" fill="#4a4a5a">körtlarna</text>
     <text x="236" y="134" font-size="7" fill="#4a4a5a">I puberteten ökar</text>
     <text x="236" y="146" font-size="7" fill="#4a4a5a">könshormonerna</text>
     <text x="236" y="164" font-size="7" fill="#4a4a5a">Mängden regleras med</text>
     <text x="236" y="176" font-size="7" fill="#4a4a5a">återkoppling</text>
     <text x="24" y="172" font-size="7.5" fill="#4a4a5a">Nervsignaler går snabbt och träffar en bestämd punkt</text>
     <text x="24" y="188" font-size="7.5" fill="#4a4a5a">Hormonsignaler når hela kroppen men verkar bara där det finns receptorer</text>`),
  caption:
    'Hypofysen i hjärnan skickar hormoner som reglerar andra körtlar, till exempel sköldkörteln, binjurarna och könskörtlarna. I puberteten ökar könshormonerna och styr utvecklingen av kroppen.',
  readout:
    'Följ hormonet från hypofysen till könskörtlarna och förklara skillnaden mellan en nervsignal och en hormonsignal.',
  parts: [
    { label: 'hypofys', text: 'Körtel i hjärnan som styr andra hormonkörtlar.' },
    { label: 'könshormon', text: 'Hormon som styr utvecklingen av kön och pubertet.' },
    { label: 'receptor', text: 'Mottagare på en cell som bara tar emot ett bestämt hormon.' },
  ],
};

const immunforsvar = {
  title: 'Kroppens försvar mot smitta',
  svg: svg(
    'Bakterie och virus vid en sårskada, antikroppar som binder till dem och minnesceller som bildas',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <path d="M20 120 q40 -14 70 4 q30 18 6 34 q-30 12 -58 -6 q-24 -18 -18 -32" fill="#fdf1f1" stroke="#c0504d" stroke-width="1.6"/>
     <text x="56" y="146" text-anchor="middle" font-size="7" fill="#c0504d">sår med smitta</text>
     <ellipse cx="120" cy="66" rx="16" ry="9" fill="#dfe8d4" stroke="#7c9a71" stroke-width="1.6"/>
     <text x="120" y="50" text-anchor="middle" font-size="7" fill="#3f6f4a">bakterie</text>
     <circle cx="176" cy="66" r="9" fill="#e6eef9" stroke="#3f6fb5" stroke-width="1.6"/>
     <g stroke="#3f6fb5" stroke-width="1.2">
       <line x1="176" y1="57" x2="176" y2="50"/><line x1="185" y1="66" x2="192" y2="66"/><line x1="176" y1="75" x2="176" y2="82"/>
     </g>
     <text x="176" y="40" text-anchor="middle" font-size="7" fill="#31618f">virus</text>
     <path d="M108 96 l6 6 M114 96 l-6 6" stroke="#c0504d" stroke-width="2"/>
     <path d="M100 92 q8 -6 16 0" fill="none" stroke="#c0504d" stroke-width="1.6"/>
     <text x="100" y="112" font-size="7" fill="#c0504d">antikroppar binder</text>
     <rect x="216" y="26" width="104" height="86" rx="8" fill="#ffffff" stroke="#c3ccd8"/>
     <text x="226" y="44" font-size="7" fill="#4a4a5a">Första linjen: hud,</text>
     <text x="226" y="56" font-size="7" fill="#4a4a5a">slemhinnor, magsyra</text>
     <text x="226" y="72" font-size="7" fill="#4a4a5a">Andra linjen: vita</text>
     <text x="226" y="84" font-size="7" fill="#4a4a5a">blodkroppar äter bakterier</text>
     <text x="226" y="100" font-size="7" fill="#4a4a5a">Tredje: antikroppar</text>
     <circle cx="252" cy="150" r="12" fill="#fdf6d8" stroke="#c8a93c" stroke-width="1.6"/>
     <text x="252" y="153" text-anchor="middle" font-size="6.5" fill="#8a6b2f">minne</text>
     <text x="272" y="146" font-size="7" fill="#8a6b2f">minnesceller</text>
     <text x="272" y="158" font-size="7" fill="#8a6b2f">finns kvar</text>
     <text x="24" y="182" font-size="7.5" fill="#4a4a5a">Immunförsvaret lär sig känna igen smittan och svarar snabbare nästa gång</text>`),
  caption:
    'Kroppen har flera försvarslinjer: hud och slemhinnor, vita blodkroppar som äter smittämnen och antikroppar som binder till dem. Efter en infektion finns minnesceller kvar, vilket ger ett snabbare svar vid nästa möte.',
  readout:
    'Förklara skillnaden mellan bakterier och virus i figuren och varför antikroppar bara passar en bestämd smitta.',
  parts: [
    { label: 'bakterie', text: 'Encellad organism som kan föröka sig själv och ibland orsaka sjukdom.' },
    { label: 'virus', text: 'Smittämne som bara kan föröka sig inuti en värdcell.' },
    { label: 'antikropp', text: 'Protein som binder till en bestämd yta på ett smittämne.' },
  ],
};

const vaccin = {
  title: 'Antikroppar efter vaccin och efter sjukdom',
  svg: svg(
    'Diagram som jämför antikroppsnivån efter vaccin med nivån efter genomgången sjukdom',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="46" y1="26" x2="46" y2="160" stroke="#8a8f9c" stroke-width="1.6"/>
     <line x1="46" y1="160" x2="312" y2="160" stroke="#8a8f9c" stroke-width="1.6"/>
     <text x="18" y="34" font-size="7" fill="#4a4a5a">antal</text>
     <text x="24" y="46" font-size="7" fill="#4a4a5a">antikroppar</text>
     <text x="300" y="176" font-size="7" fill="#4a4a5a">tid</text>
     <path d="M52 156 q18 -6 26 -30 q10 -30 30 -40 q40 -14 190 -12" fill="none" stroke="#3f6f4a" stroke-width="2.4"/>
     <text x="150" y="52" font-size="7.5" fill="#3f6f4a">efter sjukdom</text>
     <path d="M52 156 q14 -4 22 -18 q10 -16 26 -20 q40 -8 190 -6" fill="none" stroke="#3f6fb5" stroke-width="2.4" stroke-dasharray="5 3"/>
     <text x="150" y="112" font-size="7.5" fill="#3f6fb5">efter vaccin</text>
     <line x1="74" y1="160" x2="74" y2="150" stroke="#c0504d" stroke-width="2"/>
     <text x="78" y="172" font-size="7" fill="#c0504d">vaccin</text>
     <line x1="150" y1="160" x2="150" y2="152" stroke="#8a8f9c" stroke-width="1.4"/>
     <text x="132" y="172" font-size="7" fill="#8a8f9c">påfyllnad</text>
     <text x="196" y="176" font-size="7.5" fill="#4a4a5a">Båda ger minnesceller och skydd</text>
     <text x="196" y="190" font-size="7.5" fill="#4a4a5a">Vaccin ger skydd utan sjukdom</text>`),
  caption:
    'Efter en vaccination bildas antikroppar och minnesceller utan att personen behöver bli sjuk. En genomgången infektion ger också skydd, men till priset av sjukdomen. Vid behov kan en påfyllnadsdos höja skyddet igen.',
  readout:
    'Jämför de två kurvorna och förklara varför ett vaccin kan ge skydd utan att man blir sjuk, samt varför vissa vaccin behöver flera doser.',
  parts: [
    { label: 'vaccin', text: 'Försvagad eller ofarlig del av smittämnet som lär immunförsvaret känna igen det.' },
    { label: 'minnescell', text: 'Vit blodkropp som ligger kvar och ger snabbt svar vid ny smitta.' },
    { label: 'påfyllnadsdos', text: 'Extra dos som höjer antikroppsnivån igen.' },
  ],
};

const fossil = {
  title: 'Fossil i lagerföljd',
  svg: svg(
    'Lager av berggrund med fossil där de äldsta lagren ligger längst ned',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="24" y="24" width="200" height="34" fill="#efe9dd" stroke="#c3b79c"/>
     <rect x="24" y="58" width="200" height="34" fill="#e6ddc9" stroke="#c3b79c"/>
     <rect x="24" y="92" width="200" height="34" fill="#ded2b8" stroke="#c3b79c"/>
     <rect x="24" y="126" width="200" height="40" fill="#d3c4a3" stroke="#c3b79c"/>
     <text x="30" y="42" font-size="7" fill="#6b5c3c">yngst</text>
     <text x="30" y="148" font-size="7" fill="#6b5c3c">äldst</text>
     <path d="M120 74 q10 -8 20 0 q-10 6 -20 0" fill="none" stroke="#8a6b3c" stroke-width="1.6"/>
     <path d="M150 104 l10 -6 l4 8 l-10 4 z" fill="#8a6b3c" opacity="0.7"/>
     <path d="M100 138 q14 -10 26 0 q-12 8 -26 0" fill="none" stroke="#8a6b3c" stroke-width="1.8"/>
     <g stroke="#8a6b3c" stroke-width="1"><line x1="96" y1="140" x2="88" y2="136"/><line x1="130" y1="140" x2="138" y2="136"/></g>
     <rect x="238" y="26" width="82" height="140" rx="8" fill="#ffffff" stroke="#c3ccd8"/>
     <text x="246" y="44" font-size="7" fill="#4a4a5a">Lager avsätts</text>
     <text x="246" y="56" font-size="7" fill="#4a4a5a">ovanpå varandra</text>
     <text x="246" y="74" font-size="7" fill="#4a4a5a">Det undre lagret</text>
     <text x="246" y="86" font-size="7" fill="#4a4a5a">är alltså äldst</text>
     <text x="246" y="104" font-size="7" fill="#4a4a5a">Hårda delar som</text>
     <text x="246" y="116" font-size="7" fill="#4a4a5a">ben och skal bevaras</text>
     <text x="246" y="134" font-size="7" fill="#4a4a5a">Fossil visar vilka</text>
     <text x="246" y="146" font-size="7" fill="#4a4a5a">arter som funnits</text>
     <text x="24" y="186" font-size="7.5" fill="#4a4a5a">Ju äldre lager, desto enklare livsformer finns oftast i fossilen</text>`),
  caption:
    'Sediment läggs ovanpå varandra, så det understa lagret är äldst. Fossil av hårda delar som ben och skal bevaras bäst och visar vilka arter som levt under olika tidsperioder.',
  readout:
    'Bestäm vilket fossil som är äldst i figuren och förklara varför en lagerföljd kan användas för att datera fynd.',
  parts: [
    { label: 'lagerföljd', text: 'Rad av sedimentlager där det understa är äldst.' },
    { label: 'fossil', text: 'Spår eller rester av en organism bevarade i berggrunden.' },
    { label: 'sediment', text: 'Sand, lera och slam som pressas samman till bergart.' },
  ],
};

const tallrik = {
  title: 'Tallriksmodellen',
  svg: svg(
    'Tallrik uppdelad i grönsaker, potatis eller pasta och protein, med ett glas vatten vid sidan',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <circle cx="120" cy="104" r="74" fill="#ffffff" stroke="#8a8f9c" stroke-width="3"/>
     <path d="M120 104 L120 30 A74 74 0 0 1 194 104 Z" fill="#dfe8d4" stroke="#ffffff" stroke-width="2"/>
     <path d="M120 104 L194 104 A74 74 0 0 1 120 178 Z" fill="#f3e2c7" stroke="#ffffff" stroke-width="2"/>
     <path d="M120 104 L120 178 A74 74 0 0 1 46 104 Z" fill="#f1d3d0" stroke="#ffffff" stroke-width="2"/>
     <text x="152" y="72" text-anchor="middle" font-size="7.5" fill="#3f6f4a">grönsaker</text>
     <text x="152" y="84" text-anchor="middle" font-size="7" fill="#3f6f4a">och frukt</text>
     <text x="152" y="146" text-anchor="middle" font-size="7.5" fill="#8a6b2f">potatis, pasta</text>
     <text x="152" y="158" text-anchor="middle" font-size="7" fill="#8a6b2f">eller bröd</text>
     <text x="80" y="140" text-anchor="middle" font-size="7.5" fill="#8a4f45">fisk, kött, ägg</text>
     <text x="80" y="152" text-anchor="middle" font-size="7" fill="#8a4f45">bönor, linser</text>
     <rect x="208" y="60" width="34" height="76" rx="5" fill="#e6eef9" stroke="#8fb0d0" stroke-width="2"/>
     <text x="225" y="150" text-anchor="middle" font-size="7" fill="#31618f">vatten</text>
     <text x="206" y="42" font-size="7.5" fill="#4a4a5a">En tredjedel grönsaker</text>
     <text x="206" y="176" font-size="7.5" fill="#4a4a5a">En tredjedel kolhydrater</text>
     <text x="206" y="190" font-size="7.5" fill="#4a4a5a">En tredjedel protein</text>
     <text x="24" y="196" font-size="7.5" fill="#4a4a5a">Modellen visar fördelningen över en dag, inte varje måltid</text>`),
  caption:
    'Tallriksmodellen visar hur en måltid kan fördelas: ungefär en tredjedel grönsaker och frukt, en tredjedel potatis, pasta, ris eller bröd och en tredjedel protein från fisk, kött, ägg eller baljväxter. Vatten är den bästa drycken till maten.',
  readout:
    'Jämför en måltid du ätit nyligen med modellen och föreslå en förändring som gör måltiden mer varierad.',
  parts: [
    { label: 'grönsaker', text: 'Ger vitaminer, mineraler och fibrer med lite energi.' },
    { label: 'kolhydrater', text: 'Potatis, pasta, ris och bröd ger kroppen energi.' },
    { label: 'protein', text: 'Bygger och reparerar muskler och vävnader.' },
  ],
};

const livscykel = {
  title: 'Växtens livscykel',
  svg: svg(
    'Cirkel med frö, grodd, planta, blomma och frukt som visar växtens livscykel',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbf7" stroke="#cfe0d2"/>
     <circle cx="150" cy="104" r="80" fill="none" stroke="#c3d8c6" stroke-width="1.6" stroke-dasharray="4 3"/>
     <ellipse cx="150" cy="30" rx="9" ry="6" fill="#8a6b3c"/>
     <text x="150" y="18" text-anchor="middle" font-size="7" fill="#4a4a5a">frö</text>
     <path d="M226 60 q10 14 0 24" fill="none" stroke="#7c9a71" stroke-width="2"/>
     <path d="M228 74 q10 -6 14 2 q-10 6 -14 -2" fill="#dfe8d4" stroke="#7c9a71" stroke-width="1.2"/>
     <text x="244" y="58" font-size="7" fill="#3f6f4a">grodd</text>
     <path d="M254 104 v22" stroke="#7c9a71" stroke-width="2"/>
     <path d="M246 118 q8 -10 16 0 q-8 6 -16 0" fill="#dfe8d4" stroke="#7c9a71" stroke-width="1.2"/>
     <text x="266" y="112" font-size="7" fill="#3f6f4a">planta</text>
     <circle cx="206" cy="170" r="7" fill="#f1d3d0" stroke="#c0504d" stroke-width="1.4"/>
     <text x="206" y="188" text-anchor="middle" font-size="7" fill="#8a4f45">blomma</text>
     <circle cx="120" cy="176" r="8" fill="#e0a92e" stroke="#b08a4a" stroke-width="1.4"/>
     <text x="112" y="196" text-anchor="middle" font-size="7" fill="#8a6b2f">frukt med frön</text>
     <text x="24" y="128" font-size="7.5" fill="#3f6f4a">Fröet gror när det får</text>
     <text x="24" y="140" font-size="7.5" fill="#3f6f4a">vatten, värme och syre</text>
     <text x="24" y="156" font-size="7.5" fill="#3f6f4a">Plantan blommar, pollineras</text>
     <text x="24" y="168" font-size="7.5" fill="#3f6f4a">och bildar frukt med frön</text>
     <text x="24" y="184" font-size="7.5" fill="#3f6f4a">Cykeln börjar om på nytt</text>`),
  caption:
    'Växtens livscykel går från frö till grodd, planta, blomma och frukt med nya frön. Fröet gror när det får vatten, värme och syre, och blomman måste pollineras innan frukt och frön kan bildas.',
  readout:
    'Följ pilarna runt cirkeln och förklara vad som krävs vid varje steg, samt varför fröspridning är viktig för växten.',
  parts: [
    { label: 'groning', text: 'När fröet börjar växa och skjuta ut en liten rot och grodd.' },
    { label: 'pollinering', text: 'När pollen förs från en blommas ståndare till en annan blommas märke.' },
    { label: 'fröspridning', text: 'När frön sprids med vind, vatten eller djur till nya platser.' },
  ],
};

const kompost = {
  title: 'Nedbrytning i en kompost',
  svg: svg(
    'Kompostbehållare i lager med färskt avfall, pågående nedbrytning och färdig jord, med svampar och maskar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#faf8f3" stroke="#ddd4c4"/>
     <rect x="26" y="26" width="150" height="150" rx="8" fill="#f2ece0" stroke="#a99b80" stroke-width="2"/>
     <rect x="26" y="26" width="150" height="46" fill="#e8e2c8" stroke="#a99b80"/>
     <rect x="26" y="72" width="150" height="52" fill="#d9cfae" stroke="#a99b80"/>
     <rect x="26" y="124" width="150" height="52" fill="#b9a882" stroke="#a99b80"/>
     <text x="101" y="46" text-anchor="middle" font-size="7" fill="#6b5c3c">färskt avfall</text>
     <text x="101" y="100" text-anchor="middle" font-size="7" fill="#6b5c3c">nedbrytning pågår</text>
     <text x="101" y="152" text-anchor="middle" font-size="7" fill="#4a3f28">färdig jord</text>
     <path d="M60 118 q10 -8 20 0" fill="none" stroke="#8a6b3c" stroke-width="2"/>
     <circle cx="140" cy="112" r="3" fill="#8a6b3c"/>
     <text x="196" y="46" font-size="7.5" fill="#4a4a5a">Bakterier och svampar</text>
     <text x="196" y="58" font-size="7.5" fill="#4a4a5a">bryter ned resterna</text>
     <text x="196" y="76" font-size="7.5" fill="#4a4a5a">Maskar och gråsuggor</text>
     <text x="196" y="88" font-size="7.5" fill="#4a4a5a">finfördelar materialet</text>
     <text x="196" y="106" font-size="7.5" fill="#4a4a5a">Luft och fukt behövs</text>
     <text x="196" y="118" font-size="7.5" fill="#4a4a5a">för att processen ska gå</text>
     <text x="196" y="136" font-size="7.5" fill="#4a4a5a">Näringsämnen frigörs</text>
     <text x="196" y="148" font-size="7.5" fill="#4a4a5a">och kan användas igen</text>
     <text x="196" y="166" font-size="7.5" fill="#4a4a5a">Komposten blir jord</text>
     <text x="24" y="192" font-size="7.5" fill="#4a3f28">Nedbrytarna gör att materian i ekosystemet cirkulerar</text>`),
  caption:
    'I en kompost bryter bakterier, svampar, maskar och gråsuggor ned matrester och trädgårdsavfall. Med lagom fukt och luft bildas näringsrik jord som växterna kan använda igen.',
  readout:
    'Förklara varför komposten behöver luft och fukt, och vad som händer med näringsämnena när avfallet blir jord.',
  parts: [
    { label: 'nedbrytare', text: 'Organismer som bryter ned döda växt- och djurdelar.' },
    { label: 'humus', text: 'Mörk, näringsrik jord som bildas när materialet brutits ned.' },
    { label: 'kretslopp', text: 'När näringsämnen återanvänds om och om igen i naturen.' },
  ],
};

const bindningar = {
  title: 'Kovalent bindning och jonbindning',
  svg: svg(
    'Vänster: två atomer som delar elektroner i en molekyl. Höger: positiva och negativa joner i ett gitter',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="14" y="18" width="152" height="168" rx="8" fill="#f7f9fd" stroke="#c3ccd8"/>
     <text x="90" y="36" text-anchor="middle" font-size="8.5" fill="#3f6fb5">kovalent bindning</text>
     <circle cx="62" cy="76" r="16" fill="#dfe8d4" stroke="#7c9a71" stroke-width="2"/>
     <circle cx="112" cy="76" r="12" fill="#f1d3d0" stroke="#c0504d" stroke-width="2"/>
     <circle cx="88" cy="76" r="4" fill="#3f6fb5"/><circle cx="96" cy="76" r="4" fill="#3f6fb5"/>
     <text x="62" y="80" text-anchor="middle" font-size="7" fill="#3f6f4a">C</text>
     <text x="112" y="80" text-anchor="middle" font-size="7" fill="#8a4f45">O</text>
     <text x="90" y="104" text-anchor="middle" font-size="7" fill="#4a4a5a">två elektroner delas</text>
     <text x="26" y="126" font-size="7" fill="#4a4a5a">Molekyler hålls ihop av</text>
     <text x="26" y="138" font-size="7" fill="#4a4a5a">delade elektroner</text>
     <text x="26" y="156" font-size="7" fill="#4a4a5a">Bildar gaser, vatten</text>
     <text x="26" y="168" font-size="7" fill="#4a4a5a">och socker</text>
     <rect x="176" y="18" width="152" height="168" rx="8" fill="#fffaf7" stroke="#d3ad9c"/>
     <text x="252" y="36" text-anchor="middle" font-size="8.5" fill="#8a4f38">jonbindning</text>
     <g font-size="7" text-anchor="middle">
       <circle cx="212" cy="66" r="11" fill="#e6eef9" stroke="#3f6fb5" stroke-width="1.6"/><text x="212" y="69" fill="#3f6fb5">Na⁺</text>
       <circle cx="244" cy="66" r="11" fill="#fdf1f1" stroke="#c0504d" stroke-width="1.6"/><text x="244" y="69" fill="#c0504d">Cl⁻</text>
       <circle cx="276" cy="66" r="11" fill="#e6eef9" stroke="#3f6fb5" stroke-width="1.6"/><text x="276" y="69" fill="#3f6fb5">Na⁺</text>
       <circle cx="212" cy="94" r="11" fill="#fdf1f1" stroke="#c0504d" stroke-width="1.6"/><text x="212" y="97" fill="#c0504d">Cl⁻</text>
       <circle cx="244" cy="94" r="11" fill="#e6eef9" stroke="#3f6fb5" stroke-width="1.6"/><text x="244" y="97" fill="#3f6fb5">Na⁺</text>
       <circle cx="276" cy="94" r="11" fill="#fdf1f1" stroke="#c0504d" stroke-width="1.6"/><text x="276" y="97" fill="#c0504d">Cl⁻</text>
     </g>
     <text x="186" y="126" font-size="7" fill="#4a4a5a">Joner av olika laddning</text>
     <text x="186" y="138" font-size="7" fill="#4a4a5a">dras till varandra i gitter</text>
     <text x="186" y="156" font-size="7" fill="#4a4a5a">Bildar salter som är fasta</text>
     <text x="186" y="168" font-size="7" fill="#4a4a5a">och löses i vatten</text>`),
  caption:
    'I en kovalent bindning delar två atomer elektroner och bildar en molekyl. I en jonbindning har atomer lämnat ifrån sig eller tagit upp elektroner och blivit laddade joner som dras till varandra i ett fast gitter.',
  readout:
    'Jämför de två sidorna och förklara varför salt är fast vid rumstemperatur medan koldioxid är gas.',
  parts: [
    { label: 'kovalent bindning', text: 'Bindning där atomer delar elektroner med varandra.' },
    { label: 'jon', text: 'Atom som blivit laddad genom att lämna ifrån sig eller ta upp elektroner.' },
    { label: 'gitter', text: 'Regelbundet mönster av joner som hålls samman av laddningar.' },
  ],
};

const jonkristall = {
  title: 'Neutralisation och saltbildning',
  svg: svg(
    'Syra och bas blandas, vatten bildas och saltkristaller faller ut',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <path d="M40 40 h44 l-6 54 h-32 z" fill="#fdf1f1" stroke="#c0504d" stroke-width="1.6"/>
     <text x="62" y="62" text-anchor="middle" font-size="7" fill="#8a4f45">syra</text>
     <text x="62" y="74" text-anchor="middle" font-size="7" fill="#8a4f45">H⁺ + Cl⁻</text>
     <path d="M104 40 h44 l-6 54 h-32 z" fill="#eef6fb" stroke="#3f6fb5" stroke-width="1.6"/>
     <text x="126" y="62" text-anchor="middle" font-size="7" fill="#31618f">bas</text>
     <text x="126" y="74" text-anchor="middle" font-size="7" fill="#31618f">Na⁺ + OH⁻</text>
     <path d="M168 62 h28" stroke="#8a8f9c" stroke-width="2"/><path d="M196 58 L202 62 L196 66 Z" fill="#8a8f9c"/>
     <rect x="212" y="34" width="112" height="76" rx="8" fill="#ffffff" stroke="#c3ccd8"/>
     <text x="268" y="52" text-anchor="middle" font-size="7.5" fill="#4a4a5a">H⁺ + OH⁻ → H₂O</text>
     <text x="268" y="70" text-anchor="middle" font-size="7.5" fill="#4a4a5a">Na⁺ + Cl⁻ → NaCl</text>
     <text x="268" y="94" text-anchor="middle" font-size="7.5" fill="#8a6b2f">salt + vatten</text>
     <line x1="40" y1="120" x2="316" y2="120" stroke="#dcdce8"/>
     <rect x="40" y="134" width="16" height="14" fill="#e6eef9" stroke="#3f6fb5"/><circle cx="56" cy="141" r="7" fill="#fdf1f1" stroke="#c0504d"/>
     <rect x="72" y="134" width="16" height="14" fill="#e6eef9" stroke="#3f6fb5"/><circle cx="88" cy="141" r="7" fill="#fdf1f1" stroke="#c0504d"/>
     <rect x="104" y="134" width="16" height="14" fill="#e6eef9" stroke="#3f6fb5"/><circle cx="120" cy="141" r="7" fill="#fdf1f1" stroke="#c0504d"/>
     <text x="140" y="143" font-size="7.5" fill="#4a4a5a">NaCl bildar ett kubiskt gitter</text>
     <text x="40" y="170" font-size="7.5" fill="#4a4a5a">Neutralisation ger alltid salt och vatten</text>
     <text x="40" y="184" font-size="7.5" fill="#4a4a5a">Saltet kan sedan lösas i vatten igen, men det är inte längre surt eller basiskt</text>
     <text x="40" y="198" font-size="7.5" fill="#4a4a5a">pH hamnar nära 7 när mängderna passar ihop</text>`),
  caption:
    'Vid neutralisation reagerar vätejoner från syran med hydroxidjoner från basen och bildar vatten. Kvar blir ett salt, till exempel natriumklorid, som kan bilda kristaller.',
  readout:
    'Följ reaktionen i figuren och förklara varför lösningen inte längre är sur efteråt, samt varför saltet kan bilda kristaller.',
  parts: [
    { label: 'neutralisation', text: 'Reaktion där syra och bas tar ut varandra och bildar salt och vatten.' },
    { label: 'salt', text: 'Förening av positiva och negativa joner, till exempel natriumklorid.' },
    { label: 'kristall', text: 'Fast form där jonerna sitter ordnade i ett regelbundet mönster.' },
  ],
};

const rost = {
  title: 'Rost som redoxreaktion',
  svg: svg(
    'Järnföremål som utsätts för syre och vatten och bildar rost, med elektronöverföring',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="26" y="40" width="90" height="112" rx="6" fill="#cfd6de" stroke="#8a94a0" stroke-width="2"/>
     <rect x="40" y="54" width="40" height="20" rx="3" fill="#b5814a"/>
     <rect x="60" y="86" width="26" height="18" rx="3" fill="#a9743f"/>
     <text x="70" y="170" text-anchor="middle" font-size="7.5" fill="#4a4a5a">järn</text>
     <text x="132" y="60" font-size="7.5" fill="#31618f">O₂ från luften</text>
     <text x="132" y="74" font-size="7.5" fill="#31618f">H₂O från fukt</text>
     <line x1="118" y1="64" x2="132" y2="70" stroke="#8a8f9c" stroke-width="1.4"/>
     <text x="132" y="96" font-size="7.5" fill="#8a4f45">Fe → Fe²⁺ + 2e⁻</text>
     <text x="132" y="110" font-size="7.5" fill="#3f6f4a">O₂ + 2H₂O + 4e⁻ → 4OH⁻</text>
     <text x="132" y="130" font-size="7.5" fill="#4a4a5a">Järnet avger elektroner,</text>
     <text x="132" y="142" font-size="7.5" fill="#4a4a5a">syret tar emot dem</text>
     <rect x="234" y="40" width="76" height="112" rx="6" fill="#e8d5bb" stroke="#a9743f" stroke-width="2"/>
     <text x="272" y="100" text-anchor="middle" font-size="7.5" fill="#6b4a22">rost</text>
     <text x="272" y="170" text-anchor="middle" font-size="7.5" fill="#4a4a5a">Fe₂O₃ · nH₂O</text>
     <text x="26" y="190" font-size="7.5" fill="#4a4a5a">Rost kräver både syre och vatten, och går snabbare i salt miljö</text>`),
  caption:
    'När järn rostar avger järnatomerna elektroner till syret. Järnet oxideras och syret reduceras, och det bildas rost. Både syre och vatten behövs, och salt påskyndar processen.',
  readout:
    'Förklara varför en cykel rostar snabbare vid kusten än i ett torrt garage, och vad som händer med järnet i reaktionen.',
  parts: [
    { label: 'oxidation', text: 'När ett ämne avger elektroner, som järnet som blir rost.' },
    { label: 'reduktion', text: 'När ett ämne tar emot elektroner, som syret i luften.' },
    { label: 'korrosion', text: 'Nedbrytning av metall genom kemisk reaktion med omgivningen.' },
  ],
};

const forbranning = {
  title: 'Fullständig och ofullständig förbränning',
  svg: svg(
    'Två förbränningsfall: med gott om syre bildas koldioxid och vatten, med lite syre bildas kolmonoxid och sot',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="14" y="18" width="152" height="168" rx="8" fill="#f1f8f2" stroke="#9dc3a4"/>
     <text x="90" y="36" text-anchor="middle" font-size="8.5" fill="#3f6f4a">gott om syre</text>
     <text x="90" y="58" text-anchor="middle" font-size="7.5" fill="#3f6f4a">CH₄ + 2 O₂</text>
     <path d="M90 66 v16" stroke="#3f6f4a" stroke-width="1.6"/><path d="M90 82 L86 76 L94 76 Z" fill="#3f6f4a"/>
     <text x="90" y="98" text-anchor="middle" font-size="7.5" fill="#3f6f4a">CO₂ + 2 H₂O</text>
     <text x="90" y="120" text-anchor="middle" font-size="7" fill="#4a4a5a">klar låga, blått sken</text>
     <text x="90" y="140" text-anchor="middle" font-size="7" fill="#4a4a5a">all energi frigörs</text>
     <text x="90" y="158" text-anchor="middle" font-size="7" fill="#4a4a5a">inga giftiga gaser</text>
     <text x="90" y="176" text-anchor="middle" font-size="7" fill="#4a4a5a">mindre sot och partiklar</text>
     <rect x="176" y="18" width="152" height="168" rx="8" fill="#fdf3ec" stroke="#d3ad9c"/>
     <text x="252" y="36" text-anchor="middle" font-size="8.5" fill="#8a4f38">syrebrist</text>
     <text x="252" y="58" text-anchor="middle" font-size="7.5" fill="#8a4f38">CH₄ + O₂</text>
     <path d="M252 66 v16" stroke="#8a4f38" stroke-width="1.6"/><path d="M252 82 L248 76 L256 76 Z" fill="#8a4f38"/>
     <text x="252" y="98" text-anchor="middle" font-size="7.5" fill="#8a4f38">CO + 2 H₂O</text>
     <text x="252" y="120" text-anchor="middle" font-size="7" fill="#4a4a5a">gul låga, sot bildas</text>
     <text x="252" y="140" text-anchor="middle" font-size="7" fill="#4a4a5a">mindre energi frigörs</text>
     <text x="252" y="158" text-anchor="middle" font-size="7" fill="#4a4a5a">kolmonoxid är giftig</text>
     <text x="252" y="176" text-anchor="middle" font-size="7" fill="#4a4a5a">kolväten och sot i luften</text>`),
  caption:
    'Vid fullständig förbränning räcker syret till och det bildas koldioxid och vatten. Vid syrebrist bildas i stället kolmonoxid och sot, och mindre energi frigörs. Kolmonoxid är giftig och luktfri.',
  readout:
    'Jämför de två fallen och förklara varför en dåligt justerad brännare både ger sämre värme och farligare avgaser.',
  parts: [
    { label: 'fullständig förbränning', text: 'Förbränning med tillräckligt syre, ger koldioxid och vatten.' },
    { label: 'kolmonoxid', text: 'Giftig, luktfri gas som bildas vid syrebrist.' },
    { label: 'sot', text: 'Oförbrända kolpartiklar som bildas vid ofullständig förbränning.' },
  ],
};

const naringsamnen = {
  title: 'Kolhydrater, fetter och proteiner',
  svg: svg(
    'Tre näringsämnen med sina byggstenar: socker, fettsyror med glycerol och aminosyror',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="14" y="18" width="104" height="168" rx="8" fill="#fdf8ec" stroke="#d3bd8a"/>
     <text x="66" y="36" text-anchor="middle" font-size="8" fill="#8a6b2f">kolhydrater</text>
     <g fill="#e0a92e" stroke="#b08a4a">
       <circle cx="46" cy="60" r="7"/><circle cx="62" cy="60" r="7"/><circle cx="78" cy="60" r="7"/><circle cx="94" cy="60" r="7"/>
     </g>
     <text x="66" y="84" text-anchor="middle" font-size="7" fill="#4a4a5a">socker och stärkelse</text>
     <text x="66" y="104" text-anchor="middle" font-size="7" fill="#4a4a5a">byggstenar: socker</text>
     <text x="66" y="122" text-anchor="middle" font-size="7" fill="#4a4a5a">ger snabb energi</text>
     <text x="66" y="140" text-anchor="middle" font-size="7" fill="#4a4a5a">finns i bröd, ris,</text>
     <text x="66" y="152" text-anchor="middle" font-size="7" fill="#4a4a5a">potatis, frukt</text>
     <text x="66" y="172" text-anchor="middle" font-size="7" fill="#4a4a5a">ger 17 kJ per gram</text>
     <rect x="124" y="18" width="104" height="168" rx="8" fill="#fdf1f1" stroke="#d3a09a"/>
     <text x="176" y="36" text-anchor="middle" font-size="8" fill="#8a4f45">fetter</text>
     <path d="M144 60 q16 -10 32 0 q16 10 32 0" fill="none" stroke="#c0504d" stroke-width="2.4"/>
     <circle cx="140" cy="76" r="5" fill="#c0504d"/>
     <text x="176" y="98" text-anchor="middle" font-size="7" fill="#4a4a5a">fettsyror + glycerol</text>
     <text x="176" y="116" text-anchor="middle" font-size="7" fill="#4a4a5a">långsam energi</text>
     <text x="176" y="134" text-anchor="middle" font-size="7" fill="#4a4a5a">finns i olja, smör,</text>
     <text x="176" y="146" text-anchor="middle" font-size="7" fill="#4a4a5a">nötter, fisk</text>
     <text x="176" y="164" text-anchor="middle" font-size="7" fill="#4a4a5a">behövs för cellmembran</text>
     <text x="176" y="176" text-anchor="middle" font-size="7" fill="#4a4a5a">och vitaminer</text>
     <rect x="234" y="18" width="104" height="168" rx="8" fill="#eef6fb" stroke="#8fbdd8"/>
     <text x="286" y="36" text-anchor="middle" font-size="8" fill="#31618f">proteiner</text>
     <g fill="#3f6fb5"><circle cx="270" cy="58" r="6"/><circle cx="284" cy="58" r="6"/><circle cx="298" cy="58" r="6"/><circle cx="284" cy="72" r="6"/></g>
     <text x="286" y="94" text-anchor="middle" font-size="7" fill="#4a4a5a">aminosyror</text>
     <text x="286" y="112" text-anchor="middle" font-size="7" fill="#4a4a5a">byggmaterial</text>
     <text x="286" y="130" text-anchor="middle" font-size="7" fill="#4a4a5a">finns i kött, fisk,</text>
     <text x="286" y="142" text-anchor="middle" font-size="7" fill="#4a4a5a">ägg, bönor</text>
     <text x="286" y="160" text-anchor="middle" font-size="7" fill="#4a4a5a">behövs för muskler,</text>
     <text x="286" y="172" text-anchor="middle" font-size="7" fill="#4a4a5a">enzymer och immunförsvar</text>
     <text x="14" y="198" font-size="7.5" fill="#4a4a5a">Näringsämnena bryts ned till sina byggstenar i matsmältningen</text>`),
  caption:
    'Kolhydrater består av sockerarter och ger snabb energi, fetter består av fettsyror och glycerol och ger långsam energi, medan proteiner består av aminosyror och är kroppens byggmaterial.',
  readout:
    'Peka ut byggstenarna för varje näringsämne och förklara varför kroppen behöver alla tre sorterna.',
  parts: [
    { label: 'kolhydrat', text: 'Näringsämne av sockerarter som ger kroppen energi.' },
    { label: 'fett', text: 'Näringsämne av fettsyror och glycerol som lagrar energi.' },
    { label: 'protein', text: 'Näringsämne av aminosyror som bygger och reparerar vävnad.' },
  ],
};

const analysmetoder = {
  title: 'Kvalitativa och kvantitativa analyser',
  svg: svg(
    'Vänster: indikatorprov som visar om ett ämne finns. Höger: mätning med volym och massa som visar hur mycket',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="14" y="18" width="152" height="168" rx="8" fill="#f7f9fd" stroke="#c3ccd8"/>
     <text x="90" y="36" text-anchor="middle" font-size="8.5" fill="#3f6fb5">kvalitativ analys</text>
     <rect x="46" y="50" width="22" height="46" rx="3" fill="#ffffff" stroke="#8a8f9c"/>
     <rect x="46" y="72" width="22" height="24" fill="#dfe8d4"/>
     <rect x="82" y="50" width="22" height="46" rx="3" fill="#ffffff" stroke="#8a8f9c"/>
     <rect x="82" y="72" width="22" height="24" fill="#e0a92e"/>
     <text x="57" y="110" text-anchor="middle" font-size="6.5" fill="#4a4a5a">prov A</text>
     <text x="93" y="110" text-anchor="middle" font-size="6.5" fill="#4a4a5a">prov B</text>
     <text x="90" y="130" text-anchor="middle" font-size="7" fill="#4a4a5a">färg visar vilket ämne</text>
     <text x="90" y="144" text-anchor="middle" font-size="7" fill="#4a4a5a">som finns i provet</text>
     <text x="26" y="164" font-size="7" fill="#4a4a5a">Exempel: pH-papper,</text>
     <text x="26" y="176" font-size="7" fill="#4a4a5a">stärkelseprov, glödtest</text>
     <rect x="176" y="18" width="152" height="168" rx="8" fill="#fffaf7" stroke="#d3ad9c"/>
     <text x="252" y="36" text-anchor="middle" font-size="8.5" fill="#8a4f38">kvantitativ analys</text>
     <rect x="196" y="50" width="26" height="80" rx="3" fill="#ffffff" stroke="#8a8f9c"/>
     <line x1="200" y1="70" x2="218" y2="70" stroke="#c3ccd8"/><line x1="200" y1="90" x2="218" y2="90" stroke="#c3ccd8"/>
     <rect x="196" y="96" width="26" height="34" fill="#e6eef9"/>
     <text x="209" y="142" text-anchor="middle" font-size="6.5" fill="#4a4a5a">volym</text>
     <circle cx="252" cy="90" r="16" fill="#f2efe6" stroke="#8a8f9c"/>
     <text x="252" y="93" text-anchor="middle" font-size="7" fill="#4a4a5a">massa</text>
     <text x="286" y="66" font-size="7" fill="#4a4a5a">hur mycket</text>
     <text x="286" y="78" font-size="7" fill="#4a4a5a">som finns</text>
     <text x="286" y="108" font-size="7" fill="#4a4a5a">kräver</text>
     <text x="286" y="120" font-size="7" fill="#4a4a5a">kalibrering</text>
     <text x="196" y="164" font-size="7" fill="#4a4a5a">Exempel: vägning, mätcylinder,</text>
     <text x="196" y="176" font-size="7" fill="#4a4a5a">titrering, koncentration</text>`),
  caption:
    'En kvalitativ analys svarar på vilket ämne som finns, till exempel genom ett indikatorprov. En kvantitativ analys svarar på hur mycket som finns och kräver noggranna mätningar av massa eller volym.',
  readout:
    'Avgör vilken sorts analys som behövs för att kontrollera om vatten innehåller socker respektive hur mycket socker det innehåller.',
  parts: [
    { label: 'kvalitativ analys', text: 'Undersökning som visar vilket ämne ett prov innehåller.' },
    { label: 'kvantitativ analys', text: 'Undersökning som visar hur mycket av ett ämne provet innehåller.' },
    { label: 'mätosäkerhet', text: 'Den osäkerhet som alltid finns i en mätning.' },
  ],
};


const rorelseDiagram = {
  title: 'Sträcka-tid-diagram för två rörelser',
  svg: svg(
    'Diagram med tid på vågrät axel och sträcka på lodrät axel, en rät linje för jämn hastighet och en krökt linje för acceleration',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="52" y1="170" x2="306" y2="170" stroke="#5a5a6a" stroke-width="1.6"/>
     <line x1="52" y1="170" x2="52" y2="26" stroke="#5a5a6a" stroke-width="1.6"/>
     <text x="306" y="184" text-anchor="end" font-size="8" fill="#4a4a5a">tid (s)</text>
     <text x="58" y="24" font-size="8" fill="#4a4a5a">sträcka (m)</text>
     <g stroke="#c3ccd8" stroke-width="1">
       <line x1="52" y1="134" x2="306" y2="134"/><line x1="52" y1="98" x2="306" y2="98"/><line x1="52" y1="62" x2="306" y2="62"/>
       <line x1="116" y1="170" x2="116" y2="26"/><line x1="180" y1="170" x2="180" y2="26"/><line x1="244" y1="170" x2="244" y2="26"/>
     </g>
     <text x="42" y="137" text-anchor="end" font-size="7" fill="#4a4a5a">60</text>
     <text x="42" y="101" text-anchor="end" font-size="7" fill="#4a4a5a">120</text>
     <text x="42" y="65" text-anchor="end" font-size="7" fill="#4a4a5a">180</text>
     <text x="116" y="182" text-anchor="middle" font-size="7" fill="#4a4a5a">5</text>
     <text x="180" y="182" text-anchor="middle" font-size="7" fill="#4a4a5a">10</text>
     <text x="244" y="182" text-anchor="middle" font-size="7" fill="#4a4a5a">15</text>
     <line x1="52" y1="170" x2="306" y2="58" stroke="#3f6fb5" stroke-width="2.4"/>
     <path d="M52 170 Q196 168 300 44" fill="none" stroke="#c47a2c" stroke-width="2.4"/>
     <circle cx="180" cy="112" r="3" fill="#3f6fb5"/>
     <text x="188" y="110" font-size="7" fill="#3f6fb5">jämn hastighet</text>
     <text x="188" y="122" font-size="7" fill="#3f6fb5">rät linje = konstant</text>
     <text x="196" y="60" font-size="7" fill="#c47a2c">acceleration</text>
     <text x="196" y="72" font-size="7" fill="#c47a2c">kurvan blir brantare</text>
     <text x="58" y="196" font-size="7" fill="#4a4a5a">Lutningen i diagrammet är hastigheten: brantare linje betyder högre fart</text>`),
  caption:
    'I ett sträcka-tid-diagram visas tiden på den vågräta axeln och sträckan på den lodräta. En rät linje betyder jämn hastighet, medan en kurva som blir brantare betyder att hastigheten ökar, alltså acceleration.',
  readout:
    'Jämför de två linjerna och förklara vilken som visar jämn hastighet och vilken som visar en rörelse som snabbar upp.',
  parts: [
    { label: 'rät linje', text: 'Visar att lika stor sträcka tillryggaläggs varje sekund, det vill säga konstant hastighet.' },
    { label: 'kurva', text: 'Visar att sträckan per sekund ökar, vilket betyder acceleration.' },
    { label: 'lutning', text: 'Lutningens branthet anger hur stor hastigheten är.' },
  ],
};

const arbeteEffekt = {
  title: 'Arbete och effekt',
  svg: svg(
    'En låda flyttas med en kraft längs en sträcka, vid sidan om formlerna för arbete och effekt',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="14" y1="150" x2="180" y2="150" stroke="#8a8f9c" stroke-width="2"/>
     <rect x="58" y="104" width="62" height="46" rx="4" fill="#e6eef9" stroke="#3f6fb5"/>
     <text x="89" y="132" text-anchor="middle" font-size="8" fill="#31618f">låda</text>
     <line x1="120" y1="88" x2="164" y2="88" stroke="#c0504d" stroke-width="2.4"/>
     <path d="M164 88 l-8 -5 l0 10 z" fill="#c0504d"/>
     <text x="142" y="80" text-anchor="middle" font-size="8" fill="#a33f3c">kraft F</text>
     <line x1="58" y1="162" x2="150" y2="162" stroke="#2f7a4f" stroke-width="2"/>
     <path d="M150 162 l-8 -4 l0 8 z" fill="#2f7a4f"/>
     <text x="104" y="176" text-anchor="middle" font-size="7.5" fill="#2f7a4f">sträcka s</text>
     <rect x="192" y="26" width="134" height="52" rx="6" fill="#f7f9fd" stroke="#c3ccd8"/>
     <text x="202" y="44" font-size="8.5" fill="#31618f">arbete</text>
     <text x="202" y="62" font-size="9" fill="#4a4a5a">W = F · s</text>
     <text x="202" y="72" font-size="7" fill="#4a4a5a">enhet: joule (J) = N · m</text>
     <rect x="192" y="86" width="134" height="52" rx="6" fill="#fdf8ec" stroke="#d3bd8a"/>
     <text x="202" y="104" font-size="8.5" fill="#8a6b2f">effekt</text>
     <text x="202" y="122" font-size="9" fill="#4a4a5a">P = W / t</text>
     <text x="202" y="132" font-size="7" fill="#4a4a5a">enhet: watt (W) = J/s</text>
     <text x="14" y="196" font-size="7" fill="#4a4a5a">Samma arbete på kortare tid ger högre effekt</text>`),
  caption:
    'Arbete utförs när en kraft flyttar något en sträcka, och beräknas som kraft gånger sträcka i kraftens riktning. Effekt är arbete per tid och anger hur snabbt energin omvandlas.',
  readout:
    'Förklara varför en hiss som lyfter en låda på fem sekunder har högre effekt än en hiss som lyfter samma låda på tjugo sekunder.',
  parts: [
    { label: 'kraft F', text: 'Den kraft som verkar i rörelsens riktning, mätt i newton.' },
    { label: 'sträcka s', text: 'Hur långt föremålet flyttas, mätt i meter.' },
    { label: 'effekt P', text: 'Arbete per sekund, mätt i watt.' },
  ],
};

const fargspektrum = {
  title: 'Spektrum och varför föremål har färg',
  svg: svg(
    'Ett spektrum från rött till violett med våglängder, och två föremål som reflekterar respektive absorberar ljus',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <text x="14" y="22" font-size="8.5" fill="#4a4a5a">vitt ljus delat i spektrum</text>
     <g>
       <rect x="14" y="30" width="44" height="26" fill="#d0453f"/>
       <rect x="58" y="30" width="44" height="26" fill="#e0913a"/>
       <rect x="102" y="30" width="44" height="26" fill="#e8d44a"/>
       <rect x="146" y="30" width="44" height="26" fill="#57a05c"/>
       <rect x="190" y="30" width="44" height="26" fill="#3f6fb5"/>
       <rect x="234" y="30" width="44" height="26" fill="#6b4f9e"/>
     </g>
     <text x="36" y="70" text-anchor="middle" font-size="6.5" fill="#4a4a5a">700 nm</text>
     <text x="168" y="70" text-anchor="middle" font-size="6.5" fill="#4a4a5a">550 nm</text>
     <text x="256" y="70" text-anchor="middle" font-size="6.5" fill="#4a4a5a">400 nm</text>
     <text x="14" y="86" font-size="7" fill="#4a4a5a">lång våglängd, låg frekvens</text>
     <text x="278" y="86" text-anchor="end" font-size="7" fill="#4a4a5a">kort våglängd</text>
     <rect x="14" y="98" width="150" height="92" rx="8" fill="#fdf1f1" stroke="#d3a09a"/>
     <text x="89" y="114" text-anchor="middle" font-size="8" fill="#8a4f45">röd tröja</text>
     <rect x="66" y="124" width="46" height="34" rx="3" fill="#d0453f"/>
     <line x1="40" y1="141" x2="60" y2="141" stroke="#e0913a" stroke-width="2"/>
     <line x1="118" y1="141" x2="140" y2="141" stroke="#d0453f" stroke-width="2"/>
     <text x="89" y="172" text-anchor="middle" font-size="7" fill="#4a4a5a">reflekterar rött,</text>
     <text x="89" y="182" text-anchor="middle" font-size="7" fill="#4a4a5a">absorberar resten</text>
     <rect x="176" y="98" width="150" height="92" rx="8" fill="#f2f2f5" stroke="#b9b9c6"/>
     <text x="251" y="114" text-anchor="middle" font-size="8" fill="#4a4a5a">svart tröja</text>
     <rect x="228" y="124" width="46" height="34" rx="3" fill="#3a3a44"/>
     <line x1="202" y1="141" x2="222" y2="141" stroke="#e0913a" stroke-width="2"/>
     <text x="251" y="172" text-anchor="middle" font-size="7" fill="#4a4a5a">absorberar allt ljus,</text>
     <text x="251" y="182" text-anchor="middle" font-size="7" fill="#4a4a5a">reflekterar inget</text>`),
  caption:
    'Vitt ljus innehåller alla färger med olika våglängder. Ett föremåls färg beror på vilka våglängder det reflekterar: den röda tröjan reflekterar rött och absorberar resten, medan den svarta tröjan absorberar allt ljus.',
  readout:
    'Förklara varför en tröja som ser röd ut i dagsljus kan se mörk ut i grönt ljus.',
  parts: [
    { label: 'spektrum', text: 'Vitt ljus uppdelat i våglängder från rött till violett.' },
    { label: 'våglängd', text: 'Avståndet mellan två närliggande vågtoppar, kortare för violett än för rött.' },
    { label: 'reflektion', text: 'Det ljus som studsar tillbaka från ett föremål och ger det dess färg.' },
  ],
};

const tryckDjup = {
  title: 'Tryck i en vätska ökar med djupet',
  svg: svg(
    'En vattentank med tre mätdjup och staplar som visar att trycket ökar nedåt',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="34" y="34" width="140" height="132" fill="#e8f2fb" stroke="#5b8fd6" stroke-width="2"/>
     <line x1="34" y1="34" x2="34" y2="166" stroke="#5b8fd6" stroke-width="2"/>
     <line x1="34" y1="24" x2="174" y2="24" stroke="#5b8fd6" stroke-width="2"/>
     <text x="104" y="20" text-anchor="middle" font-size="7.5" fill="#31618f">vattenyta</text>
     <g stroke="#31618f" stroke-width="1.6">
       <line x1="174" y1="56" x2="140" y2="56"/><line x1="174" y1="100" x2="140" y2="100"/><line x1="174" y1="150" x2="140" y2="150"/>
     </g>
     <g fill="#31618f">
       <path d="M140 56 l8 -4 l0 8 z"/><path d="M140 100 l8 -4 l0 8 z"/><path d="M140 150 l8 -4 l0 8 z"/>
     </g>
     <text x="182" y="52" font-size="7" fill="#31618f">1 m djup</text>
     <text x="182" y="96" font-size="7" fill="#31618f">2 m djup</text>
     <text x="182" y="146" font-size="7" fill="#31618f">3 m djup</text>
     <g fill="#6fa3d6">
       <rect x="256" y="128" width="14" height="26"/>
       <rect x="276" y="104" width="14" height="50"/>
       <rect x="296" y="76" width="14" height="78"/>
     </g>
     <line x1="246" y1="154" x2="320" y2="154" stroke="#5a5a6a" stroke-width="1.4"/>
     <text x="283" y="168" text-anchor="middle" font-size="7" fill="#4a4a5a">ökande tryck</text>
     <text x="14" y="188" font-size="8" fill="#4a4a5a">p = ρ · g · h</text>
     <text x="90" y="188" font-size="7" fill="#4a4a5a">ρ = densitet, g = 9,8 N/kg, h = djup i meter</text>`),
  caption:
    'Trycket i en vätska beror på vätskans densitet, tyngdaccelerationen och djupet under ytan. Ju djupare ned, desto större vikt vilar på varje yta, och därför ökar trycket jämnt med djupet.',
  readout:
    'Jämför de tre staplarna och förklara varför en dykare känner större tryck på tre meters djup än på en meter.',
  parts: [
    { label: 'h', text: 'Djupet under vätskeytan, mätt i meter.' },
    { label: 'ρ', text: 'Vätskans densitet, till exempel 1 000 kg/m³ för vatten.' },
    { label: 'g', text: 'Tyngdaccelerationen, ungefär 9,8 N/kg vid jordytan.' },
  ],
};

const vagorSignaler = {
  title: 'Vågens delar och en signal',
  svg: svg(
    'En sinusvåg med utritad amplitud och våglängd, samt en radiosändare som skickar signal till en mottagare',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="20" y1="86" x2="320" y2="86" stroke="#c3ccd8" stroke-width="1.2" stroke-dasharray="4 4"/>
     <path d="M20 86 q20 -46 40 0 q20 46 40 0 q20 -46 40 0 q20 46 40 0 q20 -46 40 0 q20 46 40 0" fill="none" stroke="#3f6fb5" stroke-width="2.4"/>
     <line x1="24" y1="42" x2="24" y2="86" stroke="#c0504d" stroke-width="1.6"/>
     <path d="M24 42 l-4 8 l8 0 z" fill="#c0504d"/><path d="M24 86 l-4 -8 l8 0 z" fill="#c0504d"/>
     <text x="32" y="40" font-size="7.5" fill="#a33f3c">amplitud</text>
     <line x1="40" y1="104" x2="120" y2="104" stroke="#2f7a4f" stroke-width="1.6"/>
     <path d="M40 104 l8 -4 l0 8 z" fill="#2f7a4f"/><path d="M120 104 l-8 -4 l0 8 z" fill="#2f7a4f"/>
     <text x="80" y="116" text-anchor="middle" font-size="7.5" fill="#2f7a4f">våglängd λ</text>
     <text x="20" y="146" font-size="8" fill="#4a4a5a">v = f · λ</text>
     <text x="20" y="160" font-size="7" fill="#4a4a5a">v = utbredningshastighet (m/s), f = frekvens (Hz), λ = våglängd (m)</text>
     <g stroke="#8a6b2f" stroke-width="1.8" fill="none">
       <line x1="292" y1="176" x2="292" y2="126"/>
       <path d="M282 134 q10 -8 20 0"/><path d="M282 148 q10 -8 20 0"/>
     </g>
     <circle cx="292" cy="122" r="3.5" fill="#8a6b2f"/>
     <text x="284" y="192" text-anchor="middle" font-size="7" fill="#8a6b2f">sändare</text>
     <g stroke="#8a6b2f" stroke-width="1.4" fill="none">
       <path d="M258 116 q-8 8 0 16"/><path d="M246 110 q-14 14 0 28"/>
     </g>`),
  caption:
    'En våg beskrivs av amplitud, våglängd och frekvens, och sambandet v = f · λ binder ihop dem. En radiosändare skickar ut en våg som bär information till en mottagare, och ju högre frekvens desto kortare våglängd.',
  readout:
    'Peka ut amplitud och våglängd och förklara vad som händer med våglängden om frekvensen ökar medan hastigheten är densamma.',
  parts: [
    { label: 'amplitud', text: 'Vågens största utslag från viloläget, avgör till exempel ljudstyrka eller ljusstyrka.' },
    { label: 'våglängd', text: 'Avståndet mellan två på varandra följande vågtoppar.' },
    { label: 'frekvens', text: 'Antal svängningar per sekund, mätt i hertz.' },
  ],
};

const stjarnansLiv = {
  title: 'En stjärnas livslopp',
  svg: svg(
    'Stjärnans väg från nebulosa till huvudseriestjärna och vidare mot röd jätte, vit dvärg eller supernova och neutronstjärna',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <g font-size="7" fill="#4a4a5a" text-anchor="middle">
       <ellipse cx="52" cy="52" rx="34" ry="22" fill="#eae6f6" stroke="#8f7fc0"/>
       <text x="52" y="46">nebulosa</text>
       <text x="52" y="56">gas och stoft</text>
       <circle cx="166" cy="52" r="24" fill="#fdf3d8" stroke="#d9ad4a"/>
       <text x="166" y="48">stjärna</text>
       <text x="166" y="58">huvudserien</text>
       <circle cx="282" cy="52" r="30" fill="#fbe3d0" stroke="#c47a2c"/>
       <text x="282" y="48">röd jätte</text>
       <text x="282" y="58">sväller upp</text>
       <circle cx="120" cy="150" r="17" fill="#eef0f6" stroke="#8a8f9c"/>
       <text x="120" y="147">vit</text>
       <text x="120" y="157">dvärg</text>
       <circle cx="240" cy="150" r="17" fill="#f6dede" stroke="#c0504d"/>
       <text x="240" y="143">super-</text>
       <text x="240" y="153">nova</text>
       <circle cx="300" cy="150" r="12" fill="#dcdce8" stroke="#5a5a6a"/>
       <text x="300" y="153">neutron-</text>
       <text x="300" y="170">stjärna</text>
     </g>
     <g stroke="#8a8f9c" stroke-width="1.5" fill="none">
       <line x1="88" y1="52" x2="140" y2="52"/><path d="M140 52 l-8 -4 l0 8 z" fill="#8a8f9c" stroke="none"/>
       <line x1="192" y1="52" x2="250" y2="52"/><path d="M250 52 l-8 -4 l0 8 z" fill="#8a8f9c" stroke="none"/>
       <line x1="266" y1="76" x2="152" y2="136"/><path d="M152 136 l10 0 l-4 -8 z" fill="#8a8f9c" stroke="none"/>
       <line x1="296" y1="82" x2="248" y2="134"/><path d="M248 134 l2 -9 l8 5 z" fill="#8a8f9c" stroke="none"/>
       <line x1="258" y1="150" x2="284" y2="150"/><path d="M284 150 l-8 -4 l0 8 z" fill="#8a8f9c" stroke="none"/>
     </g>
     <text x="14" y="196" font-size="7" fill="#4a4a5a">Massan avgör vägen: lätta stjärnor blir vita dvärgar, tunga exploderar som supernova</text>`),
  caption:
    'En stjärna bildas ur ett gasmoln som dras samman av gravitationen och börjar fusionera väte. När bränslet tar slut sväller den till en röd jätte, och hur den slutar beror på massan: en lätt stjärna blir en vit dvärg, en tung exploderar som supernova och lämnar en neutronstjärna eller ett svart hål.',
  readout:
    'Följ pilarna och förklara varför solen inte kommer att explodera som supernova.',
  parts: [
    { label: 'nebulosa', text: 'Moln av gas och stoft där nya stjärnor föds.' },
    { label: 'huvudserien', text: 'Den långa fas då stjärnan fusionerar väte till helium.' },
    { label: 'supernova', text: 'Explosion när en tung stjärnas kärna kollapsar.' },
  ],
};

const matningOsakerhet = {
  title: 'Mätning, medelvärde och osäkerhet',
  svg: svg(
    'En linjal med ett föremål som mäts till 4,2 cm och tre mätvärden som ger ett medelvärde med spridning',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="18" y="30" width="286" height="30" rx="3" fill="#fdf8ec" stroke="#c9b58a"/>
     <g stroke="#8a6b2f" stroke-width="1.2">
       <line x1="26" y1="30" x2="26" y2="44"/><line x1="46" y1="30" x2="46" y2="38"/><line x1="66" y1="30" x2="66" y2="44"/>
       <line x1="86" y1="30" x2="86" y2="38"/><line x1="106" y1="30" x2="106" y2="44"/><line x1="126" y1="30" x2="126" y2="38"/>
       <line x1="146" y1="30" x2="146" y2="44"/><line x1="166" y1="30" x2="166" y2="38"/><line x1="186" y1="30" x2="186" y2="44"/>
       <line x1="206" y1="30" x2="206" y2="38"/><line x1="226" y1="30" x2="226" y2="44"/><line x1="246" y1="30" x2="246" y2="38"/>
       <line x1="266" y1="30" x2="266" y2="44"/><line x1="286" y1="30" x2="286" y2="38"/>
     </g>
     <g font-size="6.5" fill="#8a6b2f" text-anchor="middle">
       <text x="26" y="56">0</text><text x="66" y="56">1</text><text x="106" y="56">2</text><text x="146" y="56">3</text><text x="186" y="56">4</text><text x="226" y="56">5</text>
     </g>
     <text x="296" y="56" font-size="6.5" fill="#8a6b2f">cm</text>
     <rect x="26" y="14" width="84" height="14" rx="2" fill="#dfe8d4" stroke="#57a05c"/>
     <text x="66" y="24" text-anchor="middle" font-size="6.5" fill="#2f6b46">föremål</text>
     <line x1="66" y1="60" x2="192" y2="60" stroke="#31618f" stroke-width="1.4"/>
     <text x="130" y="72" text-anchor="middle" font-size="7.5" fill="#31618f">4,2 cm</text>
     <text x="18" y="92" font-size="8" fill="#4a4a5a">tre mätningar av samma längd</text>
     <g font-size="7.5" fill="#4a4a5a">
       <text x="26" y="110">4,1 cm</text>
       <text x="26" y="124">4,2 cm</text>
       <text x="26" y="138">4,4 cm</text>
     </g>
     <g stroke="#c3ccd8" stroke-width="1">
       <line x1="80" y1="106" x2="230" y2="106"/><line x1="80" y1="120" x2="230" y2="120"/><line x1="80" y1="134" x2="230" y2="134"/>
     </g>
     <g fill="#3f6fb5"><circle cx="96" cy="106" r="3"/><circle cx="112" cy="120" r="3"/><circle cx="140" cy="134" r="3"/></g>
     <text x="24" y="158" font-size="8" fill="#4a4a5a">medelvärde = (4,1 + 4,2 + 4,4) / 3 = 4,23 cm</text>
     <text x="24" y="174" font-size="7.5" fill="#8a4f38">resultat: 4,2 cm ± 0,1 cm</text>
     <text x="24" y="190" font-size="7" fill="#4a4a5a">spridningen mellan mätningarna anger osäkerheten</text>`),
  caption:
    'En mätning är alltid behäftad med osäkerhet, som beror på instrumentet och på hur avläsningen görs. Genom att upprepa mätningen flera gånger och beräkna medelvärdet minskar slumpens inverkan, och spridningen mellan värdena anger hur stor osäkerheten är.',
  readout:
    'Förklara varför resultatet skrivs med ett ungefärligt värde och en osäkerhet i stället för med fyra decimaler.',
  parts: [
    { label: 'medelvärde', text: 'Summan av mätningarna delad med antalet mätningar.' },
    { label: 'osäkerhet', text: 'Uppskattning av hur mycket resultatet kan avvika från det sanna värdet.' },
    { label: 'upprepning', text: 'Fler mätningar ger ett säkrare medelvärde och visar spridningen.' },
  ],
};


const populationTillvaxt = {
  title: 'Populationstillväxt mot en bärkraftig nivå',
  svg: svg(
    'Diagram med tid på vågrät axel och antal individer på lodrät axel, en S-formad kurva som planar ut vid en streckad bärkraftig linje',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="48" y1="170" x2="306" y2="170" stroke="#5a5a6a" stroke-width="1.6"/>
     <line x1="48" y1="170" x2="48" y2="26" stroke="#5a5a6a" stroke-width="1.6"/>
     <text x="306" y="184" text-anchor="end" font-size="8" fill="#4a4a5a">tid</text>
     <text x="54" y="24" font-size="8" fill="#4a4a5a">antal individer</text>
     <line x1="48" y1="52" x2="306" y2="52" stroke="#c0504d" stroke-width="1.4" stroke-dasharray="5 4"/>
     <text x="300" y="46" text-anchor="end" font-size="7.5" fill="#a33f3c">bärkraft</text>
     <g stroke="#c3ccd8" stroke-width="1"><line x1="48" y1="110" x2="306" y2="110"/></g>
     <path d="M48 168 C 96 166 120 150 150 112 C 176 78 208 60 246 56 C 268 54 286 53 302 53" fill="none" stroke="#2f7a4f" stroke-width="2.6"/>
     <circle cx="120" cy="140" r="3" fill="#2f7a4f"/>
     <text x="124" y="152" font-size="7" fill="#2f6b46">snabb tillväxt</text>
     <circle cx="230" cy="58" r="3" fill="#2f7a4f"/>
     <text x="192" y="78" font-size="7" fill="#2f6b46">tillväxten bromsar</text>
     <text x="54" y="196" font-size="7" fill="#4a4a5a">Födelsetal och dödstal närmar sig varandra när resurserna börjar ta slut</text>`),
  caption:
    'En population som får gott om resurser växer först snabbt, men ökningen avtar när konkurrensen om föda och plats ökar. Till slut stabiliseras antalet kring miljöns bärkraft, där födslar och dödsfall är ungefär lika många.',
  readout:
    'Förklara varför kurvan planar ut och vad som skulle hända om bärkraften plötsligt sjönk.',
  parts: [
    { label: 'bärkraft', text: 'Det största antal individer som miljön kan försörja under längre tid.' },
    { label: 'tillväxtfas', text: 'Perioden när resurserna räcker gott och populationen ökar snabbt.' },
    { label: 'utplaning', text: 'Läget när födslar och dödsfall balanserar varandra kring bärkraften.' },
  ],
};

const biologiskMangfald = {
  title: 'Mångfald på tre nivåer',
  svg: svg(
    'Tre kolumner för genetisk mångfald, artmångfald och ekosystemmångfald med exempel i varje',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="12" y="18" width="100" height="150" rx="8" fill="#eef6fb" stroke="#8fbdd8"/>
     <text x="62" y="36" text-anchor="middle" font-size="8" fill="#31618f">genetisk mångfald</text>
     <g fill="#3f6fb5"><circle cx="40" cy="54" r="5"/><circle cx="62" cy="54" r="5"/><circle cx="84" cy="54" r="5"/></g>
     <g fill="#7fa8d8"><circle cx="40" cy="72" r="5"/><circle cx="62" cy="72" r="5"/><circle cx="84" cy="72" r="5"/></g>
     <text x="62" y="96" text-anchor="middle" font-size="6.5" fill="#4a4a5a">variation inom en art</text>
     <text x="62" y="110" text-anchor="middle" font-size="6.5" fill="#4a4a5a">t.ex. olika pälsfärg</text>
     <text x="62" y="128" text-anchor="middle" font-size="6.5" fill="#4a4a5a">ger motstånd mot</text>
     <text x="62" y="140" text-anchor="middle" font-size="6.5" fill="#4a4a5a">sjukdomar</text>
     <rect x="120" y="18" width="100" height="150" rx="8" fill="#f2f9ef" stroke="#9cc48a"/>
     <text x="170" y="36" text-anchor="middle" font-size="8" fill="#2f6b46">artmångfald</text>
     <g stroke="#57a05c" fill="none" stroke-width="1.4">
       <path d="M142 70 l10 -14 l10 14 z"/><path d="M170 70 l10 -18 l10 18 z"/><path d="M198 70 l8 -10 l8 10 z"/>
     </g>
     <text x="170" y="92" text-anchor="middle" font-size="6.5" fill="#4a4a5a">antal arter i området</text>
     <text x="170" y="110" text-anchor="middle" font-size="6.5" fill="#4a4a5a">t.ex. fåglar, mossor</text>
     <text x="170" y="128" text-anchor="middle" font-size="6.5" fill="#4a4a5a">och insekter i en</text>
     <text x="170" y="140" text-anchor="middle" font-size="6.5" fill="#4a4a5a">lund</text>
     <rect x="228" y="18" width="100" height="150" rx="8" fill="#fdf8ec" stroke="#d3bd8a"/>
     <text x="278" y="36" text-anchor="middle" font-size="8" fill="#8a6b2f">ekosystem-</text>
     <text x="278" y="47" text-anchor="middle" font-size="8" fill="#8a6b2f">mångfald</text>
     <g>
       <rect x="240" y="56" width="30" height="24" fill="#cfe3d3" stroke="#57a05c"/>
       <rect x="278" y="56" width="36" height="24" fill="#bfd9ec" stroke="#5b8fd6"/>
       <rect x="240" y="86" width="30" height="20" fill="#e8dfc8" stroke="#b08a4a"/>
     </g>
     <text x="278" y="122" text-anchor="middle" font-size="6.5" fill="#4a4a5a">skog, sjö och äng</text>
     <text x="278" y="136" text-anchor="middle" font-size="6.5" fill="#4a4a5a">ger olika livsmiljöer</text>
     <text x="14" y="188" font-size="7" fill="#4a4a5a">Mångfalden behövs på alla tre nivåerna för att ekosystemen ska stå emot förändringar</text>`),
  caption:
    'Biologisk mångfald omfattar variation inom arterna, antalet arter i ett område och variationen mellan olika ekosystem. Ju fler nivåer som är rika, desto bättre klarar naturen störningar som sjukdomar, torka och klimatförändringar.',
  readout:
    'Ge ett exempel på varje nivå från en svensk naturtyp och förklara varför en artrik lund är mer motståndskraftig än en monokultur.',
  parts: [
    { label: 'genetisk mångfald', text: 'Variationen i arvsanlag inom en och samma art.' },
    { label: 'artmångfald', text: 'Antalet olika arter som lever i ett område.' },
    { label: 'ekosystemmångfald', text: 'Variationen mellan olika livsmiljöer, som skog, sjö och äng.' },
  ],
};

const korsningsschema = {
  title: 'Korsningsschema för två heterozygota föräldrar',
  svg: svg(
    'Rutschema med föräldrarnas könsceller A och a längs kanterna och avkommans genotyper AA, Aa och aa i rutorna',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <text x="14" y="22" font-size="8.5" fill="#4a4a5a">Aa × Aa</text>
     <g stroke="#8a8f9c" stroke-width="1.4" fill="none">
       <rect x="96" y="52" width="52" height="32" fill="#f2f6fc"/>
       <rect x="148" y="52" width="52" height="32" fill="#f2f6fc"/>
       <rect x="96" y="84" width="52" height="32" fill="#f2f6fc"/>
       <rect x="148" y="84" width="52" height="32" fill="#f2f6fc"/>
       <rect x="44" y="52" width="52" height="32" fill="#fdf8ec"/>
       <rect x="44" y="84" width="52" height="32" fill="#fdf8ec"/>
       <rect x="96" y="20" width="52" height="32" fill="#fdf8ec"/>
       <rect x="148" y="20" width="52" height="32" fill="#fdf8ec"/>
     </g>
     <g font-size="11" fill="#4a4a5a" text-anchor="middle">
       <text x="70" y="73">A</text><text x="70" y="105">a</text>
       <text x="122" y="41">A</text><text x="174" y="41">a</text>
       <text x="122" y="73">AA</text><text x="174" y="73">Aa</text>
       <text x="122" y="105">Aa</text><text x="174" y="105">aa</text>
     </g>
     <text x="122" y="136" text-anchor="middle" font-size="7" fill="#4a4a5a">dominant homozygot</text>
     <text x="174" y="136" text-anchor="middle" font-size="7" fill="#4a4a5a">heterozygoter</text>
     <text x="174" y="148" text-anchor="middle" font-size="7" fill="#4a4a5a">recessiv homozygot</text>
     <text x="222" y="73" font-size="7" fill="#4a4a5a">1 av 4 blir AA</text>
     <text x="222" y="85" font-size="7" fill="#4a4a5a">2 av 4 blir Aa</text>
     <text x="222" y="97" font-size="7" fill="#4a4a5a">1 av 4 blir aa</text>
     <text x="222" y="116" font-size="7" fill="#2f6b46">fenotyp: 3 : 1</text>
     <text x="14" y="172" font-size="7" fill="#4a4a5a">Könscellerna bildas vid meios och innehåller en av de två allelerna</text>
     <text x="14" y="186" font-size="7" fill="#4a4a5a">Sannolikheten gäller varje enskild avkomma, inte hela kullen</text>`),
  caption:
    'I ett korsningsschema sätts föräldrarnas möjliga könsceller längs kanterna och kombineras i rutorna. Två heterozygota föräldrar ger genotyperna AA, Aa och aa i förhållandet 1:2:1, vilket med fullständig dominans ger fenotypförhållandet 3:1.',
  readout:
    'Förklara varför två svarta kaniner kan få en vit unge och vilken sannolikhet det är för att nästa unge blir vit.',
  parts: [
    { label: 'allel', text: 'En variant av en gen, till exempel A för svart och a för vit päls.' },
    { label: 'genotyp', text: 'Ett individs sammansättning av alleler, som AA, Aa eller aa.' },
    { label: 'fenotyp', text: 'Det synliga draget, som pälsfärgen, som beror på genotypen och miljön.' },
  ],
};

const naturligtUrval = {
  title: 'Naturligt urval i tre steg',
  svg: svg(
    'Tre steg: variation bland skalbaggar, urval där fåglar äter synliga skalbaggar och ärftlighet där mörka skalbaggar blir vanligare',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="12" y="18" width="100" height="150" rx="8" fill="#f7f9fd" stroke="#c3ccd8"/>
     <text x="62" y="34" text-anchor="middle" font-size="7.5" fill="#31618f">1. variation</text>
     <g><ellipse cx="40" cy="58" rx="7" ry="5" fill="#c9a86a"/><ellipse cx="62" cy="58" rx="7" ry="5" fill="#5b4a38"/><ellipse cx="84" cy="58" rx="7" ry="5" fill="#c9a86a"/></g>
     <g><ellipse cx="40" cy="78" rx="7" ry="5" fill="#5b4a38"/><ellipse cx="62" cy="78" rx="7" ry="5" fill="#c9a86a"/><ellipse cx="84" cy="78" rx="7" ry="5" fill="#5b4a38"/></g>
     <text x="62" y="106" text-anchor="middle" font-size="6.5" fill="#4a4a5a">individerna är inte</text>
     <text x="62" y="118" text-anchor="middle" font-size="6.5" fill="#4a4a5a">lika varandra</text>
     <rect x="120" y="18" width="100" height="150" rx="8" fill="#fdf6f6" stroke="#d3a09a"/>
     <text x="170" y="34" text-anchor="middle" font-size="7.5" fill="#8a4f45">2. urval</text>
     <rect x="128" y="46" width="84" height="34" fill="#e8dfc8"/>
     <g><ellipse cx="146" cy="63" rx="6" ry="4" fill="#c9a86a"/><ellipse cx="170" cy="63" rx="6" ry="4" fill="#c9a86a"/></g>
     <text x="170" y="96" text-anchor="middle" font-size="6.5" fill="#4a4a5a">fåglar hittar lättast</text>
     <text x="170" y="108" text-anchor="middle" font-size="6.5" fill="#4a4a5a">de ljusa på ljus mark</text>
     <text x="170" y="126" text-anchor="middle" font-size="6.5" fill="#4a4a5a">de mörka överlever</text>
     <text x="170" y="138" text-anchor="middle" font-size="6.5" fill="#4a4a5a">och förökar sig</text>
     <rect x="228" y="18" width="100" height="150" rx="8" fill="#f2f9ef" stroke="#9cc48a"/>
     <text x="278" y="34" text-anchor="middle" font-size="7.5" fill="#2f6b46">3. ärftlighet</text>
     <g><ellipse cx="258" cy="58" rx="6" ry="4" fill="#5b4a38"/><ellipse cx="278" cy="58" rx="6" ry="4" fill="#5b4a38"/><ellipse cx="298" cy="58" rx="6" ry="4" fill="#5b4a38"/></g>
     <g><ellipse cx="258" cy="78" rx="6" ry="4" fill="#5b4a38"/><ellipse cx="278" cy="78" rx="6" ry="4" fill="#5b4a38"/><ellipse cx="298" cy="78" rx="6" ry="4" fill="#5b4a38"/></g>
     <text x="278" y="106" text-anchor="middle" font-size="6.5" fill="#4a4a5a">dragen går vidare</text>
     <text x="278" y="118" text-anchor="middle" font-size="6.5" fill="#4a4a5a">till nästa generation</text>
     <text x="278" y="136" text-anchor="middle" font-size="6.5" fill="#4a4a5a">andelen mörka ökar</text>
     <text x="14" y="188" font-size="7" fill="#4a4a5a">Urvalet verkar på fenotyperna, men det som förs vidare är generna</text>`),
  caption:
    'Naturligt urval kräver variation, att skillnaderna påverkar överlevnad och att dragen är ärftliga. Individer med egenskaper som passar miljön får fler avkommor, och därför ökar deras arvsanlag i populationen över generationerna.',
  readout:
    'Förklara varför andelen mörka skalbaggar ökar på mörk mark och varför förändringen går långsamt.',
  parts: [
    { label: 'variation', text: 'Skillnader mellan individer som redan finns i populationen.' },
    { label: 'selektion', text: 'Att vissa individer överlever och förökar sig oftare än andra.' },
    { label: 'ärftlighet', text: 'Att egenskaperna förs vidare till avkomman genom generna.' },
  ],
};

const slakttrad = {
  title: 'Släktträd med gemensamma egenskaper',
  svg: svg(
    'Ett släktträd där grenar delar sig och visar när nya egenskaper uppstår, med nutida arter längst ut',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <g stroke="#8a6b2f" stroke-width="2" fill="none">
       <path d="M30 170 L30 60"/>
       <path d="M30 130 L110 130 L110 90"/>
       <path d="M30 100 L190 100 L190 70"/>
       <path d="M30 80 L270 80 L270 56"/>
     </g>
     <g fill="#8a6b2f" font-size="7">
       <text x="36" y="164">gemensam förfader</text>
       <text x="112" y="146">kärlväxter</text>
       <text x="196" y="118">fröväxter</text>
       <text x="256" y="98">blommande växter</text>
     </g>
     <g font-size="7.5" fill="#31618f" text-anchor="middle">
       <text x="110" y="80">mossa</text>
       <text x="190" y="60">ormbunke</text>
       <text x="270" y="46">tall</text>
       <text x="306" y="46">ros</text>
     </g>
     <g stroke="#3f6fb5" stroke-width="2">
       <line x1="110" y1="90" x2="110" y2="84"/>
       <line x1="190" y1="70" x2="190" y2="64"/>
       <line x1="270" y1="56" x2="270" y2="50"/>
       <line x1="300" y1="56" x2="300" y2="50"/>
     </g>
     <path d="M270 56 L300 56" stroke="#8a6b2f" stroke-width="2" fill="none"/>
     <text x="14" y="196" font-size="7" fill="#4a4a5a">Varje förgrening motsvarar en egenskap som uppstått hos en gemensam förfader</text>`),
  caption:
    'Ett släktträd byggs av egenskaper som arter delar, inte av hur lika de ser ut i allmänhet. Ju senare två grenar skiljs åt, desto närmare släkt är arterna, och förgreningarna visar när nya egenskaper uppstod hos en gemensam förfader.',
  readout:
    'Avgör vilka två växter i trädet som är närmast släkt och vilken egenskap de delar som mossan saknar.',
  parts: [
    { label: 'förgrening', text: 'Punkt där en population delas i två utvecklingslinjer.' },
    { label: 'homologi', text: 'Liknande struktur med gemensamt ursprung, som framben hos däggdjur.' },
    { label: 'konvergens', text: 'Liknande egenskaper som uppstått oberoende av varandra, som vingar hos fåglar och insekter.' },
  ],
};


const kvavetsKretslopp = {
  title: 'Kvävets och fosforns kretslopp',
  svg: svg(
    'Kvävets väg från luft via bakterier till växter och djur och tillbaka, samt fosforns väg från berg och mark till vatten',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <text x="14" y="20" font-size="8.5" fill="#31618f">kväve (N)</text>
     <rect x="14" y="28" width="150" height="74" rx="8" fill="#eef6fb" stroke="#8fbdd8"/>
     <text x="30" y="44" font-size="7.5" fill="#4a4a5a">luft: N₂</text>
     <text x="30" y="58" font-size="7" fill="#4a4a5a">kvävefixerande bakterier</text>
     <text x="30" y="70" font-size="7" fill="#4a4a5a">i rotknölar binder kväve</text>
     <text x="30" y="84" font-size="7" fill="#4a4a5a">växter tar upp nitrat</text>
     <text x="30" y="96" font-size="7" fill="#4a4a5a">djur får kväve via födan</text>
     <g stroke="#5b8fd6" stroke-width="1.4" fill="none">
       <path d="M132 40 q22 12 0 24"/><path d="M126 66 q22 12 0 24"/>
     </g>
     <text x="176" y="46" font-size="7" fill="#4a4a5a">nedbrytare</text>
     <text x="176" y="58" font-size="7" fill="#4a4a5a">frigör ammonium</text>
     <text x="176" y="70" font-size="7" fill="#4a4a5a">nitrifiering ger</text>
     <text x="176" y="82" font-size="7" fill="#4a4a5a">nitrat igen</text>
     <text x="176" y="96" font-size="7" fill="#a33f3c">läckage → övergödning</text>
     <text x="14" y="122" font-size="8.5" fill="#8a6b2f">fosfor (P)</text>
     <rect x="14" y="130" width="310" height="58" rx="8" fill="#fdf8ec" stroke="#d3bd8a"/>
     <text x="28" y="146" font-size="7" fill="#4a4a5a">berg och mineral vittrar → fosfat i marken</text>
     <text x="28" y="160" font-size="7" fill="#4a4a5a">växter tar upp fosfat → djur via födan → nedbrytare återför</text>
     <text x="28" y="174" font-size="7" fill="#4a4a5a">fosfor följer med jord till vattendrag och lagras i sediment</text>
     <text x="14" y="200" font-size="7" fill="#4a4a5a">Kväve har en gasfas i luften, fosfor har ingen – därför stannar fosfor länge i mark och sediment</text>`),
  caption:
    'Kväve cirkulerar mellan luft, mark och levande organismer med hjälp av bakterier, medan fosfor saknar gasfas och rör sig från berg och mark via växter och djur till sediment. Mänsklig gödsling ökar flödena och kan ge övergödning i sjöar och hav.',
  readout:
    'Jämför de två kretsloppen och förklara varför fosfor kan stanna kvar i en sjö i många år efter att utsläppen upphört.',
  parts: [
    { label: 'kvävefixering', text: 'Process där bakterier omvandlar kvävgas från luften till former som växter kan använda.' },
    { label: 'nitrifikation', text: 'Bakteriers omvandling av ammonium till nitrat, som växterna tar upp.' },
    { label: 'sediment', text: 'Bottenskikt där fosfor lagras och långsamt kan frigöras igen.' },
  ],
};

const membranTransport = {
  title: 'Transport över cellmembranet',
  svg: svg(
    'Cellmembran med diffusion, osmos och aktiv transport med pump och energimolekyl',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="14" y="96" width="312" height="22" fill="#f6e7c8"/>
     <g fill="#c9a86a">
       <circle cx="30" cy="107" r="6"/><circle cx="60" cy="107" r="6"/><circle cx="90" cy="107" r="6"/>
       <circle cx="120" cy="107" r="6"/><circle cx="150" cy="107" r="6"/><circle cx="180" cy="107" r="6"/>
       <circle cx="210" cy="107" r="6"/><circle cx="240" cy="107" r="6"/><circle cx="270" cy="107" r="6"/><circle cx="300" cy="107" r="6"/>
     </g>
     <text x="14" y="86" font-size="7.5" fill="#8a6b2f">cellmembran (fosfolipider)</text>
     <g fill="#3f6fb5"><circle cx="60" cy="56" r="4"/><circle cx="78" cy="66" r="4"/><circle cx="46" cy="70" r="4"/></g>
     <g fill="#3f6fb5" opacity="0.45"><circle cx="60" cy="150" r="4"/><circle cx="78" cy="156" r="4"/></g>
     <g stroke="#3f6fb5" stroke-width="1.6" fill="none"><path d="M62 74 l-2 14"/><path d="M80 72 l-2 14"/></g>
     <text x="30" y="40" font-size="7" fill="#31618f">diffusion</text>
     <text x="24" y="176" font-size="7" fill="#4a4a5a">hög → låg koncentration</text>
     <rect x="118" y="60" width="34" height="26" rx="6" fill="#dfe8d4" stroke="#57a05c"/>
     <text x="135" y="77" text-anchor="middle" font-size="7" fill="#2f6b46">kanal</text>
     <g stroke="#2f7a4f" stroke-width="1.6" fill="none"><path d="M135 142 l0 -34"/></g>
     <path d="M135 104 l-5 10 l10 0 z" fill="#2f7a4f"/>
     <text x="112" y="160" font-size="7" fill="#2f6b46">osmos: vatten</text>
     <rect x="196" y="60" width="44" height="26" rx="6" fill="#f7e3e1" stroke="#c0504d"/>
     <text x="218" y="77" text-anchor="middle" font-size="7" fill="#a33f3c">pump</text>
     <g stroke="#c0504d" stroke-width="1.6" fill="none"><path d="M218 140 l0 -42"/></g>
     <path d="M218 96 l-5 10 l10 0 z" fill="#c0504d"/>
     <circle cx="272" cy="72" r="10" fill="#fdf3d8" stroke="#d9ad4a"/>
     <text x="272" y="75" text-anchor="middle" font-size="7" fill="#8a6b2f">ATP</text>
     <line x1="246" y1="76" x2="260" y2="74" stroke="#d9ad4a" stroke-width="1.6"/>
     <text x="240" y="160" font-size="7" fill="#a33f3c">aktiv transport</text>
     <text x="14" y="196" font-size="7" fill="#4a4a5a">Diffusion och osmos sker utan energi, aktiv transport kräver ATP</text>`),
  caption:
    'Membranet släpper igenom små molekyler genom diffusion och vatten genom osmos, medan större ämnen eller ämnen mot koncentrationsgradienten behöver kanaler eller energikrävande pumpar. Aktiv transport gör det möjligt för cellen att hålla en annan sammansättning än omgivningen.',
  readout:
    'Förklara varför en cell behöver ATP för att ta upp ämnen som redan finns i högre halt inne i cellen.',
  parts: [
    { label: 'diffusion', text: 'Rörelse av partiklar från hög till låg koncentration utan energitillförsel.' },
    { label: 'osmos', text: 'Vattnets rörelse över ett halvgenomsläppligt membran mot högre koncentration av lösta ämnen.' },
    { label: 'aktiv transport', text: 'Transport mot koncentrationsgradienten med hjälp av pump och ATP.' },
  ],
};

const fotosyntesCellandning = {
  title: 'Fotosyntes och cellandning som motsatta processer',
  svg: svg(
    'Växt som tar upp koldioxid och vatten och avger syre i ljuset, och cell som tar upp syre och socker och avger koldioxid och vatten',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="12" y="18" width="150" height="164" rx="8" fill="#f2f9ef" stroke="#9cc48a"/>
     <text x="87" y="36" text-anchor="middle" font-size="8.5" fill="#2f6b46">fotosyntes</text>
     <text x="87" y="49" text-anchor="middle" font-size="7" fill="#4a4a5a">i kloroplasten</text>
     <circle cx="87" cy="78" r="20" fill="#cfe3d3" stroke="#57a05c"/>
     <text x="87" y="81" text-anchor="middle" font-size="6.5" fill="#2f6b46">kloroplast</text>
     <text x="26" y="112" font-size="7" fill="#4a4a5a">in: CO₂ + H₂O</text>
     <text x="26" y="126" font-size="7" fill="#4a4a5a">in: ljusenergi</text>
     <text x="26" y="142" font-size="7" fill="#4a4a5a">ut: glukos</text>
     <text x="26" y="156" font-size="7" fill="#4a4a5a">ut: O₂</text>
     <text x="26" y="172" font-size="7" fill="#2f6b46">6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</text>
     <rect x="178" y="18" width="150" height="164" rx="8" fill="#fdf6f6" stroke="#d3a09a"/>
     <text x="253" y="36" text-anchor="middle" font-size="8.5" fill="#8a4f45">cellandning</text>
     <text x="253" y="49" text-anchor="middle" font-size="7" fill="#4a4a5a">i mitokondrien</text>
     <ellipse cx="253" cy="78" rx="24" ry="14" fill="#f7dcd8" stroke="#c0504d"/>
     <text x="253" y="81" text-anchor="middle" font-size="6.5" fill="#8a4f45">mitokondrie</text>
     <text x="192" y="112" font-size="7" fill="#4a4a5a">in: glukos + O₂</text>
     <text x="192" y="126" font-size="7" fill="#4a4a5a">ut: CO₂ + H₂O</text>
     <text x="192" y="142" font-size="7" fill="#4a4a5a">ut: energi → ATP</text>
     <text x="192" y="156" font-size="7" fill="#4a4a5a">ut: värme</text>
     <text x="192" y="172" font-size="7" fill="#8a4f45">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O</text>
     <path d="M162 60 L178 60" stroke="#5a5a6a" stroke-width="1.4"/>
     <text x="170" y="196" text-anchor="middle" font-size="7" fill="#4a4a5a">Samma reaktion åt olika håll – växten binder energi, cellen frigör den</text>`),
  caption:
    'I fotosyntesen binds koldioxid och vatten ihop till socker med hjälp av ljusenergi, och syre bildas som biprodukt. I cellandningen sker det motsatta: socker och syre omvandlas till koldioxid och vatten samtidigt som energi frigörs som ATP.',
  readout:
    'Förklara varför en växt både producerar och förbrukar syre under ett dygn och varför nettot blir positivt i dagsljus.',
  parts: [
    { label: 'kloroplast', text: 'Organell där fotosyntesen sker och ljusenergi omvandlas till kemisk energi.' },
    { label: 'mitokondrie', text: 'Organell där cellandningen sker och ATP bildas.' },
    { label: 'ATP', text: 'Molekyl som cellen använder som kortvarig energibärare.' },
  ],
};

const menscykel = {
  title: 'Menscykeln och hormoner',
  svg: svg(
    'Cykel på 28 dagar med kurvor för östrogen och progesteron samt markering av ägglossning och mens',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="34" y1="150" x2="316" y2="150" stroke="#5a5a6a" stroke-width="1.4"/>
     <g font-size="6.5" fill="#4a4a5a" text-anchor="middle">
       <text x="34" y="162">1</text><text x="74" y="162">7</text><text x="114" y="162">14</text><text x="154" y="162">21</text><text x="194" y="162">28</text>
     </g>
     <text x="316" y="162" text-anchor="end" font-size="7" fill="#4a4a5a">dag</text>
     <path d="M34 138 C 60 136 80 108 114 92 C 140 82 160 104 190 124 C 220 142 260 140 300 138" fill="none" stroke="#c0504d" stroke-width="2.2"/>
     <text x="120" y="76" font-size="7" fill="#a33f3c">östrogen</text>
     <path d="M34 144 C 70 144 110 138 150 122 C 180 110 200 96 240 104 C 270 112 290 132 300 142" fill="none" stroke="#8a6b2f" stroke-width="2.2"/>
     <text x="214" y="94" font-size="7" fill="#8a6b2f">progesteron</text>
     <line x1="114" y1="150" x2="114" y2="46" stroke="#3f6fb5" stroke-width="1.2" stroke-dasharray="4 3"/>
     <text x="114" y="42" text-anchor="middle" font-size="7" fill="#31618f">ägglossning</text>
     <rect x="34" y="168" width="30" height="10" fill="#f0c9c6"/>
     <text x="70" y="177" font-size="7" fill="#8a4f45">mens</text>
     <rect x="34" y="184" width="282" height="10" fill="#fdf3d8" stroke="#d9ad4a"/>
     <text x="175" y="192" text-anchor="middle" font-size="7" fill="#8a6b2f">slemhinnan byggs upp och stöts sedan av om ingen befruktning sker</text>`),
  caption:
    'Menscykeln styrs av hormoner från hypotalamus, hypofysen och äggstockarna. Östrogen ökar före ägglossningen, medan progesteron dominerar efter den och förbereder livmoderslemhinnan för en eventuell graviditet.',
  readout:
    'Läs av kurvorna och förklara vad som händer med slemhinnan om ägget inte befruktas.',
  parts: [
    { label: 'ägglossning', text: 'Dagen då ett moget ägg lämnar äggstocken, ungefär mitt i cykeln.' },
    { label: 'östrogen', text: 'Hormon som bygger upp livmoderslemhinnan och styr äggmognaden.' },
    { label: 'progesteron', text: 'Hormon som håller kvar slemhinnan efter ägglossningen.' },
  ],
};

const proteinsyntes = {
  title: 'Från DNA till protein',
  svg: svg(
    'DNA i cellkärnan som avläses till mRNA, som förs ut till ribosomen där proteinet byggs av aminosyror',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="14" y="24" width="128" height="120" rx="8" fill="#eef6fb" stroke="#8fbdd8"/>
     <text x="78" y="40" text-anchor="middle" font-size="8" fill="#31618f">cellkärna</text>
     <path d="M30 60 q20 14 40 0 q20 -14 40 0" fill="none" stroke="#3f6fb5" stroke-width="2.2"/>
     <path d="M30 78 q20 14 40 0 q20 -14 40 0" fill="none" stroke="#7fa8d8" stroke-width="2.2"/>
     <text x="78" y="96" text-anchor="middle" font-size="6.5" fill="#4a4a5a">dubbelsträngat DNA</text>
     <path d="M30 112 q18 -8 36 0 q18 8 36 0" fill="none" stroke="#8a6b2f" stroke-width="2"/>
     <text x="78" y="128" text-anchor="middle" font-size="6.5" fill="#8a6b2f">mRNA-kopia</text>
     <g stroke="#8a6b2f" stroke-width="1.6" fill="none"><path d="M142 118 L196 118"/></g>
     <path d="M196 118 l-8 -4 l0 8 z" fill="#8a6b2f"/>
     <text x="170" y="110" text-anchor="middle" font-size="6.5" fill="#8a6b2f">ut ur kärnan</text>
     <ellipse cx="246" cy="70" rx="46" ry="26" fill="#f2f9ef" stroke="#57a05c"/>
     <text x="246" y="60" text-anchor="middle" font-size="7" fill="#2f6b46">ribosom</text>
     <g fill="#3f6fb5"><circle cx="228" cy="78" r="5"/><circle cx="244" cy="82" r="5"/><circle cx="260" cy="78" r="5"/></g>
     <text x="246" y="100" text-anchor="middle" font-size="6.5" fill="#4a4a5a">aminosyror sätts ihop</text>
     <path d="M198 118 q24 -8 40 -24" fill="none" stroke="#8a6b2f" stroke-width="1.6"/>
     <rect x="170" y="132" width="152" height="56" rx="8" fill="#fdf8ec" stroke="#d3bd8a"/>
     <text x="246" y="150" text-anchor="middle" font-size="7.5" fill="#8a6b2f">protein</text>
     <path d="M182 164 q16 -14 30 0 q14 14 30 0 q16 -14 30 0 q14 14 26 0" fill="none" stroke="#c47a2c" stroke-width="2.2"/>
     <text x="14" y="196" font-size="7" fill="#4a4a5a">Tre baser i mRNA kodar för en aminosyra – ordningen ger proteinets form och funktion</text>`),
  caption:
    'Vid transkriptionen avläses en gen och en mRNA-kopia bildas i cellkärnan. Kopian förs ut till ribosomen, där baserna läses i grupper om tre och aminosyror sätts ihop till ett protein enligt translationen.',
  readout:
    'Förklara varför en förändring i en enda bas kan ge ett protein som inte fungerar.',
  parts: [
    { label: 'transkription', text: 'Avläsning av DNA till mRNA i cellkärnan.' },
    { label: 'translation', text: 'Bygge av protein vid ribosomen utifrån mRNA-sekvensen.' },
    { label: 'kodon', text: 'Grupp av tre baser som anger en bestämd aminosyra.' },
  ],
};

const genteknik = {
  title: 'Genteknikens arbetsgång',
  svg: svg(
    'Fyra steg: klipp ut gen med enzym, sätt in i plasmid, för in i bakterie och skörda proteinet',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <g font-size="7" fill="#4a4a5a">
       <rect x="12" y="18" width="74" height="150" rx="8" fill="#eef6fb" stroke="#8fbdd8"/>
       <text x="49" y="34" text-anchor="middle" fill="#31618f">1. klipp</text>
       <path d="M24 52 q12 10 24 0 q12 -10 24 0" fill="none" stroke="#3f6fb5" stroke-width="2"/>
       <path d="M24 66 q12 10 24 0 q12 -10 24 0" fill="none" stroke="#3f6fb5" stroke-width="2"/>
       <text x="49" y="86" text-anchor="middle">restriktions-</text>
       <text x="49" y="96" text-anchor="middle">enzym klipper</text>
       <text x="49" y="110" text-anchor="middle">DNA på bestämd</text>
       <text x="49" y="120" text-anchor="middle">sekvens</text>
       <rect x="94" y="18" width="74" height="150" rx="8" fill="#f2f9ef" stroke="#9cc48a"/>
       <text x="131" y="34" text-anchor="middle" fill="#2f6b46">2. infoga</text>
       <circle cx="131" cy="64" r="16" fill="none" stroke="#57a05c" stroke-width="2"/>
       <path d="M119 64 q12 -10 24 0" fill="none" stroke="#57a05c" stroke-width="2"/>
       <text x="131" y="96" text-anchor="middle">genen sätts in</text>
       <text x="131" y="106" text-anchor="middle">i en plasmid</text>
       <rect x="176" y="18" width="74" height="150" rx="8" fill="#fdf8ec" stroke="#d3bd8a"/>
       <text x="213" y="34" text-anchor="middle" fill="#8a6b2f">3. föra in</text>
       <ellipse cx="213" cy="64" rx="24" ry="12" fill="#f6e7c8" stroke="#b08a4a"/>
       <text x="213" y="94" text-anchor="middle">plasmid förs in</text>
       <text x="213" y="104" text-anchor="middle">i bakterie</text>
       <text x="213" y="118" text-anchor="middle">bakterien odlas</text>
       <rect x="258" y="18" width="74" height="150" rx="8" fill="#fdf1f1" stroke="#d3a09a"/>
       <text x="295" y="34" text-anchor="middle" fill="#8a4f45">4. skörda</text>
       <path d="M276 66 q18 -16 38 0" fill="none" stroke="#c0504d" stroke-width="2"/>
       <text x="295" y="94" text-anchor="middle">bakterien bildar</text>
       <text x="295" y="104" text-anchor="middle">proteinet, som</text>
       <text x="295" y="114" text-anchor="middle">renas fram</text>
       <text x="295" y="128" text-anchor="middle">t.ex. insulin</text>
     </g>
     <text x="14" y="188" font-size="7" fill="#4a4a5a">Samma princip används för vaccin, växtförädling och genterapi – men väcker etiska frågor</text>`),
  caption:
    'Genteknik innebär att man klipper ut en bestämd DNA-sekvens, sätter in den i en bärare som en plasmid och för in den i en cell som sedan tillverkar proteinet. Tekniken används för insulin, vaccin och förädlade grödor men kräver etiska överväganden.',
  readout:
    'Förklara varför bakterier kan användas för att tillverka ett mänskligt protein som insulin.',
  parts: [
    { label: 'restriktionsenzym', text: 'Enzym som klipper DNA på en bestämd bassekvens.' },
    { label: 'plasmid', text: 'Liten ringformad DNA-molekyl som kan bära in en gen i en bakterie.' },
    { label: 'genterapi', text: 'Behandling där en frisk gen förs in i en patients celler.' },
  ],
};

const vaxthuseffekt = {
  title: 'Växthuseffekten och människans bidrag',
  svg: svg(
    'Solen strålar mot jorden, atmosfären släpper igenom kortvågigt ljus men håller kvar en del av den utgående värmestrålningen',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <circle cx="40" cy="42" r="20" fill="#fdf3d8" stroke="#d9ad4a"/>
     <text x="40" y="45" text-anchor="middle" font-size="7" fill="#8a6b2f">solen</text>
     <g stroke="#d9ad4a" stroke-width="2"><line x1="62" y1="52" x2="128" y2="70"/><line x1="62" y1="40" x2="128" y2="60"/></g>
     <path d="M128 62 l-6 -6 l-2 8 z" fill="#d9ad4a"/>
     <text x="96" y="38" font-size="7" fill="#8a6b2f">kortvågigt ljus</text>
     <path d="M14 112 q160 -22 312 0" fill="none" stroke="#8fbdd8" stroke-width="8"/>
     <text x="170" y="100" text-anchor="middle" font-size="7" fill="#31618f">atmosfären</text>
     <g fill="#a33f3c" opacity="0.85">
       <circle cx="150" cy="86" r="4"/><circle cx="180" cy="82" r="4"/><circle cx="210" cy="86" r="4"/>
     </g>
     <text x="240" y="78" font-size="7" fill="#a33f3c">växthusgaser</text>
     <circle cx="170" cy="160" r="26" fill="#cfe3d3" stroke="#57a05c"/>
     <text x="170" y="163" text-anchor="middle" font-size="7" fill="#2f6b46">jorden</text>
     <g stroke="#c0504d" stroke-width="1.6" fill="none">
       <path d="M188 144 q10 -18 4 -34"/><path d="M196 150 q18 -20 12 -38"/>
     </g>
     <path d="M204 112 l-6 -8 l10 2 z" fill="#c0504d"/>
     <text x="222" y="130" font-size="7" fill="#a33f3c">värmestrålning</text>
     <text x="222" y="142" font-size="7" fill="#a33f3c">som hålls kvar</text>
     <text x="14" y="196" font-size="7" fill="#4a4a5a">Mer koldioxid och metan gör att mer värme stannar – medeltemperaturen stiger</text>`),
  caption:
    'Solen skickar kortvågigt ljus mot jorden, som värms upp och strålar ut värme. Växthusgaser i atmosfären släpper igenom ljuset men håller kvar en del av värmestrålningen, och när halten ökar stiger medeltemperaturen.',
  readout:
    'Förklara skillnaden mellan den naturliga växthuseffekten och den förstärkta växthuseffekt som människan orsakar.',
  parts: [
    { label: 'växthusgas', text: 'Gas som absorberar utgående värmestrålning, som koldioxid, metan och vattenånga.' },
    { label: 'kortvågig strålning', text: 'Solljus som passerar atmosfären och värmer jordytan.' },
    { label: 'förstärkt växthuseffekt', text: 'Ökad växthuseffekt till följd av människans utsläpp.' },
  ],
};


const njureBalans = {
  title: 'Njurens filtrering och återupptagning',
  svg: svg(
    'Nefron med glomerulus där blodet filtreras, tubulus där ämnen tas tillbaka och samlingsrör som leder urinen vidare',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbff" stroke="#cfe0ee"/>
     <path d="M34 62 q44 -34 86 -2 q12 42 -22 62 q-44 18 -64 -12 q-16 -28 0 -48 z" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="2"/>
     <circle cx="78" cy="66" r="14" fill="#ffd9d9" stroke="#c2564f" stroke-width="2"/>
     <text x="78" y="38" text-anchor="middle" font-size="9" fill="#a13f39">glomerulus</text>
     <text x="80" y="100" text-anchor="middle" font-size="8" fill="#31618f">filtrering</text>
     <path d="M94 82 q46 -22 92 4 q42 24 82 4" fill="none" stroke="#5b8fd6" stroke-width="6" stroke-linecap="round"/>
     <text x="150" y="62" text-anchor="middle" font-size="9" fill="#31618f">tubulus</text>
     <text x="152" y="120" text-anchor="middle" font-size="8" fill="#31618f">återupptagning</text>
     <path d="M268 90 v54 h-46" fill="none" stroke="#7a4fa3" stroke-width="6" stroke-linecap="round"/>
     <text x="286" y="122" text-anchor="middle" font-size="9" fill="#5f3c80">samlingsrör</text>
     <rect x="176" y="146" width="62" height="34" rx="8" fill="#fff2cc" stroke="#c9a227" stroke-width="2"/>
     <text x="207" y="168" text-anchor="middle" font-size="9" fill="#8a6d10">urin</text>
     <g fill="#8fb3e0"><circle cx="56" cy="146" r="6"/><circle cx="82" cy="158" r="6"/><circle cx="108" cy="146" r="6"/></g>
     <text x="88" y="192" text-anchor="middle" font-size="9" fill="#31618f">vatten och salter tillbaka till blodet</text>`
  ),
  caption:
    'Varje njure innehåller ungefär en miljon nefron. I glomerulus pressas vatten och små molekyler ut ur blodet, och i tubulus tas det mesta tillbaka till blodet igen.',
  readout:
    'Följ vägen genom nefronet: filtrering i glomerulus, återupptagning i tubulus och urin som lämnar genom samlingsröret. Förklara varför socker och aminosyror normalt inte hamnar i urinen.',
  parts: [
    { label: 'glomerulus', text: 'knippet av kapillärer där blodtrycket pressar ut vatten och små molekyler till nefronets rör' },
    { label: 'tubulus', text: 'rör där vatten, socker, salter och aminosyror tas tillbaka till blodet igen' },
    { label: 'samlingsrör', text: 'samlar urinen från många nefron och leder den vidare mot njurbäckenet' },
    { label: 'urin', text: 'restprodukter som inte tas tillbaka, bland annat urea och överskottsvatten' },
  ],
};

const celldelning = {
  title: 'Mitosen i fyra steg',
  svg: svg(
    'Mitosen i fyra steg: kromosomerna kopieras, ställer upp sig på rad, dras isär och bildar två dotterceller',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf7ff" stroke="#e2d5f0"/>
     <g stroke="#7a4fa3" stroke-width="2" fill="none">
       <circle cx="56" cy="70" r="30"/><circle cx="132" cy="70" r="30"/><circle cx="208" cy="70" r="30"/><circle cx="288" cy="70" r="30"/>
     </g>
     <g stroke="#4a5fa8" stroke-width="3" stroke-linecap="round">
       <path d="M48 70 h16"/><path d="M60 64 v12"/>
       <path d="M124 62 h16"/><path d="M136 78 h16"/>
       <path d="M200 70 h16"/><path d="M212 64 q6 6 0 12"/>
       <path d="M272 66 h12"/><path d="M296 74 h12"/>
     </g>
     <text x="56" y="118" text-anchor="middle" font-size="9" fill="#5f3c80">1. kopiering</text>
     <text x="132" y="118" text-anchor="middle" font-size="9" fill="#5f3c80">2. uppställning</text>
     <text x="208" y="118" text-anchor="middle" font-size="9" fill="#5f3c80">3. isär dragning</text>
     <text x="288" y="118" text-anchor="middle" font-size="9" fill="#5f3c80">4. två celler</text>
     <text x="56" y="138" text-anchor="middle" font-size="8" fill="#6b5b7a">DNA kopieras</text>
     <text x="132" y="138" text-anchor="middle" font-size="8" fill="#6b5b7a">på rad i mitten</text>
     <text x="208" y="138" text-anchor="middle" font-size="8" fill="#6b5b7a">till varsin pol</text>
     <text x="288" y="138" text-anchor="middle" font-size="8" fill="#6b5b7a">identisk arvsmassa</text>
     <text x="170" y="34" text-anchor="middle" font-size="9" fill="#5f3c80">modercell med dubblerad arvsmassa</text>
     <text x="170" y="172" text-anchor="middle" font-size="9" fill="#4a5fa8">dotterceller med samma kromosomuppsättning</text>
     <path d="M96 158 h44" stroke="#4a5fa8" stroke-width="2"/>
     <path d="M172 158 h44" stroke="#4a5fa8" stroke-width="2"/>
     <path d="M248 158 h44" stroke="#4a5fa8" stroke-width="2"/>`
  ),
  caption:
    'Vid mitos kopieras arvsmassan först, varefter kromosomerna ställer upp sig på rad och dras isär. Resultatet blir två dotterceller med samma arvsmassa som modercellen.',
  readout:
    'Läs stegen från vänster till höger och förklara varför båda dottercellerna får samma arvsmassa. Jämför med vad som händer när kontrollen av delningen brister.',
  parts: [
    { label: 'kromosom', text: 'en lång DNA-molekyl med proteiner, synlig som ett litet stavformat föremål under delningen' },
    { label: 'kopiering', text: 'första steget, då varje kromosom får en identisk kopia innan delningen börjar' },
    { label: 'spolapparat', text: 'trådar som fäster i kromosomerna och drar dem till varsin pol i cellen' },
    { label: 'dottercell', text: 'de två nya cellerna, som var och en får en komplett uppsättning kromosomer' },
  ],
};

const restaurering = {
  title: 'Restaurering av en igenvuxen våtmark',
  svg: svg(
    'Före och efter restaurering av en våtmark: utdikad mark med igenväxning blir öppen vattenyta med fåglar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f6fbf8" stroke="#cfe3d3"/>
     <text x="88" y="26" text-anchor="middle" font-size="9" fill="#2c6b4f">före</text>
     <text x="252" y="26" text-anchor="middle" font-size="9" fill="#2c6b4f">efter</text>
     <rect x="16" y="36" width="144" height="120" rx="8" fill="#e8f1e4" stroke="#a9c6a0"/>
     <rect x="180" y="36" width="144" height="120" rx="8" fill="#e3f2fb" stroke="#9dc4dd"/>
     <path d="M24 132 h128" stroke="#a9713f" stroke-width="3"/>
     <path d="M60 96 v36" stroke="#8a5f36" stroke-width="4"/>
     <path d="M96 96 v36" stroke="#8a5f36" stroke-width="4"/>
     <text x="88" y="150" text-anchor="middle" font-size="8" fill="#6b4a25">utdikat och igenväxt</text>
     <path d="M188 118 q36 -14 72 0 q36 14 64 -2 v34 h-136 z" fill="#bfe0f2"/>
     <path d="M188 66 q30 12 66 0" fill="none" stroke="#7fb069" stroke-width="3"/>
     <text x="252" y="150" text-anchor="middle" font-size="8" fill="#31618f">öppen vattenyta</text>
     <path d="M212 88 q8 -8 16 0 q-8 6 -16 0" fill="#4a5fa8"/>
     <path d="M244 76 q8 -8 16 0 q-8 6 -16 0" fill="#4a5fa8"/>
     <path d="M162 96 h14" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M169 91 l6 5 l-6 5" stroke="#2c6b4f" stroke-width="2" fill="none"/>
     <text x="170" y="176" text-anchor="middle" font-size="9" fill="#2c6b4f">igenläggning av diken och återinförd hävd</text>
     <text x="170" y="192" text-anchor="middle" font-size="8" fill="#4a5fa8">fåglar och vattenväxter återvänder när vattnet finns kvar</text>`
  ),
  caption:
    'En utdikad våtmark växer igen och förlorar sina arter. När dikena läggs igen och marken hävdas kommer vattnet tillbaka, och med det växter och fåglar som är knutna till öppna vatten.',
  readout:
    'Jämför de två rutorna och peka ut vad som ändrats: vattennivå, vegetation och arter. Förklara varför restaureringen kräver både återställd vattennivå och fortsatt skötsel.',
  parts: [
    { label: 'utdikning', text: 'grävda diken som sänker vattennivån så att marken kan användas till skog eller åker' },
    { label: 'igenläggning', text: 'åtgärden att fylla igen dikena så att vattnet stannar kvar i marken' },
    { label: 'hävd', text: 'återkommande slåtter eller bete som håller marken öppen och hindrar igenväxning' },
    { label: 'indikatorart', text: 'art som visar om miljön är återställd, till exempel en fågel som kräver öppet vatten' },
  ],
};

const ekosystemtjanster = {
  title: 'Ekosystemtjänster i fyra grupper',
  svg: svg(
    'Fyra rutor med ekosystemtjänster: försörjande, reglerande, stödjande och kulturella tjänster',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbf7" stroke="#cfe3d3"/>
     <rect x="18" y="34" width="146" height="72" rx="8" fill="#eaf7ea" stroke="#7fb069" stroke-width="2"/>
     <text x="26" y="52" font-size="9" fill="#2c6b4f">försörjande</text>
     <text x="26" y="70" font-size="8" fill="#3d6b52">mat, foder, virke, dricksvatten</text>
     <text x="26" y="88" font-size="8" fill="#3d6b52">det vi skördar och använder</text>
     <rect x="176" y="34" width="146" height="72" rx="8" fill="#e9f3fb" stroke="#5b8fd6" stroke-width="2"/>
     <text x="184" y="52" font-size="9" fill="#31618f">reglerande</text>
     <text x="184" y="70" font-size="8" fill="#3d5b7a">klimat, vattenrening, pollinering</text>
     <text x="184" y="88" font-size="8" fill="#3d5b7a">processer som håller miljön stabil</text>
     <rect x="18" y="116" width="146" height="72" rx="8" fill="#fff6e5" stroke="#c9a227" stroke-width="2"/>
     <text x="26" y="134" font-size="9" fill="#8a6d10">stödjande</text>
     <text x="26" y="152" font-size="8" fill="#7a6420">jordmån, fotosyntes, kretslopp</text>
     <text x="26" y="170" font-size="8" fill="#7a6420">grunden som de andra vilar på</text>
     <rect x="176" y="116" width="146" height="72" rx="8" fill="#f6ecff" stroke="#7a4fa3" stroke-width="2"/>
     <text x="184" y="134" font-size="9" fill="#5f3c80">kulturella</text>
     <text x="184" y="152" font-size="8" fill="#5a4a6b">rekreation, hälsa, kunskap</text>
     <text x="184" y="170" font-size="8" fill="#5a4a6b">upplevelser och identitet</text>
     <text x="170" y="24" text-anchor="middle" font-size="9" fill="#3d6b52">nyttor människor får av naturen</text>`
  ),
  caption:
    'Ekosystemtjänster delas ofta in i fyra grupper. De stödjande tjänsterna är grunden, medan de försörjande, reglerande och kulturella tjänsterna är de nyttor vi direkt märker av.',
  readout:
    'Para ihop varje ruta med ett exempel från din närmiljö. Förklara varför en åtgärd som påverkar de stödjande tjänsterna indirekt också drabbar de tre andra grupperna.',
  parts: [
    { label: 'försörjande', text: 'de varor naturen ger oss, som mat, virke, foder och dricksvatten' },
    { label: 'reglerande', text: 'processer som dämpar översvämningar, renar vatten och pollinerar grödor' },
    { label: 'stödjande', text: 'grundläggande processer som jordmånsbildning, fotosyntes och näringskretslopp' },
    { label: 'kulturella', text: 'upplevelser, rekreation och hälsa som följer med att vistas i naturen' },
  ],
};

const jordbruk = {
  title: 'Näringens kretslopp på en gård',
  svg: svg(
    'Kretslopp på en gård: fält ger foder och skörd, djuren ger gödsel som förs tillbaka till fältet',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fdfbf3" stroke="#e6ddc0"/>
     <rect x="26" y="44" width="100" height="56" rx="8" fill="#eaf7ea" stroke="#7fb069" stroke-width="2"/>
     <text x="76" y="66" text-anchor="middle" font-size="9" fill="#2c6b4f">fält</text>
     <text x="76" y="84" text-anchor="middle" font-size="8" fill="#3d6b52">växtföljd och gröda</text>
     <rect x="212" y="44" width="100" height="56" rx="8" fill="#fff2e8" stroke="#d97b46" stroke-width="2"/>
     <text x="262" y="66" text-anchor="middle" font-size="9" fill="#b25c2b">djur</text>
     <text x="262" y="84" text-anchor="middle" font-size="8" fill="#8a4a24">foder blir kött och mjölk</text>
     <rect x="212" y="132" width="100" height="52" rx="8" fill="#f6ecff" stroke="#7a4fa3" stroke-width="2"/>
     <text x="262" y="152" text-anchor="middle" font-size="9" fill="#5f3c80">gödsel</text>
     <text x="262" y="170" text-anchor="middle" font-size="8" fill="#5a4a6b">näring tillbaka</text>
     <rect x="26" y="132" width="100" height="52" rx="8" fill="#e9f3fb" stroke="#5b8fd6" stroke-width="2"/>
     <text x="76" y="152" text-anchor="middle" font-size="9" fill="#31618f">skörd</text>
     <text x="76" y="170" text-anchor="middle" font-size="8" fill="#3d5b7a">mat och avfall</text>
     <path d="M128 72 h80" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M202 66 l8 6 l-8 6" stroke="#2c6b4f" stroke-width="2" fill="none"/>
     <text x="168" y="62" text-anchor="middle" font-size="8" fill="#2c6b4f">foder</text>
     <path d="M262 102 v26" stroke="#8a4a24" stroke-width="2"/>
     <path d="M256 122 l6 8 l6 -8" stroke="#8a4a24" stroke-width="2" fill="none"/>
     <path d="M210 158 h-80" stroke="#5f3c80" stroke-width="2"/>
     <path d="M136 152 l-8 6 l8 6" stroke="#5f3c80" stroke-width="2" fill="none"/>
     <text x="168" y="150" text-anchor="middle" font-size="8" fill="#5f3c80">sprids på fältet</text>
     <path d="M76 130 v-28" stroke="#31618f" stroke-width="2"/>
     <path d="M70 108 l6 -8 l6 8" stroke="#31618f" stroke-width="2" fill="none"/>
     <text x="170" y="30" text-anchor="middle" font-size="9" fill="#2c6b4f">näring som cirkulerar i stället för att läcka ut</text>`
  ),
  caption:
    'På en gård kan näringen cirkulera: grödan blir foder, djuren ger gödsel och gödslet återför näringen till fältet. Kretsloppet sluts först när även avfall och matrester förs tillbaka.',
  readout:
    'Följ pilarna runt och förklara vad som händer med kvävet i gödslet. Jämför med en gård där fodret importeras och gödslet inte används, och förklara varför näring då läcker ut.',
  parts: [
    { label: 'växtföljd', text: 'att odla olika grödor i tur och ordning för att hålla marken bördig och minska skadeangrepp' },
    { label: 'foder', text: 'grödan som skördas och ges till djuren, där näringen byggs in i kött och mjölk' },
    { label: 'gödsel', text: 'djurens restprodukter som innehåller näring och kan föras tillbaka till åkern' },
    { label: 'läckage', text: 'näring som lämnar gården med vatten och hamnar i sjöar och vattendrag' },
  ],
};


const molbegreppet = {
  title: 'Mol som räkneenhet i kemin',
  svg: svg(
    'En mol motsvarar 6,02 gånger tio upphöjt till 23 partiklar, med exempel på molmassor för grundämnen och föreningar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7f9ff" stroke="#d5dcee"/>
     <text x="170" y="26" text-anchor="middle" font-size="10" fill="#2f3f7a">1 mol = 6,02 · 10²³ partiklar</text>
     <circle cx="86" cy="86" r="42" fill="#eaf1ff" stroke="#5b7fd6" stroke-width="2"/>
     <g fill="#4a5fa8">
       <circle cx="70" cy="70" r="4"/><circle cx="88" cy="64" r="4"/><circle cx="102" cy="76" r="4"/>
       <circle cx="66" cy="90" r="4"/><circle cx="84" cy="86" r="4"/><circle cx="100" cy="94" r="4"/>
       <circle cx="74" cy="106" r="4"/><circle cx="94" cy="108" r="4"/>
     </g>
     <text x="86" y="146" text-anchor="middle" font-size="8" fill="#31618f">lika många partiklar</text>
     <text x="86" y="160" text-anchor="middle" font-size="8" fill="#31618f">oavsett ämne</text>
     <rect x="150" y="52" width="176" height="34" rx="7" fill="#eaf7ea" stroke="#7fb069" stroke-width="2"/>
     <text x="160" y="73" font-size="9" fill="#2c6b4f">C: 12 g/mol</text>
     <text x="238" y="73" font-size="8" fill="#3d6b52">kol</text>
     <rect x="150" y="94" width="176" height="34" rx="7" fill="#e9f3fb" stroke="#5b8fd6" stroke-width="2"/>
     <text x="160" y="115" font-size="9" fill="#31618f">H₂O: 18 g/mol</text>
     <text x="238" y="115" font-size="8" fill="#3d5b7a">vatten</text>
     <rect x="150" y="136" width="176" height="34" rx="7" fill="#fff6e5" stroke="#c9a227" stroke-width="2"/>
     <text x="160" y="157" font-size="9" fill="#8a6d10">O₂: 32 g/mol</text>
     <text x="238" y="157" font-size="8" fill="#7a6420">syrgas</text>
     <text x="86" y="186" text-anchor="middle" font-size="9" fill="#4a5fa8">n = m / M</text>
     <text x="238" y="186" text-anchor="middle" font-size="8" fill="#3d6b52">mol = massa / molmassa</text>`
  ),
  caption:
    'En mol är ett bestämt antal partiklar, ungefär 6,02 · 10²³. Molmassan talar om hur många gram en mol av ett ämne väger, och den räknas ut från ämnets formel.',
  readout:
    'Jämför de tre rutorna och förklara varför en mol vatten väger mindre än en mol syrgas. Använd sambandet n = m / M för att räkna ut hur många mol 36 g vatten motsvarar.',
  parts: [
    { label: 'mol', text: 'mängdenhet som anger antal partiklar, ungefär 6,02 · 10²³ stycken' },
    { label: 'molmassa', text: 'massan av en mol av ett ämne, anges i gram per mol (g/mol)' },
    { label: 'n = m / M', text: 'sambandet mellan substansmängd, massa och molmassa' },
    { label: 'partikel', text: 'atom, molekyl eller jon, beroende på vilket ämne det gäller' },
  ],
};

const stokiometri = {
  title: 'Molförhållande i en reaktion',
  svg: svg(
    'Vätgas och syrgas reagerar i förhållandet två till ett och bildar två vattenmolekyler, med massorna fyra plus trettiotvå gram',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f9fbf7" stroke="#dbe6d4"/>
     <rect x="14" y="40" width="92" height="76" rx="8" fill="#eaf7ea" stroke="#7fb069" stroke-width="2"/>
     <text x="60" y="34" text-anchor="middle" font-size="9" fill="#2c6b4f">2 H₂</text>
     <g fill="#4a7fb0">
       <circle cx="38" cy="62" r="7"/><circle cx="54" cy="62" r="7"/>
       <circle cx="38" cy="86" r="7"/><circle cx="54" cy="86" r="7"/>
       <circle cx="38" cy="108" r="7"/><circle cx="54" cy="108" r="7"/>
     </g>
     <text x="78" y="70" font-size="8" fill="#31618f">2 mol</text>
     <text x="78" y="100" font-size="8" fill="#31618f">4 g</text>
     <path d="M112 78 h30" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M136 72 l8 6 l-8 6" stroke="#2c6b4f" stroke-width="2" fill="none"/>
     <text x="127" y="66" text-anchor="middle" font-size="9" fill="#2c6b4f">+</text>
     <rect x="150" y="40" width="66" height="76" rx="8" fill="#e9f3fb" stroke="#5b8fd6" stroke-width="2"/>
     <text x="183" y="34" text-anchor="middle" font-size="9" fill="#31618f">O₂</text>
     <g fill="#c2564f">
       <circle cx="172" cy="68" r="8"/><circle cx="194" cy="68" r="8"/>
       <circle cx="172" cy="98" r="8"/><circle cx="194" cy="98" r="8"/>
     </g>
     <text x="183" y="130" text-anchor="middle" font-size="8" fill="#a13f39">1 mol, 32 g</text>
     <path d="M222 78 h26" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M242 72 l8 6 l-8 6" stroke="#2c6b4f" stroke-width="2" fill="none"/>
     <rect x="254" y="40" width="76" height="76" rx="8" fill="#f6ecff" stroke="#7a4fa3" stroke-width="2"/>
     <text x="292" y="34" text-anchor="middle" font-size="9" fill="#5f3c80">2 H₂O</text>
     <g>
       <circle cx="276" cy="70" r="7" fill="#c2564f"/><circle cx="288" cy="70" r="7" fill="#4a7fb0"/>
       <circle cx="276" cy="98" r="7" fill="#c2564f"/><circle cx="288" cy="98" r="7" fill="#4a7fb0"/>
     </g>
     <text x="292" y="130" text-anchor="middle" font-size="8" fill="#5a4a6b">2 mol, 36 g</text>
     <text x="170" y="150" text-anchor="middle" font-size="9" fill="#2c6b4f">förhållande 2 : 1 : 2</text>
     <text x="170" y="170" text-anchor="middle" font-size="9" fill="#31618f">4 g + 32 g = 36 g</text>
     <text x="170" y="188" text-anchor="middle" font-size="8" fill="#6b6b6b">massan bevaras – bara partiklarna byter partner</text>`
  ),
  caption:
    'Koefficienterna i en balanserad reaktion anger molförhållandet. Här reagerar 2 mol vätgas med 1 mol syrgas och bildar 2 mol vatten, och massan är densamma före och efter.',
  readout:
    'Läs siffrorna under varje ruta och kontrollera att massan stämmer: 4 g + 32 g = 36 g. Förklara varför koefficienterna inte är samma sak som massor.',
  parts: [
    { label: 'koefficient', text: 'siffran framför en formel som anger hur många mol som deltar' },
    { label: 'molförhållande', text: 'förhållandet mellan koefficienterna, här 2 : 1 : 2' },
    { label: 'reaktant', text: 'ämnet som förbrukas i reaktionen, här vätgas och syrgas' },
    { label: 'produkt', text: 'ämnet som bildas, här vatten' },
  ],
};

const galvaniskCell = {
  title: 'Galvanisk cell med två halvceller',
  svg: svg(
    'Galvanisk cell med zinkelektrod och kopparelektrod i var sin lösning, förbundna med saltbrygga och yttre krets',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f9fbff" stroke="#d7e2f0"/>
     <rect x="30" y="86" width="112" height="86" rx="6" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="2"/>
     <text x="86" y="188" text-anchor="middle" font-size="8" fill="#31618f">ZnSO₄-lösning</text>
     <rect x="198" y="86" width="112" height="86" rx="6" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="2"/>
     <text x="254" y="188" text-anchor="middle" font-size="8" fill="#31618f">CuSO₄-lösning</text>
     <rect x="78" y="40" width="16" height="76" fill="#b9c4d0" stroke="#7d8a99"/>
     <text x="86" y="34" text-anchor="middle" font-size="9" fill="#4a5fa8">Zn</text>
     <rect x="246" y="40" width="16" height="76" fill="#d9885a" stroke="#a85c31"/>
     <text x="254" y="34" text-anchor="middle" font-size="9" fill="#a85c31">Cu</text>
     <path d="M86 40 v-12 h168 v12" fill="none" stroke="#4a5fa8" stroke-width="2"/>
     <circle cx="170" cy="28" r="10" fill="#fff" stroke="#4a5fa8" stroke-width="2"/>
     <text x="170" y="32" text-anchor="middle" font-size="9" fill="#4a5fa8">V</text>
     <path d="M112 20 h28" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M134 15 l8 5 l-8 5" stroke="#2c6b4f" stroke-width="2" fill="none"/>
     <text x="126" y="12" text-anchor="middle" font-size="8" fill="#2c6b4f">e⁻</text>
     <path d="M142 100 q28 22 56 0" fill="none" stroke="#7a4fa3" stroke-width="4"/>
     <text x="170" y="126" text-anchor="middle" font-size="8" fill="#5f3c80">saltbrygga</text>
     <text x="86" y="146" text-anchor="middle" font-size="8" fill="#a13f39">oxidation</text>
     <text x="254" y="146" text-anchor="middle" font-size="8" fill="#2c6b4f">reduktion</text>
     <text x="170" y="76" text-anchor="middle" font-size="8" fill="#31618f">elektroner går från Zn till Cu</text>`
  ),
  caption:
    'I en galvanisk cell sker oxidation vid zinkelektroden och reduktion vid kopparelektroden. Elektronerna går genom den yttre kretsen, medan saltbryggan håller laddningarna i balans.',
  readout:
    'Följ elektronernas väg genom tråden och förklara varför saltbryggan behövs. Peka ut vilken elektrod som är anod och vilken som är katod.',
  parts: [
    { label: 'anod', text: 'elektroden där oxidation sker, alltså där elektroner avges' },
    { label: 'katod', text: 'elektroden där reduktion sker, alltså där elektroner tas upp' },
    { label: 'saltbrygga', text: 'förbindelse som leder joner mellan halvcellerna och håller laddningarna i balans' },
    { label: 'cellspänning', text: 'skillnaden i elektrodpotential, som avgör hur stor spänning cellen ger' },
  ],
};

const energidiagram = {
  title: 'Energidiagram med och utan katalysator',
  svg: svg(
    'Energidiagram för en exoterm reaktion där aktiveringsenergin blir lägre med katalysator medan energiskillnaden är densamma',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fffdf7" stroke="#e6ddc0"/>
     <path d="M44 30 v136 h264" fill="none" stroke="#8a8a8a" stroke-width="2"/>
     <text x="24" y="40" font-size="9" fill="#6b6b6b">E</text>
     <text x="296" y="182" font-size="9" fill="#6b6b6b">reaktion</text>
     <path d="M56 120 q46 -74 92 -6 q46 68 158 40" fill="none" stroke="#c2564f" stroke-width="2.5"/>
     <path d="M56 120 q46 -30 92 -4 q46 26 158 38" fill="none" stroke="#2c6b4f" stroke-width="2.5" stroke-dasharray="6 4"/>
     <path d="M56 120 h44" stroke="#4a5fa8" stroke-width="1.5" stroke-dasharray="3 3"/>
     <path d="M306 154 h-26" stroke="#4a5fa8" stroke-width="1.5" stroke-dasharray="3 3"/>
     <text x="150" y="40" font-size="8" fill="#c2564f">utan katalysator</text>
     <text x="150" y="56" font-size="8" fill="#2c6b4f">med katalysator</text>
     <text x="196" y="118" font-size="8" fill="#4a5fa8">ΔH</text>
     <text x="230" y="86" font-size="8" fill="#6b6b6b">aktiveringsenergi</text>
     <path d="M56 120 v0" stroke="#4a5fa8"/>
     <text x="70" y="136" font-size="8" fill="#2c6b4f">reaktanter</text>
     <text x="252" y="146" font-size="8" fill="#31618f">produkter</text>
     <text x="170" y="196" text-anchor="middle" font-size="8" fill="#6b6b6b">katalysatorn sänker backen men ändrar inte höjdskillnaden</text>`
  ),
  caption:
    'Energidiagrammet visar hur energin ändras under en reaktion. Katalysatorn sänker aktiveringsenergin så att reaktionen går lättare, men energiskillnaden mellan reaktanter och produkter är oförändrad.',
  readout:
    'Jämför de två kurvorna och peka ut aktiveringsenergin. Förklara varför en katalysator inte kan göra en endoterm reaktion exoterm.',
  parts: [
    { label: 'aktiveringsenergi', text: 'den energi som måste tillföras för att reaktionen ska komma igång' },
    { label: 'ΔH', text: 'skillnaden i energi mellan reaktanter och produkter, negativ för exoterma reaktioner' },
    { label: 'exoterm', text: 'reaktion som avger energi, där produkterna har lägre energi än reaktanterna' },
    { label: 'katalysator', text: 'ämne som sänker aktiveringsenergin utan att själv förbrukas' },
  ],
};

const funktionellaGrupper = {
  title: 'Tre funktionella grupper',
  svg: svg(
    'Etanol med hydroxylgrupp, ättiksyra med karboxylgrupp och etylacetat med estergrupp, med namnen på grupperna',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf8ff" stroke="#e2d5f0"/>
     <rect x="14" y="34" width="312" height="44" rx="8" fill="#eaf7ea" stroke="#7fb069" stroke-width="2"/>
     <text x="24" y="52" font-size="9" fill="#2c6b4f">etanol</text>
     <text x="24" y="70" font-size="8" fill="#3d6b52">CH₃–CH₂–OH</text>
     <text x="150" y="52" font-size="9" fill="#2c6b4f">hydroxylgrupp –OH</text>
     <text x="150" y="70" font-size="8" fill="#3d6b52">ger löslighet i vatten och högre kokpunkt</text>
     <rect x="14" y="86" width="312" height="44" rx="8" fill="#e9f3fb" stroke="#5b8fd6" stroke-width="2"/>
     <text x="24" y="104" font-size="9" fill="#31618f">ättiksyra</text>
     <text x="24" y="122" font-size="8" fill="#3d5b7a">CH₃–COOH</text>
     <text x="150" y="104" font-size="9" fill="#31618f">karboxylgrupp –COOH</text>
     <text x="150" y="122" font-size="8" fill="#3d5b7a">avger H⁺ och gör ämnet surt</text>
     <rect x="14" y="138" width="312" height="44" rx="8" fill="#fff6e5" stroke="#c9a227" stroke-width="2"/>
     <text x="24" y="156" font-size="9" fill="#8a6d10">etylacetat</text>
     <text x="24" y="174" font-size="8" fill="#7a6420">CH₃–COO–CH₂–CH₃</text>
     <text x="150" y="156" font-size="9" fill="#8a6d10">estergrupp –COO–</text>
     <text x="150" y="174" font-size="8" fill="#7a6420">bildas av syra och alkohol, ger doft</text>
     <text x="170" y="26" text-anchor="middle" font-size="9" fill="#5f3c80">samma kolkedja, olika grupper – olika egenskaper</text>`
  ),
  caption:
    'Kolväten kan bära olika funktionella grupper, och gruppen avgör ämnets egenskaper. Hydroxylgruppen ger alkoholer, karboxylgruppen ger syror och estergruppen bildas när en syra reagerar med en alkohol.',
  readout:
    'Jämför de tre raderna och peka ut den grupp som skiljer ämnena åt. Förklara varför ättiksyra sänker pH i en lösning men etanol inte gör det.',
  parts: [
    { label: 'hydroxylgrupp', text: '–OH, ger alkoholer som är lösliga i vatten och har högre kokpunkt' },
    { label: 'karboxylgrupp', text: '–COOH, avger en proton och gör ämnet surt' },
    { label: 'estergrupp', text: '–COO–, bildas av en karboxylsyra och en alkohol och ger ofta doft' },
    { label: 'kolkedja', text: 'den del av molekylen som består av kol och väte och som är opolär' },
  ],
};

const polymerer = {
  title: 'Från monomer till polymer',
  svg: svg(
    'Monomerer binds ihop till en lång kedja, och två kedjor kan förbindas med tvärbindningar till en härdplast',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbfb" stroke="#d3e6e6"/>
     <text x="60" y="30" text-anchor="middle" font-size="9" fill="#2f6b6b">monomerer</text>
     <g fill="#8fd0cf" stroke="#3f8f8e" stroke-width="1.5">
       <rect x="24" y="42" width="26" height="18" rx="4"/><rect x="62" y="42" width="26" height="18" rx="4"/><rect x="100" y="42" width="26" height="18" rx="4"/>
     </g>
     <path d="M138 51 h20" stroke="#2f6b6b" stroke-width="2"/>
     <path d="M152 46 l8 5 l-8 5" stroke="#2f6b6b" stroke-width="2" fill="none"/>
     <text x="240" y="30" text-anchor="middle" font-size="9" fill="#2f6b6b">polymerkedja</text>
     <g fill="#bfe6e5" stroke="#3f8f8e" stroke-width="1.5">
       <rect x="166" y="42" width="26" height="18" rx="4"/><rect x="196" y="42" width="26" height="18" rx="4"/>
       <rect x="226" y="42" width="26" height="18" rx="4"/><rect x="256" y="42" width="26" height="18" rx="4"/>
       <rect x="286" y="42" width="26" height="18" rx="4"/>
     </g>
     <path d="M166 70 q76 40 152 0" fill="none" stroke="#3f8f8e" stroke-width="2"/>
     <text x="240" y="88" text-anchor="middle" font-size="8" fill="#2f6b6b">kedjan kan vara mycket lång</text>
     <rect x="24" y="108" width="140" height="66" rx="8" fill="#eaf7ea" stroke="#7fb069" stroke-width="2"/>
     <text x="94" y="126" text-anchor="middle" font-size="9" fill="#2c6b4f">termoplast</text>
     <path d="M44 142 h100" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M44 156 h100" stroke="#2c6b4f" stroke-width="2"/>
     <text x="94" y="170" text-anchor="middle" font-size="8" fill="#3d6b52">kedjor utan tvärbindningar</text>
     <rect x="176" y="108" width="140" height="66" rx="8" fill="#f6ecff" stroke="#7a4fa3" stroke-width="2"/>
     <text x="246" y="126" text-anchor="middle" font-size="9" fill="#5f3c80">härdplast</text>
     <path d="M196 142 h100" stroke="#5f3c80" stroke-width="2"/>
     <path d="M196 156 h100" stroke="#5f3c80" stroke-width="2"/>
     <path d="M206 142 v14" stroke="#5f3c80" stroke-width="2"/>
     <path d="M236 142 v14" stroke="#5f3c80" stroke-width="2"/>
     <path d="M266 142 v14" stroke="#5f3c80" stroke-width="2"/>
     <text x="246" y="170" text-anchor="middle" font-size="8" fill="#5a4a6b">tvärbindningar låser kedjorna</text>
     <text x="170" y="192" text-anchor="middle" font-size="8" fill="#6b6b6b">termoplaster mjuknar vid värme, härdplaster gör det inte</text>`
  ),
  caption:
    'En polymer byggs av många monomerer som binds ihop till en kedja. Saknas tvärbindningar blir materialet en termoplast som mjuknar vid värme, med tvärbindningar blir det en härdplast som behåller sin form.',
  readout:
    'Följ pilen från monomerer till polymerkedja och jämför de två rutorna längst ned. Förklara varför en termoplast kan smältas om men inte en härdplast.',
  parts: [
    { label: 'monomer', text: 'den lilla byggsten som upprepas i en polymer, till exempel eten' },
    { label: 'polymerisation', text: 'reaktionen där monomerer binds ihop till en lång kedja' },
    { label: 'tvärbindning', text: 'bindning mellan två kedjor som låser struktur och ger härdplast' },
    { label: 'termoplast', text: 'polymer utan tvärbindningar som mjuknar när den värms' },
  ],
};

const kollisionsteori = {
  title: 'Kollisionsteori: energi och reaktionshastighet',
  svg: svg(
    'Fördelning av partiklarnas rörelseenergi med aktiveringsenergin utmärkt, där bara partiklarna till höger om linjen har tillräcklig energi för att reagera',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fafc" stroke="#cfe0ea"/>
     <path d="M44 30 v132 h264" fill="none" stroke="#8a8a8a" stroke-width="2"/>
     <text x="22" y="38" font-size="8" fill="#6b6b6b">andel</text>
     <text x="22" y="49" font-size="8" fill="#6b6b6b">partiklar</text>
     <text x="262" y="180" font-size="8" fill="#6b6b6b">rörelseenergi</text>
     <path d="M48 158 C 70 150 90 76 116 72 C 142 68 172 112 212 136 C 250 156 276 158 300 159" fill="none" stroke="#31618f" stroke-width="2.5"/>
     <path d="M214 162 V30" stroke="#c2564f" stroke-width="1.6" stroke-dasharray="5 4"/>
     <text x="218" y="44" font-size="8" fill="#c2564f">aktiveringsenergi</text>
     <path d="M252 128 l-16 -10" stroke="#2c6b4f" stroke-width="1.2"/>
     <text x="240" y="120" font-size="8" fill="#2c6b4f">reagerar</text>
     <text x="96" y="62" font-size="8" fill="#31618f">flertalet</text>
     <text x="96" y="72" font-size="8" fill="#31618f">partiklar</text>
     <text x="170" y="196" text-anchor="middle" font-size="8" fill="#6b6b6b">bara kollisioner med tillräcklig energi ger reaktion</text>`
  ),
  caption:
    'Kurvan visar hur partiklarnas rörelseenergi är fördelad vid en viss temperatur. Endast de partiklar som ligger till höger om den streckade linjen har energi nog att ta sig över aktiveringsenergin och reagera.',
  readout:
    'Peka ut aktiveringsenergin och det område där partiklarna kan reagera. Förklara vad som händer med arean till höger om linjen när temperaturen höjs.',
  parts: [
    { label: 'rörelseenergi', text: 'partiklarnas energi av rörelse, som ökar när temperaturen stiger' },
    { label: 'aktiveringsenergi', text: 'den minsta energi som kollisionen måste ha för att reaktionen ska starta' },
    { label: 'reagerande partiklar', text: 'den lilla andel partiklar som har energi över aktiveringsenergin' },
    { label: 'temperatur', text: 'högre temperatur flyttar kurvan åt höger så att fler partiklar kan reagera' },
  ],
};

const jamvikt = {
  title: 'Dynamisk jämvikt: framåtreaktion och bakåtreaktion',
  svg: svg(
    'Diagram där halten produkter ökar och halten reaktanter minskar tills båda ligger stilla på en jämviktsnivå',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf8f4" stroke="#e6ddc0"/>
     <path d="M44 30 v132 h264" fill="none" stroke="#8a8a8a" stroke-width="2"/>
     <text x="20" y="38" font-size="8" fill="#6b6b6b">halt</text>
     <text x="266" y="180" font-size="8" fill="#6b6b6b">tid</text>
     <path d="M48 156 C 80 128 104 86 136 80 C 190 74 244 80 300 80" fill="none" stroke="#2c6b4f" stroke-width="2.5"/>
     <path d="M48 56 C 82 72 106 88 136 92 C 190 96 244 92 300 92" fill="none" stroke="#c2564f" stroke-width="2.5"/>
     <path d="M204 34 V162" stroke="#4a5fa8" stroke-width="1.5" stroke-dasharray="5 4"/>
     <text x="150" y="30" font-size="8" fill="#4a5fa8">jämvikt</text>
     <text x="212" y="76" font-size="8" fill="#2c6b4f">produkter</text>
     <text x="212" y="106" font-size="8" fill="#c2564f">reaktanter</text>
     <path d="M120 126 h34" stroke="#2c6b4f" stroke-width="1.2"/>
     <path d="M154 126 l-6 -3 v6 z" fill="#2c6b4f"/>
     <path d="M154 140 h-34" stroke="#c2564f" stroke-width="1.2"/>
     <path d="M120 140 l6 -3 v6 z" fill="#c2564f"/>
     <text x="170" y="196" text-anchor="middle" font-size="8" fill="#6b6b6b">vid jämvikt går båda reaktionerna lika snabbt</text>`
  ),
  caption:
    'I en sluten behållare minskar halten reaktanter och ökar halten produkter ända tills kurvorna planar ut. Då är systemet i jämvikt, men reaktionerna fortsätter åt båda hållen med samma hastighet.',
  readout:
    'Jämför kurvornas form före och efter den streckade linjen. Förklara varför halten inte blir noll trots att reaktionen fortsätter.',
  parts: [
    { label: 'framåtreaktion', text: 'reaktionen där reaktanter bildar produkter' },
    { label: 'bakåtreaktion', text: 'reaktionen där produkter bildar reaktanter igen' },
    { label: 'jämviktsläge', text: 'det läge där båda reaktionerna går lika snabbt och halterna är konstanta' },
    { label: 'slutet system', text: 'system där inga ämnen kan lämna behållaren, vilket krävs för jämvikt' },
  ],
};

const titrering = {
  title: 'Titrering: byrett, mätkolv och omslagspunkt',
  svg: svg(
    'Byrett med avläsbar volym ovanför en mätkolv, där indikatorn byter färg vid omslagspunkten',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fafc" stroke="#cfe0ea"/>
     <rect x="150" y="26" width="18" height="92" rx="3" fill="#eef4fb" stroke="#31618f" stroke-width="2"/>
     <path d="M150 42 h6 M150 56 h6 M150 70 h6 M150 84 h6 M150 98 h6" stroke="#31618f" stroke-width="1.2"/>
     <path d="M156 118 v10" stroke="#31618f" stroke-width="2"/>
     <circle cx="159" cy="122" r="4" fill="#8fa4e0" stroke="#31618f"/>
     <path d="M159 132 v10" stroke="#8aa6c4" stroke-width="1.4" stroke-dasharray="3 3"/>
     <path d="M126 152 h66 l-12 42 h-42 z" fill="#eef7f1" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M132 174 h54 l-6 20 h-42 z" fill="#cfe8d6" stroke="#2c6b4f" stroke-width="1.4"/>
     <text x="176" y="38" font-size="8" fill="#31618f">byrett</text>
     <text x="86" y="70" font-size="8" fill="#6b6b6b">volymen</text>
     <text x="86" y="80" font-size="8" fill="#6b6b6b">avläses före</text>
     <text x="86" y="90" font-size="8" fill="#6b6b6b">och efter</text>
     <text x="200" y="126" font-size="8" fill="#6b6b6b">kran</text>
     <text x="196" y="170" font-size="8" fill="#2c6b4f">indikator</text>
     <text x="196" y="180" font-size="8" fill="#2c6b4f">slår om</text>
     <text x="170" y="204" text-anchor="middle" font-size="8" fill="#6b6b6b">förbrukad volym ger mängden titrant</text>`
  ),
  caption:
    'Byretten är graderad och visar hur stor volym titrantlösning som tillsatts. När indikatorn byter färg har mängden titrant precis motsvarat mängden av det sökta ämnet i kolven.',
  readout:
    'Läs av volymen före och efter titreringen och förklara varför skillnaden används i beräkningen. Peka ut var omslagspunkten inträffar.',
  parts: [
    { label: 'byrett', text: 'graderat rör som ger noggrann volymmätning av tillsatt lösning' },
    { label: 'titrant', text: 'lösningen i byretten med känd koncentration' },
    { label: 'omslagspunkt', text: 'den volym där indikatorn byter färg och mängderna precis motsvarar varandra' },
    { label: 'mätkolv', text: 'kolven med provet som analyseras, ofta med några droppar indikator' },
  ],
};

const gaslagen = {
  title: 'Gaslagen: tryck, volym och temperatur',
  svg: svg(
    'Gas innesluten i en cylinder med rörlig kolv där partiklarna träffar väggarna och ger upphov till tryck',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf8f4" stroke="#e6ddc0"/>
     <rect x="112" y="56" width="118" height="118" rx="4" fill="#eef4fb" stroke="#31618f" stroke-width="2"/>
     <rect x="102" y="38" width="138" height="14" rx="3" fill="#d9e2ee" stroke="#31618f" stroke-width="2"/>
     <rect x="163" y="22" width="16" height="16" fill="#b9c8da" stroke="#31618f" stroke-width="1.6"/>
     <circle cx="136" cy="88" r="4" fill="#8fa4e0"/><circle cx="166" cy="76" r="4" fill="#8fa4e0"/>
     <circle cx="196" cy="92" r="4" fill="#8fa4e0"/><circle cx="146" cy="116" r="4" fill="#8fa4e0"/>
     <circle cx="180" cy="120" r="4" fill="#8fa4e0"/><circle cx="206" cy="140" r="4" fill="#8fa4e0"/>
     <circle cx="132" cy="146" r="4" fill="#8fa4e0"/><circle cx="168" cy="152" r="4" fill="#8fa4e0"/>
     <path d="M112 100 h-24" stroke="#c2564f" stroke-width="1.4"/>
     <path d="M88 100 l8 -4 v8 z" fill="#c2564f"/>
     <text x="60" y="94" font-size="8" fill="#c2564f">tryck</text>
     <text x="60" y="104" font-size="8" fill="#c2564f">från</text>
     <text x="60" y="114" font-size="8" fill="#c2564f">kolven</text>
     <text x="238" y="52" font-size="8" fill="#31618f">kolv</text>
     <text x="240" y="110" font-size="8" fill="#31618f">volym</text>
     <text x="240" y="142" font-size="8" fill="#31618f">temperatur</text>
     <text x="240" y="152" font-size="8" fill="#31618f">i gasen</text>
     <text x="170" y="196" text-anchor="middle" font-size="8" fill="#6b6b6b">fler kollisioner per yta ger högre tryck</text>`
  ),
  caption:
    'Partiklarna i gasen rör sig fritt och kolliderar med cylinderns väggar. Trycket är summan av alla dessa kollisioner per yta, och det ökar om volymen minskar eller temperaturen stiger.',
  readout:
    'Jämför partiklarnas täthet med trycket. Förklara vad som händer med trycket om kolven trycks ned vid oförändrad temperatur.',
  parts: [
    { label: 'tryck', text: 'kraft per yta från partiklarnas kollisioner, anges i pascal' },
    { label: 'volym', text: 'utrymmet gasen har, som minskar när kolven trycks ned' },
    { label: 'temperatur', text: 'mått på partiklarnas rörelseenergi, anges i kelvin i gaslagen' },
    { label: 'allmänna gaslagen', text: 'p · V = n · R · T, som knyter ihop de fyra storheterna' },
  ],
};

const dosRespons = {
  title: 'Dos-respons och terapeutiskt fönster',
  svg: svg(
    'Dos-responskurva där verkan ökar med dosen och ett markerat terapeutiskt fönster ligger mellan verkan och biverkningar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbf7" stroke="#cfe3d3"/>
     <path d="M44 30 v132 h264" fill="none" stroke="#8a8a8a" stroke-width="2"/>
     <text x="22" y="38" font-size="8" fill="#6b6b6b">verkan</text>
     <text x="256" y="180" font-size="8" fill="#6b6b6b">dos</text>
     <path d="M56 158 C 92 156 112 148 128 116 C 144 84 154 46 186 42 C 224 38 264 40 300 40" fill="none" stroke="#2c6b4f" stroke-width="2.5"/>
     <path d="M56 160 C 108 158 148 156 176 148 C 208 138 232 108 252 74 C 266 52 282 44 300 42" fill="none" stroke="#c2564f" stroke-width="2" stroke-dasharray="6 4"/>
     <path d="M150 34 V162" stroke="#4a5fa8" stroke-width="1.4" stroke-dasharray="4 3"/>
     <path d="M226 34 V162" stroke="#4a5fa8" stroke-width="1.4" stroke-dasharray="4 3"/>
     <text x="156" y="30" font-size="8" fill="#4a5fa8">terapeutiskt fönster</text>
     <text x="228" y="66" font-size="8" fill="#c2564f">biverkningar</text>
     <text x="246" y="44" font-size="8" fill="#2c6b4f">verkan</text>
     <text x="170" y="196" text-anchor="middle" font-size="8" fill="#6b6b6b">för låg dos ger ingen verkan, för hög ger skada</text>`
  ),
  caption:
    'Kurvorna visar att verkan ökar med dosen ända tills den planar ut, medan biverkningarna tilltar snabbare vid höga doser. Det terapeutiska fönstret är det dosområde där nyttan är större än risken.',
  readout:
    'Peka ut det terapeutiska fönstret och förklara varför dosen inte kan höjas fritt. Jämför kurvornas lutning vid låg respektive hög dos.',
  parts: [
    { label: 'dos', text: 'mängd läkemedel som tillförs kroppen, ofta per kilogram kroppsvikt' },
    { label: 'verkan', text: 'den önskade effekten på kroppen, som ökar med dosen upp till en nivå' },
    { label: 'terapeutiskt fönster', text: 'dosområdet där läkemedlet hjälper utan att ge allvarliga biverkningar' },
    { label: 'biverkning', text: 'oönskad effekt som blir vanligare och kraftigare vid hög dos' },
  ],
};

const materialflode = {
  title: 'Cirkulärt materialflöde från råvara till återvinning',
  svg: svg(
    'Fyra rutor i en cirkel som visar råvara, produktion, användning och återvinning med pilar mellan stegen',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf8f4" stroke="#e6ddc0"/>
     <rect x="40" y="34" width="96" height="32" rx="5" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="2"/>
     <rect x="204" y="34" width="96" height="32" rx="5" fill="#eef7f1" stroke="#2c6b4f" stroke-width="2"/>
     <rect x="204" y="142" width="96" height="32" rx="5" fill="#fff2e6" stroke="#d97b46" stroke-width="2"/>
     <rect x="40" y="142" width="96" height="32" rx="5" fill="#f3effa" stroke="#7a5fa8" stroke-width="2"/>
     <text x="88" y="54" text-anchor="middle" font-size="8" fill="#31618f">råvara</text>
     <text x="252" y="54" text-anchor="middle" font-size="8" fill="#2c6b4f">produktion</text>
     <text x="252" y="162" text-anchor="middle" font-size="8" fill="#a5551f">användning</text>
     <text x="88" y="162" text-anchor="middle" font-size="8" fill="#5b4382">återvinning</text>
     <path d="M138 50 h60" stroke="#8a8a8a" stroke-width="1.8"/>
     <path d="M198 50 l-8 -4 v8 z" fill="#8a8a8a"/>
     <path d="M252 68 v68" stroke="#8a8a8a" stroke-width="1.8"/>
     <path d="M252 136 l-4 -8 h8 z" fill="#8a8a8a"/>
     <path d="M202 158 h-60" stroke="#8a8a8a" stroke-width="1.8"/>
     <path d="M142 158 l8 -4 v8 z" fill="#8a8a8a"/>
     <path d="M88 140 v-68" stroke="#8a8a8a" stroke-width="1.8"/>
     <path d="M88 72 l-4 8 h8 z" fill="#8a8a8a"/>
     <text x="170" y="196" text-anchor="middle" font-size="8" fill="#6b6b6b">materialet stannar i kretsloppet i stället för att bli avfall</text>`
  ),
  caption:
    'I ett cirkulärt flöde återförs materialet till produktionen efter användning. Då minskar behovet av ny råvara och mängden avfall, men energi och kvalitet går förlorade vid varje varv.',
  readout:
    'Följ pilarna runt och förklara var i kretsloppet materialet förlorar kvalitet. Peka ut vilket steg som kräver mest energi.',
  parts: [
    { label: 'råvara', text: 'materialet som tas ut ur naturen innan det kan användas' },
    { label: 'produktion', text: 'steget där råvaran omvandlas till en färdig produkt' },
    { label: 'återvinning', text: 'insamling och behandling som gör materialet användbart igen' },
    { label: 'förlust', text: 'den del av materialet som inte kan återvinnas och därför blir avfall' },
  ],
};

const smaltkurva = {
  title: 'Uppvärmningskurva: fast, vätska och gas',
  svg: svg(
    'Graf över temperatur mot tillförd energi med två platåer, en vid smältning och en vid kokning',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fafc" stroke="#cfe0ea"/>
     <path d="M44 30 v132 h264" fill="none" stroke="#8a8a8a" stroke-width="2"/>
     <text x="26" y="38" font-size="8" fill="#6b6b6b">temp</text>
     <text x="236" y="180" font-size="8" fill="#6b6b6b">tillförd energi</text>
     <path d="M52 156 L104 92 H150 L206 44 H262 L300 36" fill="none" stroke="#31618f" stroke-width="2.5"/>
     <path d="M104 92 H150" stroke="#c2564f" stroke-width="3"/>
     <path d="M206 44 H262" stroke="#c2564f" stroke-width="3"/>
     <text x="60" y="150" font-size="8" fill="#31618f">fast</text>
     <text x="110" y="106" font-size="8" fill="#c2564f">smälter</text>
     <text x="156" y="106" font-size="8" fill="#31618f">vätska</text>
     <text x="212" y="58" font-size="8" fill="#c2564f">kokar</text>
     <text x="266" y="28" font-size="8" fill="#31618f">gas</text>
     <text x="170" y="196" text-anchor="middle" font-size="8" fill="#6b6b6b">på platåerna stiger inte temperaturen</text>`
  ),
  caption:
    'Kurvan visar temperaturen när ett ämne värms med jämn effekt. Under smältning och kokning stiger temperaturen inte, eftersom energin används till att bryta bindningar mellan partiklarna i stället.',
  readout:
    'Peka ut de två platåerna och förklara varför temperaturen står stilla där. Jämför lutningen i de tre delarna och förklara skillnaden.',
  parts: [
    { label: 'smältpunkt', text: 'den temperatur där fast ämne övergår till vätska' },
    { label: 'kokpunkt', text: 'den temperatur där vätskan övergår till gas' },
    { label: 'smältvärme', text: 'den energi som krävs för att smälta ett ämne utan att temperaturen stiger' },
    { label: 'värmekapacitet', text: 'den energi som krävs för att höja temperaturen ett gram en grad' },
  ],
};

const serieParallell = {
  title: 'Seriekoppling och parallellkoppling',
  svg: svg(
    'Två kretsar sida vid sida, en med två lampor i serie och en med två lampor parallellt över samma batteri',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf8f4" stroke="#e6ddc0"/>
     <text x="82" y="24" text-anchor="middle" font-size="9" fill="#5b4382">serie</text>
     <path d="M30 60 h104 v86 h-104 z" fill="none" stroke="#5b4382" stroke-width="2"/>
     <path d="M56 60 v-8 M40 76 v-8" stroke="#5b4382" stroke-width="2"/>
     <text x="48" y="54" font-size="8" fill="#5b4382">batteri</text>
     <circle cx="82" cy="60" r="7" fill="#ffe9a8" stroke="#a58a2f" stroke-width="2"/>
     <circle cx="82" cy="146" r="7" fill="#ffe9a8" stroke="#a58a2f" stroke-width="2"/>
     <text x="82" y="164" text-anchor="middle" font-size="8" fill="#6b6b6b">samma ström</text>
     <text x="258" y="24" text-anchor="middle" font-size="9" fill="#31618f">parallell</text>
     <path d="M206 60 h104 v86 h-104 z" fill="none" stroke="#31618f" stroke-width="2"/>
     <path d="M232 60 v-8 M216 76 v-8" stroke="#31618f" stroke-width="2"/>
     <text x="224" y="54" font-size="8" fill="#31618f">batteri</text>
     <path d="M258 60 v86" stroke="#31618f" stroke-width="2"/>
     <circle cx="258" cy="86" r="7" fill="#ffe9a8" stroke="#a58a2f" stroke-width="2"/>
     <circle cx="258" cy="120" r="7" fill="#ffe9a8" stroke="#a58a2f" stroke-width="2"/>
     <text x="258" y="164" text-anchor="middle" font-size="8" fill="#6b6b6b">samma spänning</text>
     <text x="170" y="190" text-anchor="middle" font-size="8" fill="#6b6b6b">i serie delas spänningen, i parallell delas strömmen</text>`
  ),
  caption:
    'I seriekopplingen går samma ström genom båda lamporna och spänningen delas mellan dem. I parallellkopplingen ligger båda över samma spänning, och strömmen delas mellan grenarna.',
  readout:
    'Jämför de två kretsarna och förklara varför en släckt lampa i serie bryter hela kretsen men inte i parallell. Peka ut var strömmen delas.',
  parts: [
    { label: 'seriekoppling', text: 'komponenterna ligger efter varandra i en enda väg' },
    { label: 'parallellkoppling', text: 'komponenterna ligger i separata grenar över samma spänning' },
    { label: 'ersättningsresistans', text: 'den sammanlagda resistansen i en krets' },
    { label: 'grenström', text: 'den ström som går genom en enskild gren i en parallellkrets' },
  ],
};

const linsavbildning = {
  title: 'Avbildning med samlingslins',
  svg: svg(
    'Föremål framför en samlingslins med två strålar som bryts och möts i en bildpunkt',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fbf7" stroke="#cfe3d3"/>
     <path d="M20 110 h300" stroke="#8a8a8a" stroke-width="1.4" stroke-dasharray="5 4"/>
     <ellipse cx="170" cy="110" rx="13" ry="56" fill="#e8f2ff" stroke="#31618f" stroke-width="2.5"/>
     <path d="M76 110 v-44" stroke="#c2564f" stroke-width="3"/>
     <path d="M76 66 l-5 10 h10 z" fill="#c2564f"/>
     <text x="60" y="60" font-size="8" fill="#c2564f">föremål</text>
     <path d="M76 66 L158 84 L246 134" stroke="#2c6b4f" stroke-width="1.6"/>
     <path d="M76 66 L170 110 L246 134" stroke="#2c6b4f" stroke-width="1.6" stroke-dasharray="4 3"/>
     <path d="M246 134 v-30" stroke="#4a5fa8" stroke-width="3"/>
     <path d="M246 104 l-5 10 h10 z" fill="#4a5fa8"/>
     <text x="252" y="120" font-size="8" fill="#4a5fa8">bild</text>
     <circle cx="170" cy="110" r="3" fill="#31618f"/>
     <text x="146" y="128" font-size="8" fill="#31618f">lins</text>
     <circle cx="208" cy="110" r="3" fill="#8a8a8a"/>
     <text x="196" y="102" font-size="8" fill="#8a8a8a">brännpunkt</text>
     <text x="170" y="192" text-anchor="middle" font-size="8" fill="#6b6b6b">strålarna möts i bildpunkten</text>`
  ),
  caption:
    'Strålar från föremålets topp bryts i linsen och möts i en punkt bakom linsen, där bilden bildas. Avståndet till bilden beror på föremålets avstånd och linsens brännvidd.',
  readout:
    'Följ de två strålarna genom linsen och förklara varför bilden blir upp och ned. Jämför bildens höjd med föremålets.',
  parts: [
    { label: 'brännvidd', text: 'avståndet från linsen till brännpunkten, där parallella strålar samlas' },
    { label: 'bildpunkt', text: 'den punkt där strålarna möts och bilden blir skarp' },
    { label: 'samlingslins', text: 'lins som samlar parallella strålar i en punkt' },
    { label: 'förstoring', text: 'bildens höjd delat med föremålets höjd' },
  ],
};

const arkimedes = {
  title: 'Arkimedes princip: lyftkraft i vätska',
  svg: svg(
    'Ett block i vatten med en nedåtriktad tyngdkraft och en uppåtriktad lyftkraft, och vattennivån som stiger',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fafc" stroke="#cfe0ea"/>
     <path d="M60 54 h220 v132 h-220 z" fill="#eef4fb" stroke="#31618f" stroke-width="2"/>
     <path d="M60 54 h220 v34 h-220 z" fill="#dceaf8"/>
     <path d="M60 88 h220" stroke="#31618f" stroke-width="1.6"/>
     <rect x="132" y="76" width="76" height="60" rx="4" fill="#ffe9a8" stroke="#a58a2f" stroke-width="2"/>
     <text x="170" y="112" text-anchor="middle" font-size="9" fill="#7a641f">block</text>
     <path d="M170 78 v22" stroke="#c2564f" stroke-width="2"/>
     <path d="M170 100 l-5 -10 h10 z" fill="#c2564f"/>
     <text x="182" y="92" font-size="8" fill="#c2564f">tyngd</text>
     <path d="M170 136 v-22" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M170 114 l-5 10 h10 z" fill="#2c6b4f"/>
     <text x="182" y="132" font-size="8" fill="#2c6b4f">lyftkraft</text>
     <text x="66" y="48" font-size="8" fill="#31618f">vattenyta</text>
     <text x="196" y="176" font-size="8" fill="#6b6b6b">undanträngd vätska</text>
     <text x="170" y="200" text-anchor="middle" font-size="8" fill="#6b6b6b">lyftkraften är lika stor som tyngden av den undanträngda vätskan</text>`
  ),
  caption:
    'Ett föremål i en vätska påverkas av en uppåtriktad lyftkraft som är lika stor som tyngden av den vätska föremålet tränger undan. Flyter föremålet väger det mindre än den undanträngda vätskan.',
  readout:
    'Jämför pilarnas längd och förklara varför blocket flyter eller sjunker. Resonera kring vad som händer om vätskan byts mot en med lägre densitet.',
  parts: [
    { label: 'lyftkraft', text: 'uppåtriktad kraft från vätskan på ett nedsänkt föremål' },
    { label: 'tyngdkraft', text: 'nedåtriktad kraft som beror på föremålets massa' },
    { label: 'undanträngd vätska', text: 'den volym vätska som föremålet tar upp plats för' },
    { label: 'densitet', text: 'massa per volym, som avgör om ett föremål flyter' },
  ],
};

const gravitationskraft = {
  title: 'Gravitationskraft och omloppsbana',
  svg: svg(
    'Två massor som drar i varandra och en satellit i omloppsbana runt en planet med hastighetsriktning',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#f7fafc" stroke="#cfe0ea"/>
     <circle cx="86" cy="60" r="20" fill="#8fa4e0" stroke="#33468a" stroke-width="2"/>
     <text x="86" y="64" text-anchor="middle" font-size="8" fill="#26396b">m₁</text>
     <circle cx="246" cy="60" r="12" fill="#ffd9a8" stroke="#a5713a" stroke-width="2"/>
     <text x="246" y="63" text-anchor="middle" font-size="8" fill="#7a4a1f">m₂</text>
     <path d="M110 60 h112" stroke="#c2564f" stroke-width="2"/>
     <path d="M222 60 l-10 -5 v10 z" fill="#c2564f"/>
     <path d="M108 60 l10 -5 v10 z" fill="#c2564f"/>
     <text x="150" y="50" font-size="8" fill="#c2564f">gravitationskraft</text>
     <ellipse cx="170" cy="150" rx="120" ry="40" fill="none" stroke="#8a8a8a" stroke-width="1.4" stroke-dasharray="5 4"/>
     <circle cx="170" cy="150" r="14" fill="#8fa4e0" stroke="#33468a" stroke-width="2"/>
     <text x="170" y="154" text-anchor="middle" font-size="8" fill="#26396b">planet</text>
     <circle cx="290" cy="150" r="6" fill="#2c6b4f"/>
     <path d="M290 144 v-14" stroke="#2c6b4f" stroke-width="2"/>
     <path d="M290 130 l-5 9 h10 z" fill="#2c6b4f"/>
     <text x="296" y="132" font-size="8" fill="#2c6b4f">hastighet</text>
     <text x="170" y="204" text-anchor="middle" font-size="8" fill="#6b6b6b">kraften pekar mot centrum och håller kvar satelliten i banan</text>`
  ),
  caption:
    'Gravitationskraften mellan två massor ökar med massorna och minskar med kvadraten på avståndet. För en satellit fungerar kraften som centripetalkraft och håller den i omloppsbanan.',
  readout:
    'Förklara varför satelliten inte faller rakt ned trots att kraften pekar mot planetens centrum. Resonera kring vad som händer med hastigheten om banan blir mindre.',
  parts: [
    { label: 'gravitationskraft', text: 'dragningskraft mellan två massor, riktad mot varandra' },
    { label: 'omloppsbana', text: 'den bana en satellit följer runt en himlakropp' },
    { label: 'centripetalkraft', text: 'den kraft som håller ett föremål i en cirkelbana' },
    { label: 'tyngdlöshet', text: 'tillståndet när allt faller fritt tillsammans, som i en rymdstation' },
  ],
};

const halveringstid = {
  title: 'Halveringstid: aktiviteten avtar exponentiellt',
  svg: svg(
    'Diagram med tid på vågräta axeln och aktivitet på lodräta axeln, där kurvan halveras vid varje halveringstid',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="46" y1="170" x2="312" y2="170" stroke="#5a5a6a" stroke-width="1.6"/>
     <line x1="46" y1="170" x2="46" y2="26" stroke="#5a5a6a" stroke-width="1.6"/>
     <text x="300" y="184" text-anchor="end" font-size="8" fill="#4a4a58">tid (antal halveringstider)</text>
     <text x="40" y="22" text-anchor="start" font-size="8" fill="#4a4a58">aktivitet</text>
     <path d="M46 34 C 88 34 92 100 130 100 C 168 100 172 134 214 134 C 256 134 260 152 300 152"
       fill="none" stroke="#c0392b" stroke-width="2.4"/>
     <g stroke="#9aa0b4" stroke-width="1" stroke-dasharray="3 3">
       <line x1="46" y1="34" x2="130" y2="34"/><line x1="130" y1="34" x2="130" y2="170"/>
       <line x1="46" y1="100" x2="214" y2="100"/><line x1="214" y1="100" x2="214" y2="170"/>
       <line x1="46" y1="134" x2="300" y2="134"/><line x1="300" y1="134" x2="300" y2="170"/>
     </g>
     <g fill="#9aa0b4">
       <circle cx="46" cy="34" r="3"/><circle cx="130" cy="100" r="3"/>
       <circle cx="214" cy="134" r="3"/><circle cx="300" cy="152" r="3"/>
     </g>
     <text x="46" y="30" font-size="7" fill="#4a4a58" text-anchor="middle">100 %</text>
     <text x="130" y="94" font-size="7" fill="#4a4a58" text-anchor="middle">50 %</text>
     <text x="214" y="128" font-size="7" fill="#4a4a58" text-anchor="middle">25 %</text>
     <text x="300" y="146" font-size="7" fill="#4a4a58" text-anchor="middle">12,5 %</text>
     <g text-anchor="middle" font-size="7.5" fill="#4a4a58">
       <text x="130" y="184">1 T</text><text x="214" y="184">2 T</text><text x="300" y="184">3 T</text>
     </g>
     <text x="180" y="60" font-size="8" fill="#8c2f22">T = halveringstid</text>`
  ),
  caption:
    'Efter en halveringstid återstår hälften av de radioaktiva kärnorna, efter två en fjärdedel och efter tre en åttondel. Kurvan planar ut men når aldrig exakt noll.',
  readout:
    'Läs av hur stor andel som återstår efter en, två och tre halveringstider och förklara varför kurvan aldrig blir horisontell på noll.',
  parts: [
    { label: 'Halveringstid T', text: 'Den tid det tar innan hälften av kärnorna i ett prov har sönderfallit.' },
    { label: 'Andel kvar', text: 'Efter n halveringstider återstår (1/2)ⁿ av det ursprungliga antalet kärnor.' },
    { label: 'Aktivitet', text: 'Antalet sönderfall per sekund, som minskar i samma takt som antalet kärnor.' },
  ],
};

const grafSamband = {
  title: 'Från mätpunkter till ett samband',
  svg: svg(
    'Spridningsdiagram med mätpunkter och en rät linje som anpassats till punkterna',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="52" y1="166" x2="306" y2="166" stroke="#5a5a6a" stroke-width="1.6"/>
     <line x1="52" y1="166" x2="52" y2="28" stroke="#5a5a6a" stroke-width="1.6"/>
     <text x="300" y="182" text-anchor="end" font-size="8" fill="#4a4a58">oberoende variabel</text>
     <text x="50" y="24" text-anchor="start" font-size="8" fill="#4a4a58">beroende variabel</text>
     <g fill="#2f6fb0">
       <circle cx="78" cy="146" r="4"/><circle cx="112" cy="132" r="4"/>
       <circle cx="146" cy="120" r="4"/><circle cx="180" cy="98" r="4"/>
       <circle cx="214" cy="92" r="4"/><circle cx="248" cy="66" r="4"/>
       <circle cx="282" cy="56" r="4"/>
     </g>
     <line x1="66" y1="158" x2="292" y2="48" stroke="#c0392b" stroke-width="2"/>
     <path d="M258 46 l14 6" stroke="#c0392b" stroke-width="1.4"/>
     <text x="196" y="150" font-size="8" fill="#8c2f22">anpassad rät linje</text>
     <line x1="112" y1="132" x2="112" y2="166" stroke="#9aa0b4" stroke-width="1" stroke-dasharray="3 3"/>
     <text x="86" y="196" font-size="7.5" fill="#4a4a58">mätvärde</text>`
  ),
  caption:
    'Mätpunkterna bildar ett mönster som kan sammanfattas med en rät linje. Linjen är en modell av sambandet, inte en av mätningarna.',
  readout:
    'Jämför punkterna med linjen och avgör om sambandet är proportionellt, det vill säga om linjen går genom origo.',
  parts: [
    { label: 'Mätpunkt', text: 'Ett par av värden från samma mätning, utsatt i diagrammet.' },
    { label: 'Anpassad linje', text: 'Den räta linje som ligger så nära alla punkter som möjligt.' },
    { label: 'Lutning', text: 'Hur mycket den beroende variabeln ändras när den oberoende ökar en enhet.' },
  ],
};

const kastrorelse = {
  title: 'Kaströrelse: vågrät och lodrät rörelse samtidigt',
  svg: svg(
    'Kastbana i en parabel med pilarna för vågrät och lodrät hastighetskomposant i tre punkter',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="40" y1="172" x2="312" y2="172" stroke="#5a5a6a" stroke-width="1.6"/>
     <line x1="40" y1="172" x2="40" y2="26" stroke="#5a5a6a" stroke-width="1.6"/>
     <text x="306" y="186" text-anchor="end" font-size="8" fill="#4a4a58">vågrät position</text>
     <text x="38" y="22" text-anchor="start" font-size="8" fill="#4a4a58">höjd</text>
     <path d="M46 166 Q 130 46 214 46 Q 298 46 300 160" fill="none" stroke="#c0392b" stroke-width="2.2"/>
     <g stroke="#2f6fb0" stroke-width="1.8" fill="none">
       <line x1="76" y1="112" x2="112" y2="112"/><path d="M112 112 l-7 -4 l0 8 z" fill="#2f6fb0" stroke="none"/>
       <line x1="76" y1="112" x2="76" y2="82"/><path d="M76 82 l-4 7 l8 0 z" fill="#2f6fb0" stroke="none"/>
     </g>
     <text x="120" y="110" font-size="7.5" fill="#1f548c">v(x)</text>
     <text x="66" y="78" font-size="7.5" fill="#1f548c">v(y)</text>
     <circle cx="76" cy="112" r="3" fill="#c0392b"/>
     <circle cx="160" cy="46" r="3" fill="#c0392b"/>
     <circle cx="260" cy="86" r="3" fill="#c0392b"/>
     <g stroke="#2f6fb0" stroke-width="1.8">
       <line x1="160" y1="46" x2="196" y2="46"/><line x1="160" y1="46" x2="160" y2="63"/>
       <line x1="260" y1="86" x2="296" y2="86"/><line x1="260" y1="86" x2="260" y2="112"/>
     </g>
     <text x="204" y="42" font-size="7" fill="#1f548c">v(x) konstant</text>
     <text x="146" y="74" font-size="7" fill="#1f548c">v(y) minskar</text>
     <text x="272" y="124" font-size="7" fill="#1f548c">v(y) ökar</text>
     <text x="150" y="196" font-size="7.5" fill="#4a4a58">banan är en parabel</text>`
  ),
  caption:
    'Vid kaströrelse verkar bara tyngdkraften. Den vågräta hastigheten är konstant medan den lodräta ändras av tyngdaccelerationen, och tillsammans ger de en parabelformad bana.',
  readout:
    'Följ de två komposanterna längs banan och förklara varför den vågräta hastigheten inte ändras medan den lodräta vänder nedåt efter banans högsta punkt.',
  parts: [
    { label: 'v(x)', text: 'Vågrät hastighetskomposant, som är konstant när luftmotståndet försummas.' },
    { label: 'v(y)', text: 'Lodrät komposant, som minskar uppåt med 9,8 meter per sekund varje sekund.' },
    { label: 'Bana', text: 'Parabel som uppstår när konstant vågrät och jämnt accelererad lodrät rörelse kombineras.' },
  ],
};

const energikvalitet = {
  title: 'Energins kvalitet minskar vid varje omvandling',
  svg: svg(
    'Flödesdiagram där el energi delas i nyttigt arbete och spillvärme vid två omvandlingar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <rect x="18" y="30" width="26" height="140" fill="#2f6fb0"/>
     <text x="31" y="24" text-anchor="middle" font-size="7.5" fill="#1f548c">el 100 %</text>
     <path d="M44 40 L104 56 L104 78 L44 62 Z" fill="#7fb2e0"/>
     <text x="74" y="72" font-size="7" fill="#1f548c">förlust</text>
     <path d="M44 96 L104 100 L104 132 L44 128 Z" fill="#2f6fb0"/>
     <rect x="104" y="98" width="80" height="32" fill="#2f6fb0"/>
     <text x="144" y="118" text-anchor="middle" font-size="7.5" fill="#ffffff">rörelse</text>
     <path d="M184 104 L238 96 L238 108 L184 114 Z" fill="#7fb2e0"/>
     <text x="210" y="130" font-size="7" fill="#1f548c">förlust</text>
     <path d="M184 114 L238 108 L238 122 L184 124 Z" fill="#2f6fb0"/>
     <line x1="238" y1="34" x2="238" y2="150" stroke="#9aa0b4" stroke-width="1" stroke-dasharray="3 3"/>
     <rect x="246" y="150" width="76" height="18" fill="#f6d6c8" stroke="#c07b5a" stroke-width="1"/>
     <text x="284" y="162" text-anchor="middle" font-size="7" fill="#8c4a2a">spillvärme</text>
     <text x="284" y="182" text-anchor="middle" font-size="7" fill="#8c4a2a">låg temperatur</text>
     <text x="150" y="26" text-anchor="middle" font-size="8" fill="#3a3a48">energimängden bevaras</text>`
  ),
  caption:
    'Den totala energimängden är oförändrad, men vid varje omvandling blir en del till spillvärme vid låg temperatur. Energin finns kvar men är svårare att använda.',
  readout:
    'Jämför hur mycket energi som finns kvar i de olika stegen och förklara varför det inte går att återvinna spillvärmen med samma nytta.',
  parts: [
    { label: 'Energimängd', text: 'Bevaras alltid enligt första huvudsatsen och minskar aldrig.' },
    { label: 'Energikvalitet', text: 'Förmågan att utföra arbete, som minskar när energi blir lågvärdig värme.' },
    { label: 'Entropi', text: 'Ett mått på hur utspridd energin är, som ökar i varje verklig process.' },
  ],
};

const vaxelstrom = {
  title: 'Växelström: spänning som växlar riktning',
  svg: svg(
    'Sinusformad spänning med tid på vågräta axeln och utmärkta värden för toppvärde och effektivvärde',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <line x1="34" y1="100" x2="312" y2="100" stroke="#5a5a6a" stroke-width="1.4"/>
     <line x1="34" y1="174" x2="34" y2="30" stroke="#5a5a6a" stroke-width="1.4"/>
     <text x="306" y="114" text-anchor="end" font-size="8" fill="#4a4a58">tid</text>
     <text x="32" y="26" text-anchor="start" font-size="8" fill="#4a4a58">spänning</text>
     <path d="M34 100 C 66 100 66 48 98 48 C 130 48 130 152 162 152 C 194 152 194 48 226 48 C 258 48 258 152 290 152"
       fill="none" stroke="#c0392b" stroke-width="2.2"/>
     <line x1="34" y1="48" x2="308" y2="48" stroke="#9aa0b4" stroke-width="1" stroke-dasharray="4 3"/>
     <line x1="34" y1="152" x2="308" y2="152" stroke="#9aa0b4" stroke-width="1" stroke-dasharray="4 3"/>
     <line x1="34" y1="66" x2="308" y2="66" stroke="#2f6fb0" stroke-width="1" stroke-dasharray="2 3"/>
     <text x="306" y="44" text-anchor="end" font-size="7" fill="#4a4a58">toppvärde</text>
     <text x="306" y="62" text-anchor="end" font-size="7" fill="#1f548c">effektivvärde</text>
     <text x="98" y="190" text-anchor="middle" font-size="7.5" fill="#4a4a58">T/2</text>
     <text x="162" y="190" text-anchor="middle" font-size="7.5" fill="#4a4a58">T</text>
     <text x="70" y="86" font-size="7.5" fill="#8c2f22">positiv halvperiod</text>
     <text x="196" y="170" font-size="7.5" fill="#8c2f22">negativ halvperiod</text>`
  ),
  caption:
    'Växelström byter riktning med jämna mellanrum. Effektivvärdet är det likströmsvärde som ger samma effektutveckling i ett motstånd, och är omkring 0,71 gånger toppvärdet.',
  readout:
    'Läs av toppvärdet och effektivvärdet i figuren och förklara varför hushållens 230 volt anges som effektivvärde och inte som toppvärde.',
  parts: [
    { label: 'Period T', text: 'Tiden för en hel cykel, som i svenska elnät är en femtondels sekund.' },
    { label: 'Frekvens', text: 'Antalet perioder per sekund, 50 hertz i det svenska elnätet.' },
    { label: 'Effektivvärde', text: 'Det likströmsvärde som ger samma medeleffekt i ett motstånd.' },
  ],
};

const teknikresa = {
  title: 'Från upptäckt till teknik i samhället',
  svg: svg(
    'Fyra rutor i följd med pilar från upptäckt via prototyp och produkt till samhälle, samt en återkopplingspil',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbfbfd" stroke="#dcdce8"/>
     <g>
       <rect x="16" y="46" width="68" height="46" rx="6" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="1.6"/>
       <text x="50" y="64" text-anchor="middle" font-size="7.5" fill="#1f548c">upptäckt</text>
       <text x="50" y="78" text-anchor="middle" font-size="7" fill="#31618f">fysikalisk princip</text>
     </g>
     <g>
       <rect x="94" y="46" width="68" height="46" rx="6" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="1.6"/>
       <text x="128" y="64" text-anchor="middle" font-size="7.5" fill="#1f548c">prototyp</text>
       <text x="128" y="78" text-anchor="middle" font-size="7" fill="#31618f">prov och förbättring</text>
     </g>
     <g>
       <rect x="172" y="46" width="68" height="46" rx="6" fill="#eaf4ff" stroke="#5b8fd6" stroke-width="1.6"/>
       <text x="206" y="64" text-anchor="middle" font-size="7.5" fill="#1f548c">produkt</text>
       <text x="206" y="78" text-anchor="middle" font-size="7" fill="#31618f">tillverkning</text>
     </g>
     <g>
       <rect x="250" y="46" width="70" height="46" rx="6" fill="#f6f0e6" stroke="#b58a4a" stroke-width="1.6"/>
       <text x="285" y="64" text-anchor="middle" font-size="7.5" fill="#7a5a24">samhälle</text>
       <text x="285" y="78" text-anchor="middle" font-size="7" fill="#7a5a24">nytta och risk</text>
     </g>
     <g stroke="#5a5a6a" stroke-width="1.6" fill="none">
       <line x1="84" y1="69" x2="92" y2="69"/><path d="M94 69 l-6 -3 l0 6 z" fill="#5a5a6a" stroke="none"/>
       <line x1="162" y1="69" x2="170" y2="69"/><path d="M172 69 l-6 -3 l0 6 z" fill="#5a5a6a" stroke="none"/>
       <line x1="240" y1="69" x2="248" y2="69"/><path d="M250 69 l-6 -3 l0 6 z" fill="#5a5a6a" stroke="none"/>
     </g>
     <path d="M285 92 C 285 130 206 130 206 108" fill="none" stroke="#b58a4a" stroke-width="1.4" stroke-dasharray="4 3"/>
     <text x="250" y="146" text-anchor="middle" font-size="7" fill="#7a5a24">krav och nya frågor</text>
     <path d="M206 108 l-5 8 l9 1 z" fill="#b58a4a"/>
     <text x="168" y="176" text-anchor="middle" font-size="7.5" fill="#4a4a58">teknikutveckling är en kedja med återkoppling</text>`
  ),
  caption:
    'En fysikalisk upptäckt blir teknik först genom prototyper, tillverkning och samhällelig användning. Krav och nya frågor från samhället driver utvecklingen vidare bakåt i kedjan.',
  readout:
    'Följ pilarna från upptäckt till samhälle och förklara varför en upptäckt kan ligga oanvänd i decennier innan den blir en produkt.',
  parts: [
    { label: 'Upptäckt', text: 'En ny princip eller ett nytt fenomen som beskrivs vetenskapligt.' },
    { label: 'Prototyp', text: 'En första fungerande konstruktion som prövas och förbättras.' },
    { label: 'Återkoppling', text: 'Krav från användning och riskbedömning som leder till nya forskningsfrågor.' },
  ],
};

// ---------------------------------------------------------------- matematik
// Fyra granskade matematikfigurer. Varje bild används bara i det kapitel där
// den förklarar något: tallinjen för addition i åk 1, cirkeln för bråk i åk 3,
// rabattstapeln för procent i åk 6 och faktorn för procentuell förändring i åk 8.

const tallinjeAddition = {
  title: 'Tallinje: 5 + 3 = 8',
  svg: svg(
    'Tallinje från 0 till 10 där ett hopp från 5 till 8 visar additionen 5 + 3 = 8',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf7f9" stroke="#efdde5"/>
     <text x="170" y="28" text-anchor="middle" font-size="10" fill="#7a2f48">5 + 3 = 8</text>
     <line x1="26" y1="150" x2="306" y2="150" stroke="#c07f97" stroke-width="2"/>
     ${Array.from({ length: 11 }, (_, n) => {
       const x = 30 + n * 26;
       return `<line x1="${x}" y1="145" x2="${x}" y2="155" stroke="#c07f97" stroke-width="1.4"/>
       <text x="${x}" y="168" text-anchor="middle" font-size="8" fill="#7a2f48">${n}</text>`;
     }).join('')}
     <path d="M160 146 C160 96, 238 96, 238 146" fill="none" stroke="#8f4c8f" stroke-width="2.4"/>
     <path d="M238 148 L232 138 L244 138 Z" fill="#8f4c8f"/>
     <text x="199" y="104" text-anchor="middle" font-size="9" fill="#8f4c8f">+3</text>
     <circle cx="160" cy="150" r="5" fill="#8f4c8f"/>
     <circle cx="238" cy="150" r="5" fill="#8f4c8f"/>
     <text x="160" y="186" text-anchor="middle" font-size="8" fill="#7a2f48">börja på 5</text>
     <text x="238" y="186" text-anchor="middle" font-size="8" fill="#7a2f48">stanna på 8</text>
     <text x="170" y="202" text-anchor="middle" font-size="8" fill="#6b5b63">Kontroll: 8 − 3 = 5</text>`),
  caption:
    'Tallinjen visar additionen 5 + 3 = 8 som ett hopp åt höger från 5 till 8. Hoppet är tre steg långt, och kontrollen 8 − 3 = 5 visar att addition och subtraktion hör ihop.',
  readout:
    'Sätt fingret på 5, flytta tre steg åt höger och läs av talet du landar på. Flytta sedan tre steg tillbaka och kontrollera att du är på 5 igen.',
  parts: [
    { label: '5', text: 'Talet du börjar på. Här startar hoppet.' },
    { label: '+3', text: 'Tre steg åt höger, eftersom du lägger till tre.' },
    { label: '8', text: 'Talet du landar på. Summan är 8.' },
  ],
};

const brakDelar = {
  title: 'Bråk: 3 av 4 lika stora delar',
  svg: svg(
    'En cirkel delad i fyra lika stora delar där tre delar är färgade och visar bråket tre fjärdedelar',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf7f9" stroke="#efdde5"/>
     <text x="170" y="24" text-anchor="middle" font-size="10" fill="#7a2f48">Helheten är delad i fyra lika stora delar</text>
     <path d="M170 92 L170 34 A58 58 0 0 1 228 92 Z" fill="#e7bfd0" stroke="#a8556f" stroke-width="1.8"/>
     <path d="M170 92 L228 92 A58 58 0 0 1 170 150 Z" fill="#e7bfd0" stroke="#a8556f" stroke-width="1.8"/>
     <path d="M170 92 L112 92 A58 58 0 0 1 170 34 Z" fill="#e7bfd0" stroke="#a8556f" stroke-width="1.8"/>
     <path d="M170 92 L170 150 A58 58 0 0 1 112 92 Z" fill="#ffffff" stroke="#a8556f" stroke-width="1.8"/>
     <circle cx="170" cy="92" r="58" fill="none" stroke="#7a2f48" stroke-width="2"/>
     <text x="199" y="74" text-anchor="middle" font-size="11" fill="#7a2f48">3/4</text>
     <text x="16" y="170" font-size="8.5" fill="#7a2f48">Täljaren 3 = antal färgade delar</text>
     <text x="16" y="185" font-size="8.5" fill="#7a2f48">Nämnaren 4 = antal lika stora delar</text>
     <text x="16" y="200" font-size="8.5" fill="#7a2f48">3/4 uttalas tre fjärdedelar. 1/4 är en fjärdedel.</text>`),
  caption:
    'Cirkeln är delad i fyra lika stora delar och tre av dem är färgade. Det skrivs 3/4. Nämnaren 4 anger hur många lika stora delar helheten har, och täljaren 3 anger hur många delar du har.',
  readout:
    'Räkna delarna i cirkeln och peka ut täljaren och nämnaren. Förklara varför delarna måste vara lika stora och vad 1/4 betyder i samma bild.',
  parts: [
    { label: 'täljaren 3', text: 'Antalet delar du har eller har färgat.' },
    { label: 'nämnaren 4', text: 'Antalet lika stora delar som helheten är delad i.' },
    { label: '3/4', text: 'Tre av fyra lika stora delar, alltså tre fjärdedelar.' },
  ],
};

const procentRabatt = {
  title: 'Procent: 20 % rabatt på 800 kr',
  svg: svg(
    'En stapel på 800 kronor delad i 80 procent som du betalar och 20 procent som är rabatt',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf7f9" stroke="#efdde5"/>
     <text x="170" y="28" text-anchor="middle" font-size="10" fill="#7a2f48">20 % rabatt på 800 kr</text>
     <text x="50" y="62" font-size="8.5" fill="#7a2f48">800 kr är hela priset, alltså 100 %</text>
     <rect x="50" y="74" width="192" height="34" fill="#e7bfd0" stroke="#a8556f" stroke-width="1.6"/>
     <rect x="242" y="74" width="48" height="34" fill="#f6e4ea" stroke="#a8556f" stroke-width="1.6"/>
     <text x="146" y="96" text-anchor="middle" font-size="9" fill="#7a2f48">640 kr</text>
     <text x="146" y="124" text-anchor="middle" font-size="8" fill="#7a2f48">80 % du betalar</text>
     <line x1="242" y1="112" x2="242" y2="140" stroke="#a8556f" stroke-width="1.2"/>
     <line x1="266" y1="112" x2="266" y2="140" stroke="#a8556f" stroke-width="1.2"/>
     <text x="266" y="152" text-anchor="middle" font-size="8" fill="#7a2f48">20 % rabatt</text>
     <text x="266" y="166" text-anchor="middle" font-size="8" fill="#7a2f48">160 kr</text>
     <text x="50" y="184" font-size="8.5" fill="#6b5b63">0,20 · 800 = 160 kr</text>
     <text x="200" y="184" font-size="8.5" fill="#6b5b63">800 − 160 = 640 kr</text>
     <text x="50" y="200" font-size="8.5" fill="#6b5b63">640 + 160 = 800 kr, så delarna täcker hela priset</text>`),
  caption:
    'Stapeln visar priset 800 kr som 100 %. Rabatten är 20 % av priset, alltså 160 kr, och kvar att betala är 80 %, alltså 640 kr. Delarna 640 kr och 160 kr summerar till 800 kr.',
  readout:
    'Läs av de två delarna och förklara varför 20 % är 160 kr när hela priset är 800 kr. Kontrollera att 640 kr + 160 kr ger tillbaka hela priset.',
  parts: [
    { label: '100 %', text: 'Hela priset före rabatten, 800 kr.' },
    { label: '20 %', text: 'Rabatten i kronor: 0,20 · 800 = 160 kr.' },
    { label: '80 %', text: 'Det du betalar efter rabatten: 800 − 160 = 640 kr.' },
  ],
};

const procentFaktorBar = {
  title: 'Förändringsfaktor: 500 kr blir 480 kr',
  svg: svg(
    'Två staplar som jämför 500 kronor med 480 kronor och visar förändringsfaktorn 0,96',
    `<rect x="4" y="4" width="332" height="202" rx="12" fill="#fbf7f9" stroke="#efdde5"/>
     <text x="170" y="26" text-anchor="middle" font-size="10" fill="#7a2f48">Nytt värde = gammalt värde · f</text>
     <text x="50" y="64" font-size="8.5" fill="#7a2f48">Gammalt värde 500 kr = 100 %</text>
     <rect x="50" y="72" width="240" height="28" fill="#f6e4ea" stroke="#a8556f" stroke-width="1.6"/>
     <text x="170" y="91" text-anchor="middle" font-size="9" fill="#7a2f48">500 kr</text>
     <text x="50" y="126" font-size="8.5" fill="#7a2f48">Nytt värde 480 kr = 96 %</text>
     <rect x="50" y="134" width="230" height="28" fill="#e7bfd0" stroke="#a8556f" stroke-width="1.6"/>
     <text x="165" y="153" text-anchor="middle" font-size="9" fill="#7a2f48">480 kr</text>
     <line x1="290" y1="72" x2="290" y2="162" stroke="#a8556f" stroke-width="1" stroke-dasharray="3 3"/>
     <text x="294" y="112" font-size="7.5" fill="#7a2f48">4 %</text>
     <text x="294" y="122" font-size="7.5" fill="#7a2f48">kortare</text>
     <text x="50" y="182" font-size="8.5" fill="#6b5b63">f = 480/500 = 0,96</text>
     <text x="210" y="182" font-size="8.5" fill="#6b5b63">(0,96 − 1) · 100 % = −4 %</text>
     <text x="50" y="199" font-size="8" fill="#6b5b63">Faktorn är mindre än 1, alltså en minskning. Det negativa talet visar riktningen.</text>`),
  caption:
    'Den övre stapeln är det gamla värdet 500 kr, som är 100 %. Den undre stapeln är det nya värdet 480 kr, som är 96 % av det gamla. Faktorn blir 480/500 = 0,96, och förändringen är (0,96 − 1) · 100 % = −4 %, alltså en minskning med 4 %.',
  readout:
    'Jämför staplarnas längd och förklara varför faktorn blir mindre än 1. Räkna fram 480/500 och tolka det negativa procenttalet som en minskning.',
  parts: [
    { label: 'gammalt värde', text: 'Utgångsvärdet 500 kr, som alltid är 100 %.' },
    { label: 'nytt värde', text: 'Värdet efter förändringen, 480 kr.' },
    { label: 'f = 0,96', text: 'Kvoten 480/500. Faktorn är mindre än 1, så värdet har minskat.' },
  ],
};

function svgBox(width, height, label, inner) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" ${FONT} xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">${inner}</svg>`;
}

const funktionellaGrupperPolaritet = {
  title: 'Funktionella grupper och polaritet',
  svg: svgBox(
    420,
    260,
    'Sex funktionella grupper med formel, polaritet och typisk reaktion',
    `<rect x="4" y="4" width="412" height="252" rx="12" fill="#fbf8ff" stroke="#e2d5f0"/>
     <text x="210" y="23" text-anchor="middle" font-size="10" fill="#4b3b6b">Var elektronerna sitter avgör var reaktionen sker</text>
     <rect x="14" y="34" width="190" height="56" rx="8" fill="#eaf7ea" stroke="#7fb069"/>
     <text x="24" y="49" font-size="9.5" fill="#23543c">–OH  hydroxylgrupp</text>
     <text x="24" y="63" font-size="8.5" fill="#2c5e45">etanol: CH₃–CH₂–OH</text>
     <text x="24" y="75" font-size="8" fill="#2c5e45">δ− på syret ger vätebindningar</text>
     <text x="24" y="86" font-size="8" fill="#2c5e45">reagerar: oxidation, substitution</text>
     <rect x="216" y="34" width="190" height="56" rx="8" fill="#eaf3fb" stroke="#5b8fd6"/>
     <text x="226" y="49" font-size="9.5" fill="#274f7c">–COOH  karboxylgrupp</text>
     <text x="226" y="63" font-size="8.5" fill="#2f5684">ättiksyra: CH₃–COOH</text>
     <text x="226" y="75" font-size="8" fill="#2f5684">sur: avger H⁺ till baser</text>
     <text x="226" y="86" font-size="8" fill="#2f5684">reagerar: kondensation, syra-bas</text>
     <rect x="14" y="98" width="190" height="56" rx="8" fill="#fff4e5" stroke="#c9a227"/>
     <text x="24" y="113" font-size="9.5" fill="#76590d">C=O  karbonylgrupp</text>
     <text x="24" y="127" font-size="8.5" fill="#7a5f16">aceton: (CH₃)₂C=O</text>
     <text x="24" y="139" font-size="8" fill="#7a5f16">δ+ på kolet blir attackpunkt</text>
     <text x="24" y="150" font-size="8" fill="#7a5f16">reagerar: nukleofil addition</text>
     <rect x="216" y="98" width="190" height="56" rx="8" fill="#fdeeee" stroke="#c96a6a"/>
     <text x="226" y="113" font-size="9.5" fill="#7d3030">C–X  halogenalkan</text>
     <text x="226" y="127" font-size="8.5" fill="#823838">brometan: CH₃–CH₂–Br</text>
     <text x="226" y="139" font-size="8" fill="#823838">δ+ kol, X⁻ är en bra lämnare</text>
     <text x="226" y="150" font-size="8" fill="#823838">reagerar: SN1, SN2 och E2</text>
     <rect x="14" y="162" width="190" height="56" rx="8" fill="#f3ecff" stroke="#8a63b8"/>
     <text x="24" y="177" font-size="9.5" fill="#533577">C=C  alken</text>
     <text x="24" y="191" font-size="8.5" fill="#593b7d">propen: CH₂=CH–CH₃</text>
     <text x="24" y="203" font-size="8" fill="#593b7d">elektronrik π-bindning</text>
     <text x="24" y="214" font-size="8" fill="#593b7d">reagerar: elektrofil addition</text>
     <rect x="216" y="162" width="190" height="56" rx="8" fill="#eaf6f6" stroke="#3f8f8e"/>
     <text x="226" y="177" font-size="9.5" fill="#225b5a">–NH₂  aminogrupp</text>
     <text x="226" y="191" font-size="8.5" fill="#286261">etylamin: CH₃–CH₂–NH₂</text>
     <text x="226" y="203" font-size="8" fill="#286261">basisk: tar upp en proton</text>
     <text x="226" y="214" font-size="8" fill="#286261">reagerar: syra-bas, amidbildning</text>
     <text x="210" y="238" text-anchor="middle" font-size="8.5" fill="#5c4a6e">Elektronfattigt kol attackeras av nukleofiler; C=C attackeras av elektrofiler.</text>`
  ),
  caption:
    'Funktionella grupper skapar partiella laddningar och elektronrikedom på bestämda ställen i molekylen. Gruppen som ger ett δ+ kol eller en C=C-bindning avgör var en nukleofil respektive elektrofil kan attackera.',
  readout:
    'Peka ut vilket kol som är elektrofilt i halogenalkanen och karbonylen, och förklara varför en alken i stället attackeras av en elektrofil.',
  parts: [
    { label: 'hydroxylgrupp', text: '–OH är polär och ger vätebindningar; syret bär en partiell negativ laddning.' },
    { label: 'karboxylgrupp', text: '–COOH kan avge H⁺ och ingår i esterbildning med alkoholer.' },
    { label: 'karbonylgrupp', text: 'C=O är starkt polar; kolet är δ+ och tar emot nukleofiler.' },
    { label: 'halogenalkan', text: 'C–X har ett δ+ kol som kan angripas när X⁻ lämnar.' },
  ],
};

const cisTransIsomeri = {
  title: 'Cis-trans-isomeri vid en dubbelbindning',
  svg: svgBox(
    420,
    230,
    'Två but-2-en-molekyler sida vid sida med metylgrupperna på samma respektive motsatt sida av dubbelbindningen',
    `<rect x="4" y="4" width="412" height="222" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <text x="210" y="22" text-anchor="middle" font-size="10" fill="#2f5a75">Samma grupper kan hamna på samma eller motsatt sida</text>
     <rect x="12" y="34" width="190" height="132" rx="8" fill="#ecf7ef" stroke="#7fb069"/>
     <text x="107" y="52" text-anchor="middle" font-size="10" fill="#23543c">cis-but-2-en</text>
     <line x1="91" y1="102" x2="123" y2="102" stroke="#23543c" stroke-width="2.5"/>
     <line x1="91" y1="109" x2="123" y2="109" stroke="#23543c" stroke-width="2.5"/>
     <line x1="95" y1="99" x2="79" y2="82" stroke="#23543c" stroke-width="2"/>
     <line x1="119" y1="99" x2="135" y2="82" stroke="#23543c" stroke-width="2"/>
     <line x1="95" y1="112" x2="79" y2="132" stroke="#23543c" stroke-width="2"/>
     <line x1="119" y1="112" x2="135" y2="132" stroke="#23543c" stroke-width="2"/>
     <text x="76" y="77" text-anchor="middle" font-size="10" fill="#23543c">CH₃</text>
     <text x="145" y="77" text-anchor="middle" font-size="10" fill="#23543c">CH₃</text>
     <text x="76" y="147" text-anchor="middle" font-size="10" fill="#23543c">H</text>
     <text x="145" y="147" text-anchor="middle" font-size="10" fill="#23543c">H</text>
     <text x="107" y="160" text-anchor="middle" font-size="8" fill="#2c6b4f">metylerna på samma sida</text>
     <rect x="218" y="34" width="190" height="132" rx="8" fill="#fdf4ec" stroke="#d99a5b"/>
     <text x="313" y="52" text-anchor="middle" font-size="10" fill="#7a4a18">trans-but-2-en</text>
     <line x1="297" y1="102" x2="329" y2="102" stroke="#7a4a18" stroke-width="2.5"/>
     <line x1="297" y1="109" x2="329" y2="109" stroke="#7a4a18" stroke-width="2.5"/>
     <line x1="301" y1="99" x2="285" y2="82" stroke="#7a4a18" stroke-width="2"/>
     <line x1="325" y1="112" x2="341" y2="132" stroke="#7a4a18" stroke-width="2"/>
     <line x1="325" y1="99" x2="341" y2="82" stroke="#7a4a18" stroke-width="2"/>
     <line x1="301" y1="112" x2="285" y2="132" stroke="#7a4a18" stroke-width="2"/>
     <text x="282" y="77" text-anchor="middle" font-size="10" fill="#7a4a18">CH₃</text>
     <text x="350" y="77" text-anchor="middle" font-size="10" fill="#7a4a18">H</text>
     <text x="282" y="147" text-anchor="middle" font-size="10" fill="#7a4a18">H</text>
     <text x="350" y="147" text-anchor="middle" font-size="10" fill="#7a4a18">CH₃</text>
     <text x="313" y="160" text-anchor="middle" font-size="8" fill="#8a5722">metylerna på motsatta sidor</text>
     <text x="210" y="188" text-anchor="middle" font-size="9" fill="#2f5a75">Dubbelbindningen är styv: rotation kring C=C är blockerad.</text>
     <text x="210" y="204" text-anchor="middle" font-size="8.5" fill="#4a4a5a">Varje kol i dubbelbindningen måste ha två olika grupper för cis-trans-isomeri.</text>
     <text x="210" y="218" text-anchor="middle" font-size="8" fill="#6b6b6b">trans-but-2-en är något stabilare eftersom metylgrupperna är längre ifrån varandra.</text>`
  ),
  caption:
    'I cis-but-2-en sitter båda metylgrupperna på samma sida av dubbelbindningen; i trans sitter de på motsatta sidor. Dubbelbindningen hindrar rotation, så isomererna kan inte omvandlas till varandra utan att bindningen bryts.',
  readout:
    'Jämför var metylgrupperna sitter i de två panelerna och förklara varför en alken måste ha två olika grupper på varje kol för att cis-trans-isomeri ska finnas.',
  parts: [
    { label: 'cis', text: 'Lika grupper ligger på samma sida av dubbelbindningen.' },
    { label: 'trans', text: 'Lika grupper ligger på motsatta sidor av dubbelbindningen.' },
    { label: 'blockerad rotation', text: 'Dubbelbindningens π-elektroner hindrar rotation, så isomererna är stabila var för sig.' },
    { label: 'två olika grupper', text: 'Varje kol i C=C måste ha två olika substituenter; annars finns ingen cis-trans-variant.' },
  ],
};

const kiralEnantiomer = {
  title: 'Kiralt kol och enantiomerer',
  svg: svgBox(
    420,
    250,
    'Kol med fyra olika grupper och dess spegelbild, som visar två enantiomerer',
    `<rect x="4" y="4" width="412" height="242" rx="12" fill="#fbf8ff" stroke="#e2d5f0"/>
     <text x="210" y="21" text-anchor="middle" font-size="10" fill="#4b3b6b">Fyra olika grupper ger ett kiralt kol</text>
     <rect x="12" y="32" width="186" height="164" rx="8" fill="#eaf7ea" stroke="#7fb069"/>
     <text x="105" y="48" text-anchor="middle" font-size="9" fill="#23543c">original</text>
     <line x1="210" y1="30" x2="210" y2="206" stroke="#8a7a99" stroke-width="1.5" stroke-dasharray="5 4"/>
     <text x="210" y="212" text-anchor="middle" font-size="8" fill="#6b5b7a">spegelplan</text>
     <rect x="222" y="32" width="186" height="164" rx="8" fill="#fdf4ec" stroke="#d99a5b"/>
     <text x="315" y="48" text-anchor="middle" font-size="9" fill="#7a4a18">spegelbild (enantiomer)</text>
     <line x1="105" y1="108" x2="105" y2="72" stroke="#23543c" stroke-width="2"/>
     <line x1="105" y1="108" x2="62" y2="108" stroke="#23543c" stroke-width="2"/>
     <line x1="105" y1="108" x2="148" y2="108" stroke="#23543c" stroke-width="2"/>
     <line x1="105" y1="108" x2="105" y2="144" stroke="#23543c" stroke-width="2" stroke-dasharray="3 3"/>
     <text x="105" y="112" text-anchor="middle" font-size="10" fill="#173d2b">C*</text>
     <text x="105" y="65" text-anchor="middle" font-size="10" fill="#23543c">OH</text>
     <text x="54" y="112" text-anchor="end" font-size="10" fill="#23543c">CH₃</text>
     <text x="156" y="112" text-anchor="start" font-size="10" fill="#23543c">Cl</text>
     <text x="105" y="162" text-anchor="middle" font-size="10" fill="#23543c">H</text>
     <text x="105" y="184" text-anchor="middle" font-size="8" fill="#2c6b4f">4 olika grupper → kiralt kol</text>
     <line x1="315" y1="108" x2="315" y2="72" stroke="#7a4a18" stroke-width="2"/>
     <line x1="315" y1="108" x2="358" y2="108" stroke="#7a4a18" stroke-width="2"/>
     <line x1="315" y1="108" x2="272" y2="108" stroke="#7a4a18" stroke-width="2"/>
     <line x1="315" y1="108" x2="315" y2="144" stroke="#7a4a18" stroke-width="2" stroke-dasharray="3 3"/>
     <text x="315" y="112" text-anchor="middle" font-size="10" fill="#5c3410">C*</text>
     <text x="315" y="65" text-anchor="middle" font-size="10" fill="#7a4a18">OH</text>
     <text x="264" y="112" text-anchor="end" font-size="10" fill="#7a4a18">Cl</text>
     <text x="366" y="112" text-anchor="start" font-size="10" fill="#7a4a18">CH₃</text>
     <text x="315" y="162" text-anchor="middle" font-size="10" fill="#7a4a18">H</text>
     <text x="315" y="184" text-anchor="middle" font-size="8" fill="#8a5722">spegelbilden kan inte läggas över originalet</text>
     <text x="210" y="228" text-anchor="middle" font-size="8.5" fill="#4b3b6b">Enantiomerer har samma fysikaliska egenskaper i icke-kiral miljö, men kan ha olika biologisk effekt.</text>
     <text x="210" y="242" text-anchor="middle" font-size="8" fill="#6b6b6b">Vid SN2 inverteras konfigurationen; vid SN1 via plan karbokatjon blir det en blandning.</text>`
  ),
  caption:
    'Ett kol med fyra olika grupper är kiralt. Spegelbilden är en enantiomer: den har samma atomuppsättning men kan inte läggas över originalet, ungefär som en höger- och en vänsterhand.',
  readout:
    'Peka ut de fyra olika grupperna kring det kirala kolet och förklara varför spegelbilden inte är identisk med originalet.',
  parts: [
    { label: 'kiralt kol', text: 'En kolatom bunden till fyra olika grupper.' },
    { label: 'enantiomer', text: 'Spegelbilden av en kiralmolekyl; de två formerna kan inte läggas över varandra.' },
    { label: 'fysikaliska egenskaper', text: 'Enantiomerer har samma kokpunkt och löslighet i en icke-kiral omgivning.' },
    { label: 'biologisk effekt', text: 'Enzymer och receptorer är kirala, så en enantiomer kan passa medan den andra inte gör det.' },
  ],
};

const sn1Sn2Mekanism = {
  title: 'SN1 och SN2 – mekanism och stereokemi',
  svg: svgBox(
    480,
    300,
    'Jämförelse av SN2 i ett steg med bakre attack och SN1 i två steg via en plan karbokatjon',
    `<defs>
       <marker id="snBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2f6fb0"/></marker>
       <marker id="snPink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#b04a6a"/></marker>
     </defs>
     <rect x="4" y="4" width="472" height="292" rx="12" fill="#f7fbfd" stroke="#cfe0ea"/>
     <text x="240" y="22" text-anchor="middle" font-size="10" fill="#2f5a75">Samma reaktionstyp, två olika vägar</text>
     <rect x="12" y="34" width="222" height="250" rx="8" fill="#eef7ef" stroke="#7fb069"/>
     <text x="123" y="54" text-anchor="middle" font-size="10" fill="#23543c">SN2: ett samordnat steg</text>
     <text x="48" y="122" text-anchor="middle" font-size="11" fill="#274f7c">Nu⁻</text>
     <text x="122" y="126" text-anchor="middle" font-size="11" fill="#23543c">C</text>
     <text x="122" y="82" text-anchor="middle" font-size="9" fill="#23543c">R¹</text>
     <text x="122" y="180" text-anchor="middle" font-size="9" fill="#23543c">R²</text>
     <text x="190" y="126" text-anchor="middle" font-size="11" fill="#a33f3c">X</text>
     <line x1="122" y1="116" x2="122" y2="90" stroke="#23543c" stroke-width="2"/>
     <line x1="122" y1="130" x2="122" y2="166" stroke="#23543c" stroke-width="2"/>
     <line x1="132" y1="122" x2="176" y2="122" stroke="#a33f3c" stroke-width="2"/>
     <path d="M60 114 Q82 94 104 110" fill="none" stroke="#2f6fb0" stroke-width="2" marker-end="url(#snBlue)"/>
     <path d="M154 116 Q170 94 184 106" fill="none" stroke="#b04a6a" stroke-width="2" marker-end="url(#snPink)"/>
     <text x="72" y="88" font-size="8" fill="#2f5a96">bakre attack</text>
     <text x="170" y="86" text-anchor="middle" font-size="8" fill="#8e3552">X⁻ lämnar</text>
     <text x="123" y="204" text-anchor="middle" font-size="8.5" fill="#23543c">Bindning bildas och bryts i samma steg.</text>
     <text x="123" y="224" text-anchor="middle" font-size="9.5" fill="#23543c">→ inversion vid kiralt kol</text>
     <text x="123" y="246" text-anchor="middle" font-size="9" fill="#274f7c">v = k[RX][Nu⁻]</text>
     <text x="123" y="266" text-anchor="middle" font-size="8" fill="#2c6b4f">primärt substrat + stark nukleofil</text>
     <rect x="246" y="34" width="222" height="250" rx="8" fill="#fdf4ec" stroke="#d99a5b"/>
     <text x="357" y="54" text-anchor="middle" font-size="10" fill="#7a4a18">SN1: två steg via karbokatjon</text>
     <text x="357" y="88" text-anchor="middle" font-size="11" fill="#7a4a18">R₃C–X  →  R₃C⁺ + X⁻</text>
     <text x="357" y="104" text-anchor="middle" font-size="8" fill="#8a5722">steg 1 (långsamt): X⁻ lämnar</text>
     <text x="326" y="154" text-anchor="middle" font-size="11" fill="#5c3410">C⁺</text>
     <line x1="326" y1="148" x2="292" y2="130" stroke="#7a4a18" stroke-width="2"/>
     <line x1="326" y1="148" x2="292" y2="172" stroke="#7a4a18" stroke-width="2"/>
     <line x1="326" y1="158" x2="326" y2="186" stroke="#7a4a18" stroke-width="2"/>
     <text x="282" y="128" text-anchor="end" font-size="9" fill="#7a4a18">R</text>
     <text x="282" y="176" text-anchor="end" font-size="9" fill="#7a4a18">R</text>
     <text x="326" y="200" text-anchor="middle" font-size="9" fill="#7a4a18">R</text>
     <text x="410" y="132" text-anchor="middle" font-size="10" fill="#274f7c">Nu⁻</text>
     <text x="410" y="178" text-anchor="middle" font-size="10" fill="#274f7c">Nu⁻</text>
     <path d="M394 140 Q374 146 348 151" fill="none" stroke="#2f6fb0" stroke-width="2" marker-end="url(#snBlue)"/>
     <path d="M394 170 Q374 164 348 159" fill="none" stroke="#2f6fb0" stroke-width="2" marker-end="url(#snBlue)"/>
     <text x="357" y="228" text-anchor="middle" font-size="8.5" fill="#7a4a18">steg 2 (snabbt): Nu⁻ attackerar från båda sidor</text>
     <text x="357" y="248" text-anchor="middle" font-size="9.5" fill="#7a4a18">→ plan karbokatjon ger racemisering</text>
     <text x="357" y="266" text-anchor="middle" font-size="8" fill="#8a5722">tertiärt substrat + svag nukleofil</text>
     <text x="240" y="298" text-anchor="middle" font-size="8" fill="#6b6b6b">R = kolvätegrupp; böjda pilar visar hur elektronpar flyttas.</text>`
  ),
  caption:
    'SN2 sker i ett steg när nukleofilen attackerar från baksidan och den lämnande gruppen lämnar samtidigt. SN1 går i två steg via en plan karbokatjon, som kan attackeras från båda sidor.',
  readout:
    'Följ de böjda pilarna i båda panelerna. Förklara varför SN2 ger inversion vid ett kiralt kol medan SN1 ger en blandning av enantiomerer.',
  parts: [
    { label: 'SN2', text: 'Ett steg där nukleofilen attackerar från baksidan och X⁻ lämnar samtidigt.' },
    { label: 'SN1', text: 'Två steg där X⁻ lämnar först och bildar en karbokatjon, som sedan attackeras.' },
    { label: 'inversion', text: 'SN2 vänder konfigurationen vid ett kiralt kol.' },
    { label: 'racemisering', text: 'Den plana karbokatjonen i SN1 kan attackeras från två sidor och ger en blandning.' },
  ],
};

const markovnikovAddition = {
  title: 'Markovnikov-addition till propen',
  svg: svgBox(
    460,
    280,
    'Propen reagerar med HBr via en sekundär eller primär karbokatjon och ger 2-brompropan respektive 1-brompropan',
    `<defs>
       <marker id="mkArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#7a4a18"/></marker>
     </defs>
     <rect x="4" y="4" width="452" height="272" rx="12" fill="#fdf9f4" stroke="#ecdcc8"/>
     <text x="230" y="21" text-anchor="middle" font-size="10" fill="#5c4a36">Propen + HBr: karbokatjonens stabilitet avgör produkten</text>
     <text x="230" y="44" text-anchor="middle" font-size="10.5" fill="#5c4a36">propen: CH₂=CH–CH₃  +  H–Br</text>
     <text x="230" y="58" text-anchor="middle" font-size="8" fill="#7a6a58">C1 (terminalt, 2 H) = C2 (1 H) – C3</text>
     <rect x="14" y="72" width="210" height="138" rx="8" fill="#eef7ef" stroke="#7fb069"/>
     <text x="119" y="90" text-anchor="middle" font-size="9.5" fill="#23543c">Huvudväg: sekundär karbokatjon</text>
     <text x="119" y="108" text-anchor="middle" font-size="8.5" fill="#2c6b4f">H⁺ binds till C1 (kolet med flest H)</text>
     <text x="119" y="132" text-anchor="middle" font-size="11" fill="#173d2b">CH₃–C⁺H–CH₃</text>
     <text x="119" y="150" text-anchor="middle" font-size="8.5" fill="#2c6b4f">stabil: två alkylgrupper stabiliserar laddningen</text>
     <path d="M119 160 V176" fill="none" stroke="#7a4a18" stroke-width="2" marker-end="url(#mkArrow)"/>
     <text x="119" y="190" text-anchor="middle" font-size="8.5" fill="#2c6b4f">Br⁻ attackerar C2</text>
     <text x="119" y="204" text-anchor="middle" font-size="10" fill="#173d2b">→ 2-brompropan (huvudprodukt)</text>
     <rect x="236" y="72" width="210" height="138" rx="8" fill="#f6f3ef" stroke="#b9ada0"/>
     <text x="341" y="90" text-anchor="middle" font-size="9.5" fill="#5c4a36">Mindre väg: primär karbokatjon</text>
     <text x="341" y="108" text-anchor="middle" font-size="8.5" fill="#6b5b4a">H⁺ binds till C2 i stället</text>
     <text x="341" y="132" text-anchor="middle" font-size="11" fill="#4a3a2a">⁺CH₂–CH₂–CH₃</text>
     <text x="341" y="150" text-anchor="middle" font-size="8.5" fill="#6b5b4a">mindre stabil: bara en alkylgrupp</text>
     <path d="M341 160 V176" fill="none" stroke="#8a7a68" stroke-width="2" marker-end="url(#mkArrow)"/>
     <text x="341" y="190" text-anchor="middle" font-size="8.5" fill="#6b5b4a">Br⁻ attackerar C1</text>
     <text x="341" y="204" text-anchor="middle" font-size="10" fill="#4a3a2a">→ 1-brompropan (minor)</text>
     <text x="230" y="236" text-anchor="middle" font-size="9" fill="#5c4a36">Markovnikovs regel: H binds till kolet med flest H så att stabilast karbokatjon bildas.</text>
     <text x="230" y="254" text-anchor="middle" font-size="8.5" fill="#7a4a18">Undantag: med HBr och peroxid sker radikaladdition som ger anti-Markovnikov-produkten.</text>
     <text x="230" y="270" text-anchor="middle" font-size="8" fill="#7a6a58">Majoritetsprodukten bestäms av den lägre aktiveringsenergin via den stabilare karbokatjonen.</text>`
  ),
  caption:
    'Vid addition av HBr till propen binds väte till det terminala kolet så att en sekundär karbokatjon bildas. Bromid attackerar därför det mellersta kolet och huvudprodukten blir 2-brompropan.',
  readout:
    'Följ båda vägarna från propen och jämför karbokatjonernas stabilitet. Förklara varför huvudprodukten blir 2-brompropan och inte 1-brompropan.',
  parts: [
    { label: 'sekundär karbokatjon', text: 'Positivt kol bundet till två kol; stabiliseras av två alkylgrupper.' },
    { label: 'primär karbokatjon', text: 'Positivt kol bundet till ett kol; mindre stabil och bildas i mindre utsträckning.' },
    { label: 'Markovnikovs regel', text: 'Vätet hamnar på kolet med flest väteatomer så att den stabilaste karbokatjonen bildas.' },
    { label: 'anti-Markovnikov', text: 'Med HBr och peroxid styr radikalstabilitet i stället och produkten blir 1-brompropan.' },
  ],
};

const esterKondensation = {
  title: 'Esterkondensation och hydrolys',
  svg: svgBox(
    460,
    260,
    'Karboxylsyra och alkohol bildar ester och vatten, och hydrolys är samma reaktion i motsatt riktning',
    `<defs>
       <marker id="estGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2c6b4f"/></marker>
       <marker id="estBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2f6fb0"/></marker>
     </defs>
     <rect x="4" y="4" width="452" height="252" rx="12" fill="#f7fbfb" stroke="#d3e6e6"/>
     <text x="230" y="22" text-anchor="middle" font-size="10" fill="#225b5a">En liten molekyl vatten knyter ihop eller bryter isär</text>
     <text x="230" y="58" text-anchor="middle" font-size="12" fill="#225b5a">CH₃–COOH  +  HO–C₂H₅</text>
     <text x="118" y="74" text-anchor="middle" font-size="8.5" fill="#2c6b4f">karboxylsyra (ättiksyra)</text>
     <text x="300" y="74" text-anchor="middle" font-size="8.5" fill="#2c6b4f">alkohol (etanol)</text>
     <path d="M190 92 H270" fill="none" stroke="#2c6b4f" stroke-width="2" stroke-dasharray="0" marker-end="url(#estGreen)"/>
     <path d="M270 102 H190" fill="none" stroke="#2f6fb0" stroke-width="2" marker-end="url(#estBlue)"/>
     <text x="230" y="86" text-anchor="middle" font-size="8.5" fill="#2c6b4f">kondensation: H₂SO₄, H₂O avges</text>
     <text x="230" y="116" text-anchor="middle" font-size="8.5" fill="#2f5a96">hydrolys: H₂O förbrukas</text>
     <text x="230" y="136" text-anchor="middle" font-size="12" fill="#225b5a">CH₃–COO–C₂H₅  +  H₂O</text>
     <text x="170" y="152" text-anchor="middle" font-size="8.5" fill="#7a4a18">ester (etylacetat)</text>
     <text x="342" y="152" text-anchor="middle" font-size="8.5" fill="#7a4a18">vatten</text>
     <rect x="18" y="166" width="424" height="76" rx="8" fill="#ffffff" stroke="#cfe0e0"/>
     <text x="30" y="184" font-size="8.8" fill="#225b5a">Vatten bildas av –OH från karboxylsyran och –H från alkoholens OH-grupp.</text>
     <text x="30" y="202" font-size="8.8" fill="#225b5a">Avlägsna vatten eller använd överskott av en reaktant → jämvikten går mot ester.</text>
     <text x="30" y="220" font-size="8.8" fill="#225b5a">Tillsätt vatten, särskilt med bas → hydrolysen går mot syra och alkohol.</text>
     <text x="230" y="252" text-anchor="middle" font-size="8" fill="#6b6b6b">Hydrolys med NaOH ger natriumacetat + etanol och driver reaktionen nästan fullständigt.</text>`
  ),
  caption:
    'I kondensationen lämnar hydroxylgruppen från syran och väteatomen från alkoholen som vatten, medan syrans kol binds till alkoholens syre. Hydrolys är samma förlopp baklänges med vatten som reaktant.',
  readout:
    'Peka ut vilka atomer som bildar vattenmolekylen och förklara hur borttagning av vatten respektive tillsats av vatten förskjuter jämvikten.',
  parts: [
    { label: 'kondensation', text: 'Två molekyler kopplas samman och en liten molekyl, oftast vatten, avges.' },
    { label: 'hydrolys', text: 'Vatten bryter esterbindningen och ger tillbaka karboxylsyra och alkohol.' },
    { label: 'jämvikt', text: 'Borttagning av vatten eller överskott av reaktant ökar esterutbytet.' },
    { label: 'basisk hydrolys', text: 'Bas deprotonerar karboxylsyran så att hydrolysen drivs nästan fullständigt.' },
  ],
};

export const FIGURES = {
  'tallinje-addition': tallinjeAddition,
  'brak-delar': brakDelar,
  'procent-rabatt': procentRabatt,
  'procent-faktor-bar': procentFaktorBar,
  'smaltkurva': smaltkurva,
  'serie-parallell': serieParallell,
  'linsavbildning': linsavbildning,
  'arkimedes': arkimedes,
  'gravitationskraft': gravitationskraft,
  'titrering': titrering,
  'gaslagen': gaslagen,
  'dos-respons': dosRespons,
  'materialflode': materialflode,
  'kollisionsteori': kollisionsteori,
  'jamvikt': jamvikt,
  'cell-djur': cellDjur,
  dna,
  'atom-skal': atomSkal,
  partikelmodell,
  kraftdiagram,
  krets,
  'ph-skala': phSkala,
  energikedja,
  naringsvav,
  fotosyntes,
  magnetfalt,
  brytning,
  reaktion,
  losning,
  filtrering,
  vattenkretslopp,
  atervinning,
  faropiktogram,
  'massa-tyngd': massaTyngd,
  skugga,
  ljudvag,
  varmeledning,
  manfas,
  'vaxter-delar': vaxterDelar,
  anpassning,
  organsystem,
  matsmaltning,
  blodomlopp,
  foster,
  'kolets-kretslopp': koletsKretslopp,
  'periodiska-systemet': periodiskaSystemet,
  molekylmodeller: molekyler,
  luft,
  energiformer,
  energikallor,
  'krets-ohm': kretsOhm,
  solsystemet,
  andning,
  skelett,
  neuron,
  hormoner,
  immunforsvar,
  vaccin,
  fossil,
  tallrik,
  livscykel,
  kompost,
  bindningar,
  jonkristall,
  rost,
  forbranning,
  naringsamnen,
  analysmetoder,
  'rorelse-diagram': rorelseDiagram,
  'arbete-effekt': arbeteEffekt,
  fargspektrum,
  'tryck-djup': tryckDjup,
  'vagor-signaler': vagorSignaler,
  'stjarnans-liv': stjarnansLiv,
  'matning-osakerhet': matningOsakerhet,
  'population-tillvaxt': populationTillvaxt,
  'biologisk-mangfald': biologiskMangfald,
  korsningsschema,
  'naturligt-urval': naturligtUrval,
  slakttrad,
  'kvagve-fosfor': kvavetsKretslopp,
  'membran-transport': membranTransport,
  'fotosyntes-cellandning': fotosyntesCellandning,
  menscykel,
  proteinsyntes,
  genteknik,
  vaxthuseffekt,
  'njure-balans': njureBalans,
  celldelning,
  restaurering,
  ekosystemtjanster,
  jordbruk,
  molbegreppet,
  stokiometri,
  'galvanisk-cell': galvaniskCell,
  energidiagram,
  'funktionella-grupper': funktionellaGrupper,
  polymerer,
  halveringstid,
  'graf-samband': grafSamband,
  kastrorelse,
  energikvalitet,
  vaxelstrom,
  'teknikresa': teknikresa,
  'funktionella-grupper-polaritet': funktionellaGrupperPolaritet,
  'cis-trans-isomeri': cisTransIsomeri,
  'kiral-enantiomer': kiralEnantiomer,
  'sn1-sn2-mekanism': sn1Sn2Mekanism,
  'markovnikov-addition': markovnikovAddition,
  'ester-kondensation': esterKondensation,
};

export function getFigure(id) {
  const key = String(id ?? '').trim();
  if (!key) return null;
  const figure = FIGURES[key];
  return figure ? { ...figure, id: key } : null;
}

export function figureIds() {
  return Object.keys(FIGURES);
}
