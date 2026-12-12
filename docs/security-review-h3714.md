# Oberoende säkerhetsgranskning (H3.7.14)

Granskningen gäller de ocommittade ändringarna från H3.7.13 och H3.7.14 mot
HEAD `8d60c02`. Granskaren läste kod och dokumentation och ändrade ingenting.
Ingen lastkörning, Docker eller full testsvit kördes under granskningen.

## Sammanfattning

| Allvarlighet | Antal | Status efter åtgärd |
| --- | --- | --- |
| CRITICAL | 0 | – |
| HIGH | 1 | **Åtgärdad och prövad** (H-1) |
| MEDIUM | 4 | M-1 och M-2 åtgärdade; M-3 och M-4 kvarstår enligt nedan |
| LOW | 7 | Rapporterade, inte åtgärdade i den här omgången |

## HIGH

### H-1 – Avstängningen avbröt bara väntan som redan hade startat

`cancelAll()` i `server/login-delay.mjs` avbröt den aktuella kön men lämnade
ingen stängd port. Om SIGTERM kom medan en accepterad förfrågan fortfarande
verifierade lösenordet, startade förfrågan sin väntan **efter** `cancelAll()`.
Ingen timer avbröts då. `server.close()` väntade till `SHUTDOWN_TIMEOUT_MS`
(10 s), `closeAllConnections()` slet alla kvarvarande anslutningar och
avstängningen gav exit 1 i stället för exit 0.

Åtgärd:

- Porten har nu ett bestående `closed`-läge. `cancelAll()` sätter det.
- En väntan som startar efteråt returnerar `cancelled: true` direkt och skapar
  ingen timer.
- Enhetstest: `cancelAll()` följt av `wait(60 s)` avbryts direkt och räknas i
  `cancelledWaits` (`tests/security/login-lockout.test.mjs`).
- Integrationstest: SIGTERM skickas 60 ms in i den femte verifieringen.
  Förfrågan svarar 401, avstängningen klarar sig under 3 s och ger exit 0
  (`tests/security/shutdown.test.mjs`).

Prövat efter åtgärden: `login-lockout.test.mjs` **62 PASS, 0 FAIL** och
`shutdown.test.mjs` **51 PASS, 0 FAIL** (2 vCPU, isolerad `DATA_DIR`).

## MEDIUM

### M-1 – `readRawBody` löste inte ut när kroppen var komplett vid `close`

**Åtgärdad i H3.7.15.** Läsaren ligger nu i `server/raw-body.mjs`. En gemensam
`complete()` sätter `settled`, rensar timern och resolvar bufferten; den anropas
från både `end` och `close` när kroppen är komplett. Ett enda slut, städade
lyssnare och ett sent socketfel som inte kan bli ohanterat. Klientåterställning
blir `400 REQUEST_ABORTED`, aldrig ett serverfel; okända streamfel skickas
vidare. `server/index.mjs` behåller sin `HttpError` via en fabrik.

Prövat: `tests/security/webhook-body-close.test.mjs` **28 PASS, 0 FAIL**.
Testet täcker normal kropp, tom kropp, tidig close, close efter komplett kropp,
dubblerade event, `ECONNRESET`, okänt streamfel, 413, 408 över både enhet och
HTTP, halv kropp utan DB-rad, RST, stor kropp, signatur, och SIGTERM under en
webhook.

### M-2 – Runbooken lovade återhämtning som inte finns vid 50

**Åtgärdad i dokumentationen.** Den mjuka IP-räknaren nollställs av en lyckad
inloggning bara innan taket är nått. Vid 50 får alla på samma IP 429 i upp till
15 minuter, även med rätt lösenord, eftersom kontrollen ligger före
verifieringen. `docs/OPERATIONS-RUNBOOK.md` och `docs/edge-rate-limiting.md`
säger nu det.

### M-3 – Fördröjningen bromsar svaret, inte verifieringen

Kvarstår som medveten avvägning sedan H3.7.12. Taket på 32 väntande svar gör att
en angripare som ignorerar svaren får ett snabbt svar när kön är full.
Verifieringstakten begränsas av IP-räknarna och scrypt-kön (2 aktiva + 16
väntande), inte av fördröjningen. Att återinföra en kontospärr skulle återge
angriparen möjligheten att låsa ute en riktig användare. Nästa steg om mer
behövs är CAPTCHA eller avisering till kontots ägare, inte en spärr.

### M-4 – Tre separata räknarskrivningar per misslyckad inloggning

Kvarstår. `login:fail`, `login:ip` och `login:ip-hard` skrivs i tre autocommits.
Det är en commit mer än före H3.7.13. Kostnaden mäts i 300 s-lastkörningen; om
p95 eller health försämras mot `8d60c02` bör de slås ihop till en transaktion.
Ingen optimering gjordes utan mätning.

## LOW

1. `login:email:<hash>` byggdes och nollställdes men lästes inte längre. **Åtgärdad i H3.7.16:** nyckeln är borttagen ur `server/index.mjs`; `login:fail:`, `login:ip:` och `login:ip-hard:` är kvar som aktiva räknare.
2. Varje avbruten väntan loggas; loggvolymen styrs av angriparen men är bunden
   av IP-gränserna.
3. Testlucka för H-1 är nu stängd; övriga avstängningsvägar har egna tester.
4. `login:fail`-rader sparas i 24 h. Tabellen kan växa under en dag vid en
   attack med många unika adresser, men takten begränsas av scrypt och IP.
5. `.h3714/` är ett lokalt testartefakt och får inte committas.
6. En testkommentar anger cirka 4,8 s men en väntan kan ta 24 s. Testet är
   korrekt, bara långsammare än kommentaren säger.
7. `expireDoomedWaiters()` kan avvisa en främre väntande post strax innan en
   plats blir ledig. Konservativt, inte en säkerhetsbugg.

## Verifierat oförändrat

- `ctx.releaseAdmission()` släpper intagsplatsen före väntan, och fyra väntande
  fel kan inte ge rätt lösenord 503.
- `REQUEST_ABORTED` loggas inte som 500 i webhooken.
- `scryptQueue.run()` har `low` som standard.
- Prioritetskön med `maxConsecutiveHigh = 1` svälter inte ut låg prioritet.

## Inte verifierat här

- Docker/daemon/compose saknas: container-SIGTERM, 30 s frist, healthcheck,
  OOM, ENOSPC och WAL-beteende efter en riktig krasch.
- Ingen domän, TLS eller Caddy: `__Host-`-cookie, HSTS, proxyhopp och
  åtkomstloggens maskning.
- Inga Resend-, Stripe- eller Svix-nycklar: verifieringsmejl, studs, betalning
  och webhookleverans.
- Ingen 4 vCPU-maskin och ingen riktig NVMe-disk.
- Den riktiga 30-minutersfördröjningen och ett riktigt webbläsarflöde.
