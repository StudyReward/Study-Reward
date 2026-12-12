# Oberoende säkerhetsgranskning (H3.7.16)

Granskningen gäller de ocommittade ändringarna ovanpå `5701d8c`: den
sammanfogade body-läsaren och borttagningen av den döda `login:email`-nyckeln.
Granskaren ändrade ingenting och körde inga lasttester.

## Resultat

| Allvarlighet | Antal | Status |
| --- | --- | --- |
| CRITICAL | 0 | – |
| HIGH | 0 | – |
| MEDIUM | 2 | M-2 åtgärdad; M-1 kvarstår som designfråga |
| LOW | 6 | Rapporterade |

## Jämförelse mot basen

Samma isolerade harness kördes mot `5701d8c` och mot den nya koden:

| Fall | Bas | Ny |
| --- | --- | --- |
| Giltig JSON | 401 | 401 |
| Tom kropp | 401 | 401 |
| `null` | 401 | 401 |
| Ogiltig JSON | 400 | 400 |
| Skräp efter JSON | 400 | 400 |
| 17 KiB auth-kropp | 413 | 413 |
| Chunked kropp | 401 | 401 |
| 26 MiB upload | 413 + filstorleksmeddelande | 413 + samma meddelande |
| Halv kropp + close | health 200, **1 fellogg** | health 200, **0 felloggar** |

Sista raden är den avsedda förbättringen: ett klientavbrott loggas inte längre
som serverfel. Övriga svar är oförändrade vid API-gränsen.

## MEDIUM

### M-1 – Body-policy ligger kvar i `server/index.mjs`

**Åtgärdad i H3.7.17.** Hela vägen från socket till färdig JSON ligger nu i
`server/body.mjs`, och `HttpError` i `server/http-error.mjs`. Se
`docs/security-review-h3717.md`.

### M-2 – Upload-vägens 413-meddelande var otestat

**Åtgärdad.** `tests/security/json-body-reader.test.mjs` skickar en 26 MiB-kropp
till `/api/uploads` och kräver `413` med texten `Maximal filstorlek är 15 MB`.
Det är den enda avsiktliga skillnaden mellan auth- och upload-svaren.

## LOW

1. Den råa testhjälpen väntar på close/timeout, så chunked- och halvkroppsfallen
   tar cirka 3 s var. Testet är långsammare än nödvändigt, inte fel.
2. `dead-login-key.test.mjs` öppnar databasen två gånger. Kortare med en fråga
   efter båda faserna.
3. Borttagningen i återställningsflödet skyddas av källregeln, inte av ett
   beteendetest för återställning.
4. `ETIMEDOUT`/`EPIPE` mappas till `REQUEST_ABORTED` enligt koden, men bara
   `ECONNRESET` är exercerat.
5. Close-efter-komplett-kropp är bevisat i enhetstestet och via webhooken, inte
   tvingat genom JSON-wrapparen end-to-end.
6. Kommentaren i `server/index.mjs` nämner `login:email:<hash>`. Källtestet
   tillåter det eftersom ingen nyckel byggs.

## Kört av granskaren

Fokuserade sviter: webhook-body-close 28, json-body-reader 10, dead-login-key
12, body-timeout 11, auth-body-limit 40, upload-body-budget 20,
webhook-amount 20, login-lockout 62, shutdown 51, queue-fairness 27,
scrypt-queue 63. Alla 0 FAIL. DB/WAL/SHM oförändrade.

## Inte verifierat

- Container-SIGTERM, healthcheck, OOM och ENOSPC (ingen Docker).
- Riktig Stripe-, Resend- och Svix-leverans.
- Domän, TLS och `__Host-`-cookie.
- 4 vCPU-kapacitet.
- Hela 4 517-kontrollssviten kördes av huvudflödet, inte av granskaren.
