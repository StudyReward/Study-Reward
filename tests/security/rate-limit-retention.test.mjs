#!/usr/bin/env node
// H3.7.00: regressionstest för hur länge en rå klientadress ligger kvar i
// räknartabellen.
//
// Adressen lagras bara som en del av `rate_limits.key` och bara så länge
// fönstret är aktivt. Testet bevisar att raden finns under fönstret, att
// `resetLimit` tar bort den och att en utgången rad städas vid nästa läsning.
// Ingen produktionsdatabas används: DATA_DIR pekar på en katalog under TMPDIR.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { check, summary } from '../support/server-harness.mjs';

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-ratelimit-retention-'));
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = dataDir;
process.env.RATE_LIMIT_STORE = 'sqlite';
delete process.env.RATE_LIMIT_DISABLED;

const KEY = 'login:ip:203.0.113.7';

try {
  const { attempt, checkLimit, resetLimit } = await import('../../server/rate-limit.mjs');
  const { db } = await import('../../server/db.mjs');

  attempt(KEY, { limit: 5, windowMs: 60_000 });
  const stored = db.prepare('SELECT key, reset_at FROM rate_limits WHERE key = ?').get(KEY);
  check('rå IP ligger i nyckeln medan fönstret är aktivt', stored?.key === KEY, JSON.stringify(stored));
  check('raden har ett utgångsdatum', Number(stored?.reset_at) > Date.now(), String(stored?.reset_at));

  resetLimit(KEY);
  check('resetLimit tar bort raden direkt',
    db.prepare('SELECT 1 AS n FROM rate_limits WHERE key = ?').get(KEY) === undefined);

  attempt(KEY, { limit: 5, windowMs: 40 });
  await new Promise((resolve) => setTimeout(resolve, 80));
  const expired = checkLimit(KEY);
  check('utgången rad blockerar inte', expired.blocked === false);
  check('utgången rad städas vid läsning',
    db.prepare('SELECT 1 AS n FROM rate_limits WHERE key = ?').get(KEY) === undefined);

  // Ingen annan tabell ska ha en IP-kolumn. Kontrollen är avsiktligt bred: en
  // framtida tabell som sparar adressen ska synas här.
  const ipColumns = db.prepare('SELECT name FROM sqlite_master WHERE type = ?')
    .all('table')
    .flatMap(({ name }) => db.prepare(`PRAGMA table_info("${name}")`).all()
      .filter((column) => /(^|_)ip($|_)/i.test(String(column.name)))
      .map((column) => `${name}.${column.name}`));
  check('ingen annan tabell har en IP-kolumn', ipColumns.length === 0, ipColumns.join(', '));
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary());
