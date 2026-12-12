# Runbook: backup och återställning

Driftinstruktion för StudyRewards backup- och återställningssystem. Alla
kommandon körs från projektroten. Skripten rör aldrig en backup utan att bara
läsa den, och en återställning byter aldrig ut data förrän backupen och den nya
datan har verifierats.

## 1. Backupfrekvens

- Ta en backup innan varje underhållsarbete som kan påverka datan (migrering,
  återställning, manuella databasingrepp).
- Ta minst en schemalagd backup per dygn i produktion:

  ```bash
  node scripts/backup.mjs --keep 7
  ```

  `--keep` påverkar bara vilka äldre backuper som *rapporteras* som möjliga att
  ta bort. Skriptet raderar aldrig något.
- Verifiera efter varje backup att den är komplett:

  ```bash
  node scripts/backup.mjs --verify data/backups/clean-<tidsstämpel>
  npm run verify-backups
  ```

`npm run verify-backups` kontrollerar samtliga backuper, rapporterar varje
backup separat och avslutar med exit 1 om någon är felaktig. Den är skrivskyddad
och ändrar, reparerar eller raderar aldrig en backup.

## 2. Restore och rollback

```bash
# 1. Stoppa servern.
# 2. Kontrollera backupen.
node scripts/backup.mjs --verify data/backups/clean-<tidsstämpel>

# 3. Återställ.
node scripts/restore.mjs data/backups/clean-<tidsstämpel> --yes
```

Ange `--port <port>` om servern använder en annan port än 3000 och
`--data-dir <katalog>` om datan ligger någon annanstans än i `./data`. Utan
`--yes` gör skriptet ingenting (exit 2).

Körs återställningen i en container krävs dessutom `--app-stopped`. Containern
ser bara sin egen PID- och nätverksnamnrymd, så den kan inte själv bevisa att
appen på värden är stoppad. Flaggan är operatörens kvitto; utan den avbryter
skriptet före varje skrivning.

### 2b. Återställning i drift (Docker)

I drift ägs datan av uid 1000 och appen kör i en container. Kör därför
återställningen **i backup-containern**, inte som root på värden: en
root-körning lämnar filer ägda av root, och containern får då `SQLITE_CANTOPEN`
efter en i övrigt lyckad återställning.

```bash
cd /opt/studyreward
docker compose stop app

# read-only verifiering. Backupjobbet har datakatalogen read-only och
# backupkatalogen på /backup.
docker compose --profile ops run --rm --no-deps backup \
  node scripts/backup.mjs --verify /backup/clean-<tidsstämpel>

# återställning (skriptet vägrar om databasen är öppen, och vägrar som root).
# Tjänsten restore har datakatalogen skrivbar; backupjobbet har den read-only.
docker compose --profile ops run --rm --no-deps restore \
  node scripts/restore.mjs /backup/clean-<tidsstämpel> --app-stopped \
  --data-dir /var/lib/studyreward --yes

docker compose start app
curl -fsS https://<domän>/api/health
docker compose exec app id            # uid=1000(node)
```

Backupjobbet kan aldrig skriva i datakatalogen (read-only mount), så en
återställning kan bara köras i tjänsten `restore`. Det är avsiktligt: ett
komprometterat backupjobb ska inte kunna ändra live-datan.

`restore.mjs` avbryter som root med en förklaring. Behöver du ändå köra som
root går det med `--allow-root`; då sätts ägaren till `STUDYREWARD_DATA_UID`:
`STUDYREWARD_DATA_GID` (standard 1000:1000, tillåtna värden 1–4294967294 –
0/root avvisas) efter bytet.

Ägarbytet rör bara den verifierade datakatalogen: `studyreward.db` med sidofiler,
`uploads/`, `backups/` och `.restore-*`. En `--data-dir` som pekar på `/`,
`/etc`, `/var`, `/usr`, en hemkatalog eller en symbolisk länk dit avvisas före
låset och före kontrollen av servern. Länkar inuti trädet följs aldrig, och ett
misslyckat `chown` (t.ex. utan root) avbryter återställningen och rullar
tillbaka i stället för att rapportera "Klart".

Efter en återställning i drift: verifiera health, logga in med ett riktigt
konto och kontrollera att uppladdade filer går att öppna. Skriptet vägrar om
appen fortfarande kör, eftersom det kontrollerar både porten, pidfilen och
öppna filhandtag i `/proc`. Inifrån backup-containern ser dessa kontroller bara
containerns egen PID- och nätverksnamnrymd – `docker compose stop app` är
därför obligatoriskt, och skriptet skriver en påminnelse när det känner igen en
container.

Vid ett fel **före** bytet lämnas live-datat orört. Vid ett fel **efter** att
bytet påbörjats rullas det tillbaka automatiskt och verifieras mot journalens
`beforeDbHash`/`beforeUploadsDigest` innan skriptet avslutar med exit 1. Varje
återställning tar först en `pre-restore`-backup; sökvägen skrivs ut och är den
kopia som gäller om något ändå går fel.

Efter en lyckad återställning:

```bash
node scripts/verify-token-storage.mjs
npm start
```

## 3. Dry-run före städning

Kvarlämnade arbetskataloger (`.restore-*`) rapporteras men raderas aldrig
automatiskt. Se alltid efter vad som skulle hända innan du städar:

```bash
node scripts/restore.mjs --clean-workdirs --dry-run
```

Dry-run kräver inget `--yes`, tar inget lås, kontrollerar inte servern och
skriver ingenting i datakatalogen. Den visar `SKULLE TA BORT` respektive
`BEHÅLLEN` med samma verifiering och samma skäl som den riktiga städningen.

Städning på riktigt:

```bash
node scripts/restore.mjs --clean-workdirs --yes
```

Den raderar bara kataloger utan journal där `previous/` är tom, och kataloger
med fas `done`/`rolled-back` där innehållet i `previous/` bevisligen finns i den
angivna, verifierade pre-restore-backupen. Allt annat behålls med ett skäl.
Symlänkar avvisas. Inga backuper rörs.

## 4. TMPDIR och diskutrymme

Verifiering och städning arbetar på kopior i en privat katalog under `TMPDIR`
(kataloger med mode 700). Behovet är ungefär:

- en kopia av databasen plus en `VACUUM INTO`-kopia: cirka 2× databasens storlek,
- uppackade uppladdningar: ungefär `uploads/` storlek,
- några megabyte för journal och temporära filer.

Se till att `TMPDIR` har minst `2 × databas + uploads + 100 MB` ledigt. Är
`TMPDIR` oanvändbar (saknas, är en fil eller inte skrivbar) avbryter städningen
med ett tydligt fel **innan** något raderas. Tar disken slut mitt i en
verifiering behålls katalogen som inte kunde verifieras.

## 5. Kvarlämnade arbetskataloger

En `.restore-*`-katalog blir kvar om processen dödas utan att kunna städa
(`kill -9`, strömavbrott) eller om städningen avbryts.

- Nästa återställning hittar journalen och rullar automatiskt tillbaka den
  avbrutna körningen innan den gör något annat.
- Är katalogen avslutad (`done`/`rolled-back`) behandlas den som historik och
  kan städas med `--clean-workdirs`.
- Saknar katalogen journal men har filer i `previous/` stoppar både
  återställning och städning med hänvisning till manuell granskning. Ta bort den
  manuellt först när du kontrollerat att innehållet finns i en verifierad backup.

## 6. Backup-retention och pre-restore-tillväxt

- `backup.mjs` raderar aldrig något. Retention är manuell: granska
  `npm run verify-backups` och ta bort gamla backuper först när du är säker på
  att en nyare, verifierad backup finns.
- Varje återställningsförsök skapar en `pre-restore-*`-backup som **inte** tas
  bort automatiskt. Efter upprepade försök kan `data/backups` växa. Kontrollera
  storleken med `du -sh data/backups` och rensa äldre `pre-restore-*` manuellt
  när motsvarande data finns i en nyare backup eller inte längre behövs.
- Ta aldrig bort den senaste verifierade backuper eller en `pre-restore`-backup
  som hör till en ännu inte granskad återställning.

## 7. SQLite WAL/SHM

Databasen körs i WAL-läge. En levande `studyreward.db-wal` kan innehålla
committade sidor som ännu inte skrivits in i huvudfilen.

- Stoppa alltid servern före backup och återställning. Skripten vägrar annars.
- `backup.mjs` använder `VACUUM INTO`, så backupen innehåller även det som
  ligger i WAL.
- Städningens `beforeDbHash` och `VACUUM`-jämförelse läser huvudfilen. Finns en
  kvarvarande `-wal` med committade sidor kan jämförelsen inte bevisa likhet –
  katalogen **behålls** då (säker riktning). Starta servern en gång så att WAL
  checkpointas, eller granska katalogen manuellt.

## 8. Filbehörigheter och körning som root

- `data/` sätts till 700 och databasen, journalen och backuperna till 600.
- Kör som användaren som äger `data/`. Kör du som root blir nya filer ägda av
  root, och appen kan då inte skriva till dem. Skriptet varnar men fortsätter.
- Kör aldrig `chmod -R 777` på `data/`; det exponerar sessions- och
  användardata.

## 9. Plötsliga processavbrott

| Avbrott | Hantering |
|---|---|
| Normalt avslut, `process.exit()` | Scratch städas, låset släpps, journalen är skriven |
| `SIGINT`/`SIGTERM` under återställning | Rollback körs och verifieras, exit 1 |
| `SIGINT`/`SIGTERM` under städning | Scratch städas, exit 130/143 |
| `SIGKILL`, strömavbrott | **Kan inte fångas.** Journalen ligger kvar och nästa körning rullar tillbaka; en `studyreward-clean-*`-katalog kan ligga kvar i `TMPDIR` |
| Strömavbrott mitt i ett namnbyte | `fsync` före varje journalanteckning; journalen beskriver utgångsläget och recovery rullar tillbaka |

En kvarlämnad `studyreward-clean-*`-katalog innehåller bara kopior av data som
redan finns i `data/` och i backuperna. Den är 700, används aldrig av
återställningen och kan tas bort manuellt. På filsystem som inte stöder `fsync`
av kataloger kan katalogposternas varaktighet vid strömavbrott inte garanteras.

## 10. Riskregister

Status efter Fas 3.

| Risk | Status | Kommentar |
|---|---|---|
| R1 – dry-run tar inget lås | Kvarstår (låg) | Kan köras samtidigt som en städning; samtidigheten är testad och dry-run raderar aldrig. Ett rått `ENOENT` kan avbryta kommandot om en katalog försvinner mitt i läsningen. |
| R2 – VACUUM-jämförelse är SQLite-versionsberoende | Kvarstår (låg) | Ger falskt "motsvarar inte innehållet" → katalogen behålls. Säker riktning, men kräver manuell granskning. |
| R3 – `-wal` beaktas inte i `beforeDbHash` | Kvarstår (låg) | Katalogen behålls. Se avsnitt 7. |
| R4 – utrymmeskrav i TMPDIR | Kvarstår (låg) | Dokumenterat i avsnitt 4; oanvändbar TMPDIR ger nu ett tydligt fel före radering. `ENOSPC` mitt i en verifiering avbryter kommandot. |
| R5 – tomt `--data-dir=` | Åtgärdad | Avvisas med `--data-dir kräver en katalog`. |
| R6 – specialfil i `previous/` | Åtgärdad | Jämförelsen kräver en vanlig fil; FIFO/specialfil ger ett tydligt fel. |
| R7 – symlinkskyddet var implicit | Åtgärdad | Arbetskatalog och `previous/` som är symlänkar avvisas uttryckligen och testas. |
| R8 – ingen committad baslinje | Åtgärdad | Fas 3 avslutas med en lokal commit av backup-/återställningssystemet. |
| R9 – negativ kontroll matchar källrader | Kvarstår (låg) | Fallerar högljutt om raderna ändras; avsiktligt. |
| R10 – pre-restore-backuper växer | Kvarstår (låg) | Rensas manuellt, se avsnitt 6. |

Ytterligare kända begränsningar: `fsync` av kataloger stöds inte på alla
filsystem, och `SIGKILL`/strömavbrott kan aldrig ge städning av `TMPDIR`.
