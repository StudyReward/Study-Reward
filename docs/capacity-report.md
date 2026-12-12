# H3.6.93 – Kapacitetsrapport (2 vCPU mätt, 4 vCPU BLOCKED)

**Status: BLOCKED för 4 vCPU.** Den här maskinen har `nproc = 2`. Inga siffror
nedan är ett 4 vCPU-resultat. Trösklarna är oförändrade sedan H3.6.75.

## 1. Maskinen som mätningen gjordes på

| Parameter | Värde |
|---|---|
| `nproc` | 2 |
| Node | v24.22.1 |
| Databas | SQLite (en instans), temporär `DATA_DIR` |
| Last | 4 arbetsflöden, cirka 4 förfrågningar/s i 300 s |

## 2. Mätt resultat – `sustained-load login` (300 s)

Kommando:

```bash
node tests/security/sustained-load.test.mjs login
```

Maskinläsbar rad (oförändrad från testet):

```
LOAD login {"durationMs":300514,"requests":1160,"statuses":{"200":933,"401":227},
 "p50":490,"p95":997,"p99":2729,"max":4742,"baselineRssKb":121740,
 "peakRssKb":394812,"healthMaxMs":2839,"healthP95Ms":67,"recovery":200}
```

| Gate | Tröskel | Mätt | Resultat |
|---|---|---|---|
| P95 | < 5000 ms | 997 ms | PASS |
| max | < 20000 ms | 4742 ms | PASS |
| Health max | **< 2000 ms** | **2839 ms** | **FAIL** |
| Health P95 | (inget eget gate; rapporteras) | 67 ms | – |
| Topp-RSS | < 900 MB | 394,8 MB (från 121,7 MB) | PASS |
| Nätverksfel / 5xx (ej 503) | 0 / 0 | 0 / 0 | PASS |
| Endast förväntade statuskoder | 200/201/400/401/409/429/503 | 200, 401 | PASS |
| Återhämtning | 200 | 200 | PASS |
| Avstängning | exit 0 + räknare 0 | exit 0, alla räknare 0 | PASS |
| `integrity_check` / `foreign_key_check` | ok / tom | ok / tom | PASS |

Suite-resultat: **29 PASS, 1 FAIL**. Det enda felet är health-gaten
(`max=2839 ms` mot `< 2000 ms`). Inget test ändrades, ingen tröskel sänktes och
inget försök gjordes om för att dölja felet.

Detta är samma felbild som H3.6.73 (`healthMaxMs` 2329 ms i login-fasen): gaten
faller när CPU blir flaskhalsen på 2 kärnor, inte när koden svarar fel. Inga
500-svar, inga nätverksfel och full återhämtning stöder den slutsatsen.

## 3. Rökprov av den nya lastgeneratorn (10 s, inte ett gate-resultat)

```bash
node scripts/capacity-4vcpu.mjs --data-dir /tmp/cap-smoke --seconds 10 --mode login
```

```
CAPACITY {"cores":2,"nproc":2,"fourVcpu":false,"mode":"login","seconds":10,"requests":38,
 "statuses":{"200":30,"401":8},"p50":807,"p95":2128,"p99":2157,"max":2157,
 "healthP95Ms":283,"healthMaxMs":779,"baselineRssKb":122480,"peakRssKb":386852,
 "cpuPercentOfOneCore":172,"cpuPercentOfMachine":86,"recovery":200,
 "burst":{"statuses":{"200":4,"503":14},"ok":true,
          "fairness":{"statuses":{"401":14,"503":16},"ok":true}},
 "ai":{"configured":false,"rateLimit":"NOT_VERIFIED"},
 "shutdown":{"exitCode":0,"logScryptDrained":true},"allPass":true}
```

Rökprovet visar att generatorn fungerar: den vägrar utan `--data-dir`, skriver
`nproc`/`cores` i varje rad, mäter burst (4 insläpp / 14 avvisningar), fairness,
CPU, RSS, AI-läge och kontrollerad avstängning. 10 sekunder är **inte** en
kapacitetsdom – bara ett funktionsprov.

## 4. Kommando för en riktig 4 vCPU-maskin

```bash
# 1) Kontrollera maskinen
nproc                      # måste vara >= 4, annars BLOCKED
free -g                    # minst 4 GB, gärna 8 GB
ulimit -n 8192
npm ci

# 2) Det befintliga, oförändrade gatetestet (300 s per fas)
node tests/security/sustained-load.test.mjs login 2>&1 | tee /tmp/load-login-4vcpu.log
node tests/security/sustained-load.test.mjs mixed 2>&1 | tee /tmp/load-mixed-4vcpu.log

# 3) Den samlade generatorn med CPU/RSS/AI/burst/shutdown i en JSON-rad
node scripts/capacity-4vcpu.mjs --data-dir /tmp/capacity-4vcpu --seconds 300 --mode login 2>&1 | tee /tmp/capacity-login-4vcpu.log
node scripts/capacity-4vcpu.mjs --data-dir /tmp/capacity-4vcpu-mixed --seconds 300 --mode mixed 2>&1 | tee /tmp/capacity-mixed-4vcpu.log
```

En 4 vCPU-körning är godkänd först när `"fourVcpu":true` finns i JSON-raden,
`healthMaxMs < 2000`, `p95 < 5000`, `max < 20000` och `allPass: true`.

## 5. BLOCKED

| Punkt | Orsak |
|---|---|
| 4 vCPU sustained (300 s) och burst | Ingen 4 vCPU-maskin i den här miljön (`nproc = 2`) |
| Jämförelse 2 vs 4 vCPU | Kräver 4 vCPU-körningen |
| Slutlig kapacitetsdom för Hetzner CX33 (4 vCPU) | Kräver 4 vCPU-körningen |
| AI-kvot under last | Ingen AI-leverantörsnyckel; `rateLimit: NOT_VERIFIED` |

Åtgärd: kör avsnitt 4 på en 4 vCPU/8 GB Debian 12-maskin och lägg JSON-raderna
i den här filen. Sänk aldrig trösklarna för att få ett PASS.

## 6. H3.6.94 – ny mätning med serverintern diagnostik (2 vCPU)

Samma maskin (`nproc = 2`), samma oförändrade gates. Servern startades med en
diagnostmodul (utanför repot) som mätte:

- event-loop-fördröjning i **serverprocessen** (`monitorEventLoopDelay`),
- GC-pauser (`PerformanceObserver` typ `gc`),
- varje synkront SQLite-anrop (`DatabaseSync`/`StatementSync`) ≥ 150 ms,
- varje synkront fs-/kryptoanrop (`readFileSync`, `fsyncSync`, `statSync`,
  `scryptSync` m.fl.) ≥ 150 ms,
- CPU-tid per 2-sekundersfönster från `/proc/self/stat`,
- en worker-tråds hjärtslag, så att "main thread blockerad" kan skiljas från
  "hela processen fick ingen CPU".

Testerna ändrades inte och ingen tröskel sänktes.

| Körning | Requests | Status | P50/P95/P99/max | RSS | health P95/max | Serverns loop max | Resultat |
|---|---|---|---|---|---|---|---|
| login 120 s | 480 | 200:390, 401:90 | 527 / 924 / 1027 / 1380 | 130→396 MB | 8 / **26** | 101 ms | 30 PASS, 0 FAIL |
| login 300 s | 1200 | 200:929, 401:271 | 573 / 905 / 971 / 1174 | 122→392 MB | 5 / **43** | **54,7 ms** | 30 PASS, 0 FAIL |
| mixed 300 s (1) | 1176 | 200:809, 201:238, 401:129 | 512 / 912 / 957 / 7437 | 123→397 MB | 31 / **6693** | **6811,5 ms** | 1 FAIL (health) |
| mixed 300 s (2) | 1171 | 200:790, 201:263, 401:118 | 504 / 873 / 969 / 7682 | 123→397 MB | 34 / **6883** | **7163,9 ms** | 1 FAIL (health) |
| mixed 300 s (3) | 1200 | 200:858, 201:209, 401:133 | 591 / 917 / 953 / 1011 | 125→401 MB | 26 / **92** | 158 ms | 31 PASS, 0 FAIL |
| mixed 300 s (4) | 1199 | 200:803, 201:252, 401:144 | 572 / 914 / 1011 / 1577 | 128→404 MB | 20 / **252** | 406 ms | 31 PASS, 0 FAIL |

### Vad mätningen visar

1. **Health-endpointen är inte långsam i sig.** `handlers.health` returnerar
   `{ ok, time }` och gör ingen DB-fråga (`server/index.mjs:1513`). Mätt
   `healthMaxMs` följer serverns egen event-loop-fördröjning: när gaten faller
   är det en **enda** lång blockering på cirka 6,8–7,2 s, inte en seg request.
2. **SQLite är inte orsaken.** Inget synkront SQLite-anrop under lasten nådde
   150 ms. De enda långsamma anropen var schema-DDL vid start på en tom
   databas (`CREATE TABLE` 190–340 ms, en `COMMIT` 1,4 s), alltså före lasten.
3. **GC är inte orsaken.** Största GC-paus i serverprocessen var 18,5 ms.
4. **Synkron fs/krypto är inte orsaken.** Inga `readFileSync`, `fsyncSync`,
   `statSync` eller `scryptSync` ≥ 150 ms loggades under lasten.
5. **Felet är intermittent.** Det reproducerades i 2 av 4 mixed-körningar och i
   0 av 2 login-körningar. När det inträffar: inga 5xx, inga nätverksfel,
   `recovery: 200`, `integrity_check` ok, alla räknare 0, ingen minnestillväxt.
6. **Kvarstående förklaring är inte bevisad.** Den långa blockeringen kunde inte
   tillskrivas en kodväg i servern. Kvar är en miljöberoende schemaläggnings-
   eller nativen blockering på den delade 2 vCPU-värden. Worker-vakten larmade
   aldrig i de två körningar som gick igenom, så ingen körning fångade en
   blockering med full diagnostik. Det måste mätas på 4 dedikerade vCPU:er, och
   vakten ska då vara påslagen.

### Inga ändringar gjordes

Ingen tröskel, scrypt-kostnad, rate limit eller kögräns ändrades. Ingen
optimering lades in: mätningen visar ingen serverintern flaskhals att optimera,
och en ändring utan bevisad orsak skulle bara dölja felet. 4 vCPU-körningen i
avsnitt 4 är fortfarande **BLOCKED**.

## 7. H3.6.95 – orsaken till stall är bevisad (2 vCPU)

Samma maskin (`nproc = 2`), samma oförändrade gates. Servern startades med
`NODE_OPTIONS=--import=tests/support/stall-diagnostics.mjs` och
`STALL_LOG=<fil>`. Diagnostiken beskrivs i `docs/security-review-h3695.md` §6.
Ingen serverkod, tröskel eller last ändrades.

| Körning | Requests | Status | P50/P95/P99/max | RSS | health P95/max | Resultat |
|---|---|---|---|---|---|---|
| login 300 s (1) | 1135 | 200:893, 401:242 | 868 / 1300 / 1581 / 4221 | 134→409 MB | 23 / **2545** | 1 FAIL – **exkluderad**, kördes samtidigt med `npm run check` och `npm audit` |
| login 300 s (2) | 1198 | 200:973, 401:225 | 513 / 920 / 959 / 2151 | 135→404 MB | 6 / **1138** | 30 PASS, 0 FAIL |
| mixed 300 s (1) | 1165 | 200:816, 201:255, 401:94 | 477 / 799 / 954 / 6619 | 134→409 MB | 76 / **6164** | 1 FAIL (health) |
| mixed 300 s (2) | 1138 | 200:792, 201:221, 401:125 | 476 / 858 / 3427 / 6927 | 134→409 MB | 658 / **6130** | 1 FAIL (health) |
| mixed 300 s (3) | 1182 | 200:832, 201:245, 401:105 | 483 / 888 / 963 / 5292 | 135→419 MB | 26 / **4499** | 1 FAIL (health) |

Alla fem körningarna hade `recovery: 200`, noll 5xx (utom 503 från
admission), noll nätverksfel och `integrity_check = ok` efteråt.

### Beviskedjan (mixed 3)

| Tid | Mätning |
|---|---|
| 14:21:56,76 | main thread anropar `COMMIT` via `sqlite.exec` |
| 14:21:56,76 – 14:22:01,42 | 146 av 146 sampel: processtillstånd **`D`** (oavbrytbar väntan), `wchan = jbd2_log_wait_commit` |
| samma fönster | CPU-tid **0** ms, `write_bytes` +16 KiB, inga trådar tillkommer |
| 14:22:01,42 | `sqlite.exec` återvänder: **4662 ms** |
| 14:22:01,47 | event-loop-timern vaknar: **4672 ms** fördröjning |

`jbd2_log_wait_commit` är ext4-filsystemets journaltråd. Main thread väntade
alltså på att filsystemets journal skulle committa. Samma mönster finns i
mixed 1: 124 av 128 sampel i pausfönstret var `D`, CPU-tid 0, och inget annat
än `sqlite.exec` passerade 50 ms (14 anrop under körningen, max 4662 ms). Inga
`fs.*`-anrop nådde 50 ms, och största GC-paus var **30,7 ms** (76 GC totalt).

### Slutsats

1. **Stallen är en synkron `COMMIT` som väntar på att ext4-journalen ska bli
   klar.** Det är inte GC, inte scrypt, inte rate limit, inte en långsam
   request-hanterare och inte CPU-brist: processen hade 0 CPU och inga
   väntande trådar i kön under pausen.
2. **4 vCPU löser inte detta.** Pausen är I/O-väntan, inte CPU. Fler vCPU ger
   ingen kortare `jbd2`-commit. Kapacitetsgränsen för 4 vCPU är fortfarande
   **BLOCKED**, men av det här skälet, inte av CPU-kapacitet.
3. **Det är värden som stannar, inte appen.** Samma virtuella disk
   (`/dev/vdc`, ext4) användes av hela arbetsmiljön. En commit som normalt tar
   under en millisekund på en lokal SSD tog 3–5 sekunder här. Mätningen visar
   var appen väntar, inte att appens logik är långsam.
4. **Appen är exponerad.** `node:sqlite` `DatabaseSync` är synkron, så varje
   commit på request-vägen (session, registrering, reset, checkout) blockerar
   hela event-loopen medan disken väntar. `PRAGMA synchronous` är inte satt,
   alltså gäller SQLite-standardvärdet `FULL` i WAL-läge: en fsync per commit.
5. **Login-only utlöste det inte** i den rena körningen (health max 1138 ms),
   medan mixed (registrering + reset ger större och tätare transaktioner) gjorde
   det i 3 av 3 körningar.

### Vad som INTE gjordes

Ingen ändring av `synchronous`, `journal_mode`, `wal_autocheckpoint`, scrypt,
rate limit eller någon tröskel. Att sätta `PRAGMA synchronous=NORMAL` skulle
med stor sannolikhet ta bort de flesta väntetiderna, men det ändrar
hållbarhetskontraktet: en strömförlust kan då tappa de senaste transaktionerna
(databasen förblir konsekvent). Det är ett dataskyddsbeslut som kräver
godkännande, inte en tyst optimering. Rekommendationen är att först köra på
riktig NVMe-disk på servern och mäta om; kvarstår problemet där är nästa steg
`NORMAL` (med skriven riskanalys) eller att flytta skrivningar utanför
request-vägen.

### Kvarstående osäkerhet

Diagnostiken skriver cirka 10 rader per sekund (≈200 B) till `/tmp` från en
Worker-tråd. Det är små, icke-synkande skrivningar, men de ligger på samma disk
som databasen. Att mixed-körningarna nu gav stall i 3 av 3 (mot 2 av 4 i
H3.6.94) kan därför delvis bero på ökad diskaktivitet i arbetsmiljön. Det
ändrar inte beviset för *var* main thread blockerar – `sqlite.exec` i `D` med
`jbd2_log_wait_commit` – men frekvensen ska mätas om på en lugn maskin.
