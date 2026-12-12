# Oberoende säkerhetsgranskning (H3.7.17)

Granskningen gäller de ocommittade ändringarna ovanpå `5701d8c`. Granskaren
ändrade ingenting och körde fokuserade sviter, inte hela regressionen.

## Resultat

| Allvarlighet | Antal | Status |
| --- | --- | --- |
| CRITICAL | 0 | – |
| HIGH | 0 | – |
| MEDIUM | 3 | Alla åtgärdade |
| LOW | 6 | Rapporterade |

## Ändringen som granskades

- `server/body.mjs` äger gränser, `readRawBody` och `readJsonBody`.
- `server/http-error.mjs` äger `HttpError`; ingen cykel.
- `server/raw-body.mjs` är borttagen.
- `server/index.mjs` importerar modulerna och skickar upload-texten explicit.
- Nytt test: `tests/security/json-body-close.test.mjs` (14 kontroller).
- Snabbare raw-hjälp i `json-body-reader.test.mjs`.

## MEDIUM

1. **Test 1 bevisade inte sitt eget scenario.** Socketen dödades 100 ms efter
   skrivningen, vilket är efter svaret. **Åtgärdat:** dödandet sker nu i
   write-callbacken, och testet väntar tills sessionen syns i databasen.
2. **`HttpError` låg i body-modulen.** Felklassen har inget med kroppar att göra.
   **Åtgärdat:** egen `server/http-error.mjs`.
3. **Upload-texten valdes med `limit > MAX_JSON_BODY`.** En framtida JSON-rutt
   över 1 MiB hade fått fel filstorlekstext. **Åtgärdat:** texten skickas som
   explicit parameter från upload-routen.

## LOW

1. `json-body-close.test.mjs` och `json-body-reader.test.mjs` har var sin rå
   HTTP-hjälp. En delad hjälp skulle ta bort cirka 35 rader.
2. `sendRaw` har flaggor (`socketError`, `timedOut`) som inte assertas.
3. Scenario 3 använder `http.request`; det passar, men kan vara känsligt under
   tung last. Det passerade fyra körningar i rad.
4. Kommentaren överst i `body.mjs` var för lång och är kortad.
5. Stale text i `docs/security-review-h3716.md` och `deploy/Caddyfile` är
   uppdaterad.
6. Hela 4 531-kontrollssviten kördes av huvudflödet, inte av granskaren.

## Kört av granskaren

`json-body-close` 13 (före sista kontrollen), `json-body-reader` 10,
`webhook-body-close` 28, `auth-body-limit` 40, `body-timeout` 11,
`upload-body-budget` 20, `keep-alive` 10, `shutdown` 51. Alla 0 FAIL.
DB/WAL/SHM oförändrade.

## Inte verifierat

- Container, TLS, domän och `__Host-`-cookie.
- Riktig Stripe-, Resend- och Svix-leverans.
- 4 vCPU-kapacitet och OOM/ENOSPC.
