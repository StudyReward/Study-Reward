# Flera instanser, admission och SQLite (H3.6.78)

Policyn i korthet: **kör en instans** och skala vertikalt. Horisontell skalning
av appen kräver att databasen flyttas bort från SQLite; det är en
arkitekturändring, inte en konfigurationsfråga.

## 1. Vad som delas och vad som är processlokalt

| Skydd | Lagring | Delas mellan processer? | Fil |
|---|---|---|---|
| Auth-intag (admission) | Processminne | **Nej** — 18/12/4/4 per process | `server/auth-admission.mjs` |
| Auth-body-budget | Processminne | **Nej** — 64/48/4 per process | `server/auth-body-budget.mjs` |
| Scrypt-kö | Processminne | **Nej** — 2 aktiva + 16 väntande per process | `server/scrypt-queue.mjs` |
| Rate limits (login, register, reset, checkout, …) | SQLite `rate_limits` | **Ja, om samma databasfil** — atomisk upsert | `server/rate-limit.mjs` |
| Sessioner, konton, kvoter | SQLite | Ja (samma fil) | `server/auth.mjs`, `server/db.mjs` |
| AI-kvot | SQLite, atomisk reservation | Ja (samma fil) | `server/plans.mjs` (`reserveAiUsage`) |
| Outbox | SQLite, lån/lease | Ja (samma fil) | `server/outbox.mjs` |

Det betyder att en angripare som sprider sina förfrågningar över N instanser får
**N gånger** admission-, body- och kökapacitet, men **samma** konto- och
IP-räknare så länge instanserna delar databasen.

## 2. Kapacitet per instans

| Resurs | Värde | Konsekvens |
|---|---|---|
| Scrypt | N=2^17, ~350 ms, 128 MiB per aktiv beräkning | 2 aktiva = ~256 MiB + Node-heap |
| Auth-genomflöde | 2 aktiva / 450 ms floor ≈ **4,4 verifieringar/s** | Mer last → kö → 503 efter 5 s |
| Admission | 18 samtidiga, 12 låg, 4/källa, 4/konto | Skyddar kön, inte CPU:n |
| Body-budget | 64 samtidiga, 48 låg, 4/källa | Skyddar sockets och fd |
| Uppmätt på 2 vCPU | 1175 login på 300 s (3,9/s), P50 495 ms | Kön låg på ~90 % — kapacitetstaket |

## 3. Vad som händer med flera instanser

| Antal instanser | Admission | Body-budget | Scrypt aktiva | Minne (scrypt) | Effekt |
|---|---|---|---|---|---|
| 1 | 18 | 64 | 2 | ~256 MiB | Baslinje. Rekommenderad. |
| 2 (samma värd) | 36 | 128 | 4 | ~512 MiB | Dubbla tak; CPU blir flaskhals; SQLite-skrivningar serialiseras. |
| 2 (olika värdar, delad volym) | 36 | 128 | 4 | ~512 MiB | **Otillåtet** — se avsnitt 4. |
| 2 (olika värdar, egna DB) | 36 | 128 | 4 | ~512 MiB | Rate limits delas inte → 2× gränser per konto/IP. Kräver Redis eller Postgres. |

Per-källa-gränsen blir alltså i praktiken `4 × antal instanser` för en angripare
som turas om mellan instanserna, och per-konto-gränsen i admission likaså.
Rate-limit-räknarna i SQLite är den enda gräns som håller över instanser som
delar databas.

## 4. SQLite och delade volymer

- **En process, en lokal disk:** stödd driftform. WAL, `busy_timeout = 5000`,
  `wal_autocheckpoint = 256`, `journal_size_limit = 16 MiB`
  (`server/db.mjs:257–290`).
- **Flera processer på samma värd, samma fil:** fungerar tekniskt (SQLite låser
  filen), men alla skrivningar serialiseras och varje process har egen
  admission/kö. Rekommenderas inte.
- **Flera värdar, samma fil (NFS/SMB/blockvolym):** **stöds inte.** WAL kräver
  delat minne (`-shm` mmap) och POSIX-lås som nätverksfilsystem inte
  implementerar tillförlitligt. Risken är korruption, inte bara långsamma
  skrivningar. `secure_delete` och `foreign_keys` hjälper inte mot det.
- **Flera värdar, var sin kopia:** datan divergerar; sessioner, kvoter och
  outbox blir inkonsistenta. Inte en driftform.

Slutsats: horisontell skalning fordrar PostgreSQL (eller motsvarande) som
delad databas. Det är utanför den här omgången och ska inte göras "i förbigående".

## 5. Rekommendation

1. **Starta med en instans** och 4 vCPU / 4 GB RAM (se
   `docs/capacity-4vcpu.md` när den finns). Vertikal skalning räcker för
   StudyRewards lastprofil (några inloggningar per användare och dag).
2. **Sticky sessions behövs inte** för autentisering (sessionen ligger i
   databasen och kan valideras av vilken instans som helst), men utan delade
   räknare blir rate limits per instans.
3. **Edge-reglerna** (`docs/edge-rate-limiting.md`) är det enda skyddet som
   gäller hela tjänsten oberoende av instansantal och ska därför alltid finnas.
4. **Redis införs bara** om det finns ett verkligt behov av flera instanser.
   Då krävs:
   - atomiska operationer (`INCR` + `EXPIRE` eller Lua) per nyckel,
   - nyckelformat `sr:{env}:admission:{source}` / `...:account:{hmac}` med TTL
     15 s för pågående arbeten och 5–15 min för rate limits,
   - hashade källor/konton (aldrig e-postadress eller IP i klartext i nycklar
     som kan läsas av andra),
   - beslut om fail-open eller fail-closed vid Redis-avbrott (för admission:
     fail-closed med 503; för rate limits: fail-closed),
   - asynkron klient (ingen blockering av event-loopen), < 1 ms P99 och en
     circuit breaker,
   - HA/replikering — annars blir Redis en ny single point of failure.
   Ingen sådan beroende finns i projektet i dag och ingen har lagts till.

## 6. Beslutstabell

| Fråga | Svar |
|---|---|
| Är en instans tillräcklig för förväntad last? | Ja, med 4 vCPU (att verifiera i H3.6.75). |
| Får appen skalas horisontellt mot samma SQLite-fil? | **Nej.** |
| Delas rate limits mellan instanser? | Ja, om samma databasfil — men den driftformen är inte säker över värdar. |
| Delas admission/body/kö? | **Nej.** |
| Behövs Redis nu? | **Nej.** |
| Vad krävs för horisontell skalning? | PostgreSQL + delad admission/rate-limit-store + sticky eller stateless auth. |

## NOT VERIFIED

- Ingen flerinstansmiljö har körts; siffrorna är härledda ur koden och
  eninstansmätningarna.
- Ingen Redis- eller PostgreSQL-integration finns eller har testats.
- Ingen delad volym över värdar har testats (och avråds).
