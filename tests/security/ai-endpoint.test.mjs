#!/usr/bin/env node
// H3.6.92 – AI-anropets mål och felloggning.
//
// Fynd från den oberoende granskningen:
//   * standardvärdet för OpenAI var en extern adress (freebuff.com), inte
//     api.openai.com – en riktig OPENAI_API_KEY skulle skickas dit;
//   * AI_BASE_URL accepterade vilken värd som helst, även http;
//   * två felvägar loggade hela felobjektet i stället för meddelandet.
//
// Testet importerar server/ai.mjs direkt, byter ut global fetch och räknar
// anropen. Inga riktiga AI-anrop, nycklar eller nätverkstjänster används.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
let pass = 0;
let fail = 0;
const check = (name, ok, detail = '') => {
  if (ok) { pass += 1; console.log(`PASS ${name}`); return; }
  fail += 1;
  console.log(`FAIL ${name}`);
  if (detail) console.log(String(detail).split('\n').map((line) => `     ${line}`).join('\n'));
};

const source = fs.readFileSync(path.join(ROOT, 'server', 'ai.mjs'), 'utf8');
check('AI: standardadressen för OpenAI är api.openai.com',
  /const OPENAI_BASE = 'https:\/\/api\.openai\.com\/v1';/.test(source));
check('AI: ingen extern freebuff-adress finns kvar i server/', (() => {
  const dir = path.join(ROOT, 'server');
  return fs.readdirSync(dir).every((name) => !/freebuff\.com/.test(fs.readFileSync(path.join(dir, name), 'utf8')));
})());

const indexSource = fs.readFileSync(path.join(ROOT, 'server', 'index.mjs'), 'utf8');
check('logg: hela felobjektet loggas inte längre',
  !/console\.error\('Unhandled (request )?error:', error\)/.test(indexSource)
    && /console\.error\('Unhandled error:', error\.message \|\| String\(caught\)\)/.test(indexSource)
    && /console\.error\('Unhandled request error:', error\.message \|\| String\(caught\)\)/.test(indexSource));

process.env.NODE_ENV = 'test';
process.env.AI_PROVIDER = 'openai';
process.env.OPENAI_API_KEY = 'test-nyckel-endast-for-test';
delete process.env.AI_BASE_URL;

const { chat, AiError } = await import('../../server/ai.mjs');

const calls = [];
globalThis.fetch = async (url) => {
  calls.push(String(url));
  throw new Error('nätet är avstängt i testet');
};

const callChat = async () => {
  calls.length = 0;
  try {
    await chat([{ role: 'user', content: 'hej' }]);
    return { code: null, calls: [...calls] };
  } catch (error) {
    return { code: error instanceof AiError ? error.code : error.message, calls: [...calls] };
  }
};

{
  delete process.env.AI_BASE_URL;
  const result = await callChat();
  check('AI: standardanropet går till api.openai.com',
    result.code === 'AI_UNREACHABLE' && result.calls.length === 1
      && result.calls[0].startsWith('https://api.openai.com/v1/chat/completions'), result.calls.join(','));
  check('AI: standardanropet skickar inget till freebuff.com',
    !result.calls.some((url) => url.includes('freebuff')), result.calls.join(','));
}

const rejected = [
  ['http mot en extern värd', 'http://example.com/v1'],
  ['användare i URL:en', 'https://user:pass@example.com/v1'],
  ['ingen giltig URL', 'inte en url'],
  ['annat protokoll', 'file:///tmp/ai'],
  ['ingen värd', 'https://'],
];
for (const [label, url] of rejected) {
  process.env.AI_BASE_URL = url;
  const result = await callChat();
  check(`AI: AI_BASE_URL med ${label} avvisas före anropet`,
    result.code === 'AI_BAD_CONFIG' && result.calls.length === 0, `${result.code} ${result.calls.join(',')}`);
}

{
  process.env.AI_BASE_URL = 'http://127.0.0.1:9/v1';
  const result = await callChat();
  check('AI: http mot 127.0.0.1 tillåts (lokal attrapp i test)',
    result.code === 'AI_UNREACHABLE' && result.calls[0]?.startsWith('http://127.0.0.1:9/v1/chat/completions'),
    `${result.code} ${result.calls.join(',')}`);
}

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
