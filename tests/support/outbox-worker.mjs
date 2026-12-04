#!/usr/bin/env node
// Arbetsprocess för multi-process-testet. Två av dessa startas som helt
// separata Node-processer mot samma SQLite-databas och samma Svix-attrapp.
//
// Processen väntar till en gemensam starttid (så att båda tävlar om exakt samma
// rader), kör sedan flushOutbox upprepade gånger och skriver en JSON-rad med
// sitt pid och vad den lyckades göra. Ingen miljö städas här – testet äger
// katalogen.
const startAt = Number(process.argv[2] || 0);
const waitMs = Math.max(0, startAt - Date.now());
if (waitMs > 0) await new Promise((resolve) => setTimeout(resolve, waitMs));

const { flushOutbox, pendingOutboxRows, OUTBOX_PROCESS_ID } = await import('../../server/outbox.mjs');
const { db } = await import('../../server/db.mjs');

const runs = [];
try {
  for (let i = 0; i < 40; i++) {
    const result = await flushOutbox();
    runs.push({ sent: result.sent ?? 0, failed: result.failed ?? 0, skipped: result.skipped === true ? 0 : (result.skipped ?? 0) });
    // Inget kvar att göra: alla köbara rader är levererade eller blockerade.
    if (runs[i].sent === 0 && runs[i].failed === 0) break;
    await new Promise((resolve) => setTimeout(resolve, 15));
  }
} finally {
  console.log(JSON.stringify({
    pid: process.pid,
    processId: OUTBOX_PROCESS_ID,
    runs,
    pendingAfter: pendingOutboxRows(),
  }));
  db.close();
}
