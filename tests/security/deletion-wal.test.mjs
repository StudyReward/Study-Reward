#!/usr/bin/env node
// Regressionstest för L6: WAL-hanteringen vid radering av en barnprofil.
//   * en unik markör skrivs, raderas och kontrolleras före och efter checkpoint,
//   * raderingen checkpointar först efter att transaktionen committats,
//   * en aktiv läsare gör checkpointen busy – raderingen fungerar ändå och
//     städningen sker vid nästa checkpoint,
//   * en misslyckad radering lämnar WAL orörd,
//   * markören finns inte kvar i WAL eller huvudfilen efter lyckad städning.
// Allt körs mot en tillfällig databas i TMPDIR; live-databasen rörs aldrig.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { startServer, check, summary } from '../support/server-harness.mjs';

const PASSWORD = 'Lösenord12345';
const app = await startServer({ label: 'wal-radering' });

const db = () => app.openDb();
const row = (sql, ...params) => {
  const handle = db();
  try { return handle.prepare(sql).get(...params); } finally { handle.close(); }
};
const exec = (sql, ...params) => {
  const handle = db();
  try { return handle.prepare(sql).run(...params); } finally { handle.close(); }
};
const iso = (offsetMs = 0) => new Date(Date.now() + offsetMs).toISOString();

const dbPath = path.join(app.dataDir, 'studyreward.db');
const walPath = `${dbPath}-wal`;
const marker = `MARKOR-${createHash('sha256').update(String(Date.now())).digest('hex').slice(0, 24)}`;

/** Finns texten som råa byte i filen? En saknad fil räknas som tom. */
const contains = (file, text) => {
  try { return fs.readFileSync(file).includes(Buffer.from(text)); } catch { return false; }
};
const walHasMarker = () => contains(walPath, marker);
const mainHasMarker = () => contains(dbPath, marker);
const walSize = () => {
  try { return fs.statSync(walPath).size; } catch { return 0; }
};

/** Skriver markören som en chattrad för barnet, via en egen anslutning. */
const writeMarker = (parentId, childId, id) => exec(
  `INSERT INTO chat_messages (id, user_id, learner_kind, learner_id, role, content, area_key, created_at)
   VALUES (?, ?, 'child', ?, 'user', ?, NULL, ?)`,
  id, parentId, childId, marker, iso(),
);

/** Kör en checkpoint från en egen anslutning (som städat efter en läsare). */
const checkpoint = () => {
  const handle = db();
  try { return handle.prepare('PRAGMA wal_checkpoint(TRUNCATE)').get(); } finally { handle.close(); }
};

try {
  const parentSession = app.client();
  const registered = await app.register({ client: parentSession, name: 'WAL Förälder', password: PASSWORD });
  check('föräldern kan registreras', registered.result.status === 201, registered.result.text);
  const parentId = registered.result.body?.user?.id;

  await parentSession.put('/api/profile', { track: 'grund', scope: '5' });

  const makeChildSession = async (name) => {
    const child = (await parentSession.post('/api/parent/children', { name, grade: 5 })).body?.child;
    const client = app.client();
    await client.post('/api/auth/login', { email: registered.payload.email, password: PASSWORD });
    await client.post('/api/parent/active-child', { childId: child.id });
    return { child, client };
  };

  // --------------------------------------------------- markör före/efter städning
  const first = await makeChildSession('Alva');
  writeMarker(parentId, first.child.id, 'wal-chat-1');
  check('markören ligger i WAL före raderingen', walHasMarker(), `wal ${walSize()} byte`);

  const firstDelete = await parentSession.del(`/api/parent/children/${first.child.id}`);
  check('barnprofilen kan raderas', firstDelete.status === 200, firstDelete.text);
  check('barnets chattrad är borta logiskt',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE id = 'wal-chat-1'").n === 0);
  check('markören finns inte kvar i WAL efter den lyckade checkpointen', !walHasMarker(), `wal ${walSize()} byte`);
  check('markören finns inte kvar i huvuddatabasen', !mainHasMarker());
  check('WAL-filen är trunkerad', walSize() === 0, String(walSize()));

  // -------------------------------------------------- aktiv läsare: busy-checkpoint
  const second = await makeChildSession('Bo');
  writeMarker(parentId, second.child.id, 'wal-chat-2');
  check('markören ligger i WAL före den upptagna raderingen', walHasMarker(), `wal ${walSize()} byte`);

  // En läsare med öppen transaktion håller kvar en äldre ögonblicksbild. Då kan
  // WAL inte trunkeras, och servern måste ändå slutföra raderingen.
  const reader = app.openDb();
  reader.exec('PRAGMA busy_timeout = 1000');
  reader.exec('BEGIN');
  reader.prepare('SELECT COUNT(*) AS n FROM chat_messages').get();

  const busyDelete = await parentSession.del(`/api/parent/children/${second.child.id}`);
  check('raderingen lyckas trots en aktiv läsare', busyDelete.status === 200, busyDelete.text);
  check('barnets chattrad är borta logiskt även när checkpointen var upptagen',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE id = 'wal-chat-2'").n === 0);
  check('loggen förklarar att checkpointen hoppades över',
    /hoppades över/.test(app.log()), app.log().slice(-600));
  check('markören kan ligga kvar i WAL när checkpointen var upptagen',
    walHasMarker(), `wal ${walSize()} byte`);

  reader.exec('COMMIT');
  reader.close();
  const afterReader = checkpoint();
  check('den uppskjutna checkpointen kan köras efter läsaren', !afterReader?.busy, JSON.stringify(afterReader));
  check('markören är borta ur WAL efter den uppskjutna checkpointen', !walHasMarker(), `wal ${walSize()} byte`);
  check('föräldern fungerar normalt efter den upptagna raderingen',
    (await parentSession.get('/api/home')).status === 200);

  // ------------------------------------- misslyckad radering lämnar WAL orörd
  const third = await makeChildSession('Cissi');
  writeMarker(parentId, third.child.id, 'wal-chat-3');
  const markerBefore = walHasMarker();
  exec(`CREATE TRIGGER avbryt_wal BEFORE DELETE ON children
    WHEN OLD.id = '${third.child.id}'
    BEGIN SELECT RAISE(ABORT, 'test: avbryt raderingen'); END`);
  const failed = await parentSession.del(`/api/parent/children/${third.child.id}`);
  check('den misslyckade raderingen ger ett fel', failed.status === 500, failed.text);
  check('ingen checkpoint körs före en lyckad raderingstransaktion',
    walHasMarker() === markerBefore && markerBefore, `wal ${walSize()} byte`);
  check('barnets rad finns kvar efter den misslyckade raderingen',
    row("SELECT COUNT(*) AS n FROM chat_messages WHERE id = 'wal-chat-3'").n === 1,
    JSON.stringify(row("SELECT content FROM chat_messages WHERE id = 'wal-chat-3'")));
  exec('DROP TRIGGER avbryt_wal');
  const thirdDelete = await parentSession.del(`/api/parent/children/${third.child.id}`);
  check('raderingen lyckas när hindret är borta', thirdDelete.status === 200, thirdDelete.text);
  check('markören är borta efter den genomförda raderingen', !walHasMarker(), `wal ${walSize()} byte`);
} finally {
  await app.stop();
}

process.exit(summary() ? 1 : 0);
