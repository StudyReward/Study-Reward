# H3.6.75 – Kapacitetsverifiering på 4 vCPU

**Status: BLOCKED.** Ingen 4 vCPU-maskin finns tillgänglig i den här miljön
(`nproc = 2`). Proceduren nedan är förberedd och reproducerbar; den har **inte**
körts på 4 vCPU och får därför inte rapporteras som PASS.

## 1. Oföränderliga skyddsvärden

Dessa får **inte** ändras för att få ett test att gå igenom:

| Parameter | Värde | Källa |
|---|---|---|
| scrypt-parametrar | N=2^17, r=8, p=1 | `server/auth.mjs` |
| Timing floor | 450 ms | `VERIFY_FLOOR_MS` |
| Scrypt-kö | 2 aktiva / 16 väntande / 5 s väntetid | `server/scrypt-queue.mjs` |
| Auth admission | 18 globalt / 12 låg / 4 per källa / 4 per konto | `server/auth-admission.mjs` |
| Auth body-budget | 64 / 48 / 4 | `server/auth-body-budget.mjs` |
| Health-gate | **max < 2000 ms** | `tests/security/sustained-load.test.mjs:247` |
| P95-gate | p95 < 5000 ms, max < 20000 ms | samma fil, rad 243 |

## 2. Förbered maskinen

```bash
nproc                      # måste vara >= 4
free -g                    # minst 4 GB, gärna 8 GB
ulimit -n                  # måste vara >= 8192
ulimit -n 8192             # höj i shellet om lägre
sysctl -w fs.file-max=200000

node -v                    # 24.x
npm ci                     # från lockfil, inga uppgraderingar
```

Maskinen ska vara **isolerad** (ingen annan last) och databasen en temporär
katalog som testet själv skapar. Produktionsdata får aldrig användas.

## 3. Kör lasten

Samlad generator (skriver `nproc` i varje rad, vägrar utan isolerad `--data-dir`):

```bash
node scripts/capacity-4vcpu.mjs --data-dir /tmp/capacity-4vcpu --seconds 300 --mode login
node scripts/capacity-4vcpu.mjs --data-dir /tmp/capacity-4vcpu-mixed --seconds 300 --mode mixed
```

Den kör sustained-fas, burst, fairness, AI-probe, CPU/RSS-mätning och
kontrollerad SIGTERM i en körning. Resultatet finns även i
`docs/capacity-report.md`.

Samma mätning med det befintliga gatetestet:

```bash
# Terminal 1 – login 300 s
node tests/security/sustained-load.test.mjs login   2>&1 | tee /tmp/load-login-4vcpu.log

# Terminal 2 – mixed login/signup/reset 300 s (efter att login-fasen är klar)
node tests/security/sustained-load.test.mjs mixed   2>&1 | tee /tmp/load-mixed-4vcpu.log
```

Snabba rökprov (60 s) först, för att utesluta konfigurationsfel:

```bash
LOAD_SECONDS=60 node tests/security/sustained-load.test.mjs login
LOAD_SECONDS=60 node tests/security/sustained-load.test.mjs mixed
```

Testet skriver ut en JSON-rad per fas, t.ex.:

```
LOAD login {"durationMs":300741,"requests":1175,"statuses":{"200":939,"401":236},
 "p50":495,"p95":929,"p99":2423,"max":3450,"baselineRssKb":122328,
 "peakRssKb":394344,"healthMaxMs":2329,"healthP95Ms":22,"recovery":200}
```

## 4. Mätvärden som ska dokumenteras

| Mätvärde | Källa | Krav |
|---|---|---|
| P50/P95/P99/max | JSON-raden | P95 < 5000, max < 20000 |
| health P95/max | JSON-raden | **max < 2000** |
| RSS före/topp | JSON-raden | < 900 MB, ingen monotone tillväxt |
| HTTP-statusfördelning | JSON-raden | bara 200/201/400/401/409/429/503, inga 500 |
| 503 vs 5xx | JSON-raden | 503 är admission/queue, aldrig 500 |
| CPU | `pidstat -p <pid> 5` eller `top -b -n1 -p <pid>` | kärnor ska inte mättas 100 % av event-loopen |
| Event-loop-lag | health-proben (klientmätt P95/P99) + `pidstat` | se gate ovan |
| Shutdown | `avstängningen ger exit 0` | exit 0 |
| Räknare | `Scrypt-kö … aktiva=0`, `Admission … aktiva=0`, `Auth-body-budget … aktiva=0` | alla 0 |
| Databas | `PRAGMA integrity_check` / `foreign_key_check` | ok / tom |
| Recovery | `recovery: 200` | 200 |

Event-loop-lag mäts i dag indirekt: health-proben går via samma event loop som
allt annat, så `healthMaxMs` är ett konservativt mått på låg latens. Vill man
separera dem kan servern startas med `NODE_OPTIONS=--cpu-prof` och profilen
läsas efteråt; det ändrar inte testets gates.

## 5. Referens: 2 vCPU (H3.6.93, samma kod)

| Fas | Requests | Status | P50/P95/P99/max | RSS | health P95/max | Resultat |
|---|---|---|---|---|---|---|
| login 300 s | 1160 | 200:933, 401:227 | 490 / 997 / 2729 / 4742 | 122→395 MB | 67 / **2839** | **FAIL** (health) |

29 PASS, 1 FAIL. Endast health-gaten faller; inga 500-svar, inga nätverksfel,
recovery 200, `integrity_check` ok, exit 0, alla räknare 0. Se
`docs/capacity-report.md` för hela raden och 4 vCPU-kommandot.

## 5b. Referens: 2 vCPU (H3.6.73, samma kod)

| Fas | Requests | Status | P50/P95/P99/max | RSS | health P95/max | Resultat |
|---|---|---|---|---|---|---|
| login 300 s | 1175 | 200:939, 401:236 | 495 / 929 / 2423 / 3450 | 122→394 MB | 22 / **2329** | **FAIL** (health) |
| mixed 300 s | 1140 | 200:800, 201:218, 401:122 | 484 / 870 / 4111 / 5877 | 121→396 MB | 643 / **4712** | **FAIL** (health) |
| login 30–60 s | 121–240 | – | 538–600 / 929–940 / 962–982 / 976–1328 | – | 13–36 / 63–370 | PASS |
| mixed 60 s | 240 | – | 538 / 940 / 962 / 976 | – | 36 / 63 | PASS |

Allt utom health-gaten var grönt i båda 300 s-faserna: inga 500-svar, inga
nätverksfel, recovery 200, `integrity_check` ok, shutdown exit 0, alla räknare 0.

## 6. Rotorsaksbevis för 2 vCPU (varför det inte är en kodbugg)

| Mätning | Resultat | Slutsats |
|---|---|---|
| `nproc` | 2 | Två kärnor delas av server (2 scrypt-trådar) **och** lastgeneratorn |
| `cgroup cpu.stat` | `nr_throttled=0`, `throttled_usec=0` | Ingen kvot-throttling |
| fsync under last | p50 19 ms, p95 30 ms, max 39 ms | Disk-I/O är inte orsaken |
| fsync utan last | p50 16 ms, p95 21 ms, max 144 ms | Ingen I/O-storm |
| `/proc/pressure/io` | some avg10 ≈ 10 % | Grannar på värden delar disk |
| 5xx under last | 0 | Inga felvägar triggas |
| Timing floor 450 ms × 2 slots | ≈ 4,4 verifieringar/s kapacitet mot 3,8–3,9 rps erbjuden last | Kön körs medvetet nära taket |

Slutsats: gaten faller när **CPU blir flaskhalsen**, inte när koden gör fel.
På 4 dedikerade kärnor finns utrymme för event-loopen vid sidan av två
scrypt-trådar; det är hypotesen som ska prövas med proceduren ovan. Faller
gaten även på 4 vCPU ska `pidstat`/`--cpu-prof` användas för att hitta den
faktiska blockeraren innan någon kod ändras – tröskeln får inte sänkas.

## 7. Om gaten faller på 4 vCPU

Utred i den här ordningen, utan att röra skyddsvärdena:

1. `pidstat -u -p <pid> 1` – är CPU 100 % av alla kärnor, eller väntar
   processen på I/O?
2. `NODE_OPTIONS=--cpu-prof npm start` + analys av profilen: ligger tiden i
   `scrypt`, i SQLite (`DatabaseSync`) eller i GC?
3. SQLite: `PRAGMA synchronous` (FULL i WAL ger en fsync per commit),
   `wal_autocheckpoint`. En fsync på huvudtråden blockerar event-loopen.
4. Antal scrypt-trådar vs kärnor: `UV_THREADPOOL_SIZE` ska inte behöva röras
   (kön är 2), men verifiera att inget annat använder trådpoolen.
5. Först därefter: överväg en **säker** ändring (t.ex. batchning av
   rate-limit-skrivningar) – aldrig lägre scrypt-kostnad, kortare floor eller
   höjd tröskel.

## 8. BLOCKED

| Punkt | Orsak |
|---|---|
| Själva 4 vCPU-körningen | Ingen 4 vCPU-maskin/inget stagingkonto |
| Jämförelse 2 vs 4 vCPU | Kräver körning nr 1 |
| Slutlig kapacitetsdom | Kan inte ges förrän 4 vCPU-resultatet finns |

Åtgärd: hyr en 4 vCPU/8 GB Debian-maskin (eller motsvarande container med
dedikerade kärnor), kör avsnitt 3, och klistra in JSON-raderna i den här filen.
