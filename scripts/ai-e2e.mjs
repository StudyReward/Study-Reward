// Fullt AI-flöde mot en lokal OpenAI-kompatibel testserver:
// ladda upp en PDF med fakta, bifoga den i chatten och verifiera att
// dokumenttexten faktiskt når modellanropet och att svaret bygger på den.
// Kör: node scripts/ai-e2e.mjs
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { extractDocument } from '../server/extract.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP_PORT = 3210;
const AI_PORT = 3211;
const BASE = `http://127.0.0.1:${APP_PORT}`;
// Slumpat testlösenord per körning – inga lösenord i repot.
const PASSWORD = `test-${crypto.randomUUID()}`;
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-ai-e2e-'));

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

function makeZip(files) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const nameBuffer = Buffer.from(name, 'utf8');
    const data = Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8');
    const crc = zlib.crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt32LE(0, 10);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuffer.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, nameBuffer, data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt32LE(0, 12);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuffer.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, nameBuffer);
    offset += 30 + nameBuffer.length + data.length;
  }
  const centralBuffer = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(Object.keys(files).length, 8);
  eocd.writeUInt16LE(Object.keys(files).length, 10);
  eocd.writeUInt32LE(centralBuffer.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...locals, centralBuffer, eocd]);
}

let captured = null;
let capturedAuth = '';
const stub = http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    captured = JSON.parse(body);
    capturedAuth = req.headers.authorization || '';
    const serialized = JSON.stringify(captured.messages);
    const grounded = serialized.includes('Fotosyntes') && serialized.includes('koldioxid') && serialized.includes('ljus');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      choices: [{
        message: {
          content: grounded
            ? 'Enligt PDF:en handlar materialet om fotosyntes: växterna använder ljus, vatten och koldioxid för att bilda socker och syre.'
            : 'Jag kunde inte hitta någon dokumenttext i frågan.',
        },
      }],
    }));
  });
});
stub.listen(AI_PORT, '127.0.0.1');
await once(stub, 'listening');

const server = spawn(process.execPath, ['server/index.mjs'], {
  cwd: ROOT,
  env: {
    ...process.env,
    PORT: String(APP_PORT),
    DATA_DIR,
    AI_PROVIDER: 'groq',
    GROQ_API_KEY: 'test-key',
    AI_BASE_URL: `http://127.0.0.1:${AI_PORT}`,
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

let token = '';
async function req(route, { method = 'GET', body } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${BASE}${route}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  return { status: response.status, data, response };
}

const cleanup = async () => {
  if (!server.killed) {
    server.kill('SIGTERM');
    await Promise.race([once(server, 'exit'), new Promise((resolve) => setTimeout(resolve, 2000))]);
  }
  stub.close();
  fs.rmSync(DATA_DIR, { recursive: true, force: true });
};
process.on('SIGINT', async () => { await cleanup(); process.exit(130); });

try {
  await waitForHealth();

  // Textutdrag direkt: DOCX, PPTX och TXT.
  const docx = makeZip({
    'word/document.xml': '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Cellandning</w:t></w:r></w:p><w:p><w:r><w:t>Mitokondrien bildar ATP av glukos och syre.</w:t></w:r></w:p></w:body></w:document>',
  });
  const docxText = await extractDocument(docx, 'docx');
  check('DOCX-text extraheras', docxText.text.includes('Cellandning') && docxText.text.includes('Mitokondrien'), docxText.text);

  const pptx = makeZip({
    'ppt/slides/slide2.xml': '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:t>Andra bilden</a:t></p:sld>',
    'ppt/slides/slide1.xml': '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:t>Kemiska reaktioner</a:t><a:t>Energi och massa bevaras.</a:t></p:sld>',
  });
  const pptxText = await extractDocument(pptx, 'pptx');
  check('PPTX-text extraheras i bildordning', pptxText.text.includes('Bild 1: Kemiska reaktioner') && pptxText.text.indexOf('Bild 1') < pptxText.text.indexOf('Bild 2'), pptxText.text);

  const txtText = await extractDocument(Buffer.from('Rövarspråket och språkhistoria.'), 'txt');
  check('TXT-text extraheras', txtText.text.includes('Rövarspråket'));

  // Konto 1
  const register = await req('/api/auth/register', {
    method: 'POST',
    body: { email: `ai-${Date.now()}@example.com`, password: PASSWORD, name: 'AI Test', track: 'grund', scope: '7' },
  });
  check('registrering', register.status === 201, JSON.stringify(register.data));
  token = register.data.token;

  const pdf = buildPdf([
    'Fotosyntes',
    'Vaxterna anvander ljus, vatten och koldioxid for att bilda socker.',
    'Syre bildas som en biprodukt i klorofyllet.',
  ]);
  const upload = await req('/api/uploads', {
    method: 'POST',
    body: { name: 'biologi-fotosyntes.pdf', mime: 'application/pdf', data: pdf.toString('base64') },
  });
  check('PDF laddas upp', upload.status === 201, JSON.stringify(upload.data));
  check('PDF-text extraheras vid uppladdning', upload.data.upload?.hasText === true && upload.data.upload?.chars > 40, JSON.stringify(upload.data.upload));
  check('PDF-sidor räknas', upload.data.upload?.pages === 1, JSON.stringify(upload.data.upload));
  const uploadId = upload.data.upload.id;

  const preview = await req(`/api/uploads/${uploadId}`);
  check('sparat material kan visas', preview.status === 200 && preview.data.upload.preview.includes('Fotosyntes') && preview.data.upload.preview.includes('koldioxid'));

  const file = await fetch(`${BASE}/api/uploads/${uploadId}/file`, { headers: { Authorization: `Bearer ${token}` } });
  const fileBytes = Buffer.from(await file.arrayBuffer());
  check('originalfilen kan hämtas', file.status === 200 && file.headers.get('content-type') === 'application/pdf' && fileBytes.subarray(0, 4).toString() === '%PDF');

  const docxUpload = await req('/api/uploads', {
    method: 'POST',
    body: { name: 'cellandning.docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', data: docx.toString('base64') },
  });
  check('DOCX laddas upp och läses', docxUpload.status === 201 && docxUpload.data.upload.hasText === true && docxUpload.data.upload.chars > 20, JSON.stringify(docxUpload.data));

  const pptxUpload = await req('/api/uploads', {
    method: 'POST',
    body: { name: 'kemi.pptx', mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', data: pptx.toString('base64') },
  });
  check('PPTX laddas upp och läses', pptxUpload.status === 201 && pptxUpload.data.upload.hasText === true, JSON.stringify(pptxUpload.data));

  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl2nXQAAAAASUVORK5CYII=', 'base64');
  const imageUpload = await req('/api/uploads', {
    method: 'POST',
    body: { name: 'anteckning.png', mime: 'image/png', data: png.toString('base64') },
  });
  check('bild laddas upp', imageUpload.status === 201 && imageUpload.data.upload.kind === 'png' && imageUpload.data.upload.hasText === false, JSON.stringify(imageUpload.data));

  const list = await req('/api/uploads');
  check('materialbiblioteket listar filerna', list.data.uploads?.length === 4 && list.data.uploads.every((item) => item.kind && (item.hasText || item.kind === 'png')));

  // Konto 2 får inte komma åt konto 1:s material.
  const firstToken = token;
  const other = await req('/api/auth/register', {
    method: 'POST',
    body: { email: `ai-other-${Date.now()}@example.com`, password: PASSWORD, name: 'Annan Elev' },
  });
  token = other.data.token;
  const foreign = await req(`/api/uploads/${uploadId}`);
  check('annans material är otillgängligt', foreign.status === 404, JSON.stringify(foreign.data));
  const foreignFile = await req(`/api/uploads/${uploadId}/file`);
  check('annans originalfil är otillgänglig', foreignFile.status === 404);
  const foreignChat = await req('/api/chat', { method: 'POST', body: { message: 'Vad står det?', uploadIds: [uploadId] } });
  check('annans material kan inte bifogas', foreignChat.status === 200 && captured !== null && !JSON.stringify(captured.messages).includes('Fotosyntes'), JSON.stringify(foreignChat.data));

  // Konto 1: bilden skickas som bilddel till modellen.
  token = firstToken;
  captured = null;
  const imageChat = await req('/api/chat', {
    method: 'POST',
    body: { message: 'Vad visas på bilden?', uploadIds: [imageUpload.data.upload.id] },
  });
  const imageContent = captured?.messages?.at(-1)?.content;
  check('bilden skickas som bilddel till modellen', imageChat.status === 200 && Array.isArray(imageContent)
    && imageContent.some((part) => part.type === 'image_url' && String(part.image_url?.url).startsWith('data:image/png;base64,')), JSON.stringify(imageChat.data));
  check('bildfrågan använder Groqs gratismodell för bilder', captured?.model === 'qwen/qwen3.8-27b' && capturedAuth === 'Bearer test-key', JSON.stringify({ model: captured?.model, auth: Boolean(capturedAuth) }));

  // Konto 1: ställ frågan om PDF:en.
  token = firstToken;
  captured = null;
  const chat = await req('/api/chat', {
    method: 'POST',
    body: { message: 'Vad handlar PDF:en om och vilka ämnen används?', uploadIds: [uploadId] },
  });
  check('AI-svar returneras', chat.status === 200 && typeof chat.data.reply === 'string', JSON.stringify(chat.data));
  check('textfrågan använder Groqs gratismodell för text', captured?.model === 'openai/gpt-oss-120b' && capturedAuth === 'Bearer test-key', JSON.stringify({ model: captured?.model, auth: Boolean(capturedAuth) }));
  check('modellanropet innehåller dokumenttexten', JSON.stringify(captured?.messages).includes('Fotosyntes') && JSON.stringify(captured?.messages).includes('koldioxid'));
  check('modellanropet namnger filen', JSON.stringify(captured?.messages).includes('biologi-fotosyntes.pdf'));
  check('svaret bygger på dokumentets innehåll', chat.data.reply.includes('fotosyntes') && chat.data.reply.includes('koldioxid'), chat.data.reply);
  check('bifogade filer sparas på meddelandet', chat.data.attachments?.length === 1 && chat.data.attachments[0].name === 'biologi-fotosyntes.pdf');

  const history = await req('/api/chat/history');
  const lastUser = [...history.data.messages].reverse().find((message) => message.role === 'user');
  check('historiken visar bifogad fil', lastUser?.attachments?.some((attachment) => attachment.id === uploadId));

  // Radering
  const deleted = await req(`/api/uploads/${uploadId}`, { method: 'DELETE' });
  check('material kan raderas', deleted.status === 200 && deleted.data.ok === true);
  const afterDelete = await req('/api/uploads');
  check('raderat material försvinner från biblioteket', afterDelete.data.uploads?.length === 3 && !afterDelete.data.uploads.some((item) => item.id === uploadId));
  const gone = await req(`/api/uploads/${uploadId}`);
  check('raderat material är otillgängligt', gone.status === 404);

  // Felhantering
  const badDoc = await req('/api/uploads', { method: 'POST', body: { name: 'trasig.docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', data: Buffer.from('inte en zip').toString('base64') } });
  check('skadad DOCX ger tydligt fel', badDoc.status === 422 && /Kunde inte läsa/.test(badDoc.data.error?.message || ''), JSON.stringify(badDoc.data));

  console.log(`\n${passed} kontroller passerade. AI-flödet med PDF, DOCX och PPTX fungerar.`);
} catch (error) {
  console.error(`\n${passed} kontroller passerade innan felet.`);
  console.error(error);
  console.error('\nServerlogg:\n' + serverLog.slice(-4000));
  process.exitCode = 1;
} finally {
  await cleanup();
}
