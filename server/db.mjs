// SQLite-databas med schema för konton, studier, poäng, quiz och belöningar.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

export const db = new DatabaseSync(path.join(DATA_DIR, 'studyreward.db'));
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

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
  token TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  track TEXT NOT NULL DEFAULT 'grund',
  scope TEXT NOT NULL DEFAULT '7',
  year TEXT,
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

// Migrering: äldre databaser kan sakna den tidigare year-kolumnen. Den behålls för kompatibilitet men används inte.
const profileColumns = db.prepare('PRAGMA table_info(profiles)').all().map((c) => c.name);
if (!profileColumns.includes('year')) db.exec('ALTER TABLE profiles ADD COLUMN year TEXT');
for (const col of ['program', 'inriktning', 'study_year']) {
  if (!profileColumns.includes(col)) db.exec(`ALTER TABLE profiles ADD COLUMN ${col} TEXT`);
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
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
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
  expires_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_orders_user ON payment_orders(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON payment_orders(status, created_at);

CREATE TABLE IF NOT EXISTS premium_codes (
  code TEXT PRIMARY KEY,
  plan_id TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL,
  used_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  used_at TEXT,
  subscription_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user ON subscriptions(user_id, expires_at);
`);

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

// Migrering: sessionen kan vara knuten till en barnprofil (årskurs 1–6).
const sessionColumns = db.prepare('PRAGMA table_info(sessions)').all().map((c) => c.name);
if (!sessionColumns.includes('active_child_id')) db.exec('ALTER TABLE sessions ADD COLUMN active_child_id TEXT');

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

export const nowIso = () => new Date().toISOString();
export const newId = () => crypto.randomUUID();

const OFFERS = [
  { company: 'ICA', title: '10 % rabatt på snacks och dryck', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '10 %', points: 1000 },
  { company: 'Espresso House', title: '10 % rabatt på dryck och bakverk', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '10 %', points: 1000 },
  { company: 'Filmstaden', title: '20 % rabatt på biobiljetter', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '20 %', points: 2500 },
  { company: 'Coop', title: '20 % rabatt på frukt och mellanmål', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '20 %', points: 2500 },
  { company: 'LEGO', title: 'Presentkort värt 300 kr', description: 'Exempel på belöning inom ramen för ett framtida partnerskap.', terms: 'Exempel. Gäller inte som riktigt erbjudande förrän avtal är tecknat.', discount: '300 kr', points: 5000 },
];

const seedOffers = () => {
  const count = db.prepare('SELECT COUNT(*) AS n FROM offers').get().n;
  if (count > 0) return;
  const insert = db.prepare(`INSERT INTO offers
    (id, company, title, description, terms, discount, points_cost, active, is_example, valid_until, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1, NULL, ?, ?)`);
  const ts = nowIso();
  for (const o of OFFERS) insert.run(newId(), o.company, o.title, o.description, o.terms, o.discount, o.points, ts, ts);
};
seedOffers();
