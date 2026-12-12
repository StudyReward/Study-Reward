#!/usr/bin/env node
// H3.7.16: JSON-läsaren bygger nu på samma rå-läsare som webhooken.
//
// Testet prövar det som får ändras utan att API-svaren ändras: giltig JSON,
// tom kropp, ogiltig JSON, null, skräp efter JSON, för stor kropp, chunked
// transfer och en deklarerad längd som aldrig levereras. Servern körs med
// isolerad DATA_DIR; inga riktiga konton eller mejl används.
import http from 'node:http';
import net from 'node:net';

import { check, summary, startServer } from '../support/server-harness.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const statusOf = (raw) => Number((/^HTTP\/1\.[01] (\d{3})/.exec(raw) || [])[1] || 0);
const app = await startServer({ label: 'json-body' });

const send = (body) => fetch(`${app.base}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'studyreward' },
  body,
});

/** Rå HTTP med valfri extra header, så chunked och avbrott kan prövas. */
function raw(payload, { closeAfterMs = null } = {}) {
  return new Promise((resolve) => {
    const socket = net.connect(app.port, '127.0.0.1');
    let text = '';
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ status: statusOf(text), text });
    };
    const timer = setTimeout(() => { socket.destroy(); finish(); }, 3000);
    // Svaret är klart när rubrikerna och hela Content-Length-kroppen har kommit.
    // Utan den kontrollen väntade testet på att servern skulle stänga en
    // keep-alive-anslutning, vilket kostade cirka 3 s per sådant fall.
    const responseComplete = () => {
      const split = text.indexOf('\r\n\r\n');
      if (split < 0) return false;
      const head = text.slice(0, split);
      const length = /content-length:\s*(\d+)/i.exec(head);
      return length ? Buffer.byteLength(text.slice(split + 4)) >= Number(length[1]) : false;
    };
    socket.on('connect', () => {
      socket.write(payload);
      if (closeAfterMs !== null) setTimeout(() => { socket.destroy(); finish(); }, closeAfterMs);
    });
    socket.on('data', (chunk) => { text += chunk; if (responseComplete()) finish(); });
    socket.on('end', finish);
    socket.on('close', finish);
    socket.on('error', finish);
  });
}

try {
  const valid = await send(JSON.stringify({ email: 'finns-inte@example.test', password: 'Password12345' }));
  check('giltig JSON når handlern (401, inte 400)', valid.status === 401, String(valid.status));

  const broken = await send('{"email":');
  check('ogiltig JSON ger 400 BAD_JSON',
    broken.status === 400 && (await broken.json()).error.code === 'BAD_JSON', String(broken.status));

  // Tom body och null blir {} i handlern, precis som före H3.7.16. Svaret är
  // 401 från inloggningen – aldrig 500.
  const empty = await send('');
  check('tom kropp ger ett kontrollerat 401-svar, inte 500', empty.status === 401, String(empty.status));

  const nullBody = await send('null');
  check('JSON null behandlas som tom body (401, inte 500)', nullBody.status === 401, String(nullBody.status));

  const trailing = await send('{"email":"a@b.se","password":"x"}efter');
  check('skräp efter JSON ger 400 BAD_JSON', trailing.status === 400, String(trailing.status));

  const tooLarge = await send(JSON.stringify({ email: 'a@b.se', password: 'x'.repeat(17 * 1024) }));
  const tooLargeBody = await tooLarge.json().catch(() => null);
  check('för stor auth-kropp ger 413 TOO_LARGE',
    tooLarge.status === 413 && tooLargeBody?.error?.code === 'TOO_LARGE',
    `${tooLarge.status} ${JSON.stringify(tooLargeBody)}`);

  // Upload-vägen har ett eget tak (25 MiB) och ett eget 413-meddelande. Det är
  // den enda avsiktliga skillnaden mot auth-kroppens svar och får inte glida.
  const account = await app.register({ name: 'Stor kropp', password: 'Password12345' });
  const bigBody = Buffer.alloc(26 * 1024 * 1024, 0x61);
  const bigResult = await new Promise((resolve) => {
    const request = http.request({
      host: '127.0.0.1', port: app.port, path: '/api/uploads', method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'studyreward',
        Cookie: account.api.cookie,
        'Content-Length': bigBody.length,
      },
    }, (response) => {
      let text = '';
      response.on('data', (chunk) => { text += chunk; });
      response.on('end', () => resolve({ status: response.statusCode, text }));
    });
    request.on('error', () => resolve({ status: 0, text: '' }));
    request.end(bigBody);
  });
  check('26 MiB-upload ger 413 med filstorleksmeddelandet',
    bigResult.status === 413 && /Maximal filstorlek är 15 MB/.test(bigResult.text),
    `${bigResult.status} ${String(bigResult.text).slice(0, 160)}`);

  const chunkBody = JSON.stringify({ email: 'finns-inte@example.test', password: 'Password12345' });
  const chunked = await raw([
    'POST /api/auth/login HTTP/1.1',
    `Host: 127.0.0.1:${app.port}`,
    'X-Requested-With: studyreward',
    'Content-Type: application/json',
    'Connection: close',
    'Transfer-Encoding: chunked',
    '',
    `${Buffer.byteLength(chunkBody).toString(16)}\r\n${chunkBody}\r\n0\r\n\r\n`,
  ].join('\r\n'));
  check('chunked JSON utan Content-Length parsas', chunked.status === 401, String(chunked.status));

  const halfBody = JSON.stringify({ email: 'a@b.se', password: 'Password12345' });
  await raw([
    'POST /api/auth/login HTTP/1.1',
    `Host: 127.0.0.1:${app.port}`,
    'X-Requested-With: studyreward',
    'Content-Type: application/json',
    'Connection: close',
    `Content-Length: ${Buffer.byteLength(halfBody)}`,
    '',
    halfBody.slice(0, 8),
  ].join('\r\n'), { closeAfterMs: 80 });

  await sleep(300);
  const health = await fetch(`${app.base}/api/health`);
  check('servern lever efter en halv JSON-kropp', health.status === 200, String(health.status));
  const log = app.log();
  check('klientavbrott loggas inte som serverfel',
    !/Unhandled (request )?error/.test(log), log.split('\n').filter((line) => /error/i.test(line)).slice(0, 4).join('\n'));
} finally {
  await app.stop();
}

process.exit(summary());
