# Incident response – runbooks (H3.6.80)

Åtta scenarier med detektion, omedelbar begränsning, utrotning, återställning och
uppföljning. Kommandona förutsätter projektroten och att servern körs som en
tjänst (`systemd` eller container) med `DATA_DIR` satt. Inget här har testats
mot en riktig produktionsmiljö; det är en förberedd procedur.

Gemensamt för alla scenarier:

- Stoppa **kontrollerat** med ett `SIGTERM` (exit 0) eller `SIGINT`. En andra
  signal avslutar omedelbart med exit 1 och hoppar över WAL-checkpointen
  (`server/shutdown.mjs`). Använd den bara när processen hängt.
- Ta en backup **innan** varje manuellt databasingrepp:
  `node scripts/backup.mjs --keep 7`.
- Verifiera alltid en backup innan den används:
  `node scripts/backup.mjs --verify data/backups/clean-<tidsstämpel>`.
- Skriv aldrig hemligheter, tokens eller e-postadresser i incidentloggen.

---

## 1. Misstänkt inloggningsattack

**Detektion**
- `429 RATE_LIMITED` på `/api/auth/login` stiger (appens gräns: 5 misslyckade
  per konto/15 min, 50 per IP/15 min).
- `503 SERVICE_BUSY` från admission (18 samtidiga) eller scrypt-kön (2+16).
- Health-latens stiger; CPU nära 100 % (scrypt är CPU-bundet).

**Begränsning**
1. Blockera eller utmana källan vid kanten (Cloudflare):
   `deploy/cloudflare-rate-limits.example.json`, regel för
   `/api/auth/login`, 30/min per IP. Tillfällig IP-blockering i dashboarden.
2. Kontrollera att `TRUST_PROXY=1` och `TRUST_PROXY_HOPS` matchar topologin —
   annars räknas alla klienter som samma proxy-IP och en angripare slår ut
   alla andras inloggningar.
3. Höj **inte** `AUTH_*`-gränserna och sänk inte scrypt-kostnaden.

**Utrotning**
- Identifiera konton med upprepade misslyckanden (räknarna ligger i
  `rate_limits`; nycklarna är hashade, inte e-postadresser).
- Om ett konto faktiskt komprometterats: gå till runbook 2.

**Återställning**
- Släpp edge-blocket när attacken upphört; appens räknare nollställs när
  fönstret går ut (5–15 min) eller vid lyckad inloggning.

**Uppföljning**
- Justera edge-trösklar, kontrollera att inga konton fick lyckade inloggningar
  från okända adresser under attacken.

---

## 2. Kontokapning (account takeover)

**Detektion**
- Inloggning från ny plats/IP, plötslig ändring av lösenord eller e-post,
  betalningsförsök från kontot, eller användarrapport.

**Begränsning**
1. Låt användaren göra en lösenordsåterställning – den förbrukar reset-token,
   byter lösenord och **raderar alla sessioner** i samma transaktion
   (`resetPasswordWithToken`, `server/auth.mjs`).
2. Om användaren inte kan nås: stoppa servern, ta backup och radera kontots
   sessioner som sista utväg:
   ```bash
   node scripts/backup.mjs --keep 7
   # med servern stoppad, mot data/studyreward.db:
   #   DELETE FROM sessions WHERE user_id = '<id>';
   #   DELETE FROM auth_tokens WHERE user_id = '<id>';
   ```
   Detta är manuellt databasingrepp – dokumentera det och kör
   `PRAGMA integrity_check` efteråt.
3. Spärra kontots e-post i inloggningen genom att lämna kvar spärren
   (5 misslyckade försök) medan utredningen pågår.

**Utrotning**
- Granska `payment_orders`, `stripe_incidents` och admin-åtgärder för kontot.
- Återkalla eventuella premium-koder som skapats från kontot
  (`/api/admin/premium-codes`).

**Återställning**
- Nytt lösenord, ny session, meddela användaren. Om betalning skett obehörigt:
  återbetalning via Stripe och avvikelsehantering i
  `GET /api/admin/stripe-incidents`.

**Uppföljning**
- Kontrollera om samma IP/mönster träffat andra konton; överväg edge-block.

---

## 3. Läckt API-hemlighet

**Detektion**
- Nyckel hittad i logg, repo, skärmbild eller tredjepartsrapport; oväntade
  Stripe-händelser, e-postutskick eller AI-anrop.

**Begränsning (rotera direkt)**
| Nyckel | Åtgärd |
|---|---|
| `STRIPE_SECRET_KEY` | Återkalla i Stripe, skapa ny, uppdatera hemlighetslagret, starta om. |
| `STRIPE_WEBHOOK_SECRET` | Ny endpoint-hemlighet i Stripe, uppdatera, skicka en testhändelse. |
| `RESEND_API_KEY` | Återkalla i Resend, skapa ny, uppdatera, skicka ett testmejl till egen adress. |
| `SVIX_API_KEY` | Återkalla i Svix, uppdatera. `SVIX_SERVER_URL` byts om endpointen är komprometterad. |
| `GROQ_API_KEY` / `OPENAI_API_KEY` | Återkalla hos leverantören, uppdatera `AI_*`-konfigurationen. |
| Sessionshemligheter | Ingen separat nyckel finns; sessioner lagras i DB. Vid misstanke: kör runbook 2 för berörda konton. |

Kontrollera att inga hemligheter finns i `git log` eller i loggarna:
`grep -rl "sk_live\|whsec_" --include='*.log' .` listar filer (skriver aldrig ut värdet) och ska ge noll träffar.

**Utrotning**
- Granska leverantörens användningslogg för perioden nyckeln var giltig.
- Om Stripe-nyckeln läckt: granska alla ordrar och återbetalningar i perioden.

**Återställning**
- Starta om med nya nycklar, verifiera health, en testbetalning i sandbox och
  att webhook-signaturen accepteras.

**Uppföljning**
- Inför hemlighetshantering i driftmiljön (aldrig i repo eller chatt), och
  roteringsschema. Alla hemligheter ska bo i plattformens secret store.

---

## 4. Databaskorruption

**Detektion**
- `PRAGMA integrity_check` ≠ `ok`, `SQLITE_CORRUPT`, oväntade 500-svar,
  trasiga svar från API:t, eller `foreign_key_check` som ger rader.

**Begränsning**
1. Stoppa servern med ett `SIGTERM` (låt checkpointen köra).
2. Ta en kopia av de trasiga filerna *innan* något skrivs:
   `cp -a data/studyreward.db* /säker/plats/` (endast för analys).
3. Verifiera senaste backup:
   `node scripts/backup.mjs --verify data/backups/clean-<tidsstämpel>` och
   `npm run verify-backups`.

**Utrotning**
- Återställ enligt `docs/restore-runbook.md`:
  ```bash
  node scripts/restore.mjs data/backups/clean-<tidsstämpel> --yes
  ```
  Skriptet tar en `pre-restore`-backup, verifierar och rullar tillbaka
  automatiskt om något går fel.
- Kör efteråt `PRAGMA integrity_check` och `PRAGMA foreign_key_check`.

**Återställning**
- `node scripts/verify-token-storage.mjs`, `npm start`, health, inloggning med
  ett testkonto, samt `GET /api/admin/webhook-outbox` för att se att kön är
  konsistent.

**Uppföljning**
- Leta orsak: diskfel (`dmesg`), full disk, WAL på nätverksfilsystem, två
  processer mot samma fil (se `multi-instance-policy.md`), eller avbrott under
  skrivning. Åtgärda innan servern startas igen.

---

## 5. Backup misslyckas

**Detektion**
- `npm run verify-backups` exit ≠ 0, `node scripts/backup.mjs` exit ≠ 0, eller
  ingen ny katalog under `data/backups/` på 26 h.

**Begränsning**
1. Läs felet: skriptet skriver `FEL: …` och avslutar med exit 1.
2. Kontrollera diskutrymme (`df -P data`), behörigheter (0600, katalogen 0700)
   och att `TMPDIR` finns och är skrivbar.
3. Kontrollera att ingen annan process håller låset (`acquireLock` i
   `scripts/backup-lib.mjs`).

**Utrotning**
- Kör en manuell backup och verifiera den direkt:
  `node scripts/backup.mjs --keep 7 && npm run verify-backups`.
- Om disken är full: frigör utrymme (gamla backuper enligt retention, se
  `docs/restore-runbook.md` avsnitt 6) – radera aldrig den senaste fungerande.

**Återställning**
- Säkerställ att minst två verifierade backuper finns, varav en utanför värden
  (offsite). Offsite-kopiering är inte konfigurerad i den här miljön.

**Uppföljning**
- Larma på exitkod och på utebliven backup; testa en restore i staging varje
  kvartal.

---

## 6. Överbelastning / DoS

**Detektion**
- `503 SERVICE_BUSY` (admission/body/kö), health P95 > 2 s, CPU ~100 %,
  RSS nära 900 MB, fd nära gränsen.

**Begränsning**
1. Skilj på volym-attack och kapacitetsbrist: 429/401-dominans tyder på attack;
   jämn 503-fördelning över många källor tyder på kapacitet.
2. Vid attack: edge-regler (login 30/min, auth 60/min, managed challenge).
3. Vid kapacitet: skala vertikalt (fler vCPU) – **inte** genom att sänka
   scrypt-kostnaden eller höja `AUTH_BODY_MAX_*`/admission.
4. Om processen är instabil: `SIGTERM` → health → starta om.

**Utrotning**
- Identifiera källan i access-loggen (kommer från proxyn, inte appen).
- Slow-body-flood kräver 16+ källor för att fylla body-budgeten (4 per källa);
  edge-regeln för `/api/auth/*` är det effektiva motmedlet.

**Återställning**
- Verifiera att login fungerar, att kön är tom och att WAL inte växt
  onormalt. Kör `PRAGMA integrity_check` efter händelsen.

**Uppföljning**
- Kapacitetsplan enligt `docs/capacity-4vcpu.md` (tas fram i H3.6.75).

---

## 7. Hostingavbrott

**Detektion**
- Health-probet svarar inte, eller svarar från fel värd; plattformens
  statusmeddelande.

**Begränsning**
1. Avgör om felet är hos plattformen (status) eller appen (logg).
2. Om appen: kontrollera att processen lever, att porten lyssnar och att disken
   inte är full. Starta om tjänsten.
3. Efter en hård omstart: SQLite återställer committad data från WAL vid nästa
   start. Kör `PRAGMA integrity_check` innan trafik släpps på.

**Utrotning**
- Byt värd om volymen är förlorad: återställ senaste verifierade backup enligt
  `docs/restore-runbook.md` och peka om DNS/proxy.

**Återställning**
- Health, inloggning, en läsning och en skrivning (t.ex. spara profil) som
  smoke-test. Kontrollera att `APP_ORIGIN` och cookies fortfarande är korrekta
  bakom den nya proxyn.

**Uppföljning**
- Dokumentera avbrottstid, dataförlust (om någon), och om offsite-backup
  behöver förbättras.

---

## 8. Misstänkt dataåtkomst

**Detektion**
- Ovanliga admin-anrop (`/api/admin/*`), många 403, eller tecken på att en
  session använts från flera platser.

**Begränsning**
1. Stoppa den misstänkta sessionen genom lösenordsåterställning för kontot
   (raderar alla sessioner) eller genom manuell radering enligt runbook 2.
2. Dra in adminrättigheter: sätt `role = 'student'` i databasen för kontot
   och ändra eller ta bort `ADMIN_EMAIL` i serverns miljö. Starta om servern.
   Adminåtkomst och admin-Premium kräver rollen `admin`, ägarkontot eller
   matchande `ADMIN_EMAIL`; en auto-tilldelad roll ligger kvar tills den tas
   bort.
3. Om en hemlighet kan ha läckt: runbook 3.

**Utrotning**
- Granska `stripe_incidents`, `payment_orders`, outboxen och premium-koder för
  perioden. Admin-API:t kräver adminroll och loggar inte e-postadresser.

**Återställning**
- Återställ ändrade data från backup om så behövs (runbook 4).

**Uppföljning**
- Se över vilka som har adminroll, inför minsta behörighet och granska
  `APP_ORIGINS`/proxykonfigurationen.

---

## NOT VERIFIED

- Ingen produktionsmiljö, ingen riktig proxy och inget larm-system finns; inga
  av stegen har körts mot produktionsdata.
- Kommandona för manuella databasingrepp (sessioner, roller) är avsiktligt
  beskrivna som sista utväg och har inte testats i den här omgången.
- Offsite-backup, nyckelrotation hos Stripe/Resend/Svix och
  incidentkommunikation är inte verifierade.
