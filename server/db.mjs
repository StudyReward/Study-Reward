// SQLite-databas med schema för konton, studier, poäng, quiz och belöningar.
import { DatabaseSync } from 'node:sqlite';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DATABASE_SUFFIXES, assertOpenedFileIdentity, fileIdentity, isInside, sameIdentity,
} from './db-guard.mjs';

// Nya filer (databas, WAL, backuper, uppladdningar) ska bara kunna läsas av
// ägaren. Umask gäller filer som skapas därefter – aldrig befintliga – och
// påverkar bara den här processen, inte andra processer på maskinen.
process.umask(0o077);

// ---------------------------------------------------------------- datakatalog
// H3.6.16: datakatalogen får inte kunna väljas av misstag. Alla moduler som
// importerar db.mjs öppnar och migrerar databasen direkt vid import, så en
// felaktig sökväg här skriver till den riktiga databasen innan någon annan
// kontroll hinner köras. Skyddet ligger därför först i filen – före mkdir,
// versionskontroll och varje DDL.
//
// Reglerna är fail-closed:
//   • Servern (server/index.mjs) behåller sitt dokumenterade standardläge:
//     DATA_DIR är valfri och standard är <cwd>/data. NODE_ENV måste dock vara
//     satt och känt redan här, så att en saknad/okänd miljö aldrig hinner
//     migrera en databas innan index.mjs avvisar starten.
//   • Alla andra ingångar (tester, hjälpskript, node -e, ad-hoc-importer) måste
//     ange DATA_DIR uttryckligen och katalogen måste ligga under TMPDIR.
//   • Ett hjälpskript får bara använda en delad katalog utanför TMPDIR när
//     STUDYREWARD_ALLOW_SHARED_DATA_DIR=1 är uttryckligen satt. Det krävs för
//     medvetna produktionsverktyg som make-admin/dev-premium.
//   • NODE_ENV=test får aldrig kringgå TMPDIR-kravet, inte ens med flaggan.
//   • Tom DATA_DIR, en DATA_DIR som är en fil och en TMPDIR som pekar in i
//     projektet avvisas i stället för att tyst falla tillbaka på ./data.
const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(MODULE_DIR, '..');
const REPO_DATA_DIR = path.join(REPO_ROOT, 'data');
const SERVER_ENTRY = path.join(MODULE_DIR, 'index.mjs');
const KNOWN_ENVIRONMENTS = new Set(['production', 'development', 'test']);
const ALLOW_SHARED = process.env.STUDYREWARD_ALLOW_SHARED_DATA_DIR === '1';

/**
 * Absolut sökväg med symlänkar upplösta så långt katalogen finns. En länk i
 * TMPDIR som pekar in i produktionskatalogen ska inte kunna godkännas som
 * isolerad bara för att den ligger under /tmp.
 */
function canonicalPath(target) {
  let current = path.resolve(target);
  const tail = [];
  for (;;) {
    try {
      return path.join(fs.realpathSync(current), ...tail);
    } catch {
      const parent = path.dirname(current);
      if (parent === current) return path.join(current, ...tail);
      tail.unshift(path.basename(current));
      current = parent;
    }
  }
}

const entrypoint = process.argv[1] ? canonicalPath(process.argv[1]) : null;
const isServerEntrypoint = entrypoint === canonicalPath(SERVER_ENTRY);
const nodeEnv = String(process.env.NODE_ENV ?? '').trim();

if (nodeEnv && !KNOWN_ENVIRONMENTS.has(nodeEnv)) {
  throw new Error(`Okänt NODE_ENV "${nodeEnv.slice(0, 40)}". Använd production, development eller test. Servern startar inte.`);
}
if (isServerEntrypoint && !nodeEnv) {
  // Samma besked som index.mjs, men före databasen öppnas. Annars skulle en
  // server utan NODE_ENV hinna migrera produktionsdatabasen och därefter ändå
  // avvisas av produktionskontrollen.
  throw new Error('NODE_ENV saknas. Sätt NODE_ENV=production i drift och NODE_ENV=development lokalt (t.ex. NODE_ENV=development npm run dev). Servern startar inte.');
}

const rawDataDir = process.env.DATA_DIR;
if (rawDataDir !== undefined && !String(rawDataDir).trim()) {
  throw new Error('DATA_DIR är satt men tom. En tom sökväg får aldrig tyst falla tillbaka på standardkatalogen ./data, som kan vara produktionsdata. Sätt DATA_DIR till en uttrycklig katalog eller ta bort variabeln. Servern startar inte.');
}
const hasExplicitDataDir = rawDataDir !== undefined;

// Absolut sökväg även när DATA_DIR anges relativt. Filkontrollerna i servern
// jämför resolve:ade sökvägar mot lagringskatalogen; en relativ bas skulle göra
// att varje sådan jämförelse fallerar.
const DATA_DIR = path.resolve(hasExplicitDataDir ? rawDataDir : path.join(process.cwd(), 'data'));

function assertIsolatedDataDir() {
  if (!hasExplicitDataDir) {
    throw new Error(isServerEntrypoint
      ? 'NODE_ENV=test kräver en uttryckligen angiven DATA_DIR i en isolerad tillfällig katalog. Standardkatalogen ./data kan innehålla produktionsdata och får inte användas av tester. Exempel: DATA_DIR=$(mktemp -d). Servern startar inte.'
      : 'DATA_DIR saknas. En test- eller hjälpmodul får inte använda standardkatalogen ./data, eftersom den kan innehålla produktionsdata. Sätt DATA_DIR till en isolerad tillfällig katalog, t.ex. DATA_DIR=$(mktemp -d). Servern startar inte.');
  }

  const target = canonicalPath(DATA_DIR);
  const tempRoot = canonicalPath(os.tmpdir());
  // TMPDIR måste vara helt skilt från projektet. Ligger det inuti projektet
  // kan det innehålla produktionsdata; omfattar det projektet (t.ex. "/" eller
  // /workspace) skulle projektets data/ felaktigt räknas som "under TMPDIR".
  // Båda riktningarna avvisas, så en förälder till repoet kan inte användas
  // som falsk isolering.
  if (isInside(REPO_ROOT, tempRoot) || isInside(tempRoot, REPO_ROOT)) {
    throw new Error(`TMPDIR (${tempRoot}) ligger inuti eller omfattar projektet (${REPO_ROOT}) och kan därför innehålla produktionsdata. Använd en riktig tillfällig katalog utanför projektet. Servern startar inte.`);
  }
  const isolated = isInside(tempRoot, target);

  if (nodeEnv === 'test' && !isolated) {
    throw new Error(`DATA_DIR (${DATA_DIR}) ligger utanför TMPDIR (${tempRoot}). NODE_ENV=test får bara använda en isolerad tillfällig katalog, aldrig produktionsdata. Servern startar inte.`);
  }
  if (!isolated && !ALLOW_SHARED) {
    throw new Error(`DATA_DIR (${DATA_DIR}) ligger utanför TMPDIR (${tempRoot}). Ett hjälpprogram får bara öppna en delad datakatalog när STUDYREWARD_ALLOW_SHARED_DATA_DIR=1 är uttryckligen satt. Annars kan produktionsdatabasen öppnas av misstag. Servern startar inte.`);
  }
}

if (!isServerEntrypoint || nodeEnv === 'test') assertIsolatedDataDir();

if (fs.existsSync(DATA_DIR) && !fs.statSync(DATA_DIR).isDirectory()) {
  throw new Error(`DATA_DIR (${DATA_DIR}) finns men är inte en katalog. Servern startar inte.`);
}
fs.mkdirSync(DATA_DIR, { recursive: true });

/**
 * Databasfilens sökväg. DATA_DIR är den dokumenterade katalogen och standarden
 * är <DATA_DIR>/studyreward.db, som säkerhetskopieringen, återställningen och
 * testerna letar efter. DB_PATH kan peka ut filen uttryckligen (t.ex.
 * DB_PATH=/data/app.db i en container), men filen måste ligga i DATA_DIR:
 * isoleringskontrollerna, rättighetsstädningen och Docker-imagen arbetar mot
 * den katalogen, och en databas utanför den skulle kringgå dem.
 */
function resolveDbPath() {
  const raw = process.env.DB_PATH;
  if (raw !== undefined && !String(raw).trim()) {
    throw new Error('DB_PATH är satt men tom. Sätt DB_PATH till en uttrycklig filsökväg eller ta bort variabeln. Servern startar inte.');
  }
  if (raw === undefined) return path.join(DATA_DIR, 'studyreward.db');

  const resolved = path.resolve(String(raw));
  if (resolved === DATA_DIR || !isInside(DATA_DIR, resolved)) {
    throw new Error(`DB_PATH (${resolved}) ligger utanför DATA_DIR (${DATA_DIR}). Databasfilen måste ligga i datakatalogen. Servern startar inte.`);
  }
  return resolved;
}

export const DB_PATH = resolveDbPath();

// Filens katalog måste finnas innan SQLite öppnar den. DATA_DIR skapades ovan,
// men DB_PATH kan ligga i en underkatalog som ännu inte finns.
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

/**
 * Startdiagnostik för databasfilen. Skriver till stderr, aldrig till stdout,
 * eftersom tester läser modulens stdout för att hitta DB_PATH.
 *
 * Utan den här raden blir ett fel i volymen bara "SQLITE_CANTOPEN (errcode
 * 14)" utan förklaring. En katalog som root har monterat men som processen
 * (uid 1000, USER node) inte får skriva i ger exakt det felet.
 */
function describeAccess(target, mode) {
  try {
    fs.accessSync(target, mode);
    return 'ok';
  } catch (error) {
    const info = /** @type {{ code?: string, message?: string }} */ (error);
    return String(info?.code ?? info?.message ?? 'fel');
  }
}

function logDatabaseTarget() {
  const dir = path.dirname(DB_PATH);
  const rw = fs.constants.R_OK | fs.constants.W_OK;
  const dirExists = fs.existsSync(dir);
  const fileExists = fs.existsSync(DB_PATH);
  process.stderr.write(
    `[db] DB_PATH=${DB_PATH} DATA_DIR=${DATA_DIR}`
    + ` katalog=${dir} katalogFinns=${dirExists}`
    + ` katalogAtkomst=${dirExists ? describeAccess(dir, rw | fs.constants.X_OK) : 'saknas'}`
    + ` filFinns=${fileExists} filAtkomst=${fileExists ? describeAccess(DB_PATH, rw) : 'skapas'}\n`,
  );
}

/**
 * H3.6.17/H3.6.18: en katalog som ligger under TMPDIR är inte isolerad om
 * själva databasfilen är en länk till produktionsdatabasen. SQLite följer
 * symlänkar, och en hårdlänk har samma inode utan att sökvägen avslöjar det.
 *
 * Kontrollen öppnar varje fil med O_NOFOLLOW och läser identiteten på
 * filbeskrivningen (inte på sökvägen). Identiteten sparas och jämförs igen när
 * SQLite har öppnat databasen, så en sökväg som byts ut mellan kontrollen och
 * öppningen avvisas i stället för att litas på. -wal/-shm verifieras när
 * SQLite har öppnat dem: de får inte vara länkar och aldrig produktionsfilen.
 *
 * Bara filmetadata läses; ingen SQLite-anslutning öppnas mot produktionsfilen.
 * Produktionskatalogen själv är alltid tillåten (serverns normala läge).
 */
function prepareDatabaseFiles() {
  if (canonicalPath(DATA_DIR) === canonicalPath(REPO_DATA_DIR)) return null;

  const inspect = (file) => {
    try {
      return fileIdentity(file);
    } catch (error) {
      throw new Error(`Databasfilen ${file} kunde inte inspekteras: ${/** @type {{ message?: string }} */ (error)?.message}. Servern startar inte.`);
    }
  };
  const expected = new Map();
  const production = new Map();

  for (const suffix of DATABASE_SUFFIXES) {
    const file = `${DB_PATH}${suffix}`;
    const current = inspect(file);
    if (current.symlink) {
      throw new Error(`Databasfilen ${file} är en symbolisk länk. En länk kan peka på produktionsdatabasen även om katalogen ligger under TMPDIR. Använd en riktig fil i den isolerade katalogen. Servern startar inte.`);
    }
    if (current.exists && !current.regular) {
      throw new Error(`Databasfilen ${file} är inte en vanlig fil. En isolerad datakatalog får bara innehålla riktiga databasfiler. Servern startar inte.`);
    }
    const productionFile = inspect(path.join(REPO_DATA_DIR, `studyreward.db${suffix}`));
    const productionIdentity = productionFile.exists && !productionFile.symlink && productionFile.regular
      ? productionFile : null;
    production.set(suffix, productionIdentity);
    if (current.exists && productionIdentity && sameIdentity(current, productionIdentity)) {
      throw new Error(`Databasfilen ${file} är en hårdlänk till produktionsdatabasen (samma inode). En sådan katalog är inte isolerad. Servern startar inte.`);
    }
    expected.set(suffix, current.exists ? current : null);
  }

  return { expected, production };
}

const databaseFiles = prepareDatabaseFiles();

/** Verifierar WAL/SHM-filerna när SQLite har börjat skriva i dem. */
function assertOpenedDatabaseFiles(phase) {
  if (!databaseFiles) return;
  for (const suffix of ['-wal', '-shm']) {
    assertOpenedFileIdentity({
      file: `${DB_PATH}${suffix}`,
      // Identiteten från kontrollen jämförs inte för WAL/SHM: SQLite tar bort
      // och återskapar dem när den sista anslutningen stängs, vilket är normal
      // drift när flera processer delar databasen. I stället krävs att den
      // öppna filbeskrivningen (och sökvägen, om den finns) är samma vanliga
      // fil och aldrig produktionsfilen.
      production: databaseFiles.production.get(suffix),
      allowDeleted: true,
      description: `Databasfilen ${DB_PATH}${suffix} (${phase})`,
    });
  }
}

// Högsta databasschema som den här servern förstår. En databas som redan
// skrivits av en nyare server måste avvisas innan något skrivs.
//
// H3.5: versionen höjs till 5 när lease-kolumnerna blir en del av schemat.
// Annars accepterar en H3.3-server (som också stöder 4) en databas med
// claimed_by/lease_until och levererar rader som en annan process redan äger –
// multi-process-skyddet skulle då tyst försvinna vid en blandad version eller
// en återställning till äldre kod. Med 5 avvisas den databasen av äldre kod
// innan något skrivs.
export const SCHEMA_VERSION = 5;

/**
 * Läser den sparade schemaversionen på den redan verifierade anslutningen.
 *
 * H3.6.55: tidigare öppnades en separat read-only-anslutning **före**
 * huvudanslutningen. Mellan filidentitetskontrollen och den öppningen kunde
 * sökvägen bytas ut, så versionskontrollen kunde läsa en annan fil än den som
 * kontrollerades – och SQLite kunde skapa en -shm för den. Nu läses versionen
 * först efter att assertOpenedFileIdentity har bekräftat att huvudanslutningen
 * öppnade exakt den fil som kontrollen godkände. Före den kontrollen har ingen
 * skrivning, PRAGMA eller migrering skett på anslutningen.
 *
 * Saknas schema_meta (äldre databas) eller själva raden (avbruten allra första
 * start) behandlas versionen som 0 så att migreringen kan slutföras. En rad som
 * finns men inte är ett icke-negativt heltal avvisas: ett tyst antagande om 0
 * skulle köra migreringar mot en databas vars version vi inte förstår.
 */
function readStoredSchemaVersion(connection) {
  const schemaMetaExists = Boolean(connection.prepare(
    "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'schema_meta'",
  ).get());
  if (!schemaMetaExists) return 0;
  const row = connection.prepare("SELECT value FROM schema_meta WHERE key = 'schema_version'").get();
  if (!row) return 0;
  const text = String(row.value ?? '').trim();
  if (!/^\d+$/.test(text)) {
    throw new Error(`Databasen har en ogiltig schema_version ("${text}"). Värdet måste vara ett icke-negativt heltal.`);
  }
  const version = Number(text);
  if (!Number.isSafeInteger(version) || version < 0) {
    throw new Error(`Databasen har en ogiltig schema_version ("${text}"). Värdet måste vara ett icke-negativt heltal.`);
  }
  return version;
}

logDatabaseTarget();
export const db = new DatabaseSync(DB_PATH);

// H3.6.18: sökvägen kan ha bytts ut mellan kontrollen och öppningen. Kontrollen
// gäller därför den fil SQLite faktiskt öppnade, inte sökvägen. Skulle den inte
// vara samma fil stängs anslutningen innan felet kastas vidare.
try {
  assertOpenedFileIdentity({
    file: DB_PATH,
    expected: databaseFiles?.expected.get('') ?? null,
    production: databaseFiles?.production.get('') ?? null,
    requireFd: true,
    description: `Databasfilen ${DB_PATH}`,
  });
} catch (error) {
  try { db.close(); } catch { /* anslutningen kan redan vara stängd */ }
  throw error;
}

// Vänta på en kort låsning redan vid versionskontrollen. busy_timeout gäller
// bara anslutningen och skriver inget i databasen. Utan den här raden kunde en
// samtidig kort skrivning ge SQLITE_BUSY innan den vanliga tidsgränsen hann
// sättas längre ned.
db.exec('PRAGMA busy_timeout = 5000;');

// H3.6.55: versionskontrollen görs på samma anslutning som just har
// identitetsverifierats. Ingen separat anslutning kan därför öppna en utbytt
// sökväg, och kontrollen kan inte heller skapa sidofiler för en annan fil.
let storedSchemaVersion;
try {
  storedSchemaVersion = readStoredSchemaVersion(db);
} catch (error) {
  try { db.close(); } catch { /* anslutningen kan redan vara stängd */ }
  throw new Error(`Databasen kunde inte läsas för versionskontroll: ${/** @type {{ message?: string }} */ (error)?.message}`);
}
if (storedSchemaVersion > SCHEMA_VERSION) {
  try { db.close(); } catch { /* anslutningen kan redan vara stängd */ }
  throw new Error(`Databasen har schema_version ${storedSchemaVersion}, men servern stöder högst ${SCHEMA_VERSION}.`);
}

db.exec('PRAGMA journal_mode = WAL;');
// WAL-läget öppnar -wal/-shm för en befintlig databas. Deras filbeskrivningar
// verifieras innan något skrivs; för en helt ny databas sker kontrollen efter
// den första skrivningen nedan i stället.
assertOpenedDatabaseFiles('efter WAL-läget');
db.exec('PRAGMA foreign_keys = ON;');
// Raderat innehåll nollställs i stället för att ligga kvar i fria sidor.
// Inställningen gäller per anslutning, och appen har en enda anslutning.
// Redan existerande fria sidor städas av VACUUM, inte av den här raden.
db.exec('PRAGMA secure_delete = ON;');
// Låt WAL-filen krympa vid checkpoint och checkpointa oftare än standard (1000).
db.exec('PRAGMA journal_size_limit = 16777216;');
db.exec('PRAGMA wal_autocheckpoint = 256;');
// En återställd kopia kan ha vidare behörigheter. Dra åt dem vid start; WAL/SHM
// skapas först vid första skrivningen och fångas då av samma loop.
for (const suffix of ['', '-wal', '-shm']) {
  try { fs.chmodSync(DB_PATH + suffix, 0o600); } catch { /* filen finns inte än */ }
}

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'student',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  track TEXT NOT NULL DEFAULT 'grund',
  scope TEXT NOT NULL DEFAULT '7',
  year TEXT,
  -- 'student' eller 'parent'. Kontotypen väljs vid registreringen och ändras
  -- inte av ett senare nivåbyte. Den påverkar bara presentationen: behörigheter
  -- styrs fortsatt av users.role och föräldraläget.
  account_type TEXT NOT NULL DEFAULT 'student',
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  area_key TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  selected_at TEXT NOT NULL,
  PRIMARY KEY (user_id, area_key)
);

CREATE TABLE IF NOT EXISTS study_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  area_key TEXT,
  subject_id TEXT,
  started_at TEXT NOT NULL,
  ended_at TEXT,
  seconds INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  points_awarded INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  area_key TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  questions TEXT NOT NULL,
  answers TEXT,
  correct_count INTEGER,
  total INTEGER NOT NULL,
  points_awarded INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  submitted_at TEXT
);

CREATE TABLE IF NOT EXISTS points_ledger (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  delta INTEGER NOT NULL,
  reason TEXT NOT NULL,
  detail TEXT,
  dedupe_key TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (user_id, dedupe_key)
);

CREATE TABLE IF NOT EXISTS uploads (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  mime TEXT NOT NULL,
  kind TEXT,
  size INTEGER NOT NULL,
  text_content TEXT,
  file_path TEXT,
  created_at TEXT NOT NULL,
  UNIQUE (user_id, name, size)
);

CREATE TABLE IF NOT EXISTS chat_message_uploads (
  message_id TEXT NOT NULL REFERENCES chat_messages(id) ON DELETE CASCADE,
  upload_id TEXT NOT NULL REFERENCES uploads(id) ON DELETE CASCADE,
  PRIMARY KEY (message_id, upload_id)
);

CREATE TABLE IF NOT EXISTS material_question_sets (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  upload_id TEXT NOT NULL REFERENCES uploads(id) ON DELETE CASCADE,
  area_key TEXT,
  questions TEXT NOT NULL,
  answers TEXT,
  score INTEGER,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,
  company TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  terms TEXT NOT NULL,
  discount TEXT NOT NULL,
  points_cost INTEGER NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  is_example INTEGER NOT NULL DEFAULT 1,
  valid_until TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS redemptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  offer_id TEXT NOT NULL,
  company TEXT NOT NULL,
  title TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  points_spent INTEGER NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  area_key TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ledger_user ON points_ledger(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON study_sessions(user_id, started_at);
CREATE INDEX IF NOT EXISTS idx_progress_user ON progress(user_id);
`);

// Första skrivningen öppnar WAL/SHM. Nu verifieras deras filbeskrivningar mot
// identiteten som kontrollen sparade, så att en länk som lagts dit efter
// kontrollen upptäcks innan den används vidare.
assertOpenedDatabaseFiles('efter första skrivningen');

// Migrering: äldre databaser kan sakna den tidigare year-kolumnen. Den behålls för kompatibilitet men används inte.
const profileColumns = db.prepare('PRAGMA table_info(profiles)').all().map((c) => c.name);
if (!profileColumns.includes('year')) db.exec('ALTER TABLE profiles ADD COLUMN year TEXT');
for (const col of ['program', 'inriktning', 'study_year']) {
  if (!profileColumns.includes(col)) db.exec(`ALTER TABLE profiles ADD COLUMN ${col} TEXT`);
}
// Migrering: kontotyp (elev eller förälder) valdes inte tidigare. Befintliga
// konton är elever, vilket är standardvärdet.
if (!profileColumns.includes('account_type')) {
  db.exec("ALTER TABLE profiles ADD COLUMN account_type TEXT NOT NULL DEFAULT 'student'");
}

// Städning: programmet är inte längre låst, så den tidigare låskolumnen och
// dess trigger tas bort. Alla program och ämnen går att välja fritt.
db.exec('DROP TRIGGER IF EXISTS lock_gym_program;');
if (profileColumns.includes('program_locked_at')) {
  db.exec('ALTER TABLE profiles DROP COLUMN program_locked_at;');
}

// Elevens egna ämnesval per studieår på gymnasiet. Ett ämne kan väljas i flera
// årskurser (t.ex. om eleven läser om en nivå) och valen ligger kvar även om
// eleven byter program – raden binder valet till det program den gjordes i.
db.exec(`
CREATE TABLE IF NOT EXISTS gym_subject_selections (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  program TEXT NOT NULL,
  inriktning TEXT,
  study_year TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  level_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, program, study_year, subject_id, level_id)
);

CREATE TABLE IF NOT EXISTS gym_favorites (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_id TEXT NOT NULL,
  level_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, subject_id, level_id)
);

CREATE INDEX IF NOT EXISTS idx_gym_selections_user ON gym_subject_selections(user_id, study_year);
CREATE INDEX IF NOT EXISTS idx_gym_favorites_user ON gym_favorites(user_id);
`);

// ---------------------------------------------------------------- abonnemang
// Ett köp ger en fast period (1, 3 eller 6 månader). Det finns ingen automatisk
// förnyelse: varje rad är ett engångsköp med ett tydligt slutdatum.
db.exec(`
CREATE TABLE IF NOT EXISTS subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_id TEXT NOT NULL,
  months INTEGER NOT NULL,
  price_ore INTEGER NOT NULL,
  source TEXT NOT NULL,
  reference TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  starts_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (reference)
);

CREATE TABLE IF NOT EXISTS payment_orders (
  id TEXT PRIMARY KEY,
  -- Ordern är en bokföringspost. När kontot raderas bevaras raden anonymt
  -- (user_id blir NULL) i stället för att kaskadraderas, så att återbetalningar,
  -- tvister och avstämning fortfarande kan kopplas till Stripe-betalningen.
  -- Äldre databaser byggs om till samma definition längre ned.
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  plan_id TEXT NOT NULL,
  months INTEGER NOT NULL,
  amount_ore INTEGER NOT NULL,
  method TEXT NOT NULL,
  reference TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending',
  provider_ref TEXT,
  note TEXT,
  -- Orderns varaktiga betalningsläge. En återbetalning eller tvist kan komma
  -- före betalningshändelsen; läget sparas därför på ordern så att samma säkra
  -- slutresultat nås oavsett i vilken ordning Stripe levererar händelserna.
  refund_state TEXT NOT NULL DEFAULT 'none',
  refunded_ore INTEGER NOT NULL DEFAULT 0,
  dispute_state TEXT NOT NULL DEFAULT 'none',
  dispute_id TEXT,
  -- Stripes charge-id sparas när det kommit tillsammans med betalningen. Det är
  -- den bestående kopplingen för en senare charge-only-händelse; en order utan
  -- sparat charge-id matchas aldrig på enbart ett charge-id.
  charge_id TEXT,
  created_at TEXT NOT NULL,
  paid_at TEXT,
  expires_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_orders_user ON payment_orders(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON payment_orders(status, created_at);

-- H3.6.98: premium-koden lagras bara som SHA-256. Klartexten finns i svaret
-- till den som skapar koden och skrivs aldrig till databasen. Nya databaser får
-- den här formen direkt; en äldre databas har kvar klartextkolumnen code tills
-- migreringen i server/premium-code-migration.mjs körs med --apply (kräver
-- ägarens godkännande, se docs/premium-code-migration.md).
CREATE TABLE IF NOT EXISTS premium_codes (
  code_hash TEXT PRIMARY KEY,
  plan_id TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL,
  used_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  used_at TEXT,
  subscription_id TEXT,
  revoked_at TEXT,
  CHECK (length(code_hash) = 64 AND code_hash NOT GLOB '*[^0-9a-f]*')
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user ON subscriptions(user_id, expires_at);
`);

// H3.6.97/H3.6.98: en äldre databas har klartextkolumnen `code` kvar. Kolumnen
// code_hash och dess index läggs då till, så att servern kan slå upp på hash
// även före migreringen. En ny databas har redan code_hash som primärnyckel;
// ALTER och index skapas då inte.
const premiumCodeColumns = db.prepare('PRAGMA table_info(premium_codes)').all().map((c) => c.name);
if (!premiumCodeColumns.includes('code_hash')) db.exec('ALTER TABLE premium_codes ADD COLUMN code_hash TEXT');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_premium_codes_hash ON premium_codes(code_hash) WHERE code_hash IS NOT NULL');
// H3.7.28: en kod kan spärras innan den har lösts in. NULL betyder giltig, så
// alla befintliga koder behåller sin verkan. ALTER är idempotent och rör inga
// prenumerationsrader.
if (!premiumCodeColumns.includes('revoked_at')) db.exec('ALTER TABLE premium_codes ADD COLUMN revoked_at TEXT');

// Migrering: ordern kopplas till Stripes betalning (payment_intent) så att en
// återbetalning eller tvist kan matchas tillbaka till rätt kund och period.
const orderColumns = db.prepare('PRAGMA table_info(payment_orders)').all().map((c) => c.name);
if (!orderColumns.includes('payment_intent')) db.exec('ALTER TABLE payment_orders ADD COLUMN payment_intent TEXT');

// --------------------------------------------------- betalningshistorik
// En betald order är en bokföringspost. Kaskadradering skulle radera det enda
// som binder en återbetalning eller tvist till Stripe-betalningen. Ordern
// bevaras därför anonymt: kopplingen till kontot tas bort (user_id = NULL),
// medan belopp, plan, referens och Stripes betalnings-id ligger kvar. Ingen
// e-postadress eller annan personuppgift finns i ordern.
//
// Prenumerationer (själva behörigheten) kaskadraderas fortfarande: de behövs
// inte för bokföringen och får aldrig återaktiveras för ett raderat konto.
function paymentOrderHistoryReady() {
  const column = db.prepare('PRAGMA table_info(payment_orders)').all().find((c) => c.name === 'user_id');
  const foreignKey = db.prepare('PRAGMA foreign_key_list(payment_orders)').all()
    .find((row) => row.from === 'user_id' && row.table === 'users');
  // H3.6.98: betalningsläget måste finnas i den ombyggda tabellen. Annars är
  // ombyggnaden inte klar, även om nyckeln på user_id är rätt.
  const columns = new Set(db.prepare('PRAGMA table_info(payment_orders)').all().map((row) => row.name));
  const keepsPaymentState = ['refund_state', 'refunded_ore', 'dispute_state', 'dispute_id', 'charge_id']
    .every((name) => columns.has(name));
  return Boolean(column && column.notnull === 0 && foreignKey
    && String(foreignKey.on_delete).toUpperCase() === 'SET NULL' && keepsPaymentState);
}

function rebuildPaymentOrdersForHistory() {
  if (paymentOrderHistoryReady()) return;
  const before = Number(db.prepare('SELECT COUNT(*) AS n FROM payment_orders').get()?.n ?? 0);
  // H3.6.98 (granskning, HIGH): en äldre databas kan redan ha återbetalnings-
  // och tvistläget. Den gamla ombyggnaden kopierade bara 14 kolumner och lade
  // till de fem betalningskolumnerna *efteråt* med standardvärden – en full
  // återbetalning blev "none" och ett charge-id gick förlorat. Kolumnerna
  // skapas nu i den nya tabellen och kopieras när de finns i källan.
  const sourceColumns = new Set(db.prepare('PRAGMA table_info(payment_orders)').all().map((column) => column.name));
  const source = (name, fallback) => (sourceColumns.has(name) ? name : fallback);
  const refundState = source('refund_state', "'none'");
  const refundedOre = source('refunded_ore', '0');
  const disputeState = source('dispute_state', "'none'");
  const disputeId = source('dispute_id', 'NULL');
  const chargeId = source('charge_id', 'NULL');
  // PRAGMA foreign_keys kan inte ändras inuti en transaktion. Ingen annan
  // tabell refererar till payment_orders, så ombyggnaden påverkar inga andra.
  db.exec('PRAGMA foreign_keys = OFF');
  try {
    db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(`CREATE TABLE payment_orders_history (
        id TEXT PRIMARY KEY,
        user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
        plan_id TEXT NOT NULL,
        months INTEGER NOT NULL,
        amount_ore INTEGER NOT NULL,
        method TEXT NOT NULL,
        reference TEXT NOT NULL UNIQUE,
        status TEXT NOT NULL DEFAULT 'pending',
        provider_ref TEXT,
        note TEXT,
        created_at TEXT NOT NULL,
        paid_at TEXT,
        expires_at TEXT,
        payment_intent TEXT,
        refund_state TEXT NOT NULL DEFAULT 'none',
        refunded_ore INTEGER NOT NULL DEFAULT 0,
        dispute_state TEXT NOT NULL DEFAULT 'none',
        dispute_id TEXT,
        charge_id TEXT
      )`);
      // En historisk rad vars konto redan saknas blir anonym i stället för att
      // stoppas av den nya nyckeln.
      db.exec(`INSERT INTO payment_orders_history
        (id, user_id, plan_id, months, amount_ore, method, reference, status, provider_ref,
          note, created_at, paid_at, expires_at, payment_intent,
          refund_state, refunded_ore, dispute_state, dispute_id, charge_id)
        SELECT id,
          CASE WHEN user_id IN (SELECT id FROM users) THEN user_id ELSE NULL END,
          plan_id, months, amount_ore, method, reference, status, provider_ref,
          note, created_at, paid_at, expires_at, payment_intent,
          ${refundState}, ${refundedOre}, ${disputeState}, ${disputeId}, ${chargeId}
        FROM payment_orders`);
      const copied = Number(db.prepare('SELECT COUNT(*) AS n FROM payment_orders_history').get()?.n ?? 0);
      if (copied !== before) {
        throw new Error(`Ombyggnaden av payment_orders tappade rader (${before} → ${copied}).`);
      }
      db.exec('DROP TABLE payment_orders');
      db.exec('ALTER TABLE payment_orders_history RENAME TO payment_orders');
      db.exec('CREATE INDEX IF NOT EXISTS idx_orders_user ON payment_orders(user_id, created_at)');
      db.exec('CREATE INDEX IF NOT EXISTS idx_orders_status ON payment_orders(status, created_at)');
      db.exec('COMMIT');
    } catch (error) {
      try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
      throw error;
    }
  } finally {
    db.exec('PRAGMA foreign_keys = ON');
  }
  if (!paymentOrderHistoryReady()) {
    throw new Error('Databasschemat är felaktigt: payment_orders bevarar fortfarande inte betalningshistorik.');
  }
  const broken = db.prepare('PRAGMA foreign_key_check(payment_orders)').all();
  if (broken.length) {
    throw new Error(`Databasschemat är felaktigt: payment_orders har ${broken.length} brutna nycklar.`);
  }
      if (Number(db.prepare('SELECT COUNT(*) AS n FROM payment_orders').get()?.n ?? 0) !== before) {
    throw new Error('Databasschemat är felaktigt: payment_orders tappade rader vid ombyggnaden.');
  }
}

rebuildPaymentOrdersForHistory();

// Migrering: ordern bär sitt betalningsläge (återbetalning och tvist) även när
// händelserna kommer i omvänd ordning. Kolumnerna läggs till efter en eventuell
// ombyggnad, så att både nya och äldre databaser får samma definition.
const paymentColumns = db.prepare('PRAGMA table_info(payment_orders)').all().map((c) => c.name);
for (const [name, definition] of [
  ['refund_state', "TEXT NOT NULL DEFAULT 'none'"],
  ['refunded_ore', 'INTEGER NOT NULL DEFAULT 0'],
  ['dispute_state', "TEXT NOT NULL DEFAULT 'none'"],
  ['dispute_id', 'TEXT'],
  ['charge_id', 'TEXT'],
]) {
  if (!paymentColumns.includes(name)) db.exec(`ALTER TABLE payment_orders ADD COLUMN ${name} ${definition}`);
}

// Migrering: en period kan pausas vid en tvist och återkallas vid en förlorad
// tvist eller full återbetalning. Raden och betalningshistoriken ligger kvar.
const subscriptionColumns = db.prepare('PRAGMA table_info(subscriptions)').all().map((c) => c.name);
if (!subscriptionColumns.includes('status_note')) db.exec('ALTER TABLE subscriptions ADD COLUMN status_note TEXT');
if (!subscriptionColumns.includes('status_updated_at')) db.exec('ALTER TABLE subscriptions ADD COLUMN status_updated_at TEXT');
// Schema v4: varje faktisk statusövergång får ett eget löpnummer. Outboxens
// dedupe-nyckel använder det i stället för enbart tidsstämpeln, så att
// pause → resume → pause inom samma millisekund ändå blir tre distinkta
// händelser. Befintliga rader börjar på 0; nästa övergång blir 1.
if (!subscriptionColumns.includes('status_seq')) {
  db.exec('ALTER TABLE subscriptions ADD COLUMN status_seq INTEGER NOT NULL DEFAULT 0');
}

// Webhookhändelser som redan hanterats. Ett unikt Stripe-event-id gör att en
// dubblerad leverans aldrig behandlas två gånger.
db.exec(`
CREATE TABLE IF NOT EXISTS stripe_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  handled_at TEXT NOT NULL
);
-- H3.7.04: retention frågar efter handled_at. Indexet gör det till en
-- intervallscan i stället för en full tabellscan.
CREATE INDEX IF NOT EXISTS idx_stripe_events_handled ON stripe_events(handled_at);

-- Avstämningsposter för betalningar som inte kunde kopplas till en order, eller
-- som kräver manuell hantering (t.ex. delåterbetalning). Bara nödvändiga
-- betalningsuppgifter sparas – aldrig kortdata eller råa webhook-payloads.
CREATE TABLE IF NOT EXISTS stripe_incidents (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  session_id TEXT,
  payment_reference TEXT,
  order_id TEXT,
  amount_ore INTEGER,
  currency TEXT,
  reason TEXT NOT NULL,
  event_created_at TEXT,
  received_at TEXT NOT NULL,
  resolved_at TEXT,
  -- Granskningsläge: 'open', 'reviewed' eller 'resolved'. resolved_at sätts
  -- bara när posten är löst, så en granskad post kan ligga kvar som öppen.
  status TEXT NOT NULL DEFAULT 'open',
  resolution_note TEXT,
  resolved_by TEXT
);

CREATE INDEX IF NOT EXISTS idx_stripe_incidents_open ON stripe_incidents(resolved_at, received_at);

-- Append-only spår av varje granskningsåtgärd. Rader tas aldrig bort, så en
-- löst post kan alltid följas tillbaka till vem som stängde den och varför.
CREATE TABLE IF NOT EXISTS stripe_incident_events (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL,
  action TEXT NOT NULL,
  from_status TEXT,
  to_status TEXT,
  note TEXT,
  actor_user_id TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_stripe_incident_events ON stripe_incident_events(event_id, created_at);

-- Tvister (chargeback) med sitt slutgiltiga utfall, så att en fördröjd
-- "created"-händelse inte kan pausa ett konto som redan hanterats.
CREATE TABLE IF NOT EXISTS payment_disputes (
  dispute_id TEXT PRIMARY KEY,
  order_id TEXT,
  user_id TEXT,
  payment_intent TEXT,
  -- Stripes charge-id sparas också: en tvist kan komma före betalningshändelsen,
  -- och charge-id:t är då den enda kopplingen till betalningen förutom
  -- payment_intent. Det används för granskning och för att härleda en
  -- payment_intent när en annan sparad rad med samma charge pekar ut exakt en
  -- betalning. Det används aldrig för att gissa en order.
  charge_id TEXT,
  amount_ore INTEGER,
  currency TEXT,
  status TEXT NOT NULL,
  outcome TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_payment_disputes_order ON payment_disputes(order_id);

-- Återbetalningar som kommit innan betalningen kunnat kopplas till en order.
-- De sparas per payment_intent/charge och tillämpas när betalningen registreras,
-- så att en full återbetalning aldrig kan lämna ett aktivt Premium bara för att
-- händelserna kom i omvänd ordning.
CREATE TABLE IF NOT EXISTS payment_refunds (
  event_id TEXT PRIMARY KEY,
  payment_intent TEXT,
  charge_id TEXT,
  order_id TEXT,
  amount_ore INTEGER,
  refunded_ore INTEGER,
  full INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_payment_refunds_intent ON payment_refunds(payment_intent);

-- H3.6: mutabakatskö för återbetalningar och tvister som ännu inte kunnat
-- bindas till en order. Tabellen är additiv och ingår inte i schema_version 5:
-- en äldre server ignorerar den och rör inga befintliga rader. Rader raderas
-- aldrig; state, attempts och backoff är spåret av varje försök.
CREATE TABLE IF NOT EXISTS payment_reconciliation (
  key TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  event_id TEXT,
  dispute_id TEXT,
  payment_intent TEXT,
  charge_id TEXT,
  order_id TEXT,
  -- pending | retry | ambiguous | unverifiable | done
  state TEXT NOT NULL DEFAULT 'pending',
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error_kind TEXT,
  next_attempt_at TEXT NOT NULL,
  lease_owner TEXT,
  lease_until TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_payment_reconciliation_due ON payment_reconciliation(state, next_attempt_at);
CREATE INDEX IF NOT EXISTS idx_payment_reconciliation_lease ON payment_reconciliation(lease_until);
CREATE INDEX IF NOT EXISTS idx_payment_reconciliation_evidence ON payment_reconciliation(payment_intent, charge_id);

-- H3.6: append-only spår av adminåtgärder som bara rör appens Premium för en
-- viss order. Ingen betalning, återbetalning eller Stripe-åtgärd loggas här.
CREATE TABLE IF NOT EXISTS payment_admin_actions (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL,
  subscription_id TEXT,
  incident_event_id TEXT,
  action TEXT NOT NULL,
  from_status TEXT,
  to_status TEXT,
  reason TEXT NOT NULL,
  actor_user_id TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_payment_admin_actions_order ON payment_admin_actions(order_id, created_at);

-- H3.7.28: append-only spår av adminåtgärder som bara rör Premiumkoder. Här
-- finns aldrig klartextkoden, bara en kort code_id (hashprefix), plan, antal,
-- resultat och aktör. Ingen betalning eller Stripe-åtgärd loggas här.
CREATE TABLE IF NOT EXISTS premium_code_admin_actions (
  id TEXT PRIMARY KEY,
  action TEXT NOT NULL CHECK (action IN ('create', 'revoke')),
  code_id TEXT,
  plan_id TEXT,
  amount INTEGER NOT NULL CHECK (amount BETWEEN 1 AND 10),
  result TEXT NOT NULL,
  actor_user_id TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_premium_code_admin_actions_created
  ON premium_code_admin_actions(created_at);

-- H3.6: inga nya index läggs på payment_refunds/payment_disputes. En äldre
-- migrering kan återställa en databas genom att ta bort kolumner (t.ex.
-- charge_id), och ett index som refererar en sådan kolumn skulle då blockera
-- DDL. Kötabellen har egna index; volymerna här är små.

-- Utgående abonnemangshändelser. Raden skrivs i samma transaktion som
-- statusändringen och skickas först efter commit. En misslyckad leverans
-- ligger kvar och försöks igen; dedupe_key gör att samma övergång aldrig
-- skickas två gånger.
CREATE TABLE IF NOT EXISTS webhook_outbox (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  dedupe_key TEXT NOT NULL UNIQUE,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL,
  sent_at TEXT,
  attempts INTEGER NOT NULL DEFAULT 0,
  next_attempt_at TEXT,
  last_error TEXT,
  -- H3.2: periodkoppling, global insättningssekvens för stabil leveransordning
  -- och spår av dead-letter. Alla tre är additiva.
  subscription_id TEXT,
  seq INTEGER,
  dead_letter_at TEXT,
  -- H3.4/H3.5: atomisk lease så att två processer aldrig levererar samma rad.
  -- claimed_by är processens id och lease_until dess giltighetstid. Kolumnerna
  -- är additiva för en databas som redan finns, men de ingår i schema v5: en
  -- äldre server (som stöder högst 4) avvisar databasen i stället för att
  -- ignorera leasen och leverera en rad som en annan process äger.
  claimed_by TEXT,
  lease_until TEXT,
  -- H3.7.02: discarded_at sätter en dead-letter-rad utanför kön och
  -- ordningsspärren. Raden raderas aldrig och skickas aldrig; bara en
  -- administratör kan sätta värdet.
  discarded_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_webhook_outbox_pending ON webhook_outbox(sent_at, next_attempt_at, created_at);
`);

// H3.6.11: räknare för hastighetsbegränsning. Tabellen är additiv och rör inte
// schema_version 5 – en äldre server ignorerar den och inga befintliga rader
// ändras. Räknarna ligger i databasen i stället för i processminnet, så att
// alla processer som delar databasen också delar gränserna och en omstart inte
// nollställer dem. Utgångna rader städas av rate-limit.mjs.
db.exec(`
CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  limit_value INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rate_limits_reset ON rate_limits(reset_at);
`);

// H3.6.17: kortlivad reservation för AI-kvoten. Kontrollen och reservationen
// skrivs i samma BEGIN IMMEDIATE-transaktion, så att två samtidiga anrop (även
// från olika processer) aldrig båda kan ta den sista lediga platsen. Raden
// räknas som användning medan den finns och tas bort när AI-svaret har sparats
// eller anropet har misslyckats. En process som kraschar lämnar högst en rad
// som löper ut efter fem minuter, så en krasch kan aldrig låsa kvoten permanent.
// Tabellen är additiv och rör inte schema_version 5.
db.exec(`
CREATE TABLE IF NOT EXISTS ai_quota_reservations (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  learner_kind TEXT NOT NULL,
  learner_id TEXT NOT NULL,
  premium INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ai_quota_reservations_learner
  ON ai_quota_reservations(learner_kind, learner_id, expires_at);
CREATE INDEX IF NOT EXISTS idx_ai_quota_reservations_owner
  ON ai_quota_reservations(owner_user_id, expires_at);
`);

// Migrering: H3.2 lägger till sekvens, periodkoppling och dead-letter-spår i en
// befintlig outbox. Tillägget är additivt och idempotent. Äldre rader får
// seq = rowid, vilket bevarar den ordning de en gång skrevs i.
const outboxColumns = db.prepare('PRAGMA table_info(webhook_outbox)').all().map((c) => c.name);
if (!outboxColumns.includes('subscription_id')) db.exec('ALTER TABLE webhook_outbox ADD COLUMN subscription_id TEXT');
if (!outboxColumns.includes('seq')) db.exec('ALTER TABLE webhook_outbox ADD COLUMN seq INTEGER');
if (!outboxColumns.includes('dead_letter_at')) db.exec('ALTER TABLE webhook_outbox ADD COLUMN dead_letter_at TEXT');
if (!outboxColumns.includes('claimed_by')) db.exec('ALTER TABLE webhook_outbox ADD COLUMN claimed_by TEXT');
if (!outboxColumns.includes('lease_until')) db.exec('ALTER TABLE webhook_outbox ADD COLUMN lease_until TEXT');
// H3.7.02: additiv kolumn. schema_version höjs inte: en äldre server som stöder
// v5 ser kolumnen som okänd och blockerar på den kastade raden – den skickar
// aldrig något fel, men blir stående tills den uppgraderas.
if (!outboxColumns.includes('discarded_at')) db.exec('ALTER TABLE webhook_outbox ADD COLUMN discarded_at TEXT');
// H3.7.03: en kastad rad får aldrig återuppstå. Triggern gäller även en äldre
// binär som inte känner till discarded_at: SQLite verkställer den ändå, så en
// retry från en gammal version kan inte rensa dead_letter_at och skicka raden.
// Triggern nämner medvetet inga andra kolumner än discarded_at. Då kan en
// äldre databas fortfarande migreras (t.ex. DROP COLUMN dead_letter_at i
// schema-guard-testet) utan att SQLite avvisar ändringen. Appen uppdaterar
// aldrig en kastad rad, så varje UPDATE på en sådan rad är ett fel.
db.exec(`
CREATE TRIGGER IF NOT EXISTS webhook_outbox_discarded_immutable
BEFORE UPDATE ON webhook_outbox
WHEN OLD.discarded_at IS NOT NULL
BEGIN
  SELECT RAISE(ABORT, 'DISCARDED_ROW_IMMUTABLE');
END;
`);
db.exec('UPDATE webhook_outbox SET seq = rowid WHERE seq IS NULL');
db.exec('CREATE INDEX IF NOT EXISTS idx_webhook_outbox_seq ON webhook_outbox(seq)');
// Schema v4: sökningen efter en periods tidigare, ej levererade rader ska inte
// behöva skanna hela outboxen.
db.exec('CREATE INDEX IF NOT EXISTS idx_webhook_outbox_subscription ON webhook_outbox(subscription_id, seq)');
// Schema v5: lease-kolumner för multi-process-säker leverans. Indexet och
// kolumnerna läggs till idempotent även på en befintlig v4-databas; ingen rad
// ändras och inga lease-värden skrivs över.
db.exec('CREATE INDEX IF NOT EXISTS idx_webhook_outbox_lease ON webhook_outbox(lease_until)');

// Schema v4: spår av varje manuell omkörning. Ingen payload och inga
// betalningsuppgifter sparas – bara vem som köade om vad, när och med vilket
// resultat. Raderna raderas aldrig.
db.exec(`
CREATE TABLE IF NOT EXISTS webhook_outbox_retries (
  id TEXT PRIMARY KEY,
  outbox_id TEXT NOT NULL,
  admin_user_id TEXT,
  event_type TEXT,
  previous_dead_letter_at TEXT,
  previous_attempts INTEGER,
  result TEXT NOT NULL,
  reason TEXT,
  created_at TEXT NOT NULL
);
`);
// Kontrollen gör att en halv eller främmande tabell inte tyst godtas: då
// avbryts starten innan schema_version skrivs, så nästa försök kan slutföra.
// Den körs före indexet så att felet namnger tabellen och kolumnen i stället
// för att fastna i ett otydligt SQL-fel.
const retryAuditColumns = db.prepare('PRAGMA table_info(webhook_outbox_retries)').all().map((c) => c.name);
for (const required of ['id', 'outbox_id', 'admin_user_id', 'event_type',
  'previous_dead_letter_at', 'previous_attempts', 'result', 'reason', 'created_at']) {
  if (!retryAuditColumns.includes(required)) {
    throw new Error(`Databasschemat är felaktigt: webhook_outbox_retries saknar kolumnen ${required}.`);
  }
}
db.exec('CREATE INDEX IF NOT EXISTS idx_webhook_outbox_retries ON webhook_outbox_retries(outbox_id, created_at)');
// H3.7.04: retention väljer rader på enbart created_at. Utan det här indexet
// blir varje retention allvar en full tabellscan.
db.exec('CREATE INDEX IF NOT EXISTS idx_webhook_outbox_retries_created ON webhook_outbox_retries(created_at)');

// Migrering: charge_id tillkom med H3.1. Äldre databaser får kolumnen utan att
// några rader ändras.
const disputeColumns = db.prepare('PRAGMA table_info(payment_disputes)').all().map((c) => c.name);
if (!disputeColumns.includes('charge_id')) db.exec('ALTER TABLE payment_disputes ADD COLUMN charge_id TEXT');

db.exec('CREATE INDEX IF NOT EXISTS idx_payment_disputes_intent ON payment_disputes(payment_intent)');

// Migrering: äldre avstämningsposter har bara resolved_at. De får ett
// granskningsläge som speglar det, och varje framtida åtgärd sparas i
// stripe_incident_events. Migreringen är idempotent och rör inga rader i efterhand.
const incidentColumns = db.prepare('PRAGMA table_info(stripe_incidents)').all().map((c) => c.name);
const incidentStatusWasMissing = !incidentColumns.includes('status');
if (incidentStatusWasMissing) db.exec("ALTER TABLE stripe_incidents ADD COLUMN status TEXT NOT NULL DEFAULT 'open'");
if (!incidentColumns.includes('resolution_note')) db.exec('ALTER TABLE stripe_incidents ADD COLUMN resolution_note TEXT');
if (!incidentColumns.includes('resolved_by')) db.exec('ALTER TABLE stripe_incidents ADD COLUMN resolved_by TEXT');
// Backfillen körs vid varje start och är idempotent. Om en tidigare start
// avbröts mellan ALTER och UPDATE får de gamla posterna ändå sin status, utan
// att en redan granskad post ändras (bara resolved_at utan status rättas).
db.exec("UPDATE stripe_incidents SET status = 'resolved' WHERE resolved_at IS NOT NULL AND status <> 'resolved'");

// ---------------------------------------------------------------- frågesystem
// question_attempts loggar varje svar (rätt eller fel) för utvecklingssidan.
// question_rewards har en unik rad per elev och fråga: poängen delas ut exakt en
// gång, oavsett hur många gånger eleven gör om quizet eller provet.
db.exec(`
CREATE TABLE IF NOT EXISTS question_attempts (
  id TEXT PRIMARY KEY,
  learner_kind TEXT NOT NULL DEFAULT 'user',
  learner_id TEXT NOT NULL,
  owner_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_key TEXT NOT NULL,
  area_key TEXT,
  subject_id TEXT,
  subject_name TEXT,
  grade TEXT,
  tier TEXT,
  correct INTEGER NOT NULL,
  source TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS question_rewards (
  learner_kind TEXT NOT NULL,
  learner_id TEXT NOT NULL,
  question_key TEXT NOT NULL,
  points INTEGER NOT NULL,
  area_key TEXT,
  subject_id TEXT,
  tier TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (learner_kind, learner_id, question_key)
);

CREATE TABLE IF NOT EXISTS child_points_ledger (
  id TEXT PRIMARY KEY,
  child_id TEXT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  delta INTEGER NOT NULL,
  reason TEXT NOT NULL,
  detail TEXT,
  dedupe_key TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (child_id, dedupe_key)
);

CREATE INDEX IF NOT EXISTS idx_attempt_learner ON question_attempts(learner_kind, learner_id, created_at);
CREATE INDEX IF NOT EXISTS idx_attempt_owner ON question_attempts(owner_user_id, created_at);
`);

// ---------------------------------------------------------------- prov
// Proven sparas löpande så att ett tekniskt avbrott inte tappar svaren.
db.exec(`
CREATE TABLE IF NOT EXISTS exam_attempts (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  learner_kind TEXT NOT NULL DEFAULT 'user',
  learner_id TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  subject_name TEXT NOT NULL,
  grade TEXT NOT NULL,
  track TEXT NOT NULL DEFAULT 'grund',
  title TEXT NOT NULL,
  time_limit_minutes INTEGER NOT NULL,
  questions TEXT NOT NULL,
  answers TEXT,
  score INTEGER,
  total INTEGER NOT NULL,
  points_awarded INTEGER NOT NULL DEFAULT 0,
  started_at TEXT NOT NULL,
  submitted_at TEXT,
  auto_submitted INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_exam_owner ON exam_attempts(owner_user_id, started_at);
CREATE INDEX IF NOT EXISTS idx_exam_learner ON exam_attempts(learner_kind, learner_id, started_at);
`);

// ---------------------------------------------------------------- studieplan
db.exec(`
CREATE TABLE IF NOT EXISTS study_plans (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  goal TEXT,
  minutes_per_day INTEGER NOT NULL DEFAULT 30,
  days_per_week INTEGER NOT NULL DEFAULT 5,
  next_exam_date TEXT,
  plan TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'regel',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
`);

// ---------------------------------------------------------------- teoriprogress
db.exec(`
CREATE TABLE IF NOT EXISTS theory_progress (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_key TEXT NOT NULL,
  language_id TEXT NOT NULL,
  level_id TEXT,
  correct INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  updated_at TEXT NOT NULL,
  UNIQUE(user_id, lesson_key)
);

CREATE INDEX IF NOT EXISTS idx_theory_progress_user ON theory_progress(user_id, language_id);
`);

// ---------------------------------------------------------------- föräldrafunktion
db.exec(`
CREATE TABLE IF NOT EXISTS children (
  id TEXT PRIMARY KEY,
  parent_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  grade INTEGER NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS child_rewards (
  id TEXT PRIMARY KEY,
  parent_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  child_id TEXT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  points_cost INTEGER NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS child_reward_requests (
  id TEXT PRIMARY KEY,
  parent_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  child_id TEXT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  reward_id TEXT NOT NULL REFERENCES child_rewards(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending',
  points_spent INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  decided_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_children_parent ON children(parent_user_id);
CREATE INDEX IF NOT EXISTS idx_child_rewards_parent ON child_rewards(parent_user_id);
CREATE INDEX IF NOT EXISTS idx_child_requests_child ON child_reward_requests(child_id, status);
`);

// --------------------------------------- H3.6.97: datamodellens integritet

// Tvister saknade foreign key till kontot. En tvist är bokföring och ska
// bevaras även när kontot raderas, så rätt regel är ON DELETE SET NULL – samma
// modell som betalningsordrarna redan använder. SQLite kan inte lägga till en
// nyckel på en befintlig tabell, så tabellen byggs om i en IMMEDIATE-
// transaktion. En rad vars konto redan hunnit raderas blir anonym (user_id
// NULL) i stället för att stoppa migreringen. Misslyckas något rullas allt
// tillbaka och den gamla tabellen är kvar orörd.
//
// Ingen annan tabell refererar till payment_disputes, så ombyggnaden påverkar
// inga andra nycklar. Indexet återskapas med samma namn.
function paymentDisputeUserForeignKeyReady() {
  return db.prepare('PRAGMA foreign_key_list(payment_disputes)').all()
    .some((row) => row.from === 'user_id' && row.table === 'users'
      && String(row.on_delete).toUpperCase() === 'SET NULL');
}

function rebuildPaymentDisputesForUserForeignKey() {
  if (paymentDisputeUserForeignKeyReady()) return false;
  db.exec('PRAGMA foreign_keys = OFF');
  try {
    db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(`CREATE TABLE payment_disputes_h3697 (
        dispute_id TEXT PRIMARY KEY,
        order_id TEXT,
        user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
        payment_intent TEXT,
        charge_id TEXT,
        amount_ore INTEGER,
        currency TEXT,
        status TEXT NOT NULL,
        outcome TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )`);
      db.exec(`INSERT INTO payment_disputes_h3697
        (dispute_id, order_id, user_id, payment_intent, charge_id, amount_ore, currency, status, outcome, created_at, updated_at)
        SELECT d.dispute_id, d.order_id,
          CASE WHEN d.user_id IS NULL OR EXISTS (SELECT 1 FROM users u WHERE u.id = d.user_id)
            THEN d.user_id ELSE NULL END,
          d.payment_intent, d.charge_id, d.amount_ore, d.currency, d.status, d.outcome, d.created_at, d.updated_at
        FROM payment_disputes d`);
      db.exec('DROP TABLE payment_disputes');
      db.exec('ALTER TABLE payment_disputes_h3697 RENAME TO payment_disputes');
      db.exec('CREATE INDEX IF NOT EXISTS idx_payment_disputes_order ON payment_disputes(order_id)');
      db.exec('COMMIT');
    } catch (error) {
      try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
      throw error;
    }
  } finally {
    db.exec('PRAGMA foreign_keys = ON');
  }
  return true;
}

rebuildPaymentDisputesForUserForeignKey();

// Migrering: e-postverifiering och engångstoken för lösenordsåterställning.
// Tillägget är additivt: inga befintliga rader ändras och äldre databaser
// fungerar som förut.
const userAuthColumns = db.prepare('PRAGMA table_info(users)').all().map((c) => c.name);
if (!userAuthColumns.includes('email_verified_at')) db.exec('ALTER TABLE users ADD COLUMN email_verified_at TEXT');

// E-postadresser jämförs utan skiftläge och blanksteg i koden. Ett unikt index
// på den normaliserade formen hindrar två konton som bara skiljer sig i
// skiftläge. Finns redan sådana dubbletter lämnas databasen orörd och en
// varning skrivs, så att starten inte stoppas av äldre data.
const duplicateNormalizedEmails = Number(db.prepare(`SELECT COUNT(*) AS n FROM (
  SELECT 1 FROM users GROUP BY lower(trim(email)) HAVING COUNT(*) > 1
)`).get()?.n ?? 0);
if (duplicateNormalizedEmails === 0) {
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_normalized ON users(lower(trim(email)))');
} else {
  console.warn(`users: ${duplicateNormalizedEmails} e-postadress(er) skiljer sig bara i skiftläge eller blanksteg – unikt normaliserat index skapades inte.`);
}

db.exec(`
CREATE TABLE IF NOT EXISTS auth_tokens (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_auth_tokens_user ON auth_tokens(user_id, purpose);
-- H3.6.97 (§10): städningen letar på expires_at och used_at. Utan index blev
-- varje städning två fulla tabellsökningar.
CREATE INDEX IF NOT EXISTS idx_auth_tokens_expiry ON auth_tokens(expires_at);
CREATE INDEX IF NOT EXISTS idx_auth_tokens_used ON auth_tokens(used_at) WHERE used_at IS NOT NULL;
`);

// Engångstoken hade ingen kontroll av purpose. Tabellen har inga inkommande
// foreign keys, så en ombyggnad är lågrisk. Finns det redan ett okänt värde
// hoppas migreringen över med en varning i stället för att stoppa starten:
// en okänd rad kan vara ett spår som någon vill behålla, och ett påtvingat
// CHECK skulle då göra databasen ostartbar.
function authTokenPurposeConstraintReady() {
  const sql = String(db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'auth_tokens'").get()?.sql ?? '');
  return /CHECK\s*\(\s*purpose\b/i.test(sql);
}

function addAuthTokenPurposeConstraint() {
  if (authTokenPurposeConstraintReady()) return false;
  const unexpected = Number(db.prepare("SELECT COUNT(*) AS n FROM auth_tokens WHERE purpose NOT IN ('verify', 'reset')").get()?.n ?? 0);
  if (unexpected > 0) {
    console.warn(`auth_tokens: ${unexpected} rad(er) har ett okänt purpose – CHECK-villkoret läggs inte till automatiskt.`);
    return false;
  }
  db.exec('PRAGMA foreign_keys = OFF');
  try {
    db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(`CREATE TABLE auth_tokens_h3697 (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        purpose TEXT NOT NULL CHECK (purpose IN ('verify', 'reset')),
        token_hash TEXT NOT NULL UNIQUE,
        expires_at TEXT NOT NULL,
        used_at TEXT,
        created_at TEXT NOT NULL
      )`);
      db.exec(`INSERT INTO auth_tokens_h3697 (id, user_id, purpose, token_hash, expires_at, used_at, created_at)
        SELECT id, user_id, purpose, token_hash, expires_at, used_at, created_at FROM auth_tokens`);
      db.exec('DROP TABLE auth_tokens');
      db.exec('ALTER TABLE auth_tokens_h3697 RENAME TO auth_tokens');
      db.exec('CREATE INDEX IF NOT EXISTS idx_auth_tokens_user ON auth_tokens(user_id, purpose)');
      db.exec('CREATE INDEX IF NOT EXISTS idx_auth_tokens_expiry ON auth_tokens(expires_at)');
      db.exec('CREATE INDEX IF NOT EXISTS idx_auth_tokens_used ON auth_tokens(used_at) WHERE used_at IS NOT NULL');
      db.exec('COMMIT');
    } catch (error) {
      try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
      throw error;
    }
  } finally {
    db.exec('PRAGMA foreign_keys = ON');
  }
  return true;
}

addAuthTokenPurposeConstraint();

// Migrering: sessionen kan vara knuten till en barnprofil (årskurs 1–6).
const sessionColumns = db.prepare('PRAGMA table_info(sessions)').all().map((c) => c.name);
if (!sessionColumns.includes('active_child_id')) db.exec('ALTER TABLE sessions ADD COLUMN active_child_id TEXT');

// Migrering M2: endast SHA-256-hashar av sessionstoken lagras. Befintliga
// tokens hashas i stället för att slängas, så att inloggade användare behåller
// sin session. Tabellen byggs om i en transaktion; misslyckas den rullas allt
// tillbaka och den gamla tabellen är kvar. Migreringen hoppas över när
// token_hash redan finns.
let sessionsMigrated = false;
if (!sessionColumns.includes('token_hash')) {
  const hashToken = (token) => createHash('sha256').update(String(token)).digest('hex');
  db.exec('DROP TABLE IF EXISTS sessions_m1m2');
  db.exec('BEGIN');
  try {
    db.exec(`CREATE TABLE sessions_m1m2 (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      active_child_id TEXT
    )`);
    const rows = db.prepare('SELECT * FROM sessions').all();
    const insert = db.prepare('INSERT INTO sessions_m1m2 (token_hash, user_id, expires_at, created_at, active_child_id) VALUES (?, ?, ?, ?, ?)');
    let skipped = 0;
    for (const row of rows) {
      if (!row.token) { skipped += 1; continue; }
      insert.run(hashToken(row.token), row.user_id, row.expires_at, row.created_at, row.active_child_id ?? null);
    }
    db.exec('DROP TABLE sessions');
    db.exec('ALTER TABLE sessions_m1m2 RENAME TO sessions');
    db.exec('COMMIT');
    sessionsMigrated = true;
    console.log(`Sessioner migrerade till hash: ${rows.length - skipped}${skipped ? `, ${skipped} utan token hoppades över` : ''}.`);
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

// Efter en genomförd migrering ligger de gamla råa tokenvärdena kvar i sidor
// som frigjordes när tabellen byggdes om. Städa dem innan appen börjar serva.
// Körs bara när migreringen faktiskt genomfördes och transaktionen är avslutad.
if (sessionsMigrated) {
  try {
    db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
    db.exec('VACUUM;');
    db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
    console.log('Gamla session-sidor städade efter migreringen.');
  } catch (error) {
    console.error('Kunde inte städa efter sessionsmigreringen:', /** @type {{ message?: string }} */ (error)?.message);
  }
}

// Sessionsfrågorna söker på konto (taket per konto) och på utgångstid
// (städningen). Utan index blir båda fulla tabellsökningar när tabellen växer.
// Indexen skapas efter en eventuell migrering, så att en ombyggd tabell också
// får dem.
db.exec(`
CREATE INDEX IF NOT EXISTS idx_login_sessions_user ON sessions(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_login_sessions_expiry ON sessions(expires_at);
`);

// ---------------------------------------------------------------- schema-vakt
// Elevdata kräver att varje tabell har rätt learner-kolumner och att
// progress/theory_progress har nycklar som omfattar learner. En databas som är
// halvmigrerad får aldrig starta och tyst fortsätta med fel begränsningar.
// Kontrollen sker före någon skrivning, så en avvisad databas lämnas orörd.

const tableColumns = (table) => db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name);
const hasColumn = (table, column) => tableColumns(table).includes(column);
const primaryKeyOf = (table) => db.prepare(`PRAGMA table_info(${table})`).all()
  .filter((c) => Number(c.pk) > 0).sort((a, b) => Number(a.pk) - Number(b.pk)).map((c) => c.name);
const uniqueKeysOf = (table) => db.prepare(`PRAGMA index_list(${table})`).all()
  .filter((index) => index.unique)
  .map((index) => db.prepare(`PRAGMA index_info(${index.name})`).all()
    .sort((a, b) => Number(a.seqno) - Number(b.seqno)).map((c) => c.name));

// ---------------------------------------------------------------- indexvakt
// Ett CREATE INDEX IF NOT EXISTS räcker inte som kontroll: namnet kan redan
// användas av ett index på en annan tabell, och då skapas inget index alls.
// Indexen verifieras därför på namn, tabell och kolumner i rätt ordning.
const indexOwner = (name) => db.prepare("SELECT tbl_name FROM sqlite_master WHERE type = 'index' AND name = ?")
  .get(name)?.tbl_name ?? null;
const indexColumns = (name) => db.prepare(`PRAGMA index_info(${name})`).all()
  .sort((a, b) => Number(a.seqno) - Number(b.seqno)).map((c) => c.name);
const parseColumnList = (sql) => String(sql)
  .replace(/^[\s(]*/, '').replace(/[\s)]*$/, '')
  .split(',').map((column) => column.trim()).filter(Boolean);

/**
 * Varför ett index inte motsvarar den förväntade definitionen, eller null när
 * det är korrekt. Namn, tabell och kolumnordning räcker inte: ett partiellt
 * index (WHERE), fallande sortering (DESC) eller en annan kollation ger en
 * annan indexering och får därför inte godkännas som rätt index.
 */
function indexProblem(table, name, wanted) {
  const owner = indexOwner(name);
  if (!owner) return 'saknas';
  if (owner !== table) return `namnet används av tabellen ${owner}`;
  const columns = indexColumns(name);
  if (columns.join(',') !== wanted.join(',')) {
    return `har kolumnerna (${columns.join(', ') || 'okända'}), förväntade (${wanted.join(', ')})`;
  }
  const listing = db.prepare(`PRAGMA index_list(${table})`).all().find((row) => row.name === name) ?? null;
  if (!listing) return 'saknas i tabellens indexlista';
  if (listing.partial) return 'är partiellt (WHERE) och indexerar därför inte alla rader';
  const details = db.prepare(`PRAGMA index_xinfo(${name})`).all().filter((column) => column.key);
  if (details.some((column) => column.desc)) return 'har fallande sortering (DESC)';
  const collations = [...new Set(details.map((column) => String(column.coll || 'BINARY').toUpperCase()))];
  if (collations.some((collation) => collation !== 'BINARY')) {
    return `har kollationen ${collations.join(', ')} i stället för BINARY`;
  }
  return null;
}

/** Indexet med rätt namn (eller reservnamnet) på rätt tabell och definition. */
function indexSatisfied(table, name, wanted) {
  if (!indexProblem(table, name, wanted)) return name;
  const fallback = `${name}__alt`;
  if (!indexProblem(table, fallback, wanted)) return fallback;
  return null;
}

/**
 * Skapar ett index om det saknas eller har fel definition. Om namnet redan
 * används av ett annat index skapas rätt index under ett bestämt reservnamn i
 * stället för att tyst hoppas över. Går inte heller reservnamnet att använda
 * är schemat inkonsekvent och starten stoppas.
 */
function ensureIndex(table, name, columnsSql) {
  const wanted = parseColumnList(columnsSql);
  const satisfied = indexSatisfied(table, name, wanted);
  if (satisfied) return satisfied;
  const owner = indexOwner(name);
  const problem = indexProblem(table, name, wanted);
  if (owner === table) {
    console.warn(`Indexet ${name} på ${table} ${problem}.`);
  } else if (owner) {
    console.warn(`Indexnamnet ${name} används redan av tabellen ${owner}.`);
  }
  const fallback = `${name}__alt`;
  const target = owner ? fallback : name;
  if (indexOwner(target)) {
    throw new Error(`Kan inte skapa indexet ${name} på ${table}: både ${name} och ${fallback} är upptagna.`);
  }
  db.exec(`CREATE INDEX ${target} ON ${table}${columnsSql}`);
  if (owner) console.warn(`Skapade ${target} på ${table}${columnsSql} i stället för ${name}.`);
  return target;
}

/** Jämför förväntade index med de faktiska. Tom lista = alla finns korrekt. */
function indexProblems(table, entries) {
  const problems = [];
  for (const [name, columnsSql] of entries) {
    const wanted = parseColumnList(columnsSql);
    if (indexSatisfied(table, name, wanted)) continue;
    const owner = indexOwner(name);
    if (owner && owner !== table) {
      problems.push(`saknar index ${name} för (${wanted.join(', ')}) eftersom namnet används av tabellen ${owner}`);
    } else if (owner) {
      problems.push(`indexet ${name} ${indexProblem(table, name, wanted)}`);
    } else {
      problems.push(`saknar index ${name} för (${wanted.join(', ')})`);
    }
  }
  return problems;
}

const LEARNER_COLUMN_TABLES = ['chat_messages', 'study_sessions', 'study_plans', 'quiz_attempts',
  'exam_attempts', 'question_attempts', 'question_rewards'];

// Tabeller vars nycklar måste omfatta learner. Alla befintliga rader kopieras
// oförändrade som kontots egna.
const LEARNER_KEY_TABLES = {
  progress: {
    columns: ['user_id', 'learner_kind', 'learner_id', 'area_key', 'subject_id', 'selected_at'],
    primaryKey: ['learner_kind', 'learner_id', 'area_key'],
    uniqueKeys: [['learner_kind', 'learner_id', 'area_key']],
    createSql: `CREATE TABLE progress_learner (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      learner_kind TEXT NOT NULL DEFAULT 'user',
      learner_id TEXT NOT NULL,
      area_key TEXT NOT NULL,
      subject_id TEXT NOT NULL,
      selected_at TEXT NOT NULL,
      PRIMARY KEY (learner_kind, learner_id, area_key)
    )`,
    copySql: `INSERT INTO progress_learner (user_id, learner_kind, learner_id, area_key, subject_id, selected_at)
      SELECT user_id, 'user', user_id, area_key, subject_id, selected_at FROM progress`,
    indexes: [
      ['idx_progress_learner', '(learner_kind, learner_id)'],
      ['idx_progress_user', '(user_id)'],
    ],
  },
  theory_progress: {
    columns: ['id', 'user_id', 'learner_kind', 'learner_id', 'lesson_key', 'language_id',
      'level_id', 'correct', 'total', 'completed_at', 'updated_at'],
    primaryKey: ['id'],
    uniqueKeys: [['learner_kind', 'learner_id', 'lesson_key']],
    createSql: `CREATE TABLE theory_progress_learner (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      learner_kind TEXT NOT NULL DEFAULT 'user',
      learner_id TEXT NOT NULL,
      lesson_key TEXT NOT NULL,
      language_id TEXT NOT NULL,
      level_id TEXT,
      correct INTEGER NOT NULL DEFAULT 0,
      total INTEGER NOT NULL DEFAULT 0,
      completed_at TEXT,
      updated_at TEXT NOT NULL,
      UNIQUE(learner_kind, learner_id, lesson_key)
    )`,
    copySql: `INSERT INTO theory_progress_learner (id, user_id, learner_kind, learner_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at)
      SELECT id, user_id, 'user', user_id, lesson_key, language_id, level_id, correct, total, completed_at, updated_at FROM theory_progress`,
    indexes: [
      ['idx_theory_learner', '(learner_kind, learner_id, lesson_key)'],
      ['idx_theory_progress_user', '(user_id, language_id)'],
    ],
  },
};

// Index som hör till learner-tabellerna utanför de två ombyggda tabellerna.
// De skapas av schemat ovan men verifieras på samma sätt som de ombyggda.
const LEARNER_TABLE_INDEXES = {
  chat_messages: [['idx_chat_messages_learner', '(learner_kind, learner_id, created_at)']],
  study_sessions: [['idx_study_sessions_learner', '(learner_kind, learner_id, started_at)']],
  study_plans: [['idx_study_plans_learner', '(learner_kind, learner_id, updated_at)']],
  question_attempts: [
    ['idx_attempt_learner', '(learner_kind, learner_id, created_at)'],
    ['idx_attempt_owner', '(owner_user_id, created_at)'],
  ],
  exam_attempts: [
    ['idx_exam_owner', '(owner_user_id, started_at)'],
    ['idx_exam_learner', '(learner_kind, learner_id, started_at)'],
  ],
};

/**
 * Jämför tabellens faktiska schema med det förväntade. Tom lista = korrekt.
 * Indexen kontrolleras bara när tabellen är färdigbyggd; under ombyggnaden
 * skapas de först efter bytet av tabellnamn.
 */
function learnerSchemaProblems(table, spec, { indexes = true } = {}) {
  const problems = [];
  const columns = tableColumns(table);
  for (const column of spec.columns) {
    if (!columns.includes(column)) problems.push(`saknar kolumnen ${column}`);
  }
  if (spec.primaryKey) {
    const actual = primaryKeyOf(table);
    if (actual.join(',') !== spec.primaryKey.join(',')) {
      problems.push(`primärnyckeln är (${actual.join(', ') || 'ingen'}), förväntade (${spec.primaryKey.join(', ')})`);
    }
  }
  if (spec.uniqueKeys) {
    const actual = uniqueKeysOf(table);
    for (const wanted of spec.uniqueKeys) {
      if (!actual.some((key) => key.join(',') === wanted.join(','))) {
        problems.push(`saknar unik nyckel (${wanted.join(', ')})`);
      }
    }
  }
  if (indexes && spec.indexes) problems.push(...indexProblems(table, spec.indexes));
  return problems;
}

for (const table of LEARNER_COLUMN_TABLES) {
  if (hasColumn(table, 'learner_kind') && !hasColumn(table, 'learner_id')) {
    throw new Error(`Databasschemat är ofullständigt migrerat: ${table} har learner_kind men saknar learner_id.`);
  }
}
// Före migreringen kontrolleras kolumner och nycklar. Indexen kontrolleras
// först efter att de har skapats eller återskapats, så att ett saknat index
// kan lagas i stället för att stoppa starten. schema_version skrivs först
// efter den slutliga kontrollen.
for (const [table, spec] of Object.entries(LEARNER_KEY_TABLES)) {
  if (!hasColumn(table, 'learner_kind')) continue;
  const problems = learnerSchemaProblems(table, spec, { indexes: false });
  if (problems.length) {
    throw new Error(`Databasschemat är ofullständigt migrerat: ${table} ${problems.join('; ')}.`);
  }
}

// schema_meta skapas här, efter migreringarna, och versionen skrivs allra
// sist. Själva kontrollen av en redan sparad version gjordes högst upp i filen –
// före varje DDL/ALTER/backfill och före WAL-läget – så en databas från en
// nyare server avvisas utan att en enda rad ändras. Att bara byta tillbaka
// koden är därför inte en säker nedgradering; se README.
db.exec(`CREATE TABLE IF NOT EXISTS schema_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
)`);

// Migrering: quizförsök kan tillhöra en barnprofil i stället för kontot.
const quizColumns = db.prepare('PRAGMA table_info(quiz_attempts)').all().map((c) => c.name);
if (!quizColumns.includes('learner_kind')) db.exec("ALTER TABLE quiz_attempts ADD COLUMN learner_kind TEXT NOT NULL DEFAULT 'user'");
if (!quizColumns.includes('learner_id')) db.exec('ALTER TABLE quiz_attempts ADD COLUMN learner_id TEXT');
if (!quizColumns.includes('grade')) db.exec('ALTER TABLE quiz_attempts ADD COLUMN grade TEXT');
// Migrering: quiz kan göras per kapitel. Resultatet sparas då med kapitlets
// nyckel så att det aldrig blandas med ett annat kapitels resultat.
if (!quizColumns.includes('chapter_key')) db.exec('ALTER TABLE quiz_attempts ADD COLUMN chapter_key TEXT');
if (!quizColumns.includes('chapter_title')) db.exec('ALTER TABLE quiz_attempts ADD COLUMN chapter_title TEXT');

const examColumns = db.prepare('PRAGMA table_info(exam_attempts)').all().map((c) => c.name);
if (!examColumns.includes('chapter_keys')) db.exec('ALTER TABLE exam_attempts ADD COLUMN chapter_keys TEXT');
if (!examColumns.includes('chapter_titles')) db.exec('ALTER TABLE exam_attempts ADD COLUMN chapter_titles TEXT');

// Migrering: äldre uppladdningar saknar filtyp och sökväg till originalfilen.
const uploadColumns = db.prepare('PRAGMA table_info(uploads)').all().map((c) => c.name);
if (!uploadColumns.includes('kind')) db.exec('ALTER TABLE uploads ADD COLUMN kind TEXT');
if (!uploadColumns.includes('file_path')) db.exec('ALTER TABLE uploads ADD COLUMN file_path TEXT');

// Migrering: data som tidigare var kontobunden knyts till en learner – kontot
// självt eller en barnprofil. Äldre rader behåller kontot (kind 'user' och
// learner_id = user_id) och blir därför aldrig synliga i barnläget.
for (const [table, orderColumn] of [['chat_messages', 'created_at'], ['study_sessions', 'started_at'], ['study_plans', 'updated_at']]) {
  if (!hasColumn(table, 'learner_kind')) db.exec(`ALTER TABLE ${table} ADD COLUMN learner_kind TEXT NOT NULL DEFAULT 'user'`);
  if (!hasColumn(table, 'learner_id')) db.exec(`ALTER TABLE ${table} ADD COLUMN learner_id TEXT`);
  db.exec(`UPDATE ${table} SET learner_id = user_id WHERE learner_id IS NULL`);
  db.exec(`CREATE INDEX IF NOT EXISTS idx_${table}_learner ON ${table}(learner_kind, learner_id, ${orderColumn})`);
}

// Äldre provtabeller kan sakna learner-kolumner helt. De raderna tillhör kontot.
for (const table of ['exam_attempts', 'quiz_attempts']) {
  if (!hasColumn(table, 'learner_kind')) db.exec(`ALTER TABLE ${table} ADD COLUMN learner_kind TEXT NOT NULL DEFAULT 'user'`);
  if (!hasColumn(table, 'learner_id')) db.exec(`ALTER TABLE ${table} ADD COLUMN learner_id TEXT`);
}

// Äldre quiz- och provrader saknade learner_id. De tillhör kontot.
db.exec("UPDATE quiz_attempts SET learner_id = user_id WHERE learner_id IS NULL");
db.exec("UPDATE exam_attempts SET learner_id = owner_user_id WHERE learner_id IS NULL");

/**
 * Bygger om en tabell så att nycklarna omfattar learner. Allt sker i en
 * transaktion: kopian måste ha exakt samma antal rader som originalet och rätt
 * kolumner, primärnyckel och unika nycklar innan den gamla tabellen byts ut.
 * Vid minsta avvikelse rullas hela migreringen tillbaka.
 */
function rebuildLearnerTable(table, spec) {
  const before = Number(db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get()?.n ?? 0);
  try {
    db.exec('BEGIN');
    db.exec(`DROP TABLE IF EXISTS ${table}_learner`);
    db.exec(spec.createSql);
    db.exec(spec.copySql);
    const copied = Number(db.prepare(`SELECT COUNT(*) AS n FROM ${table}_learner`).get()?.n ?? 0);
    if (copied !== before) {
      throw new Error(`Migreringen av ${table} kopierade ${copied} av ${before} rader.`);
    }
    const problems = learnerSchemaProblems(`${table}_learner`, spec, { indexes: false });
    if (problems.length) {
      throw new Error(`Den nya tabellen ${table}_learner är felaktig: ${problems.join('; ')}.`);
    }
    db.exec(`DROP TABLE ${table}`);
    db.exec(`ALTER TABLE ${table}_learner RENAME TO ${table}`);
    db.exec('COMMIT');
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* transaktionen är redan avbruten */ }
    throw error;
  }
  const after = Number(db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get()?.n ?? 0);
  if (after !== before) {
    throw new Error(`Migreringen av ${table} tappade rader (${before} → ${after}).`);
  }
}

// progress och theory_progress har unika nycklar per konto. De måste byggas om
// så att nyckeln omfattar learner; annars krockar barnets och förälderns val av
// samma område eller lektion.
for (const [table, spec] of Object.entries(LEARNER_KEY_TABLES)) {
  if (!hasColumn(table, 'learner_kind')) rebuildLearnerTable(table, spec);
}

// Index som hör till tabellerna. De skapas alltid, även när tabellen redan var
// migrerad, så att en ombyggnad aldrig lämnar kvar en tabell utan index. Ett
// namn som redan används av ett annat index godtas aldrig som rätt index.
for (const [table, spec] of Object.entries(LEARNER_KEY_TABLES)) {
  for (const [name, columns] of spec.indexes) {
    ensureIndex(table, name, columns);
  }
}
for (const [table, entries] of Object.entries(LEARNER_TABLE_INDEXES)) {
  for (const [name, columns] of entries) {
    ensureIndex(table, name, columns);
  }
}

// Slutkontroll: alla learner-tabeller har rätt kolumner, och de ombyggda
// tabellerna har rätt primärnyckel och unika nycklar.
for (const table of LEARNER_COLUMN_TABLES) {
  for (const column of ['learner_kind', 'learner_id']) {
    if (!hasColumn(table, column)) {
      throw new Error(`Databasschemat är ofullständigt migrerat: ${table} saknar ${column}.`);
    }
  }
}
for (const [table, spec] of Object.entries(LEARNER_KEY_TABLES)) {
  const problems = learnerSchemaProblems(table, spec);
  if (problems.length) {
    throw new Error(`Databasschemat är felaktigt efter migreringen: ${table} ${problems.join('; ')}.`);
  }
}
for (const [table, entries] of Object.entries(LEARNER_TABLE_INDEXES)) {
  const problems = indexProblems(table, entries);
  if (problems.length) {
    throw new Error(`Databasschemat är felaktigt efter migreringen: ${table} ${problems.join('; ')}.`);
  }
}

// ---------------------------------------------------------------- learnerspärr
// En rad som tillhör en barnprofil får bara skrivas om barnet fortfarande
// finns. Servern kontrollerar den aktiva sessionen före varje skrivning, men
// spärren står kvar även om en framtida kodväg skulle missa kontrollen. Rader
// med learner_kind = 'user' påverkas inte, så migreringar och historisk
// attribution är oförändrade. Spärren återskapas vid varje start eftersom en
// ombyggd tabell (progress/theory_progress) tar med sig sina triggers.
const LEARNER_GUARD_TABLES = [...LEARNER_COLUMN_TABLES, ...Object.keys(LEARNER_KEY_TABLES)];
const GUARD_TRIGGERS = LEARNER_GUARD_TABLES.flatMap((table) => [
  {
    table, name: `guard_${table}_insert`,
    statement: `BEFORE INSERT ON ${table}`,
    sql: `CREATE TRIGGER IF NOT EXISTS guard_${table}_insert
    BEFORE INSERT ON ${table}
    WHEN NEW.learner_kind = 'child'
      AND NOT EXISTS (SELECT 1 FROM children WHERE id = NEW.learner_id)
    BEGIN SELECT RAISE(ABORT, 'LEARNER_REMOVED'); END`,
  },
  {
    table, name: `guard_${table}_update`,
    statement: `BEFORE UPDATE OF learner_kind, learner_id ON ${table}`,
    sql: `CREATE TRIGGER IF NOT EXISTS guard_${table}_update
    BEFORE UPDATE OF learner_kind, learner_id ON ${table}
    WHEN NEW.learner_kind = 'child'
      AND NOT EXISTS (SELECT 1 FROM children WHERE id = NEW.learner_id)
    BEGIN SELECT RAISE(ABORT, 'LEARNER_REMOVED'); END`,
  },
]);
for (const trigger of GUARD_TRIGGERS) db.exec(trigger.sql);

// CREATE TRIGGER IF NOT EXISTS tiger när namnet redan finns – även om det då
// sitter på en annan tabell. Varje förväntad spärr verifieras därför på namn,
// tabell och innehåll. Går en spärr inte att verifiera stoppas starten hellre
// än att databasen körs utan skydd. Historiska orphan-rader påverkas inte: en
// trigger prövar bara rader som skrivs in eller ändras.
for (const trigger of GUARD_TRIGGERS) {
  const row = db.prepare("SELECT tbl_name, sql FROM sqlite_master WHERE type = 'trigger' AND name = ?")
    .get(trigger.name) ?? null;
  if (!row) {
    throw new Error(`Databasskyddet är ofullständigt: triggern ${trigger.name} saknas.`);
  }
  if (row.tbl_name !== trigger.table) {
    throw new Error(`Databasskyddet är felaktigt: triggern ${trigger.name} tillhör tabellen ${row.tbl_name} i stället för ${trigger.table}.`);
  }
  const sql = String(row.sql ?? '').replace(/\s+/g, ' ').trim();
  if (!sql.includes(trigger.statement)
    || !/NEW\.learner_kind = 'child'/i.test(sql)
    || !sql.includes('LEARNER_REMOVED')) {
    throw new Error(`Databasskyddet är felaktigt: triggern ${trigger.name} på ${trigger.table} har inte den förväntade spärren.`);
  }
}

db.prepare(`INSERT INTO schema_meta (key, value) VALUES ('schema_version', ?)
  ON CONFLICT(key) DO UPDATE SET value = excluded.value`).run(String(SCHEMA_VERSION));

export const nowIso = () => new Date().toISOString();
export const newId = () => crypto.randomUUID();

/**
 * Logisk radering är klar först när transaktionen committats. Först då får WAL
 * trunkeras: TRUNCATE får aldrig köras inuti en transaktion, eftersom den då
 * skulle kunna kasta bort sidor som ännu inte committats. Returvärdet säger om
 * innehållet faktiskt lämnade WAL-filen – busy betyder att en annan anslutning
 * läser eller skriver, och då sker städningen vid nästa checkpoint i stället.
 */
export function walCheckpoint(context = 'radering') {
  try {
    const result = db.prepare('PRAGMA wal_checkpoint(TRUNCATE)').get() ?? {};
    if (result.busy) {
      console.warn(`WAL-checkpoint efter ${context} hoppades över: databasen var upptagen.`);
      return { ...result, ok: false, busy: true };
    }
    return { ...result, ok: true, busy: false };
  } catch (error) {
    const message = /** @type {{ message?: string }} */ (error)?.message;
    console.error(`WAL-checkpoint efter ${context} misslyckades:`, message);
    return { ok: false, busy: null, error: message };
  }
}

const OFFERS = [
  { company: 'ICA', title: '10 % rabatt på snacks och dryck', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '10 %', points: 1000 },
  { company: 'Espresso House', title: '10 % rabatt på dryck och bakverk', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '10 %', points: 1000 },
  { company: 'Filmstaden', title: '20 % rabatt på biobiljetter', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '20 %', points: 2500 },
  { company: 'Coop', title: '20 % rabatt på frukt och mellanmål', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '20 %', points: 2500 },
  { company: 'LEGO', title: 'Presentkort värt 300 kr', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '300 kr', points: 5000 },
];

const seedOffers = () => {
  const count = Number(db.prepare('SELECT COUNT(*) AS n FROM offers').get()?.n ?? 0);
  if (count > 0) return;
  const insert = db.prepare(`INSERT INTO offers
    (id, company, title, description, terms, discount, points_cost, active, is_example, valid_until, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1, NULL, ?, ?)`);
  const ts = nowIso();
  for (const o of OFFERS) insert.run(newId(), o.company, o.title, o.description, o.terms, o.discount, o.points, ts, ts);
};
seedOffers();
