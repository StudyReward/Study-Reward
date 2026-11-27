// Skarpt AI-test mot en körande Study Reward-server. Använder Groq om
// GROQ_API_KEY finns, annars Pollinations tillfälliga gratisnivå.
// Laddar upp en PDF, ställer en fråga om innehållet och verifierar att svaret
// bygger på dokumentet. Användarens konto och filer städas bort efteråt.
// Kör: node scripts/ai-live-test.mjs
import fs from 'node:fs';

const BASE = process.env.BASE || 'http://127.0.0.1:3000';
const email = `ai-live-${Date.now()}@example.com`;
// Slumpat testlösenord per körning – inga lösenord i repot.
const PASSWORD = `test-${crypto.randomUUID()}`;
let token = '';
let userId = null;

function buildPdf(lines) {
  const escape = (value) => value.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)');
  const stream = `BT /F1 14 Tf 72 720 Td ${lines.map((line, index) => `${index ? '0 -22 Td ' : ''}(${escape(line)}) Tj`).join(' ')} ET`;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('');
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, 'latin1');
}

async function req(path, { method = 'GET', body } = {}) {
  const response = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  return { status: response.status, data };
}

try {
  const status = await req('/api/content');
  if (!status.data.ai?.available) {
    throw new Error(`AI är inte aktiv: ${status.data.ai?.message || 'okänd anledning'}`);
  }
  console.log(`AI-provider: ${status.data.ai.providerLabel || status.data.ai.provider}`);

  const register = await req('/api/auth/register', {
    method: 'POST',
    body: { email, password: PASSWORD, name: 'Live AI Test', track: 'grund', scope: '7' },
  });
  if (register.status !== 201) throw new Error(`Registrering misslyckades: ${JSON.stringify(register.data)}`);
  token = register.data.token;
  userId = register.data.user.id;

  const pdf = buildPdf([
    'Fotosynteslaboration 7B',
    'Klorofyll absorberar mest ljus vid 430 och 662 nanometer.',
    'Studien genomfordes i vaxthus 3 i Uppsala under september.',
    'Resultatet visade att syre bildades snabbare i starkt ljus.',
  ]);
  const upload = await req('/api/uploads', {
    method: 'POST',
    body: { name: 'live-fotosyntes.pdf', mime: 'application/pdf', data: pdf.toString('base64') },
  });
  if (upload.status !== 201) throw new Error(`Uppladdning misslyckades: ${JSON.stringify(upload.data)}`);
  console.log(`Uppladdning: ${upload.data.upload.chars} tecken, ${upload.data.upload.pages} sida`);

  const started = Date.now();
  const chat = await req('/api/chat', {
    method: 'POST',
    body: {
      message: 'Förklara enklare vad PDF:en säger om klorofyll, ge ett extra vardagligt exempel och berätta var studien genomfördes.',
      uploadIds: [upload.data.upload.id],
    },
  });
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  if (chat.status !== 200) throw new Error(`AI-frågan misslyckades (${chat.status}): ${JSON.stringify(chat.data)}`);

  const reply = chat.data.reply || '';
  console.log(`\nModellsvar (${seconds}s):\n${reply}`);
  const checks = {
    '430 nm': reply.includes('430'),
    '662 nm': reply.includes('662'),
    Uppsala: /uppsala/i.test(reply),
    'bifogad fil': chat.data.attachments?.[0]?.name === 'live-fotosyntes.pdf',
  };
  console.log('\nKontroller:', checks);
  if (!checks['430 nm'] || !checks['662 nm'] || !checks.Uppsala) {
    throw new Error('Svaret använde inte dokumentets faktiska innehåll.');
  }

  const history = await req('/api/chat/history');
  const lastUser = [...history.data.messages].reverse().find((message) => message.role === 'user');
  console.log(`Historik med bilaga: ${Boolean(lastUser?.attachments?.some((attachment) => attachment.name === 'live-fotosyntes.pdf'))}`);
  console.log('\nLIVE_AI_OK');
} catch (error) {
  console.error(`\nLIVE_AI_FAILED: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (userId) {
    const deleted = await req('/api/auth/account', { method: 'DELETE' });
    console.log(`Städning: konto ${deleted.status}, filkatalog borta=${!fs.existsSync(`data/uploads/${userId}`)}`);
  }
}
