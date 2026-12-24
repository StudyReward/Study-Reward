# Gy25-standard för genomgångar (v2)

Det här är StudyRewards standardmall för lektioner (genomgångar) i gymnasiet.
Mallen gäller alla nya och omarbetade kapitel. Ett kapitel som följer mallen
markerar `standard: 'gy25-v2'` och renderas av den sexdelade vyn i
`public/views/gym.js`.

Samma standard tillämpas automatiskt på **alla 775 gymnasiekapitel** och på
**alla 561 grundskoleområden** (Lgr22) genom `content/teaching/standard.mjs`
och nivåprofilerna i `content/teaching/depth.mjs`. Grundlektioner markerar
`standard: 'lgr22-v2'` och renderas av `public/views/study.js`. Gamla fält
(`sections`, `workedExample`, `misconceptions`, `steps` osv.) finns kvar
oförändrade så att quiz, övningar och validatorer fortsätter fungera.
Handskrivna kapitel som redan följer mallen (referenskapitlet) behålls orörda.

## Nivåtrappa – mer detalj och högre nivå för varje steg

Nivån styr hur många och hur krävande lager som läggs till i varje fördjupad
del, i arbetsgången och i exemplen. Samma sexdelade struktur gäller hela vägen.

| Nivå | Steg | Fördjupningslager i varje del | Mål och krav i övrigt |
| --- | --- | --- | --- |
| Grundläggande | Lgr22 åk 1–3; Gy25 nivå 1 och språkens nybörjarnivåer (nyb1, grund1) | 1 stödlager: konkret exempel och förklara med egna ord | Kontrollsteg i exemplet; enklare checklista |
| Fördjupad | Lgr22 åk 4–6; Gy25 nivå 2 och språkens fortsättningsnivåer (forts1, forts2) | 1 orsak–verkan-lager: varför, jämför, motivera | Extra steg i arbetsgången som kontrollerar förutsättningarna; fördjupad kontroll i exemplet |
| Avancerad | Lgr22 åk 7–9; Gy25 nivå 3–5 och språkens fördjupningsnivåer (fordj1–fordj3) | 2 lager: orsak–verkan + analys, gränser och värdering | Extra steg i arbetsgången som prövar motexempel och osäkerhet; utvärderingssteg i exemplet; skärpta kontrollfrågor |

Nivåerna bestäms av `depthForGrade(grade)` för Lgr22 och
`depthForGymLevel(levelId, subjectId)` för Gy25. Varje lektion får också
`depth: { track, rank, tier, tierLabel, note }` som visas som nivåmärkning i
vyn. Nya kapitel och områden behöver alltså inte skriva nivålagren för hand –
byggarna lägger till dem utifrån årskurs eller gymnasienivå. Den som skriver
ett kapitel för hand kan ändå fördjupa texten ytterligare; de automatiska
lagren läggs bara till i kapitel som inte redan är markerade som färdiga.

## Referensexempel

Första kapitlet som följer mallen är:

- **Kemi 2, Gy25:** `Organisk kemi och reaktionsmekanismer`
- Innehåll: `content/gymnasium/organisk-kemi.mjs`
- Fördjupad förklaring: `content/gymnasium/organisk-kemi-parts.mjs`
- Genomräknade exempel: `content/gymnasium/organisk-kemi-exempel.mjs`
- Kapitelnyckel i appen: `kemi:2 / organisk-kemi-och-mekanismer`

Använd kapitlet som facit när du skriver nästa genomgång.

## Zorunlu yapı – sex delar i denna ordning

### 1. Kärnidé och mål

**Fält:** `coreIdea: string[]` (3–4 meningar).

- Första meningen: kapitlets bärande princip, inte en ämnesbeskrivning.
- Följande meningar: vad eleven ska kunna förklara, avgöra eller räkna efter
  kapitlet.
- Skriv konkreta verb: *skilja på, avgöra, beräkna, motivera, rita*.
- Undvik "du ska lära dig om..." och rena innehållsförteckningar.

### 2. Nyckelbegrepp med betydelse

**Fält:** `keyConcepts: { term, meaning, impact }[]`.

- `meaning`: vad begreppet betyder, på ett sätt som går att använda.
- `impact`: vad begreppet gör i en uppgift eller reaktion – hur det påverkar
  valet av mekanism, produkt, riktning eller beräkning.
- Ett begrepp utan `impact` räcker inte. "Nukleofil är en elektronrik partikel"
  är en ordlista; "en stark nukleofil gynnar SN2" är en förklaring.
- `concepts` behålls som lista med samma termer för quiz och begreppskarta.

### 3. Fördjupad förklaring (orsak → verkan)

**Fält:** `parts: { heading, paragraphs, figures?, bullets?, table? }[]`.

Varje del ska innehålla:

- **Mekanismen bakom regeln:** varför något händer, inte bara vad som händer.
- **Jämförande tabell** (`table: { title, head, rows, note }`) när två eller
  flera alternativ konkurrerar (SN1/SN2, substitution/elimination,
  kondensation/hydrolys, funktionella grupper, isomerityper).
- **När vilket dominerar:** uttryckliga villkor för substrat, reagens,
  lösningsmedel, temperatur, koncentration och jämvikt.
- **Undantag och gränser** där de hör hemma (t.ex. anti-Markovnikov med HBr och
  peroxid, Hofmann-produkt med hinderad bas).
- En avslutande kontrollfråga eller tumregel per del är bra men inte obligatorisk.

### 4. Arbetsgång / checklista

**Fält:** `process: { title, steps: { label, text }[], checklist: string[], note }`.

- `steps`: 6–8 steg som eleven följer i ordning när den löser en provuppgift.
  Varje steg förklarar *vad* eleven gör och *varför*.
- `checklist`: konkreta ja/nej-frågor att kontrollera innan svaret lämnas in.
- `note`: den vanligaste fällan, till exempel att reagensets namn inte räcker
  för att avgöra om SN2 eller E2 dominerar.

### 5. Genomräknat exempel

**Fält:** `example` (första exemplet) och `examples: []` (fler exempel).
Varje exempel har `{ title, prompt, steps: { label, text }[], answer, interpretation }`.

- Minst ett fullständigt exempel per kapitel. Referenskapitlet har fyra.
- Varje steg motiverar varför man gör just det: struktur, laddning, stabilitet,
  sterik, lösningsmedel eller jämvikt.
- Visa beräkningar med enheter och kontrollera rimlighet.
- `answer` är kort och entydigt. `interpretation` säger vad exemplet lär ut och
  vilket vanligt misstag det förebygger.
- `example` (singular) behålls för quizbyggaren. Övriga exempel ligger i
  `examples`.

### 6. Vanliga missuppfattningar (Fel vs. Rätt)

**Fält:** `misconceptions: { myth, correction }[]`.

- Minst 6–10 stycken per genomgång.
- `myth` formuleras som elevens faktiska påstående, inte som en fråga.
- `correction` förklarar varför påståendet är fel och ger rätt princip.
- Prioritera förväxlingar som ger fel svar på prov: SN1/SN2, reagensnamn,
  stereokemi, jämvikt och katalysatorns roll.

## Görsel- och diagramregel

1. En figur får bara läggas in om den förklarar något i just den delen. Ingen
   stokfoto eller allmän dekoration.
2. Figuren placeras **vid stycket den förklarar** med
   `figures: [{ id: 'figur-id', afterParagraph: 2 }]` i aktuell del. `afterParagraph`
   är nollbaserat och anger efter vilket stycke figuren visas. Utan
   `afterParagraph` visas figuren efter delens sista stycke.
3. Varje figur ska finnas i `content/theory/figures.mjs` med:
   - `title`, `caption` (kort bildtext som säger vad eleven ska lägga märke till),
   - `readout` (vad eleven ska kunna läsa ut ur bilden),
   - `parts` (minst två namngivna delar),
   - `svg` med `viewBox`, `role="img"`, `aria-label` och minst fyra läsbara
     etiketter.
4. Egenproducerade SVG:er är förstahandsval och har inga licenskrav. Om extern
   bild används får den bara komma från en källa med fri licens (t.ex. CC BY,
   CC BY-SA eller public domain). Ange källa, upphovsperson och licens i
   bildtexten. Kontrollera att licensen tillåter kommersiell användning.
5. Bildtexten ligger alltid under figuren i gränssnittet. Den ska säga *vad
   eleven ska se efter*, inte upprepa alla etiketter.

## Kapitelskiss (kopiera och fyll i)

```js
export const mittKapitel = {
  standard: 'gy25-v2',
  title: 'Kapitelns titel',
  summary: 'En–två meningar för kapitellistan.',
  concepts: ['begrepp 1', 'begrepp 2'],
  intro: ['Kort inledning för quiz och sökning.'],
  coreIdea: [
    'Bärande princip.',
    'Vad eleven kan efter kapitlet.',
    'Vilken typ av uppgifter eleven kan lösa.',
    'Vilken metod eller kontroll eleven ska behärska.',
  ],
  keyConcepts: [
    { term: 'begrepp 1', meaning: 'Vad det betyder.', impact: 'Så påverkar det svaret i en uppgift.' },
  ],
  parts: [
    {
      heading: '1. Delens rubrik',
      paragraphs: ['Orsak → verkan.', 'När vilket fall dominerar.'],
      figures: [{ id: 'min-figur', afterParagraph: 0 }],
      table: {
        title: 'Jämförelse',
        head: ['Egenskap', 'Alternativ A', 'Alternativ B'],
        rows: [['Egenskap', 'A', 'B']],
        note: 'Slutsatsen av jämförelsen.',
      },
    },
  ],
  model: {
    title: 'Modell: ...',
    formula: '...',
    symbols: [{ symbol: 'X', meaning: '...' }],
    note: 'Modellens gräns.',
  },
  process: {
    title: '...',
    steps: [{ label: '1. Steg', text: 'Vad och varför.' }],
    checklist: ['Kontrollfråga?'],
    note: 'Vanligaste fällan.',
  },
  example: {
    title: 'Genomräknat exempel 1',
    prompt: 'Uppgiften.',
    steps: [{ label: '1. Steg', text: 'Motivation och beräkning.' }],
    answer: 'Kort svar.',
    interpretation: 'Vad exemplet lär ut.',
  },
  examples: [],
  misconceptions: [
    { myth: 'Vanligt felpåstående.', correction: 'Rätt princip och varför.' },
  ],
  exam: ['Provpunkt 1', 'Provpunkt 2'],
  inquiry: 'Undersökande uppgift.',
  assessment: 'Vad eleven ska kunna för att visa förståelse.',
};
```

## Kvalitetsgrind innan en genomgång publiceras

- [ ] Alla sex delar finns och har innehåll som motsvarar deras syfte.
- [ ] Varje begrepp har både `meaning` och `impact`.
- [ ] Varje fördjupad del förklarar orsak → verkan och minst två delar har en
      jämförande tabell.
- [ ] Det finns en tydlig arbetsgång med checklista.
- [ ] Minst ett fullständigt genomräknat exempel med motiverade steg.
- [ ] Minst sex Fel vs. Rätt-missuppfattningar.
- [ ] Varje figur är relevant, placerad vid rätt stycke och har bildtext.
- [ ] Kapitlet fungerar med `node scripts/validate-visuals.mjs` och
      quizbyggaren ger 30 giltiga frågor.
