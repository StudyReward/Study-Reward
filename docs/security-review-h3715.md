# Oberoende säkerhetsgranskning (H3.7.15)

Granskningen gäller alla ocommittade ändringar från H3.7.14 och H3.7.15 mot
HEAD `8d60c02`, med särskilt fokus på M-1-fixen i `server/raw-body.mjs`.
Granskaren läste kod och dokumentation, körde fokuserade tester och ändrade
ingenting.

## Resultat

| Allvarlighet | Antal | Status |
| --- | --- | --- |
| CRITICAL | 0 | – |
| HIGH | 0 | – |

M-1 är korrekt åtgärdad: läsaren har ett enda slut, städar lyssnare och
behandlar klientavbrott som `REQUEST_ABORTED`. H3.7.14 H-1 (kalitörsstängd
login-port) verifierades igen och är verkligt stängd: `cancelAll()` sätter
`closed`, och en senare `wait()` returnerar `cancelled` utan timer.

## MEDIUM

### MED-1 – Release-dokumentet sa att M-1 var öppen

**Åtgärdad.** `docs/security-review-h3714.md` anger nu M-1 som åtgärdad i
H3.7.15 med testbevis.

### MED-2 – Två body-läsare finns kvar

Kvarstår som designfråga. `readBody` (JSON) och `createRawBodyReader` (rå body)
har var sitt tillståndsmaskin. Det var avvikelsen mellan dem som gav M-1.
Rekommendation: låt `readBody` bygga på samma läsare och JSON-parsa ovanpå.
Ingen beteendeändring gjordes i den här omgången; en sådan refaktor kräver egen
regression.

### MED-3 – Testet bevisade inte att en halv kropp aldrig behandlas

**Åtgärdad.** Testet använder nu ett eget event-id för den halva kroppen och
kontrollerar `stripe_events`: den kompletta händelsen finns, den halva gör det
inte.

### MED-4 – 408 över HTTP var bara enhetstestat

**Åtgärdad.** Testet startar en server med `WEBHOOK_BODY_TIMEOUT_MS=200`, lovar
en kropp som aldrig skickas och får `408 REQUEST_TIMEOUT`. Därefter accepteras
en giltig webhook igen.

## LOW

1. `createRawBodyReader(makeError)` finns bara för att behålla `HttpError` i
   `server/index.mjs`. En gemensam felmodul skulle ta bort parametern.
2. Den overksamma sena `error`-lyssnaren är bara prövad mot en falsk request.
3. "Abort och close samtidigt" är två event i rad. I en tråd är det den enda
   möjliga ordningen, men namnet är starkare än provet.
4. Lyssnarstädning är kontrollerad efter normal, tidig close och timeout, inte
   efter 413.
5. Testet är 250 rader för 28 kontroller; signatur- och HTTP-hjälpen upprepas i
   SIGTERM-blocket.

## Kört av granskaren

`webhook-body-close` 24 PASS (före de två sista kontrollerna), `h3613-fixes`
37, `shutdown` 51, `login-lockout` 62, `queue-fairness` 27, `scrypt-queue` 63,
`release-gates` 54. Betalningswebhooks: `webhook-amount` 20,
`h36-4-webhook-audit` 76, `h35-charge-order-binding` 20,
`h35-checkout-verification` 37, `refund-partial-after-full` 24. Inga fel.
Prover: 408 vid utebliven kropp, ingen `stripe_events`-rad för halv kropp, en
rad för komplett kropp.

## Inte verifierat

- Container-SIGTERM, healthcheck, OOM och ENOSPC (ingen Docker).
- Riktig Stripe-leverans, Resend och Svix (inga nycklar).
- Domän, TLS, `__Host-`-cookie och proxyhopp.
- 4 vCPU-kapacitet.
- Hela 4 495-kontrollssviten kördes av huvudflödet, inte av granskaren.
