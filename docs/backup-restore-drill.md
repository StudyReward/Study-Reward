# Rapport: backup- och återställningstest (isolerad miljö)

Detta är en **genomförd** övning, inte en beskrivning av hur det borde gå till.
Den kördes 2026-12-08 (UTC) mot en helt isolerad datakatalog under `/tmp`.
Produktionskatalogen `data/` lästes aldrig och ändrades inte (se §9).

## 1. Miljö

| Post | Värde |
|---|---|
| Node | v24.22.1 |
| npm | 11.19.1 |
| OS | Linux-container, 2 vCPU, 3 910 MB RAM |
| Källdata | `/tmp/sr-drill/src/data` (skapad för övningen) |
| Mål för återställning | `/tmp/sr-drill/restored/data` (tom katalog) |
| Backupkatalog | `/tmp/sr-drill/src/data/backups/clean-20261208T000501576Z` |
| Serverstart | `NODE_ENV=test DATA_DIR=<tmp> PORT=<fri> HOST=127.0.0.1 COOKIE_SECURE=0 node server/index.mjs` |
| Verktyg | `scripts/backup.mjs`, `scripts/restore.mjs`, `scripts/verify-backups.mjs`, `scripts/smoke-test.mjs`, `scripts/verify-token-storage.mjs` |

## 2. Steg och resultat

| # | Steg | Kommando (förkortat) | Resultat |
|---|---|---|---|
| 1 | Starta server mot isolerad DATA_DIR | se §1 | `/api/health` = 200 |
| 2 | Skapa testdata via HTTP-API | 3 föräldrar, 3 barn | `register` 201×3, `POST /api/parent/children` 201×3, `/api/points` 200×3, `/api/home` 200×3 |
| 3 | Logga in med skapat konto | `POST /api/auth/login` | 200 |
| 4 | Stoppa servern kontrollerat | `kill -TERM <pid>` | **exit 0**, WAL/SHM checkpointade och borta |
| 5 | Radantal före backup | `PRAGMA`/`COUNT(*)` | users 3, profiles 3, children 3, sessions 4, points_ledger 0 |
| 6 | Ta backup | `node scripts/backup.mjs --data-dir <tmp> --keep 7` | **281 ms**, `integrity=ok`, "råa sessionstoken i kopian: 0" |
| 7 | Hasha backupen | `sha256sum` | se §3 |
| 8 | Verifiera backup | `node scripts/backup.mjs --verify <dir>` | **PASS**, exit 0 |
| 9 | Verifiera alla backuper | `node scripts/verify-backups.mjs <data>/backups` | **1 OK, 0 felaktiga**, exit 0 |
| 10 | Avvisa manipulerad kopia | en byte ändrad i `studyreward.db`, sedan `--verify` | **exit 1**, "checksumman stämmer inte för studyreward.db" |
| 11 | Återställ till tom katalog | `node scripts/restore.mjs <backup> --data-dir <mål> --port <fri> --yes` | **exit 0**, **573 ms** |
| 12 | Oberoende integritetskontroll | `PRAGMA integrity_check`, `foreign_key_check` | `ok`, **0** FK-överträdelser |
| 13 | Radantal efter restore | `COUNT(*)` | identiskt: users 3, profiles 3, children 3, sessions 4 |
| 14 | Filrättigheter | `stat` | katalog 0700, `studyreward.db` **0600**, `uploads/` 0700 |
| 15 | Starta server på återställd data | samma startkommando mot målet | `/api/health` = 200 |
| 16 | Inloggning med återställt lösenord | `POST /api/auth/login` | **200** |
| 17 | Autentiserade anrop | `GET /api/home`, `GET /api/points` | **200**, **200** |
| 18 | Fullt rökprov mot återställd instans | `DATA_DIR=<mål> BASE=http://127.0.0.1:<port> node scripts/smoke-test.mjs` | **38 godkända, 0 misslyckade**, exit 0 |
| 19 | Stoppa återställd instans | `kill -TERM` | **exit 0**, inga WAL/SHM-filer kvar |
| 20 | Runbookens efterkontroll | `DATA_DIR=<mål> node scripts/verify-token-storage.mjs` | **PASS**: 5 sessioner, 0 ogiltiga hashformat, 0 råa token på disk, 4 filer genomsökta |

## 3. Hashar och filstorlekar

Backupkatalogen `clean-20261208T000501576Z`:

| Fil | Storlek | Mode | SHA-256 |
|---|---|---|---|
| `studyreward.db` | 638 976 B | 600 | `d64662212ebfaba8e9a3dec2132b87f4d477c04cb917a5c2bc4e5b93c014ec9e` |
| `uploads.tar.gz` | 146 B | 600 | `e32ab7bcb79d7f0bfb58245315a1b0aae4bc5ff43498ff4282b82dcf1a11f8aa` |
| `SHA256SUMS` | 162 B | 600 | `b5b08c64c4ef2ddb34da9ed2f241a58637cbd56d81578d8305b5001a176a5550` |

Den återställda databasen har samma hash som kopian (`d6466221…`), vilket
bekräftar att `restore.mjs` skrev in exakt den verifierade filen och inte en
ny serialisering.

## 4. Vad som bevisades

- `backup.mjs` använder `VACUUM INTO`, inte `cp` av en levande db/wal, och
  kontrollerar integritet samt att inga råa sessionstoken följer med.
- Backuper skrivs med 0600 i en katalog som skapas med 0700.
- `--verify` fångar även en enda ändrad byte (SHA256SUMS kontrolleras).
- `restore.mjs` vägrar köra mot en server som lyssnar på porten, verifierar
  kopian, tar en pre-restore-backup, byter in atomiskt och verifierar
  resultatet (integritet + främmande nycklar + radantal).
- En återställd databas är direkt körbar: inloggning med gamla lösenordet,
  autentiserade anrop och hela rökprovet fungerar.
- Kontrollerad avstängning checkpointar WAL så att inga `-wal`/`-shm` ligger
  kvar efter avslut.

## 5. Vad som INTE är verifierat (NOT VERIFIED)

| Post | Varför |
|---|---|
| Offsite-mål (S3/R2/B2 eller annan region) | Ingen sådan miljö eller nyckel finns i denna miljö |
| Kryptering i vila och nyckelhantering (KMS) | Kräver beslut och infrastruktur; inget sådant är konfigurerat |
| RPO/RTO på produktionsstorlek | Övningen använde 640 kB; produktionsdatans storlek och disklatens på riktigt mål är okända |
| Automatisk schemaläggning och larm vid misslyckad backup | Kräver driftmiljö/cron/övervakning. Trösklarna är byggda och testade med attrappar, men inget larm har gått till en riktig mottagare |
| Återställning mot riktig produktionsdatabas | Otillåtet enligt uppdraget och ska alltid godkännas av ägaren |
| Retention-radering | `backup.mjs` raderar aldrig; retention måste skötas av extern princip |

**Uppmätt återställningstid:** 573 ms för en 640 kB-databas inklusive
verifiering. Det talet får **inte** användas som RTO för produktion; mät om
mot verklig datastorlek och disk.

## 6. Rekommendation: retention och behörigheter

- **Frekvens:** minst en schemalagd backup per dygn, plus en före varje
  underhållsarbete som kan påverka datan (migrering, återställning, manuellt
  databasingrepp).
- **Retention:** 7–14 dagliga + 4–8 veckovisa + 12 månadsvisa. `--keep`
  rapporterar bara kandidater; raderingen ska göras av en separat,
  loggad jobb med egen behörighet – aldrig av backup-skriptet.
- **Offsite:** minst en kopia i annan region/fysisk plats, skrivskyddat
  objektlager med versionering/object lock, SSE-KMS, egen livscykelregel.
- **Behörigheter:** datakatalog 0700, filer 0600 (processens umask sätter
  redan 077). Backupkatalogen får aldrig vara läsbar för andra användare på
  värden. Nycklar till offsite-lagret ska ligga i secrets-hantering, aldrig i
  repo eller miljöfil som checkas in.
- **Test:** kör denna övning minst en gång per kvartal och alltid efter
  ändringar i `backup-lib.mjs`/`restore.mjs`. Verifiera då även en medvetet
  trasig kopia (steg 10) så att avvisningen fortfarande fungerar.
- **Larm:** larma på utebliven backup, misslyckad `--verify`, avvikande
  storlek/hash och på att `pre-restore`-backuper börjar hopa sig.

## 7. H3.6.92 – negativa scenarier i den automatiska sviten

Varje rad körs i en isolerad `TMPDIR` med syntetisk data; ingen
produktionsdata används. Det här är testbevis, inte en ny manuell övning.

| Scenario | Test | Förväntat resultat |
|---|---|---|
| Trasig kopia (en byte ändrad) | `tests/security/hosting-config.test.mjs`, `offsite-ssh-quoting` | avvisas, inget `OK`, inget skickas |
| Saknad mottagare/nyckel | `hosting-config`, `offsite-ssh-quoting` | fail-closed, inget klartext skickas |
| Fel host key | `offsite-ssh-quoting` (`FAKE_SSH_FAIL=hostkey`) | fel, inget `OK` |
| Avbruten/yarhållen överföring | `offsite-ssh-quoting` (`FAKE_SSH_TRUNCATE`) | fel, ingen fil med färdigt namn |
| Fel SHA-256 vid återläsning | `offsite-ssh-quoting` (`FAKE_SSH_CORRUPT`) | fel, inget `OK` |
| Källfil ändras under körningen | `offsite-ssh-quoting` (sha256sum-attrapp) | avbryts före överföring |
| Symlink, FIFO eller `..` i källan | `offsite-ssh-quoting` (S-11) | avbryts före packning |
| Full disk | `backup-alert-lock.test.mjs` (df-attrapp) | avbryts innan docker startar |
| Ogiltig UID/GID | `restore-guard.test.mjs` | avbryts, ingen chown |
| Den nyaste backupen | `hosting-config.test.mjs` | raderas aldrig vid retention |
| Två samtidiga backuper | `backup-alert-lock.test.mjs` | andra körningen exit 75 |
| Ingen ny backupkatalog skapades (H3.6.94) | `backup-alert-lock.test.mjs` (docker-attrapp `noop`) | avbryts, ingen gammal kopia verifieras eller skickas som ny |

Kvar som **NOT VERIFIED**: en krasch mitt i `restore.mjs` mot en riktig disk
(den atomiska ombyttningen är testad, men inte ett strömavbrott), samt
återställning mot produktionsstorlek.

## 7.1 Ålderskontroll av övningen (H3.6.93)

En övning som aldrig körs syns inte i någon logg. Därför läser `backup.sh` en
markörfil vid varje körning:

| Post | Värde |
|---|---|
| Standardökväg | `/var/lib/studyreward-offsite/restore-drill.last` (`DRILL_MARKER`) |
| Format | en rad, `ÅÅÅÅ-MM-DD` i UTC |
| Varning | äldre än 90 dagar (`DRILL_WARN_DAYS`) |
| Kritisk varning | äldre än 180 dagar (`DRILL_ALERT_DAYS`) |
| Markören saknas | varning: ingen övning är registrerad |

Kontrollen avbryter aldrig en backup. Den skickar samma larm som övriga
varningar (`StudyReward backup WARNING`), eller skriver bara till journalen när
`ALERT_WEBHOOK_URL` saknas. Skriv markören efter en genomförd övning:

```bash
install -d -m 700 /var/lib/studyreward-offsite
date -u +%Y-%m-%d >/var/lib/studyreward-offsite/restore-drill.last
chmod 600 /var/lib/studyreward-offsite/restore-drill.last
```

Trösklarna prövas i `tests/security/monitoring-alerts.test.mjs` (90 och 180
dagar, saknad marköre och färsk markör). Det är ett test av kontrollen, inte en
ny manuell övning: själva återställningen enligt §2 är fortfarande den enda
genomförda övningen.

## 8. Anmärkningar om verktygen

Inga fel hittades i `backup.mjs`, `restore.mjs` eller `verify-backups.mjs`
under övningen. Två operativa detaljer att känna till:

1. `restore.mjs` kräver `--port` (standard 3000) och att servern är stoppad;
   i en container måste porten anges explicit om appen lyssnar på annat.
2. `restore.mjs` skriver en `pre-restore`-backup i måldatakatalogen. Den är
   avsiktlig och ska bevaras tills återställningen är godkänd.
