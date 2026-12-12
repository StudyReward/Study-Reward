# Runbook: rollback

Kompletterar [restore-runbook.md](restore-runbook.md), som beskriver själva
backup-/återställningsmekaniken i detalj. Här finns besluten och ordningen för
vanliga haverier. Alla kommandon körs från projektroten.

**Allmänna regler**

- Ta en backup **innan** varje åtgärd som kan ändra data:
  `node scripts/backup.mjs --keep 7`.
- Rör aldrig en backup med `--verify`-fel; återställ i stället en äldre,
  verifierad kopia.
- Efter varje rollback: verifiera med `scripts/smoke-test.mjs` mot en isolerad
  instans och kör `node scripts/verify-token-storage.mjs`.
- **Godkännande:** en rollback i produktion kräver ägarens uttryckliga
godkännande. Incidentansvarig får starta felsökning och förbereda, men inte
byta ut produktionsdata utan godkännande. Vid misstänkt intrång ska
säkerhetsansvarig (eller ägaren) kontaktas före återställning, eftersom en
återställning kan förstöra bevis.

## 0. Var kommandona körs

Servern har ingen Node-installation; appen och skripten finns bara i imagen.
Kör därför varje `node scripts/...` nedan i backup-containern, från
`/opt/studyreward`:

```bash
cd /opt/studyreward
docker compose stop app
docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --keep 7
```

Tjänsten `backup` kör som uid 1000 och har datakatalogen monterad **read-only**
på `/var/lib/studyreward` och backupkatalogen skrivbar på `/backup`. Filer som
skrivs där får rätt ägare. `<backup>` i kommandona nedan är den container-synliga
sökvägen, t.ex. `/backup/clean-20260101T000000Z`. En återställning kräver
tjänsten `restore`, som har datakatalogen skrivbar.

På en arbetsstation med Node 24 går samma kommandon direkt i projektroten, men
peka då `DATA_DIR` mot en **kopia** – aldrig mot produktionsdatan. Kör aldrig
`scripts/restore.mjs` som root: det lämnar filer som containern inte kan läsa.

---

## 1. Misslyckad deploy

**Upptäckt:** health-check icke-200, förhöjd 5xx, larm från övervakning, eller
rökprov som fallerar direkt efter deploy.

**Omedelbart:**

1. Stoppa vidare trafik till den nya versionen (lastbalanserare/proxy) eller
   stoppa processen kontrollerat med `SIGTERM` och verifiera exit 0.
2. Rulla tillbaka koden till föregående kända commit/tag (driftens normala
   metod; ingen force-push, ingen historikomskrivning).
3. Starta om och verifiera: `/api/health` 200, inloggning, ett autentiserat
   anrop.

**Verifiering:** health 200 i minst 5 minuter, 5xx tillbaka på baseline,
`npm run test:security` grönt i CI för den återställda commiten.

**Databas:** en ren kodrollback kräver normalt ingen dataåterställning. Om den
nya versionen hann migrera schemat, se §2.

**Godkännande:** incidentansvarig får rollbacka kod; ägaren informeras samma dag.

---

## 2. Dålig databasmigrering

**Upptäckt:** `schema_version` högre än koden stöder (servern vägrar starta med
tydligt besked), trasiga rader, `integrity_check` som inte är `ok`, eller
funktionella fel efter migrering.

**Omedelbart:**

1. Stoppa servern (`SIGTERM`, verifiera exit 0). Starta **inte** om mot samma
   data – servern skyddar mot nedgradering och vägrar, vilket är avsiktligt.
2. Ta en backup av det nuvarande läget för utredning:
   `node scripts/backup.mjs --keep 7` (om servern vägrar starta kan
   `scripts/backup.mjs` ändå läsa datakatalogen).
3. Återställ den senaste verifierade backupen **före** migreringen:
   `node scripts/backup.mjs --verify <backup>` följt av
   `node scripts/restore.mjs <backup> --port <port> --yes`.
4. Rulla tillbaka koden till versionen som hör ihop med det återställda
   schemat.

**Verifiering:** `PRAGMA integrity_check` = ok, `PRAGMA foreign_key_check` = 0
rader, radantal matchar backupens rapport, servern startar och rökprovet går
igenom.

**Godkännande:** ägaren godkänner dataåterställning. Spara den gamla datan
(pre-restore-backupen) tills orsaken är utredd.

---

## 3. Trasig release (kod)

**Upptäckt:** fel som bara finns i den nya versionen, utan dataskada.

**Omedelbart:** samma som §1. Om felet är i klienten: rulla tillbaka de
statiska filerna tillsammans med servern så att API och klient matchar.

**Verifiering:** rökprov mot isolerad instans med den återställda koden, samt
`npm run check` och `npm run test:security`.

**Godkännande:** incidentansvarig.

---

## 4. Serverkrasch

**Upptäckt:** processen är borta, health-check timeout, omstart i loop.

**Omedelbart:**

1. Läs loggen: senaste `Avstängning:`-raden och eventuella `Unhandled error`.
   Exit 1 vid avstängning betyder att ett steg rapporterade fel (tidsgräns,
   upptagen checkpoint eller aktiv transaktion); exit 0 betyder ren stängning.
2. Kontrollera diskutrymme, filrättigheter (0600/0700) och att datakatalogen
   är den avsedda (`DATA_DIR`).
3. Starta om. WAL återställer committad data automatiskt.
4. Om databasen inte kan öppnas: `PRAGMA integrity_check` på en **kopia**,
   aldrig på originalfilen. Är den skadad, följ §6.

**Verifiering:** health 200, inloggning, `integrity_check` ok, inga
`-wal`/`-shm` kvar efter nästa kontrollerade avstängning.

**Godkännande:** ingen för dataåtgärder; ägaren informeras.

---

## 5. Secret-läcka

**Upptäckt:** nyckel/token har exponerats i logg, repo, skärmbild eller
tredje part; onormal användning av Stripe/Resend/AI/Svix.

**Omedelbart (i denna ordning):**

1. **Rotera** den läckta nyckeln hos leverantören. Anta att den är känd.
2. Uppdatera hemligheten i driftmiljöns secrets-hantering och starta om.
   Skriv aldrig nyckeln i en fil i repo, i chatten eller i loggen.
3. Vid sessionspåverkan: ogiltigförklara sessioner genom att rotera
   sessionssigneringshemligheten om en sådan finns, alternativt radera
   `sessions`-rader för berörda konton via en granskad engångsåtgärd.
4. Vid Stripe: kontrollera betalningar, prenumerationer och webhook-historik;
   spärra vid behov API-nyckeln och begär ny.
5. Bevara loggar som bevis; ändra inte dem.

**Verifiering:** gamla nyckeln avvisas av leverantören, nya fungerar, inga
nya fel i loggen, ingen hemlighet i `git grep` över arbetsträdet.

**Godkännande:** ägaren godkänner rotation och eventuell sessionsogiltigförklaring.

---

## 6. Datakorruption

**Upptäckt:** `integrity_check` inte `ok`, `foreign_key_check`-rader,
oförklarliga radantal, trasiga användar-/sessionsrader.

**Omedelbart:**

1. Stoppa servern. **Kopiera** datakatalogen till en säker plats för analys
   innan något skrivs.
2. Kör `PRAGMA integrity_check` och `PRAGMA foreign_key_check` på kopian.
3. Välj återställningspunkt: senaste verifierade backup före skadan.
   `node scripts/backup.mjs --verify <backup>` → `node scripts/restore.mjs
   <backup> --port <port> --yes`.
4. Dokumentera tidsfönstret: vilka skrivningar går förlorade (RPO).
5. Starta, kör rökprov, verifiera inloggning och en autentiserad läsning.

**Verifiering:** integrity ok, FK 0, radantal enligt backuprapporten, rökprov
38/38 (se `docs/backup-restore-drill.md`), `verify-token-storage` PASS.

**Godkännande:** ägaren godkänner dataåterställning; spara alltid
pre-restore-backupen.

---

## 7. Snabb beslutsmatris

| Situation | Data | Kod | Först |
|---|---|---|---|
| Bara ny kod är trasig | orörd | rollback | §1 |
| Ny kod + migrering | återställ | rollback | §2 |
| Krasch utan skada | orörd | omstart | §4 |
| Misstänkt intrång | bevara bevis | beror på | §5, sedan §6 |
| Integrity-fel | återställ | oförändrad | §6 |

## 8. Efterkontroll (alltid)

```bash
node scripts/backup.mjs --verify <senaste-backup>
node scripts/verify-backups.mjs
DATA_DIR=<tmp> BASE=http://127.0.0.1:<port> node scripts/smoke-test.mjs
DATA_DIR=<tmp> node scripts/verify-token-storage.mjs
```

Skriv en kort incidentnot: tid, upptäckt, åtgärd, dataförlustfönster,
verifiering och godkännare.
