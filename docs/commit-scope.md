# Commit-kedjans omfattning och valideringsstatus

Det här dokumentet låser fast de commit-undantag som godkändes i H3.6.20 och den
oberoende granskningen i H3.6.22. Det ändrar inte historiken: commitsen är
oföränderliga utan amend, och ingen sådan har gjorts.

Kedjan är `dd01f19 → 18575d0 → fde3b9a → 6cc2a09 → 2b89d8d`.

## Commit 2 (`fde3b9a`) – marketplace och betalningsmoduler

Commit 2 innehåller marketplace- och outbox-modulerna samt
marketplace- och betalningstestsviterna:

- `server/marketplace.mjs` skapar och äger tabellerna `partners`,
  `partner_rewards`, `reward_codes` och `reward_redemptions`.
- `server/outbox.mjs` hanterar deduplicering (`dedupe_key` med
  `ON CONFLICT DO NOTHING`), försök med backoff och dead-letter.
- `server/webhooks.mjs` skickar utgående Svix-notiser. Testattrappen aktiveras
  bara när `NODE_ENV` är exakt `test` och `SVIX_SERVER_URL` är satt; i drift
  används riktig Svix.
- `tests/marketplace/` och `tests/payments/` innehåller testsviterna.

Hela Stripe-flödet – checkout/confirm, refund, dispute, reconciliation,
webhook-signaturverifiering och integrationen mot `webhook_outbox`-schemat –
ligger i den gemensamma serverkärnan i commit 4 (`2b89d8d`). Commit 2 är därför
**inte** en självständig eller körbar betalningsrelease: dess tester kräver
rutter och schema som först finns i commit 4.

## Commit 4 (`2b89d8d`) – shared-core integration och security hardening

Commit 4 är både en integrationscommit för den gemensamma kärnan och en
säkerhetshärdningscommit. Den innehåller marketplace-, betalnings-, autentise-
rings-, databasskydds-, AI-kvot- och säkerhetsintegration.

Eftersom en säker hunk-uppdelning inte var möjlig lades följande sju filer
tillsammans i sin helhet i commit 4:

- `server/index.mjs`
- `server/db.mjs`
- `server/plans.mjs`
- `server/learning.mjs`
- `README.md`
- `package.json`
- `.env.example`

Skälet är att ändringarna i dessa filer ligger i samma hunks och i samma delade
funktioner. `server/index.mjs` växte från 3 354 till 5 912 rader och består av
175 hunks (`git diff -U0`), och även `server/db.mjs`, `server/plans.mjs`,
`server/learning.mjs`, `README.md`, `package.json` och `.env.example` spänner
över flera steg. Uppdelningen godkändes uttryckligen före commit.

## Commit 3 (`6cc2a09`) – autentisering, CSRF, origin och rate limit

Commit 3 inför cookie-only-sessioner (`sr_session`, HttpOnly, token endast som
SHA-256-hash i databasen), CSRF-skydd, origin-härdning och utökad rate limiting.
Den importerar `walCheckpoint` från `server/db.mjs`, som ligger i commit 4, och
kan därför inte köras ensam.

Sammantaget gäller:

- Commit 3 är beroende av `walCheckpoint` i `server/db.mjs` (commit 4).
- Commit 2:s tester är beroende av de serverrutter och det schema som införs i
  commit 4.
- **Commit 1–3 är inte självständiga releasepunkter.** Endast den kombinerade
  HEAD (`2b89d8d`) är ett validerat tillstånd.

## Valideringsstatus

Endast den kombinerade HEAD:en är validerad. Commits 1–3 validerades inte
oberoende som körbara releasepunkter.

| Kontroll | Status |
| --- | --- |
| `npm run check` på HEAD | exit 0 |
| Regression (H3.6.20) | 71 testfiler / 2 734 assertioner / 0 fel |
| Windows/macOS-körning | NOT VERIFIED |
| Riktiga Stripe-, AI- och Resend-integrationer | NOT VERIFIED |
| TLS/proxy och webbläsarens CSRF/CSP | NOT VERIFIED |
| R1, WAL-risk i drift | dokumenterad och accepterad, inte eliminerad |
| Historisk C3-aktör för databasändringar | NOT VERIFIED |

Konsekvenser för release:

- Historiken är inte bisectbar till en grön punkt före HEAD.
- Commits 2 och 3 får inte behandlas som releasepunkter eller som bevis på att
  betalnings- respektive auth-flödena fungerar isolerat.
- En release ska utgå från `2b89d8d` eller senare och valideras som helhet.
