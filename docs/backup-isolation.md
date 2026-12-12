# Backupjobbets isolering (H3.6.98)

Det här dokumentet beskriver hur backupjobbet kan läsa en levande SQLite-databas
i WAL-läge utan att ha skrivrätt i datakatalogen, och vilka skydd som gäller för
backupkatalogen. Allt är prövat i `tests/security/backup-isolation.test.mjs`
(39 kontroller) och `tests/security/backup-permissions.test.mjs`.

## 1. Problem

H3.6.97 monterade datakatalogen **skrivbar** i backupcontainern och skrev
backuperna till `<DATA_DIR>/backups`. Ett fel i backupkoden, ett ont argument
eller en komprometterad image kunde därför ändra DB, WAL eller SHM. Att bara
lägga till `:ro` utan att förstå WAL hade varit en gissning: en read-only
anslutning till en WAL-databas kan behöva `-shm`, och `VACUUM INTO` får inte
skriva i källan.

## 2. Ny montering

| Tjänst | Datakatalog | Backupkatalog | Startas av |
|---|---|---|---|
| `app` | `/var/lib/studyreward` (rw) | `/backup` (**ro**) | `docker compose up -d` |
| `backup` | `/var/lib/studyreward` (**ro**) | `/backup` (rw) | `deploy/backup.sh` (profil `ops`) |
| `restore` | `/var/lib/studyreward` (rw) | `/backup` (rw) | `docs/restore-runbook.md` (profil `ops`) |

Backupjobbet skriver bara i `/backup`. `scripts/backup.mjs` har fått
`--backup-dir`; standard är fortfarande `<data-dir>/backups`, så en körning på
värden fungerar som förut. `deploy/backup.sh` prövar före varje körning att
monteringen verkligen är read-only: en container skriver en probe-fil och
avslutar med kod 9 om skrivningen lyckas. Då avbryts jobbet innan någon backup
skapas. En trasig container ger bara en varning – själva backupen misslyckas då
ändå och rapporteras som fel.

## 3. WAL-frågan: mätt, inte antagen

Försöket kördes i den här arbetsmiljön (Linux, Node 24.22.1, SQLite via
`node:sqlite`) med ett **riktigt read-only bind mount**:

```bash
unshare -rm bash -c '
  mount --bind /tmp/x/data /tmp/x/mnt
  mount -o remount,ro,bind /tmp/x/mnt
  node scripts/backup.mjs --data-dir /tmp/x/mnt --backup-dir /tmp/x/backups'
```

Resultat:

- `mount` gav `Read-only file system` för `touch /tmp/x/mnt/probe` (EROFS).
- `new DatabaseSync(db, { readOnly: true })` + `VACUUM INTO` **lyckades** med
  `journal_mode=wal` och en separat skrivarprocess som kontinuerligt committade
  nya rader.
- `PRAGMA integrity_check` i kopian gav `ok`, och kopian innehöll minst alla
  rader som fanns när mätningen startade.
- SHA-256 för `studyreward.db`, `-wal`, `-shm` och en uppladdning var **oförändrade**
  efter backupen. Inga nya filer (inte ens `-shm`) skapades i den read-only
  monterade katalogen.
- Skrivaren fick inga `SQLITE_BUSY`- eller skrivfel under backupen: WAL låter en
  läsare och en skrivare arbeta samtidigt.

Slutsats: en read-only anslutning + `VACUUM INTO` ger en konsekvent bild utan
att skriva i källan, även med en aktiv WAL-skrivare. Det är den primära vägen.

### Reservväg

Om read-only-anslutningen **inte kan öppna WAL** (t.ex. efter en krasch där
`-shm` saknas och WAL behöver återställas) kopieras `-wal` och databasen till en
privat tempkatalog (0700). `VACUUM INTO` körs då på kopian, som öppnas
skrivbar så att SQLite kan återställa WAL där. Kopian kontrolleras med
`integrity_check` och görs om upp till tre gånger. Källan öppnas aldrig
skrivbart i någon väg.

Reservvägen kan i sällsynta fall ge en **äldre** men konsekvent bild (en
checkpoint mellan de två filkopiorna). Den kan aldrig skriva i källan. En trasig
kopia upptäcks av `integrity_check` och ger ett nytt försök; om alla försök
misslyckas avbryts backupen utan utdata.

## 4. Backupkatalogen: filhandtag i stället för sökväg

`scripts/backup-permissions.mjs` öppnar backupkatalogen med
`O_RDONLY|O_DIRECTORY|O_NOFOLLOW` och läser mode, ägare och `dev:ino` från
**filhandtaget** (`fstat`). Sökvägen jämförs därefter mot handtagets identitet.
På Linux skrivs alla filer via `/proc/self/fd/<fd>`, så en omdöpning av
sökvägen kan inte styra skrivningen till en annan katalog. På macOS och Windows
saknas `/proc`; där används sökvägen, men identiteten kontrolleras före och
efter varje steg.

Krav som gäller och testas:

- katalogen är 0700 och ägs av processens uid (annars fail-closed),
- symlink avvisas (`O_NOFOLLOW` + identitetskontroll),
- backupkatalogen får inte vara datakatalogen eller ligga i `uploads/`,
- utdata byggs i `.<namn>.partial` (0700) och publiceras med ett atomiskt
  namnbyte först när allt är verifierat,
- en avbruten körning lämnar ingen `clean-*`; gamla partialkataloger (> 6 h,
  samma ägare) städas vid nästa körning,
- `tar` får sitt arkiv via ett filhandtag på stdout, eftersom en barnprocess
  inte kan använda Node-processens `/proc/self/fd`,
- ENOSPC ger ett tydligt fel, ingen publicerad katalog och ingen kvarvarande
  partialkatalog.

## 5. Lås och återställning

Backupen tar ett lås i backupkatalogen (alltid skrivbar). När datakatalogen är
skrivbar tas **även** dess lås (`.backup.lock`), samma lås som `restore.mjs`
använder. Då kan en backup och en återställning aldrig byta ut datan under
varandra.

I backupcontainern är datakatalogen read-only. Låset kan då inte skapas. En
redan befintlig låsfil (pågående återställning) får aldrig ignoreras: finns den
avbryts backupen med ett tydligt fel. Kvarvarande risk: en återställning som
startar *efter* att backupen börjat kan inte se backupens lås i den
skrivskyddade katalogen. Därför gäller att:

- schemalagd backup körs via `deploy/backup.sh`, som håller `flock` i
  backupkatalogen under hela körningen,
- återställning körs i `restore`-tjänsten enligt runbooken och kräver att appen
  stoppats.

## 6. Vad som inte är verifierat (BLOCKED)

- Riktig `docker compose`/Docker-daemon finns inte i arbetsmiljön. Monteringarna
  är därför bara statiskt kontrollerade; probe-kontrollen i `deploy/backup.sh`
  är det runtime-skydd som ska bevisa dem i drift.
- `restore`-tjänsten är inte körd i Docker. Runbookens kommandon för
  återställning måste byta tjänst från `backup` till `restore` (se
  `docs/restore-runbook.md`).
- En körning på värden i en **skrivbar** datakatalog kan låta SQLite skapa tomma
  `-shm`/`-wal`-sidofiler (SQLites läs väg). DB-innehållet ändras inte. I
  containern är katalogen read-only, så det kan inte ske där.
- Körning som root mot en katalog som ägs av uid 1000 avvisas av
  ägarkontrollen. Det är avsiktligt: produktionsflödet kör i containern som
  uid 1000.

## 7. Tester

| Test | Kontroller |
|---|---|
| `tests/security/backup-isolation.test.mjs` | 39: read-only mount, EROFS, aktiv skrivare, TOCTOU, ägare, lås, ENOSPC, partial-städning, compose, probe |
| `tests/security/backup-permissions.test.mjs` | 37: 0700/0755, filmode, symlink, `--backup-dir`, offsite-argument |
| `tests/security/backup-alert-lock.test.mjs` | 94: larm, lås, retention |
| `tests/restore/restore.test.mjs` | 233: återställning och rollback |
