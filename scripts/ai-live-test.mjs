#!/usr/bin/env node
// Skarpt AI-flöde med dokument: ladda upp en PDF, ställ en fråga om innehållet
// och verifiera att svaret bygger på dokumentet. Testet startar en egen
// appinstans med en lokal OpenAI-kompatibel attrapp, precis som ai-e2e.mjs.
//
//   node scripts/ai-live-test.mjs
//
// Skyddsräcken:
//   • Appen och AI-attrappen lyssnar bara på 127.0.0.1. Inget anrop går till
//     Pollinations, Groq, OpenAI eller någon annan extern tjänst – även om
//     GROQ_API_KEY eller OPENAI_API_KEY finns i skalet skrivs de över.
//   • Datakatalogen skapas under TMPDIR och tas bort efteråt.
//   • Autentisering sker med serverns HttpOnly-sessioncookie och CSRF-headern.
//     Inga token skickas i Authorization-huvudet, ingen token eller lösenord
//     loggas och inga cookies skrivs till disk.
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = '127.0.0.1';
const PASSWORD = `test-${randomUUID()}`;

if (process.env.NODE_ENV === 'production') {
  console.error('FEL: ai-live-test.mjs får inte köras med NODE_ENV=production.');
  process.exit(2);
}

const freePort = () => new Promise((resolve, reject) => {
  const server = net.createServer();
  server.once('error', reject);
  server.listen(0, HOST, () => {
    const { port } = server.address();
    server.close(() => resolve(port));
  });
});
const APP_PORT = Number(process.env.APP_PORT) || await freePort();
const AI_PORT = Number(process.env.AI_PORT) || await freePort();
const BASE = `http://${HOST}:${APP_PORT}`;
const AI_BASE = `http://${HOST}:${AI_PORT}`;

const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-ai-live-'));
if (!fs.realpathSync(DATA_DIR).startsWith(fs.realpathSync(os.tmpdir()))) {
  console.error(`FEL: DATA_DIR (${DATA_DIR}) ligger utanför TMPDIR.`);
  process.exit(2);
}

let passed = 0;
const check = (name, condition, detail = '') => {
  if (condition) {
    passed++;
    console.log(`PASS  ${name}`);
  } else {
    console.log(`FAIL  ${name}${detail ? ` – ${detail}` : ''}`);
    throw new Error(`Kontroll misslyckades: ${name}`);
  }
};

function buildPdf(lines) {
  const escape = (value) => value.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)');
  const stream = `BT /F1 14 Tf 72 720 Td ${lines.map((line, index) => `${index ? '0 -22 Td ' : ''}(${escape(line)}) Tj`).join(' ')} ET`;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('');
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, 'latin1');
}

// AI-attrappen svarar bara med dokumentets fakta när de faktiskt finns i
// prompten. Därmed bevisar testet att dokumenttexten når modellanropet.
const stub = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    let prompt = '';
    try { prompt = JSON.stringify(JSON.parse(body).messages ?? []); } catch { prompt = ''; }
    const grounded = prompt.includes('430') && prompt.includes('662') && prompt.includes('Uppsala');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      choices: [{
        message: {
          content: grounded
            ? 'Enligt dokumentet absorberar klorofyll mest ljus vid 430 och 662 nanometer. Mätningarna gjordes i växthus 3 i Uppsala.'
            : 'Jag kunde inte läsa något dokument i frågan.',
        },
      }],
    }));
  });
});
stub.listen(AI_PORT, HOST);
await once(stub, 'listening');

const server = spawn(process.execPath, ['server/index.mjs'], {
  cwd: ROOT,
  env: {
    ...process.env,
    NODE_ENV: 'test',
    HOST,
    PORT: String(APP_PORT),
    DATA_DIR,
    COOKIE_SECURE: '0',
    // Attrappnyckel mot attrappen på loopback. Riktiga nycklar skrivs över.
    AI_PROVIDER: 'groq',
    GROQ_API_KEY: 'test-key',
    AI_BASE_URL: AI_BASE,
    OPENAI_API_KEY: '',
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let serverLog = '';
server.stdout.on('data', (chunk) => { serverLog += chunk; });
server.stderr.on('data', (chunk) => { serverLog += chunk; });

async function waitForHealth() {
  for (let i = 0; i < 80; i++) {
    try {
      const response = await fetch(`${BASE}/api/health`);
      if (response.ok) return;
    } catch { /* servern startar */ }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error(`Servern startade inte:\n${serverLog}`);
}

/** Webbläsarlik klient: HttpOnly-cookien hålls bara i minnet. */
function makeClient() {
  let jar = '';
  const remember = (response) => {
    for (const line of response.headers.getSetCookie?.() ?? []) {
      const pair = line.split(';')[0];
      const [name, value] = pair.split('=');
      if (name !== 'sr_session') continue;
      jar = value ? pair : '';
    }
  };
  return {
    cookie: () => jar,
    async req(route, { method = 'GET', body } = {}) {
      const headers = { 'X-Requested-With': 'studyreward' };
      if (body !== undefined) headers['Content-Type'] = 'application/json';
      if (jar) headers.Cookie = jar;
      const response = await fetch(`${BASE}${route}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        redirect: 'manual',
      });
      remember(response);
      const text = await response.text();
      let data = null;
      try { data = text ? JSON.parse(text) : null; } catch { data = text; }
      return { status: response.status, data, text, headers: response.headers };
    },
  };
}

const cleanup = async () => {
  if (server.exitCode === null) {
    server.kill('SIGTERM');
    await Promise.race([once(server, 'exit'), new Promise((resolve) => setTimeout(resolve, 2000))]);
  }
  stub.close();
  fs.rmSync(DATA_DIR, { recursive: true, force: true });
};
process.on('SIGINT', async () => { await cleanup(); process.exit(130); });

try {
  await waitForHealth();
  const client = makeClient();

  const register = await client.req('/api/auth/register', {
    method: 'POST',
    body: { email: `live-${Date.now()}@example.com`, password: PASSWORD, name: 'Live Test', track: 'grund', scope: '8' },
  });
  check('registrering', register.status === 201, JSON.stringify(register.data));
  check('registreringen returnerar ingen sessionstoken',
    register.data && !('token' in register.data) && !('sessionToken' in register.data),
    Object.keys(register.data ?? {}).join(','));
  const userId = register.data.user?.id;
  check('registreringen sätter en HttpOnly-sessionscookie',
    Boolean(client.cookie()) && (register.headers.getSetCookie?.() ?? []).some((line) => /^sr_session=/.test(line) && /HttpOnly/i.test(line)));

  const pdf = buildPdf([
    'Klorofyllets absorption',
    'Klorofyll absorberar mest ljus vid 430 och 662 nanometer.',
    'Mätningarna genomfördes i växthus 3 i Uppsala.',
  ]);
  const upload = await client.req('/api/uploads', {
    method: 'POST',
    body: { name: 'klorofyll.pdf', mime: 'application/pdf', data: pdf.toString('base64') },
  });
  check('PDF laddas upp', upload.status === 201, JSON.stringify(upload.data));
  const uploadId = upload.data.upload?.id;
  check('dokumenttext och sidor läses', upload.data.upload?.hasText === true && upload.data.upload?.pages === 1, JSON.stringify(upload.data.upload));
  const stored = await client.req(`/api/uploads/${uploadId}`);
  check('dokumenttexten innehåller fakta', stored.status === 200 && String(stored.data.upload?.preview).includes('662') && String(stored.data.upload?.preview).includes('Uppsala'), JSON.stringify(stored.data.upload));

  const chat = await client.req('/api/chat', {
    method: 'POST',
    body: { message: 'Vid vilka våglängder absorberar klorofyll mest, och var gjordes mätningarna?', uploadIds: [uploadId] },
  });
  check('AI-svar returneras', chat.status === 200 && typeof chat.data.reply === 'string', JSON.stringify(chat.data));
  check('svaret använder dokumentets fakta',
    chat.data.reply.includes('430') && chat.data.reply.includes('662') && chat.data.reply.includes('Uppsala'),
    chat.data.reply);
  check('meddelandet sparar bifogad fil', chat.data.attachments?.some((attachment) => attachment.id === uploadId));

  const history = await client.req('/api/chat/history');
  const lastUser = [...history.data.messages].reverse().find((message) => message.role === 'user');
  check('historiken visar frågan med bilagan', lastUser?.attachments?.some((attachment) => attachment.id === uploadId));

  const file = await fetch(`${BASE}/api/uploads/${uploadId}/file`, { headers: { Cookie: client.cookie() } });
  check('originalfilen kan hämtas med cookien', file.status === 200 && file.headers.get('content-type') === 'application/pdf');

  const removed = await client.req('/api/auth/account', { method: 'DELETE', body: { password: PASSWORD } });
  check('kontot kan raderas med lösenordsbekräftelse', removed.status === 200 && removed.data.ok === true, JSON.stringify(removed.data));
  const userDir = path.join(DATA_DIR, 'uploads', String(userId));
  check('kontoraderingen tar bort elevens uppladdade filer', !fs.existsSync(userDir));
  check('sessionen avslutas när kontot raderas', !client.cookie());
  const after = await client.req('/api/chat/history');
  check('den raderade sessionen nekas', after.status === 401, JSON.stringify(after.data));

  console.log(`\nLIVE_AI_OK – ${passed} kontroller passerade mot den lokala AI-attrappen.`);
} catch (error) {
  console.error(`\n${passed} kontroller passerade innan felet.`);
  console.error(error);
  console.error('\nServerlogg:\n' + serverLog.slice(-4000));
  process.exitCode = 1;
} finally {
  await cleanup();
}
