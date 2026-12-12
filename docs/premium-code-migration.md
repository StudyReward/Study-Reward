# Premiumkoder utan klartext (H3.6.98)

## 1. Mål och läge

Premiumkoden ska bara finnas som SHA-256 i databasen. Klartexten visas en gång
för den administratör som skapar koden och sparas aldrig.

| Databas | Läge | Kod skapas som |
|---|---|---|
| Ny databas | `premium_codes(code_hash TEXT PRIMARY KEY, …)` | hash |
| Äldre databas, före migrering | `code TEXT PRIMARY KEY` + `code_hash` | `code = 'hash:<sha256>'`, `code_hash` |
| Äldre databas, efter migrering | som ny databas | hash |

Servern känner av formen med `PRAGMA table_info` (`premiumCodeSchema()` i
`server/plans.mjs`). Inlösen slår alltid upp på `code_hash`. Klartextjämförelse
finns bara så länge kolumnen `code` finns, och bara för rader som saknar hash;
de får sin hash i samma transaktion.

## 2. Vad som ändras i koden

- `server/db.mjs`: nya databaser får hash-only-tabellen med
  `CHECK (length(code_hash) = 64 AND code_hash NOT GLOB '*[^0-9a-f]*')`.
  Äldre databaser behåller sin tabell; `code_hash` läggs till om den saknas.
- `server/plans.mjs`:
  - `createPremiumCode` skriver bara hashen (eller en icke-hemlig platshållare
    i ett äldre schema) och returnerar klartexten en gång.
  - `redeemPremiumCode` slår upp på hash, backfillar äldre rader och markerar
    koden använd med `WHERE code_hash = ?`.
  - Prenumerationens referens är `code:<hash>`, aldrig `code:<klartext>`.
  - `premiumCodeList` returnerar `codeId` (12 tecken av hashen), plan, note,
    skapad och använd – aldrig koden.
- `server/index.mjs`: adminlistan använder `premiumCodeList`; ingen
  klartextfråga finns kvar.
- `server/premium-code-migration.mjs` + `scripts/migrate-premium-codes.mjs`:
  migreringen. Den körs aldrig automatiskt.

## 3. Migreringen

```bash
# 1. Verifierad backup först.
node scripts/backup.mjs --keep 7 && npm run verify-backups

# 2. Torrkörning (ändrar ingenting).
DATA_DIR=/srv/studyreward-data node scripts/migrate-premium-codes.mjs

# 3. Kör på en KOPIA av databasen och verifiera.
# 4. Kör i drift efter ägarens godkännande.
DATA_DIR=/srv/studyreward-data node scripts/migrate-premium-codes.mjs --apply
```

Migreringen:

1. räknar om varje rads hash från klartexten; en sparad hash som avviker
   avbryter allt (en manipulerad rad tystas inte),
2. avbryter vid hash-dubbletter eller rad utan kod,
3. bygger om tabellen i en transaktion, kontrollerar radantal och
   `foreign_key_check` före COMMIT,
4. slår på `secure_delete` och kör `VACUUM` efter COMMIT, så att gamla
   klartextkoder inte ligger kvar i lediga sidor i filen,
5. kör `integrity_check` och rapporterar bara antal – aldrig en kod.

Testet `tests/security/premium-code-migration.test.mjs` bevisar alla steg på en
tillfällig databas, inklusive att klartexten inte går att hitta i filen efteråt.

### Funktionell förlust och godkännande

När kolumnen är borta finns klartexten inte någonstans. En kod som delats ut men
inte sparats av mottagaren kan inte visas igen; den måste ersättas med en ny.
Det är en oåterkallelig ändring och kräver ägarens godkännande. **Produktion är
inte migrerad i den här uppgiften.** Migreringen är förberedd och provkörd på
kopia (BLOCKED: kräver ägarens beslut).

### Återställning

Enda återställningen är backupen från steg 1. Kör `npm run verify-backups` och
`node scripts/restore.mjs <backup> --yes` enligt `docs/restore-runbook.md`.
Ingen automatisk rollback finns, eftersom klartexten är borta efter VACUUM.

## 4. Rate limit för inlösen

Koden har 80 bitars entropi. Med 10⁹ försök per dag i 100 år är sannolikheten
för en träff ≈ 3,65·10¹³ / 2⁸⁰ ≈ 3·10⁻¹¹. Gränsen är därför ett resursskydd och
ett skydd mot att en läckt kod används, inte ett skydd mot gissning.

| Gräns | Värde | Fönster | Motiv |
|---|---|---|---|
| Per konto (befintlig) | 10 | 15 min | oförändrad |
| Per klientadress | 120 | 15 min | 8/min; en skolklass bakom NAT hinner lösa in sina koder |
| Per klientadress | 480 | 24 h | under AI-adresskvoten; stänger inte av en skola |
| Admin skapar koder | 30 anrop | 15 min | högst 10 koder per anrop |

IPv4 nycklas som den är. IPv6 nycklas per /64, så adressbyten inom ett /64 ger
ingen ny kvot. IPv4-mappad IPv6 (`::ffff:203.0.113.7`) hamnar i samma v4-kvot.
Nycklarna har prefixet `redeem:` och krockar inte med `login:`, `register:`
eller `ai:ip:`. Ett fel i räknarlagret stänger inte av inlösen; kontotaket och
kodens entropi gäller fortfarande.

## 5. CHECK och foreign keys – tabell för tabell

Alla tabeller i en ny databas granskades med `PRAGMA foreign_key_list` och
`PRAGMA table_info`. `tests/security/db-constraints.test.mjs` bevisar
kaskaderna, SET NULL och CHECK-kraven.

| Tabell | FK | CHECK | Bedömning |
|---|---|---|---|
| users | – | – | e-post UNIQUE; ingen FK behövs |
| sessions, profiles, progress, study_sessions, quiz_attempts, points_ledger, uploads, chat_messages, gym_*, study_plans, theory_progress, question_attempts, exam_attempts, ai_quota_reservations | user_id → users CASCADE | – (points_ledger har UNIQUE) | korrekt; ingen ändring |
| children, child_rewards, child_points_ledger, child_reward_requests | parent/child/reward CASCADE | – | korrekt; ingen ändring |
| chat_message_uploads, material_question_sets | upload/message CASCADE | – | korrekt |
| subscriptions | user_id → users CASCADE | – | avsiktligt: behörigheten ska bort med kontot |
| payment_orders | user_id → users SET NULL | – | bokföring bevaras anonymt |
| payment_disputes | user_id → users SET NULL | – | bevaras anonymt |
| premium_codes | used_by → users SET NULL | 64 hextecken | ny CHECK; koden förblir förbrukad |
| auth_tokens | user_id → users CASCADE | purpose IN ('verify','reset') | korrekt sedan tidigare |
| payment_refunds | ingen FK | – | order_id/payment_intent är bevis, inte ägarskap. Raden måste överleva både konto och order; en FK skulle kräva ombyggnad och dataprov. **Ej ändrad (LOW, kräver produktionsprov).** |
| payment_admin_actions | ingen FK | – | append-only revisionslogg; rader får inte kaskadraderas eller anonymiseras. **Ej ändrad.** |
| payment_reconciliation, stripe_events, stripe_incidents, stripe_incident_events | ingen FK | – | externa bevis och kön; ingen ägare. **Ej ändrad.** |
| offers, redemptions | user_id → users CASCADE | – | korrekt |
| question_rewards, webhook_outbox, webhook_outbox_retries, rate_limits, schema_meta | – | – | inga ägarrelationer |

Inga spekulativa CHECK lades till: en CHECK som äldre rader bryter mot skulle
stoppa starten. Plan-id:t i `premium_codes` har medvetet ingen CHECK, så äldre
planer kan finnas kvar. Tabeller som `payment_refunds` och
`payment_admin_actions` lämnas utan FK eftersom deras rader enligt designen ska
överleva måltabellen; en ändring kräver en provmigrering mot en riktig
datakopia, vilket inte gjordes här.

## 6. Regressionstester

- `tests/security/premium-code-migration.test.mjs` (24 kontroller)
- `tests/security/premium-code-rate-limit.test.mjs` (17 kontroller)
- `tests/security/db-constraints.test.mjs` (18 kontroller)
- `tests/security/premium-token-db.test.mjs`, `tests/payments/outbox-atomic.test.mjs`
  och `tests/payments/deletion-inflight.test.mjs` är uppdaterade till hash-only.

Lägg de tre nya filerna i `test:security` i `package.json` så att CI kör dem.
