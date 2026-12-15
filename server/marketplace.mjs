// Partner- och belöningsmarknad.
//
// Företag (partner) kan erbjuda flera belöningar med olika poängkrav. Varje
// belöning har en egen kodpool. När en elev låser upp en belöning tilldelas
// eleven exakt en unik kod i samma transaktion som poängavdraget (om det är
// påslaget). Koderna är globalt unika och en kod kan bara tillhöra en elev.
//
// Schemat läggs till additivt och rör inte H3.5:s schema_version 5: de nya
// tabellerna är egna och en äldre server ignorerar dem. Därför kan en
// återställd äldre kod köra mot samma databas utan att någon befintlig rad
// ändras, och H3.5:s versionsvakt (och dess tester) är oförändrad.
import fs from 'node:fs';
import path from 'node:path';
import { db, newId, nowIso } from './db.mjs';
import { isInside } from './db-guard.mjs';
import { award, balance } from './points.mjs';
import { withTransaction } from './learning.mjs';

export class MarketplaceError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const CODE_STATUSES = ['available', 'assigned', 'redeemed', 'disabled'];
export const POINTS_MODES = ['deduct', 'none'];

db.exec(`
CREATE TABLE IF NOT EXISTS partners (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  offer TEXT NOT NULL DEFAULT '',
  website TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  -- Uppladdade logotyper ligger som filer i DATA_DIR/uploads och nås via
  -- /uploads/<filnamn>. logo_path innehåller filnamnet. De gamla kolumnerna
  -- logo_mime/logo_data finns kvar för medföljande logotyper och äldre rader.
  logo_path TEXT,
  logo_mime TEXT,
  logo_data BLOB,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_partners_active ON partners(active, sort_order, name);

CREATE TABLE IF NOT EXISTS partner_rewards (
  id TEXT PRIMARY KEY,
  partner_id TEXT NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  points_cost INTEGER NOT NULL,
  -- 'deduct' drar poängen vid aktivering (samma princip som de befintliga
  -- erbjudandena). 'none' använder poängen bara som tröskel och lämnar
  -- liggaren orörd. Admin väljer per belöning; standardvärdet styrs av
  -- MARKETPLACE_POINTS_MODE.
  points_mode TEXT NOT NULL DEFAULT 'deduct',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_partner_rewards_partner ON partner_rewards(partner_id, points_cost);

CREATE TABLE IF NOT EXISTS reward_codes (
  id TEXT PRIMARY KEY,
  reward_id TEXT NOT NULL REFERENCES partner_rewards(id) ON DELETE CASCADE,
  code TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'available',
  assigned_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  assigned_at TEXT,
  redeemed_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_reward_codes_pool ON reward_codes(reward_id, status, created_at);
CREATE INDEX IF NOT EXISTS idx_reward_codes_user ON reward_codes(assigned_user_id, status);

CREATE TABLE IF NOT EXISTS reward_redemptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  partner_id TEXT NOT NULL,
  reward_id TEXT NOT NULL,
  code_id TEXT NOT NULL UNIQUE REFERENCES reward_codes(id) ON DELETE RESTRICT,
  -- Namnen sparas som de såg ut vid aktiveringen så att historiken går att
  -- läsa även om en partner eller belöning senare byter namn.
  partner_name TEXT NOT NULL,
  reward_title TEXT NOT NULL,
  code TEXT NOT NULL,
  points_cost INTEGER NOT NULL,
  points_spent INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  -- En elev kan bara lösa in samma belöning en gång. Det gör en dubbelklickad
  -- aktivering idempotent i stället för att tilldela två koder.
  UNIQUE (user_id, reward_id)
);

CREATE INDEX IF NOT EXISTS idx_redemptions_user ON reward_redemptions(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_redemptions_partner ON reward_redemptions(partner_id, created_at);

-- Ett erbjudande kan ha en delad rabattkod (t.ex. TRAVEL) som gäller för alla
-- elever. Den koden finns bara i partner_rewards.shared_code och lämnas ut
-- först när eleven har låst upp erbjudandet. Upplåsningen sparas här i stället
-- för i reward_redemptions, eftersom en delad kod inte kan tillhöra en enda
-- elev i kodpoolen. Poängavdraget sker i samma transaktion som raden.
CREATE TABLE IF NOT EXISTS reward_shared_unlocks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  partner_id TEXT NOT NULL,
  reward_id TEXT NOT NULL REFERENCES partner_rewards(id) ON DELETE CASCADE,
  partner_name TEXT NOT NULL,
  reward_title TEXT NOT NULL,
  code TEXT NOT NULL,
  points_cost INTEGER NOT NULL,
  points_spent INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (user_id, reward_id)
);

CREATE INDEX IF NOT EXISTS idx_shared_unlocks_user ON reward_shared_unlocks(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_shared_unlocks_reward ON reward_shared_unlocks(reward_id);
`);

// Additiv kolumn för delade koder. ALTER TABLE har ingen IF NOT EXISTS, så
// kolumnen läggs bara till när den saknas. schema_version höjs inte: en äldre
// server ignorerar kolumnen och alla befintliga rader är oförändrade.
const rewardColumns = db.prepare('PRAGMA table_info(partner_rewards)').all().map((row) => String(row.name));
if (!rewardColumns.includes('shared_code')) {
  db.exec('ALTER TABLE partner_rewards ADD COLUMN shared_code TEXT');
}

// Additiv kolumn för kategori på partnerkortet. discount_code finns bara kvar
// som äldre schemafält och läses eller skickas aldrig till elevvyn; alla
// rabattkoder ligger på belöningar och kräver upplåsning.
const partnerColumns = db.prepare('PRAGMA table_info(partners)').all().map((row) => String(row.name));
if (!partnerColumns.includes('category')) {
  db.exec("ALTER TABLE partners ADD COLUMN category TEXT NOT NULL DEFAULT ''");
}
if (!partnerColumns.includes('discount_code')) {
  db.exec('ALTER TABLE partners ADD COLUMN discount_code TEXT');
}
if (!partnerColumns.includes('logo_path')) {
  db.exec('ALTER TABLE partners ADD COLUMN logo_path TEXT');
}

const pointsModeDefault = () => (String(process.env.MARKETPLACE_POINTS_MODE || '').toLowerCase() === 'none' ? 'none' : 'deduct');

const MAX_LOGO_BYTES = 256 * 1024;
const LOGO_FILE_RE = /^logo-[a-f0-9]{32}\.(png|jpg|webp|gif)$/;
const LOGO_MIME_BY_EXT = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };
const LOGO_TYPES = new Map([
  ['image/png', { ext: 'png', signature: (buffer) => buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) }],
  ['image/jpeg', { ext: 'jpg', signature: (buffer) => buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff }],
  ['image/webp', { ext: 'webp', signature: (buffer) => buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP' }],
  ['image/gif', { ext: 'gif', signature: (buffer) => buffer.length >= 6 && /^GIF8[79]a$/.test(buffer.toString('ascii', 0, 6)) }],
]);

function defaultLogoDir() {
  return path.join(path.resolve(process.env.DATA_DIR || path.join(process.cwd(), 'data')), 'uploads');
}

/** @param {string|null} [storageDir] */
function resolveLogoDir(storageDir = null) {
  return path.resolve(storageDir || defaultLogoDir());
}

/** @param {string|null} storageDir @param {unknown} logoPath */
function logoFilePath(storageDir, logoPath) {
  const filename = String(logoPath ?? '');
  if (!LOGO_FILE_RE.test(filename)) return null;
  const dir = resolveLogoDir(storageDir);
  const file = path.join(dir, filename);
  return isInside(dir, file) ? file : null;
}

/** @param {string|null} storageDir @param {unknown} logoPath */
function removeLogoFile(storageDir, logoPath) {
  const file = logoFilePath(storageDir, logoPath);
  if (!file) return;
  try { fs.unlinkSync(file); } catch { /* filen finns redan inte */ }
}

/** @param {string|null} storageDir @param {string} filename @param {Buffer} buffer */
function writeLogoFile(storageDir, filename, buffer) {
  if (!LOGO_FILE_RE.test(filename)) throw new MarketplaceError(400, 'BAD_LOGO_NAME', 'Ogiltigt logotypfilnamn.');
  const dir = resolveLogoDir(storageDir);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const finalPath = path.join(dir, filename);
  if (!isInside(dir, finalPath)) throw new MarketplaceError(400, 'BAD_LOGO_NAME', 'Ogiltig logotypsökväg.');
  const tempPath = path.join(dir, `.${filename}.${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}.part`);
  /** @type {number|null} */
  let fd = null;
  try {
    fd = fs.openSync(tempPath, 'wx', 0o600);
    fs.writeFileSync(fd, buffer);
    fs.fsyncSync(fd);
    fs.closeSync(fd);
    fd = null;
    fs.renameSync(tempPath, finalPath);
  } catch (error) {
    if (fd !== null) { try { fs.closeSync(fd); } catch { /* redan stängd */ } }
    try { fs.unlinkSync(tempPath); } catch { /* redan borta */ }
    throw error;
  }
  return finalPath;
}

function logoUrlFor(row) {
  if (row.logo_path) return `/uploads/${encodeURIComponent(String(row.logo_path))}`;
  if (row.logo_mime) return `/api/partners/${encodeURIComponent(String(row.id))}/logo?t=${encodeURIComponent(String(row.updated_at))}`;
  return null;
}

function text(value, max) {
  return String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
}

function boolean(value, fallback = false) {
  if (value === undefined) return fallback;
  return value === true || value === 1 || value === 'true' || value === '1';
}

function int(value, min, max) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < min || number > max) return null;
  return number;
}

function normalizeWebsite(value) {
  const raw = text(value, 200);
  if (!raw) return null;
  let url;
  try { url = new URL(raw); } catch { throw new MarketplaceError(400, 'BAD_WEBSITE', 'Webbadressen måste börja med http:// eller https://.'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new MarketplaceError(400, 'BAD_WEBSITE', 'Webbadressen måste börja med http:// eller https://.');
  return url.toString();
}

/**
 * @param {Record<string, unknown>} input
 * @param {Record<string, import('node:sqlite').SQLOutputValue>|null} [existing]
 */
function validatePartner(input, existing = null) {
  const name = text(input.name ?? existing?.name, 80);
  const description = text(input.description ?? existing?.description, 600);
  const offer = text(input.offer ?? existing?.offer, 400);
  const category = text(input.category ?? existing?.category, 80);
  if (!name) throw new MarketplaceError(400, 'BAD_NAME', 'Ange företagets namn.');
  if (!description) throw new MarketplaceError(400, 'BAD_DESCRIPTION', 'Beskriv företaget kort.');
  const sortOrder = int(input.sortOrder ?? existing?.sort_order ?? 0, -1000, 1000);
  if (sortOrder === null) throw new MarketplaceError(400, 'BAD_SORT', 'Sorteringen måste vara ett heltal mellan -1000 och 1000.');
  return {
    name,
    description,
    offer,
    category,
    website: input.website === undefined ? (existing?.website ?? null) : normalizeWebsite(input.website),
    active: boolean(input.active, existing ? Boolean(existing.active) : true),
    sortOrder,
  };
}

/**
 * @param {Record<string, unknown>} input
 * @param {Record<string, import('node:sqlite').SQLOutputValue>|null} [existing]
 */
function validateReward(input, existing = null) {
  const title = text(input.title ?? existing?.title, 100);
  const description = text(input.description ?? existing?.description, 600);
  const requiredPoints = int(input.requiredPoints ?? input.pointsCost ?? existing?.points_cost, 1, 1_000_000);
  if (!title) throw new MarketplaceError(400, 'BAD_TITLE', 'Ange belöningens namn.');
  if (requiredPoints === null) throw new MarketplaceError(400, 'BAD_POINTS', 'Poängkravet måste vara ett heltal mellan 1 och 1 000 000.');
  const mode = String(input.pointsMode ?? existing?.points_mode ?? pointsModeDefault()).trim();
  if (!POINTS_MODES.includes(mode)) throw new MarketplaceError(400, 'BAD_POINTS_MODE', 'Poängläget måste vara deduct eller none.');
  return {
    title,
    description,
    pointsCost: requiredPoints,
    requiredPoints,
    pointsMode: mode,
    active: boolean(input.active, existing ? Boolean(existing.active) : true),
  };
}

function normalizeCode(value) {
  return text(value, 200);
}

// ------------------------------------------------------------------ student

/** @param {string} partnerId @param {string|null} [storageDir] */
export function partnerLogo(partnerId, storageDir = null) {
  const row = db.prepare('SELECT logo_path, logo_mime, logo_data FROM partners WHERE id = ?').get(partnerId);
  if (!row) return null;
  if (row.logo_path) {
    const file = logoFilePath(storageDir, row.logo_path);
    if (file && fs.existsSync(file)) {
      const ext = String(row.logo_path).split('.').pop();
      return {
        mime: String(row.logo_mime || LOGO_MIME_BY_EXT[ext] || 'application/octet-stream'),
        data: fs.readFileSync(file),
      };
    }
  }
  if (!row.logo_data || !row.logo_mime) return null;
  return {
    mime: String(row.logo_mime),
    data: Buffer.from(/** @type {Uint8Array} */ (row.logo_data)),
  };
}

/**
 * Elevens vy: bara aktiva partner och belöningar. Koder som redan tilldelats
 * eleven lämnas ut (det är elevens egen kod), men aldrig andra elevers koder
 * eller hur många koder som är utdelade totalt.
 */
export function studentMarketplace(userId) {
  const total = Number(balance(userId) ?? 0);
  const partners = db.prepare('SELECT * FROM partners WHERE active = 1 ORDER BY sort_order ASC, name ASC').all();
  const rewards = db.prepare(`
    SELECT r.*, p.name AS partner_name
    FROM partner_rewards r JOIN partners p ON p.id = r.partner_id
    WHERE r.active = 1 AND p.active = 1
    ORDER BY r.points_cost ASC, r.title ASC`).all();
  const available = new Map(
    db.prepare("SELECT reward_id, COUNT(*) AS n FROM reward_codes WHERE status = 'available' GROUP BY reward_id")
      .all().map((row) => [row.reward_id, row.n]),
  );
  const ownRedemptions = db.prepare('SELECT * FROM reward_redemptions WHERE user_id = ?').all(userId);
  const ownSharedUnlocks = db.prepare('SELECT * FROM reward_shared_unlocks WHERE user_id = ?').all(userId);
  /** @type {Map<any, ReturnType<typeof redemptionPayload>>} */
  const claimed = new Map();
  for (const row of ownRedemptions) claimed.set(row.reward_id, redemptionPayload(row));
  for (const row of ownSharedUnlocks) claimed.set(row.reward_id, sharedRedemptionPayload(row));
  return {
    balance: total,
    partners: partners.map((partner) => ({
      id: partner.id,
      name: partner.name,
      description: partner.description,
      offer: partner.offer,
      category: partner.category ?? '',
      website: partner.website,
      logoUrl: logoUrlFor(partner),
    })),
    rewards: rewards.map((reward) => {
      const codesLeft = Number(available.get(reward.id) ?? 0);
      const redemption = claimed.get(reward.id) ?? null;
      const requiredPoints = Number(reward.points_cost);
      // Delade koder har ingen kodpool. shared_code skickas aldrig med här.
      const shared = Boolean(reward.shared_code);
      const locked = !redemption;
      return {
        id: reward.id,
        partnerId: reward.partner_id,
        partnerName: reward.partner_name,
        title: reward.title,
        description: reward.description,
        requiredPoints,
        pointsCost: requiredPoints,
        pointsMode: reward.points_mode,
        pointsSpent: redemption?.pointsSpent ?? (reward.points_mode === 'deduct' ? requiredPoints : 0),
        availableCodes: shared ? 1 : codesLeft,
        locked,
        pointsNeeded: locked ? Math.max(0, requiredPoints - total) : 0,
        canUnlock: locked && total >= requiredPoints && (shared || codesLeft > 0),
        claimed: Boolean(redemption),
        redemption,
      };
    }),
    redemptions: [...ownRedemptions.map(redemptionPayload), ...ownSharedUnlocks.map(sharedRedemptionPayload)]
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))),
  };
}

function redemptionPayload(row) {
  return {
    id: row.id,
    rewardId: row.reward_id,
    partnerId: row.partner_id,
    partnerName: row.partner_name,
    rewardTitle: row.reward_title,
    code: row.code,
    requiredPoints: row.points_cost,
    pointsCost: row.points_cost,
    pointsSpent: row.points_spent,
    createdAt: row.created_at,
  };
}

/** Samma svarsform som redemptionPayload, men för ett erbjudande med delad kod. */
function sharedRedemptionPayload(row) {
  return {
    id: row.id,
    rewardId: row.reward_id,
    partnerId: row.partner_id,
    partnerName: row.partner_name,
    rewardTitle: row.reward_title,
    code: row.code,
    requiredPoints: row.points_cost,
    pointsCost: row.points_cost,
    pointsSpent: row.points_spent,
    createdAt: row.created_at,
  };
}

/**
 * Låser upp en belöning. Poängkontroll, kodval, poängavdrag och tilldelning
 * sker i EN transaktion (BEGIN IMMEDIATE). Kodraden uppdateras bara om den
 * fortfarande är 'available', så två samtidiga aktiveringar – även från två
 * serverprocesser – aldrig kan få samma kod.
 */
export function activateReward(user, rewardId) {
  return withTransaction(() => {
    const reward = db.prepare(`
      SELECT r.*, p.name AS partner_name, p.active AS partner_active
      FROM partner_rewards r JOIN partners p ON p.id = r.partner_id
      WHERE r.id = ?`).get(rewardId);
    if (!reward) throw new MarketplaceError(404, 'NO_REWARD', 'Belöningen hittades inte.');
    if (!reward.active || !reward.partner_active) {
      throw new MarketplaceError(409, 'REWARD_INACTIVE', 'Belöningen är inte tillgänglig just nu.');
    }

    const shared = Boolean(reward.shared_code);
    const existing = shared
      ? db.prepare('SELECT * FROM reward_shared_unlocks WHERE user_id = ? AND reward_id = ?').get(user.id, rewardId)
      : db.prepare('SELECT * FROM reward_redemptions WHERE user_id = ? AND reward_id = ?').get(user.id, rewardId);
    if (existing) {
      return {
        redemption: shared ? sharedRedemptionPayload(existing) : redemptionPayload(existing),
        balance: balance(user.id),
        alreadyClaimed: true,
      };
    }

    const total = Number(balance(user.id) ?? 0);
    const requiredPoints = Number(reward.points_cost);
    if (total < requiredPoints) {
      throw new MarketplaceError(400, 'NOT_ENOUGH_POINTS', `Du behöver ${requiredPoints - total} poäng till för att låsa upp den här belöningen.`);
    }

    // Poängen dras på samma sätt i båda lägena. Avdraget ligger i en egen
    // funktion så att den delade koden och kodpoolen delar exakt samma regel.
    const spend = () => {
      if (reward.points_mode !== 'deduct') return 0;
      const deduction = award(user.id, -requiredPoints, 'Inlöst partnerbelöning', `${reward.partner_name}: ${reward.title}`, `marketplace:${user.id}:${rewardId}`);
      if (!deduction.awarded) throw new MarketplaceError(409, 'UNLOCK_FAILED', 'Upplåsningen kunde inte genomföras. Försök igen.');
      if (Number(balance(user.id)) < 0) throw new MarketplaceError(400, 'NOT_ENOUGH_POINTS', 'Du har inte tillräckligt med poäng.');
      return requiredPoints;
    };

    // En delad kod har ingen kodpool: koden ligger på belöningen och lämnas
    // ut först här, efter poängkontrollen.
    if (shared) {
      const pointsSpent = spend();
      const id = newId();
      const ts = nowIso();
      db.prepare(`INSERT INTO reward_shared_unlocks
        (id, user_id, partner_id, reward_id, partner_name, reward_title, code, points_cost, points_spent, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(id, user.id, reward.partner_id, reward.id, reward.partner_name, reward.title,
          String(reward.shared_code), requiredPoints, pointsSpent, ts);
      const row = db.prepare('SELECT * FROM reward_shared_unlocks WHERE id = ?').get(id);
      return { redemption: sharedRedemptionPayload(row), balance: balance(user.id), alreadyClaimed: false };
    }

    const candidate = db.prepare(
      "SELECT id, code FROM reward_codes WHERE reward_id = ? AND status = 'available' ORDER BY created_at ASC, rowid ASC LIMIT 1",
    ).get(rewardId);
    if (!candidate) {
      throw new MarketplaceError(409, 'NO_CODES_AVAILABLE', 'Det finns inga tillgängliga koder kvar just nu. Försök igen senare.');
    }

    const pointsSpent = spend();
    const ts = nowIso();
    const claimed = db.prepare(
      "UPDATE reward_codes SET status = 'assigned', assigned_user_id = ?, assigned_at = ?, updated_at = ? WHERE id = ? AND status = 'available'",
    ).run(user.id, ts, ts, candidate.id);
    if (claimed.changes !== 1) {
      throw new MarketplaceError(409, 'NO_CODES_AVAILABLE', 'Koden tilldelades precis någon annan. Försök igen.');
    }

    const id = newId();
    db.prepare(`INSERT INTO reward_redemptions
      (id, user_id, partner_id, reward_id, code_id, partner_name, reward_title, code, points_cost, points_spent, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, user.id, reward.partner_id, reward.id, candidate.id, reward.partner_name, reward.title,
        candidate.code, requiredPoints, pointsSpent, ts);

    const row = db.prepare('SELECT * FROM reward_redemptions WHERE id = ?').get(id);
    return { redemption: redemptionPayload(row), balance: balance(user.id), alreadyClaimed: false };
  });
}

// -------------------------------------------------------------------- admin

/**
 * @param {Record<string, import('node:sqlite').SQLOutputValue>} row
 * @param {{ rewardCount: number, codeCounts: { available: number, assigned: number, redeemed: number, disabled: number } }|null} [stats]
 */
function partnerPayload(row, stats = null) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    offer: row.offer,
    category: row.category ?? '',
    website: row.website,
    active: Boolean(row.active),
    sortOrder: row.sort_order,
    logoUrl: logoUrlFor(row),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    ...(stats ? { rewardCount: stats.rewardCount, codeCounts: stats.codeCounts } : {}),
  };
}

export function adminPartners() {
  const rows = db.prepare(`
    SELECT p.*,
      (SELECT COUNT(*) FROM partner_rewards r WHERE r.partner_id = p.id) AS reward_count,
      (SELECT COUNT(*) FROM reward_codes c JOIN partner_rewards r ON r.id = c.reward_id
        WHERE r.partner_id = p.id AND c.status = 'available') AS available_codes,
      (SELECT COUNT(*) FROM reward_codes c JOIN partner_rewards r ON r.id = c.reward_id
        WHERE r.partner_id = p.id AND c.status = 'assigned') AS assigned_codes,
      (SELECT COUNT(*) FROM reward_codes c JOIN partner_rewards r ON r.id = c.reward_id
        WHERE r.partner_id = p.id AND c.status = 'redeemed') AS redeemed_codes,
      (SELECT COUNT(*) FROM reward_codes c JOIN partner_rewards r ON r.id = c.reward_id
        WHERE r.partner_id = p.id AND c.status = 'disabled') AS disabled_codes
    FROM partners p ORDER BY p.sort_order ASC, p.name ASC`).all();
  return rows.map((row) => partnerPayload(row, {
    rewardCount: Number(row.reward_count),
    codeCounts: {
      available: Number(row.available_codes),
      assigned: Number(row.assigned_codes),
      redeemed: Number(row.redeemed_codes),
      disabled: Number(row.disabled_codes),
    },
  }));
}

export function createPartner(input) {
  const data = validatePartner(input);
  const id = newId();
  const ts = nowIso();
  db.prepare(`INSERT INTO partners (id, name, description, offer, category, website, active, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, data.name, data.description, data.offer, data.category, data.website, data.active ? 1 : 0, data.sortOrder, ts, ts);
  return partnerPayload(/** @type {Record<string, import('node:sqlite').SQLOutputValue>} */
  (db.prepare('SELECT * FROM partners WHERE id = ?').get(id)), {
    rewardCount: 0,
    codeCounts: { available: 0, assigned: 0, redeemed: 0, disabled: 0 },
  });
}

export function updatePartner(id, input) {
  const existing = db.prepare('SELECT * FROM partners WHERE id = ?').get(id);
  if (!existing) throw new MarketplaceError(404, 'NO_PARTNER', 'Företaget hittades inte.');
  const data = validatePartner(input, existing);
  db.prepare(`UPDATE partners SET name = ?, description = ?, offer = ?, category = ?, website = ?, active = ?, sort_order = ?, updated_at = ?
    WHERE id = ?`)
    .run(data.name, data.description, data.offer, data.category, data.website, data.active ? 1 : 0, data.sortOrder, nowIso(), id);
  return partnerPayload(/** @type {Record<string, import('node:sqlite').SQLOutputValue>} */
  (db.prepare('SELECT * FROM partners WHERE id = ?').get(id)));
}

/** @param {string} id @param {string|null} [storageDir] */
export function deletePartner(id, storageDir = null) {
  const existing = db.prepare('SELECT id, logo_path FROM partners WHERE id = ?').get(id);
  if (!existing) throw new MarketplaceError(404, 'NO_PARTNER', 'Företaget hittades inte.');
  const history = Number(db.prepare('SELECT COUNT(*) AS n FROM reward_redemptions WHERE partner_id = ?').get(id)?.n ?? 0)
    + Number(db.prepare('SELECT COUNT(*) AS n FROM reward_shared_unlocks WHERE partner_id = ?').get(id)?.n ?? 0);
  if (history) {
    throw new MarketplaceError(409, 'PARTNER_HAS_HISTORY',
      'Företaget har inlösta belöningar och kan inte tas bort. Stäng av det i stället så att historiken finns kvar.');
  }
  db.prepare('DELETE FROM partners WHERE id = ?').run(id);
  removeLogoFile(storageDir, existing.logo_path);
  return { ok: true };
}

/** @param {string} id @param {string} mime @param {Buffer} buffer @param {string|null} [storageDir] */
export function setPartnerLogo(id, mime, buffer, storageDir = null) {
  const existing = db.prepare('SELECT id, logo_path FROM partners WHERE id = ?').get(id);
  if (!existing) throw new MarketplaceError(404, 'NO_PARTNER', 'Företaget hittades inte.');
  const type = LOGO_TYPES.get(mime);
  if (!type) throw new MarketplaceError(415, 'BAD_LOGO_TYPE', 'Logotypen måste vara PNG, JPEG, WebP eller GIF.');
  if (!buffer.length) throw new MarketplaceError(400, 'EMPTY_LOGO', 'Logotypfilen är tom.');
  if (buffer.length > MAX_LOGO_BYTES) throw new MarketplaceError(413, 'LOGO_TOO_LARGE', 'Logotypen är större än 256 kB.');
  if (!type.signature(buffer)) {
    throw new MarketplaceError(415, 'BAD_LOGO_TYPE', 'Filen är inte en giltig PNG-, JPEG-, WebP- eller GIF-bild.');
  }
  const filename = `logo-${newId().replace(/-/g, '')}.${type.ext}`;
  writeLogoFile(storageDir, filename, buffer);
  let updated;
  try {
    updated = db.prepare('UPDATE partners SET logo_path = ?, logo_mime = ?, logo_data = NULL, updated_at = ? WHERE id = ?')
      .run(filename, mime, nowIso(), id);
  } catch (error) {
    removeLogoFile(storageDir, filename);
    throw error;
  }
  if (updated.changes !== 1) {
    removeLogoFile(storageDir, filename);
    throw new MarketplaceError(404, 'NO_PARTNER', 'Företaget hittades inte.');
  }
  if (existing.logo_path && existing.logo_path !== filename) removeLogoFile(storageDir, existing.logo_path);
  return { ok: true, logoUrl: `/uploads/${encodeURIComponent(filename)}` };
}

/** @param {string} id @param {string|null} [storageDir] */
export function clearPartnerLogo(id, storageDir = null) {
  const existing = db.prepare('SELECT id, logo_path FROM partners WHERE id = ?').get(id);
  if (!existing) throw new MarketplaceError(404, 'NO_PARTNER', 'Företaget hittades inte.');
  db.prepare('UPDATE partners SET logo_path = NULL, logo_mime = NULL, logo_data = NULL, updated_at = ? WHERE id = ?').run(nowIso(), id);
  removeLogoFile(storageDir, existing.logo_path);
  return { ok: true };
}

function rewardPayload(row) {
  return {
    id: row.id,
    partnerId: row.partner_id,
    partnerName: row.partner_name ?? null,
    title: row.title,
    description: row.description,
    requiredPoints: row.points_cost,
    pointsCost: row.points_cost,
    pointsMode: row.points_mode,
    active: Boolean(row.active),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    codeCounts: {
      available: row.available_codes ?? 0,
      assigned: row.assigned_codes ?? 0,
      redeemed: row.redeemed_codes ?? 0,
      disabled: row.disabled_codes ?? 0,
    },
  };
}

export function adminRewards(partnerId = null) {
  const where = partnerId ? 'WHERE r.partner_id = ?' : '';
  const params = partnerId ? [partnerId] : [];
  return db.prepare(`
    SELECT r.*, p.name AS partner_name,
      (SELECT COUNT(*) FROM reward_codes c WHERE c.reward_id = r.id AND c.status = 'available') AS available_codes,
      (SELECT COUNT(*) FROM reward_codes c WHERE c.reward_id = r.id AND c.status = 'assigned') AS assigned_codes,
      (SELECT COUNT(*) FROM reward_codes c WHERE c.reward_id = r.id AND c.status = 'redeemed') AS redeemed_codes,
      (SELECT COUNT(*) FROM reward_codes c WHERE c.reward_id = r.id AND c.status = 'disabled') AS disabled_codes
    FROM partner_rewards r JOIN partners p ON p.id = r.partner_id
    ${where} ORDER BY p.name ASC, r.points_cost ASC`).all(...params).map(rewardPayload);
}

export function createReward(partnerId, input) {
  const partner = db.prepare('SELECT id FROM partners WHERE id = ?').get(partnerId);
  if (!partner) throw new MarketplaceError(404, 'NO_PARTNER', 'Företaget hittades inte.');
  const data = validateReward({ ...input, pointsMode: input.pointsMode ?? pointsModeDefault() });
  const id = newId();
  const ts = nowIso();
  db.prepare(`INSERT INTO partner_rewards (id, partner_id, title, description, points_cost, points_mode, active, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, partnerId, data.title, data.description, data.pointsCost, data.pointsMode, data.active ? 1 : 0, ts, ts);
  return rewardPayload(db.prepare(`SELECT r.*, p.name AS partner_name FROM partner_rewards r
    JOIN partners p ON p.id = r.partner_id WHERE r.id = ?`).get(id));
}

export function updateReward(id, input) {
  const existing = db.prepare('SELECT * FROM partner_rewards WHERE id = ?').get(id);
  if (!existing) throw new MarketplaceError(404, 'NO_REWARD', 'Belöningen hittades inte.');
  const data = validateReward(input, existing);
  db.prepare(`UPDATE partner_rewards SET title = ?, description = ?, points_cost = ?, points_mode = ?, active = ?, updated_at = ?
    WHERE id = ?`)
    .run(data.title, data.description, data.pointsCost, data.pointsMode, data.active ? 1 : 0, nowIso(), id);
  return rewardPayload(db.prepare(`SELECT r.*, p.name AS partner_name FROM partner_rewards r
    JOIN partners p ON p.id = r.partner_id WHERE r.id = ?`).get(id));
}

export function deleteReward(id) {
  const existing = db.prepare('SELECT id FROM partner_rewards WHERE id = ?').get(id);
  if (!existing) throw new MarketplaceError(404, 'NO_REWARD', 'Belöningen hittades inte.');
  const used = Number(db.prepare("SELECT COUNT(*) AS n FROM reward_codes WHERE reward_id = ? AND status IN ('assigned', 'redeemed')").get(id)?.n ?? 0)
    + Number(db.prepare('SELECT COUNT(*) AS n FROM reward_shared_unlocks WHERE reward_id = ?').get(id)?.n ?? 0);
  if (used) {
    throw new MarketplaceError(409, 'REWARD_IN_USE',
      'Belöningen har koder som delats ut eller använts och kan därför inte tas bort. Stäng av den i stället.');
  }
  db.prepare('DELETE FROM partner_rewards WHERE id = ?').run(id);
  return { ok: true };
}

function codePayload(row) {
  return {
    id: row.id,
    rewardId: row.reward_id,
    rewardTitle: row.reward_title ?? null,
    partnerId: row.partner_id ?? null,
    partnerName: row.partner_name ?? null,
    code: row.code,
    status: row.status,
    assignedUserId: row.assigned_user_id,
    assignedTo: row.assigned_name ?? null,
    assignedAt: row.assigned_at,
    redeemedAt: row.redeemed_at,
    createdAt: row.created_at,
  };
}

export function listCodes({ rewardId = null, status = null, limit = 100, offset = 0 } = {}) {
  const clauses = [];
  const params = [];
  if (rewardId) { clauses.push('c.reward_id = ?'); params.push(rewardId); }
  if (status && CODE_STATUSES.includes(status)) { clauses.push('c.status = ?'); params.push(status); }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const safeLimit = Math.min(500, Math.max(1, Number(limit) || 100));
  const safeOffset = Math.max(0, Number(offset) || 0);
  const total = Number(db.prepare(`SELECT COUNT(*) AS n FROM reward_codes c ${where}`).get(...params)?.n ?? 0);
  const rows = db.prepare(`
    SELECT c.*, r.title AS reward_title, r.partner_id, p.name AS partner_name, u.display_name AS assigned_name
    FROM reward_codes c
    JOIN partner_rewards r ON r.id = c.reward_id
    JOIN partners p ON p.id = r.partner_id
    LEFT JOIN users u ON u.id = c.assigned_user_id
    ${where} ORDER BY c.created_at DESC, c.rowid DESC LIMIT ? OFFSET ?`).all(...params, safeLimit, safeOffset);
  const counts = Object.fromEntries(CODE_STATUSES.map((value) => [value, 0]));
  for (const row of db.prepare(`SELECT c.status, COUNT(*) AS n FROM reward_codes c ${where} GROUP BY c.status`).all(...params)) {
    counts[String(row.status)] = Number(row.n);
  }
  return { total, counts, codes: rows.map(codePayload) };
}

/** Lägger till koder i en belönings pool. Dubbletter (även i andra pooler) hoppas över. */
export function addCodes(rewardId, values) {
  const reward = db.prepare('SELECT id FROM partner_rewards WHERE id = ?').get(rewardId);
  if (!reward) throw new MarketplaceError(404, 'NO_REWARD', 'Belöningen hittades inte.');
  const input = Array.isArray(values) ? values : [];
  const seen = new Set();
  const duplicates = [];
  const invalid = [];
  let added = 0;
  const ts = nowIso();
  withTransaction(() => {
    const insert = db.prepare(`INSERT OR IGNORE INTO reward_codes
      (id, reward_id, code, status, created_at, updated_at) VALUES (?, ?, ?, 'available', ?, ?)`);
    for (const value of input) {
      const code = normalizeCode(value);
      if (!code) { invalid.push(String(value ?? '').slice(0, 40)); continue; }
      if (seen.has(code)) { duplicates.push(code); continue; }
      seen.add(code);
      const result = insert.run(newId(), rewardId, code, ts, ts);
      if (result.changes === 1) added += 1;
      else duplicates.push(code);
    }
  });
  return { added, skipped: duplicates.length, duplicates: duplicates.slice(0, 50), invalid: invalid.slice(0, 50) };
}

/** Tolkar en CSV/textfil med en kod per rad (första cellen används). */
export function parseCodeCsv(content) {
  const values = [];
  for (const line of String(content ?? '').split(/\r?\n/)) {
    let value = line.trim();
    if (!value) continue;
    const cell = value.split(/[;,]/)[0].trim().replace(/^"|"$/g, '').trim();
    if (!cell) continue;
    if (/^(code|kod|koder|codes)$/i.test(cell)) continue;
    values.push(cell);
    if (values.length >= 5000) break;
  }
  return values;
}

export function setCodeStatus(id, nextStatus) {
  const row = db.prepare('SELECT * FROM reward_codes WHERE id = ?').get(id);
  if (!row) throw new MarketplaceError(404, 'NO_CODE', 'Koden hittades inte.');
  if (!CODE_STATUSES.includes(nextStatus)) throw new MarketplaceError(400, 'BAD_STATUS', 'Ogiltig kodstatus.');
  const allowed = {
    available: ['disabled', 'available'],
    disabled: ['disabled', 'available'],
    assigned: ['redeemed'],
    redeemed: [],
  };
  if (!allowed[row.status]?.includes(nextStatus)) {
    throw new MarketplaceError(409, 'INVALID_TRANSITION',
      `Koden kan inte gå från ${row.status} till ${nextStatus}.`);
  }
  if (row.status === nextStatus) return codePayload({ ...row, reward_title: null });
  const ts = nowIso();
  db.prepare('UPDATE reward_codes SET status = ?, redeemed_at = ?, updated_at = ? WHERE id = ?')
    .run(nextStatus, nextStatus === 'redeemed' ? ts : row.redeemed_at, ts, id);
  return codePayload(db.prepare('SELECT * FROM reward_codes WHERE id = ?').get(id));
}

export function adminRedemptions({ partnerId = null, limit = 100, offset = 0 } = {}) {
  const where = partnerId ? 'WHERE x.partner_id = ?' : '';
  const params = partnerId ? [partnerId] : [];
  const safeLimit = Math.min(500, Math.max(1, Number(limit) || 100));
  const safeOffset = Math.max(0, Number(offset) || 0);
  const total = Number(db.prepare(`SELECT COUNT(*) AS n FROM reward_redemptions x ${where}`).get(...params)?.n ?? 0);
  const rows = db.prepare(`
    SELECT x.*, u.display_name AS user_name, u.email AS user_email
    FROM reward_redemptions x LEFT JOIN users u ON u.id = x.user_id
    ${where} ORDER BY x.created_at DESC LIMIT ? OFFSET ?`).all(...params, safeLimit, safeOffset);
  return {
    total,
    redemptions: rows.map((row) => ({
      ...redemptionPayload(row),
      userId: row.user_id,
      userName: row.user_name,
      userEmail: row.user_email,
      codeStatus: db.prepare('SELECT status FROM reward_codes WHERE id = ?').get(row.code_id)?.status ?? null,
    })),
  };
}

export function marketplaceStats() {
  const one = (sql) => Number(db.prepare(sql).get()?.n ?? 0);
  return {
    partners: one('SELECT COUNT(*) AS n FROM partners'),
    activePartners: one('SELECT COUNT(*) AS n FROM partners WHERE active = 1'),
    rewards: one('SELECT COUNT(*) AS n FROM partner_rewards'),
    availableCodes: one("SELECT COUNT(*) AS n FROM reward_codes WHERE status = 'available'"),
    assignedCodes: one("SELECT COUNT(*) AS n FROM reward_codes WHERE status = 'assigned'"),
    redeemedCodes: one("SELECT COUNT(*) AS n FROM reward_codes WHERE status = 'redeemed'"),
    redemptions: one('SELECT COUNT(*) AS n FROM reward_redemptions'),
    sharedUnlocks: one('SELECT COUNT(*) AS n FROM reward_shared_unlocks'),
  };
}

// ---------------------------------------------------------------- startdata
// Scentique är appens första riktiga partner. Erbjudandet kostar 500 poäng och
// har en delad kod (TRAVEL) som alla elever får efter upplåsning. Erbjudandets
// texter innehåller medvetet inte koden, eftersom de visas före upplåsning.
//
// Raderna läggs bara till när de saknas (INSERT OR IGNORE), så en
// administratör kan redigera eller stänga av dem utan att ändringen skrivs
// över vid nästa start.
const SCENTIQUE = {
  partnerId: 'partner-scentique',
  rewardId: 'reward-scentique-travel',
  name: 'Scentique',
  category: 'Parfym / Skönhet',
  description: 'Scentique är en svensk parfymbutik på nätet med designer- och nischparfymer till några av Sveriges lägsta priser. Hos Scentique kan du också sälja eller byta in parfymer du inte längre använder.',
  offer: 'Få en påfyllningsbar reseflaska på köpet vid köp över 499 kr.',
  website: 'https://scentique.se/',
  rewardTitle: 'Påfyllningsbar reseflaska',
  rewardDescription: 'Reseflaskan skickas med när du handlar för över 499 kr på scentique.se.',
  pointsCost: 500,
  sharedCode: 'TRAVEL',
};

/**
 * Lägger den medföljande logotypen i databasen när partnern skapas. Filen är
 * en del av repot och samma kontroll av filtyp och storlek som vid en
 * uppladdning görs här. En administratör kan byta logotypen senare.
 */
function seedBundledLogo(partnerId, candidates) {
  for (const [file, mime] of candidates) {
    let buffer;
    try {
      buffer = fs.readFileSync(new URL(`../public/assets/${file}`, import.meta.url));
    } catch {
      continue;
    }
    if (!buffer.length || buffer.length > MAX_LOGO_BYTES) continue;
    const type = LOGO_TYPES.get(mime);
    if (!type || !type.signature(buffer)) continue;
    db.prepare('UPDATE partners SET logo_mime = ?, logo_data = ?, updated_at = ? WHERE id = ? AND logo_data IS NULL AND logo_path IS NULL')
      .run(mime, buffer, nowIso(), partnerId);
    return;
  }
}

function seedScentiqueLogo() {
  seedBundledLogo(SCENTIQUE.partnerId, [
    ['scentique-logo.png', 'image/png'],
    ['scentique-logo.jpg', 'image/jpeg'],
  ]);
}

function seedScentique() {
  const ts = nowIso();
  db.prepare(`INSERT OR IGNORE INTO partners
    (id, name, description, offer, website, category, active, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, 1, 0, ?, ?)`)
    .run(SCENTIQUE.partnerId, SCENTIQUE.name, SCENTIQUE.description, SCENTIQUE.offer,
      SCENTIQUE.website, SCENTIQUE.category, ts, ts);
  // Äldre databaser saknar kategori på Scentique. Fyll bara i när den är tom,
  // så en kategori som administratören har ändrat aldrig skrivs över.
  db.prepare("UPDATE partners SET category = ?, updated_at = ? WHERE id = ? AND (category IS NULL OR category = '')")
    .run(SCENTIQUE.category, ts, SCENTIQUE.partnerId);
  db.prepare(`INSERT OR IGNORE INTO partner_rewards
    (id, partner_id, title, description, points_cost, points_mode, active, shared_code, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, 'deduct', 1, ?, ?, ?)`)
    .run(SCENTIQUE.rewardId, SCENTIQUE.partnerId, SCENTIQUE.rewardTitle,
      SCENTIQUE.rewardDescription, SCENTIQUE.pointsCost, SCENTIQUE.sharedCode, ts, ts);
  // Logotypen läggs till så snart filen finns i repot, även om partnern redan
  // skapades innan filen lades in. En logotyp som en administratör har laddat
  // upp skrivs aldrig över (logo_data IS NULL).
  seedScentiqueLogo();
}

// Lunawear är en vanlig partner med en belöning som har eget poängkrav och en
// delad rabattkod. Koden lämnas ut först när eleven har låst upp belöningen.
const LUNAWEAR = {
  partnerId: 'partner-lunawear',
  rewardId: 'reward-lunawear',
  name: 'Lunawear',
  category: 'Träningskläder / Sportmode',
  description: 'Lunawear säljer träningskläder och sportmode för träning och vardag. Hos Lunawear hittar du plagg som fungerar både på gymmet och till vardags.',
  offer: '15% rabatt på hela sortimentet.',
  website: 'https://lunawear.se',
  rewardTitle: '15 % rabatt',
  rewardDescription: 'Få 15 % rabatt på hela sortimentet hos Lunawear när du låser upp belöningen.',
  requiredPoints: 1000,
  sharedCode: 'STUDY15',
  sortOrder: -1,
};

function seedLunawear() {
  const ts = nowIso();
  db.prepare(`INSERT OR IGNORE INTO partners
    (id, name, description, offer, website, category, active, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`)
    .run(LUNAWEAR.partnerId, LUNAWEAR.name, LUNAWEAR.description, LUNAWEAR.offer,
      LUNAWEAR.website, LUNAWEAR.category, LUNAWEAR.sortOrder, ts, ts);
  db.prepare(`INSERT OR IGNORE INTO partner_rewards
    (id, partner_id, title, description, points_cost, points_mode, active, shared_code, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, 'deduct', 1, ?, ?, ?)`)
    .run(LUNAWEAR.rewardId, LUNAWEAR.partnerId, LUNAWEAR.rewardTitle,
      LUNAWEAR.rewardDescription, LUNAWEAR.requiredPoints, LUNAWEAR.sharedCode, ts, ts);
  // En äldre databas kan ha sparat koden som en publik partnerkod. Koden
  // ligger nu på belöningen och ska aldrig skickas från partnern.
  db.prepare('UPDATE partners SET discount_code = NULL WHERE id = ? AND discount_code IS NOT NULL')
    .run(LUNAWEAR.partnerId);
  seedBundledLogo(LUNAWEAR.partnerId, [
    ['lunawear-logo.png', 'image/png'],
    ['lunawear-logo.jpg', 'image/jpeg'],
  ]);
}

seedScentique();
seedLunawear();
