# Oberoende säkerhets- och kodgranskning (H3.7.27)

Datum: 2026-12-13. Revision: `3653fc2197655d307b378518d3c8fd1fe425eadd`
(`fix(payments): enforce payments-off by default and block disabled payment paths`),
branch `website-restore`.

Granskningen är gjord på nytt mot koden. H3.7.26-rapportens påståenden har
kontrollerats var för sig; inget har godtagits enbart för att det stod i
rapporten. Inga riktiga Stripe-, Resend-, AI- eller webhook-anrop gjordes, och
ingen produktionsdatabas öppnades. Tester kördes med tillfällig `DATA_DIR`.

## Sammanfattning

| Nivå | Antal | Betydelse |
| --- | --- | --- |
| P0 | 0 | Inget stoppar en publik lansering med betalningar av |
| P1 | 0 | Inget måste åtgärdas före lansering med betalningar av |
| P2 | 2 | **Båda åtgärdade i H3.7.28** |
| P3 | 1 | P3-1 och P3-2 är åtgärdade i H3.7.29; P3-3 kvar |

Betalningsspärren, autentisering, sessioner, CSRF, uppladdningar och AI-kvoter
höll vid genomläsning och i den befintliga testsviten. De två P2-punkterna gällde
**Premiumkoder**, som är en manuell väg vid sidan av betalningarna. De är
åtgärdade och prövade; inga P2-punkter är öppna.

## P2

### P2-1: En oanvänd Premiumkod kan inte återkallas — ÅTGÄRDAD i H3.7.28

**Status:** `premium_codes.revoked_at` läggs till med en idempotent `ALTER`.
`POST /api/admin/premium-codes/:id/revoke` (endast admin, föräldraläge, CSRF)
spärrar en oanvänd kod och är idempotent. Redeem avvisar spärrade koder med
`400 CODE_REVOKED` före någon period skapas. En redan inlöst kod behåller sin
period. Testet `tests/security/premium-code-revoke.test.mjs` täcker detta.

- **Plats:** `server/plans.mjs:1703-1745` (skapa/lista), `server/plans.mjs:1755-1800`
  (inlösen), `server/index.mjs:5381-5382` (endpoints).
- **Effekt:** En kod som läckt ut men ännu inte lösts in är giltig till dess att
  någon löser in den, i upp till sex månader. Det finns ingen endpoint och ingen
  kolumn för att spärra den. Admin kan bara se de senaste 50 koderna.
- **Reproduktion:** Skapa en kod som admin, läs ut klartexten en gång, lös in den
  från ett annat konto. Ingen administrativ åtgärd kan förstöra koden dessförinnan.
- **Förslag:** Lägg till `revoked_at`/`revoked_by`, `POST
  /api/admin/premium-codes/:id/revoke` med orsak och auditrad, och låt inlösen
  kräva `revoked_at IS NULL`. Små batcher och manuell distribution minskar risken
  tills dess (se runbooken 12e).

### P2-2: Att skapa Premiumkoder loggas inte med aktör — ÅTGÄRDAD i H3.7.28

**Status:** varje batch skrivs nu som en append-only rad i
`premium_code_admin_actions` (aktör, plan, antal, tid, resultat) i samma
transaktion som koderna. Spärrningar skriver en rad med `code_id`. Klartextkoden
finns aldrig i auditraden.

- **Plats:** `server/index.mjs:4945-4959`; ingen rad skrivs till
  `payment_admin_actions` eller motsvarande.
- **Effekt:** Det går inte att i efterhand se vilken admin som skapade en kod, hur
  många eller med vilken anteckning. Gränsen är 30 anrop per 15 minuter och högst
  10 koder per anrop, alltså upp till 300 koder per 15 minuter från en
  komprometterad adminsession – utan spår.
- **Reproduktion:** Skapa koder och granska `payment_admin_actions`; ingen rad
  tillkommer.
- **Förslag:** Skriv en auditrad per batch (aktör, antal, plan, anteckning) i
  samma transaktion som koderna, och överväg ett lägre tak.

## P3

### P3-1: Registreringen avslöjar om en e-postadress finns — ÅTGÄRDAD i H3.7.29

**Status:** registreringen svarar nu `201` med samma generiska kropp
(`ok` och `emailVerification`) oavsett om adressen var ny. Inget konto skapas,
ingen session utfärdas och ingen kontodata returneras för en befintlig adress.
Ett neutralt "någon försökte registrera sig"-mejl skickas till kontots ägare i
stället för `409 EMAIL_TAKEN`. Lösenordshashen räknas även på dubblettvägen, så
svarstiden följer med. Testet `tests/security/signup-enumeration.test.mjs`
jämför status, kropp, cookies och tid, och prövar verifiering, rate limit och
trasig e-posttjänst.

- **Plats:** `server/index.mjs:1685` och `:1694` (`409 EMAIL_TAKEN`), jämfört med
  login `:1840` (`401 BAD_LOGIN`) och lösenordsåterställning som svarar generiskt.
- **Effekt:** Kontouppräkning är möjlig via registrering, begränsad av
  registreringsgränsen. Login och reset läcker inget.
- **Förslag:** Svara generiskt och skicka ett mejl (\"adressen är redan
  registrerad\") i stället för 409, eller dokumentera avvägningen.

### P3-2: Kodlistan saknar sidindelning och filter — ÅTGÄRDAD i H3.7.29

**Status:** `GET /api/admin/premium-codes` tar `page`, `limit` (standard 50,
högst 100), `plan`, `usage`, `state`, `from` och `to`. Filtreringen sker i SQL
med bundna parametrar och en fast sortering (`created_at` fallande,
`code_hash` som andra nyckel). Svaret har `items`, `page`, `limit`, `total` och
`totalPages`. Adminvyn har filter, sidfot och en bekräftad spärrknapp. Testet
`tests/security/premium-code-list.test.mjs` täcker gränser, filter, ordning,
behörighet och att ingen klartext eller fullständig hash lämnar servern.

- **Plats:** `server/plans.mjs:1736-1745`, `server/index.mjs:4932-4941`.
- **Effekt:** Endast de 50 senaste koderna syns, utan filter på plan, datum eller
  användning. Avstämning av en batch blir manuell.
- **Förslag:** Filter och sidindelning, plus export av hash-id, plan, skapad,
  inlöst och anteckning (aldrig klartext).

### P3-3: Stripe-webhookens hemlighet krävs inte när betalningar är på — ÅTGÄRDAD i H3.8

**Status:** `validateProductionConfig` stoppar nu starten när
`PAYMENTS_ENABLED=1` saknar `STRIPE_WEBHOOK_SECRET`, och webhooken svarar
fortfarande `503 WEBHOOK_NOT_CONFIGURED` om hemligheten skulle saknas.
Testet `tests/payments/payments-disabled-access.test.mjs` prövar både den
halva konfigurationen och den kompletta. Se även runbooken 12b.

- **Plats:** `server/index.mjs:288-296` (produktionsvalidering) jämfört med
  `server/index.mjs:5497-5499` (webhook 503 utan hemlighet).
- **Effekt:** Med `PAYMENTS_ENABLED=1` och `STRIPE_SECRET_KEY` men utan
  `STRIPE_WEBHOOK_SECRET` startar servern. Kortköp kan slutföras och bekräftas,
  men asynkrona händelser (återbetalning, tvist) kan inte signeras in; de hanteras
  då bara av den schemalagda avstämningen.
- **Förslag:** Kräv `STRIPE_WEBHOOK_SECRET` i produktion när betalningar är på,
  eller skriv uttryckligen i driftloggen att avstämningen är enda vägen.

## Verifierade kontroller (urval)

- **Betalningsspärr:** `paymentsEnabled` är fail-closed i produktion
  (`server/plans.mjs:63-84`); okänt värde och `1` utan nyckel stoppar starten
  (`server/index.mjs:288-296`); testnyckel avvisas (`server/index.mjs:310-314`);
  checkout, confirm, admin mark-paid och webhook svarar 503
  (`server/index.mjs:3300`, `:3420`, `:4234`, `:5490`). Gamla checkout-sessioner
  kan inte aktivera Premium eftersom kontrollen ligger före Stripe-anropet
  (`server/plans.mjs:1594-1604`).
- **Lösenord och session:** scrypt `N=2^17, r=8, p=1`, 256 MiB maxmem
  (`server/auth.mjs:98-102`), kö med kötid och prioritet; sessionstoken lagras
  endast som SHA-256 (`server/auth.mjs`), kakan är `__Host-sr_session` med
  `HttpOnly`, `Secure` och `SameSite=Lax` (`server/auth.mjs:19-90`, `:584`).
  Radering av konto och lösenordsbyte återkallar sessioner.
- **CSRF/origin:** muterande anrop kräver samma origin via `Origin`/`Referer`/
  `Sec-Fetch-Site` och `x-requested-with` (`server/index.mjs:570-600`, `:6427`).
- **Uppladdningar:** ägarskap kontrolleras före filläsning, sökvägen måste ligga
  under `DATA_DIR/uploads` (`server/index.mjs:3034`), storlek, signatur och kvot
  prövas; barnläge är spärrat för föräldraendpoints.
- **AI:** reservation före anrop, daglig kvot och IP-tak, PII-rena loggar
  (`server/ai-ip-quota.mjs`, `server/ai-untrusted.mjs`).
- **Databas:** `BEGIN IMMEDIATE` i transaktioner (`server/learning.mjs:57`),
  WAL-checkpoint, `integrity_check`/`foreign_key_check` och kontrollerad
  avstängning; täcks av `tests/security/shutdown.test.mjs` m.fl.

## Inte verifierat (NOT VERIFIED)

- Riktig containerdrift, SIGTERM i Docker, OOM och ENOSPC.
- Domän, DNS, TLS och Caddy med riktig CA.
- Resend-domän, SPF/DKIM/DMARC och faktisk e-postleverans.
- Offsite-backup mot riktig mottagare och restore i riktig miljö.
- Monitoring och larm i drift.
- Kapacitet på 4 vCPU; mätningen är gjord på 2 vCPU och health-gaten föll.
- Stripe live: ingen riktig betalning, återbetalning eller tvist har prövats.
- Prompt injection mot en riktig AI-modell kan dämpas men inte bevisas omöjlig.

Dessa punkter är grindar i `docs/OPERATIONS-RUNBOOK.md` avsnitt 0b–0d och får
inte markeras som klara utan bevis från den riktiga miljön.
