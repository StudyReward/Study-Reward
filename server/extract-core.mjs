// Textutdrag ur elevens material: PDF, DOCX, PPTX, TXT/MD.
//
// All tolkning sker i en separat worker (se extract.mjs) med tidsgräns och
// minnesgräns, så att en skadad eller illvillig fil inte kan stoppa servern.
// Här finns också hårda gränser för hur mycket ett arkiv får expandera till.
import zlib from 'node:zlib';
import { extractText, getDocumentProxy } from 'unpdf';

const MAX_TEXT = 200_000;
// Ett dokument får inte innehålla hur många poster som helst, och varje post
// får bara expandera till en begränsad mängd data (skydd mot zip-bomber).
const MAX_ENTRIES = 2000;
const MAX_ENTRY_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 32 * 1024 * 1024;
const MAX_PDF_PAGES = 400;

const decodeXml = (value) => value
  .replaceAll('&lt;', '<')
  .replaceAll('&gt;', '>')
  .replaceAll('&quot;', '"')
  .replaceAll('&apos;', "'")
  .replaceAll('&#39;', "'")
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
  .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
  .replaceAll('&amp;', '&');

export function cleanText(value) {
  return String(value ?? '')
    .replaceAll('\u0000', '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
    .slice(0, MAX_TEXT);
}

function decodePlainText(buffer) {
  let text = buffer.toString('utf8');
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  return cleanText(text);
}

function readZipEntries(buffer) {
  let eocd = -1;
  const start = Math.max(0, buffer.length - 66_000);
  for (let i = buffer.length - 22; i >= start; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd === -1) throw new Error('ZIP_EOCD');
  const count = buffer.readUInt16LE(eocd + 10);
  if (count > MAX_ENTRIES) throw new Error('ZIP_TOO_MANY_ENTRIES');
  let offset = buffer.readUInt32LE(eocd + 16);
  const entries = new Map();
  for (let i = 0; i < count; i++) {
    if (offset + 46 > buffer.length || buffer.readUInt32LE(offset) !== 0x02014b50) break;
    const method = buffer.readUInt16LE(offset + 10);
    const compressedSize = buffer.readUInt32LE(offset + 20);
    const nameLen = buffer.readUInt16LE(offset + 28);
    const extraLen = buffer.readUInt16LE(offset + 30);
    const commentLen = buffer.readUInt16LE(offset + 32);
    const localOffset = buffer.readUInt32LE(offset + 42);
    if (offset + 46 + nameLen > buffer.length) break;
    const name = buffer.toString('utf8', offset + 46, offset + 46 + nameLen);
    entries.set(name, { method, compressedSize, localOffset });
    offset += 46 + nameLen + extraLen + commentLen;
  }
  let expanded = 0;
  return {
    names: [...entries.keys()],
    read(name) {
      const entry = entries.get(name);
      if (!entry) return null;
      if (entry.localOffset + 30 > buffer.length || buffer.readUInt32LE(entry.localOffset) !== 0x04034b50) {
        throw new Error('ZIP_LOCAL');
      }
      const nameLen = buffer.readUInt16LE(entry.localOffset + 26);
      const extraLen = buffer.readUInt16LE(entry.localOffset + 28);
      const dataStart = entry.localOffset + 30 + nameLen + extraLen;
      if (dataStart + entry.compressedSize > buffer.length) throw new Error('ZIP_BAD_ENTRY');
      const data = buffer.subarray(dataStart, dataStart + entry.compressedSize);
      const remaining = MAX_TOTAL_BYTES - expanded;
      if (remaining <= 0) throw new Error('ZIP_TOO_LARGE');
      let output;
      if (entry.method === 0) {
        if (data.length > MAX_ENTRY_BYTES) throw new Error('ZIP_TOO_LARGE');
        output = data;
      } else if (entry.method === 8) {
        try {
          output = zlib.inflateRawSync(data, { maxOutputLength: Math.min(MAX_ENTRY_BYTES, remaining) });
        } catch {
          // Både korrupt data och överskriden utdatagräns hamnar här.
          throw new Error('ZIP_TOO_LARGE');
        }
      } else {
        throw new Error('ZIP_METHOD');
      }
      expanded += output.length;
      if (expanded > MAX_TOTAL_BYTES) throw new Error('ZIP_TOO_LARGE');
      return output;
    },
  };
}

function docxText(buffer) {
  const zip = readZipEntries(buffer);
  const xml = zip.read('word/document.xml')?.toString('utf8');
  if (!xml) throw new Error('DOCX_NO_TEXT');
  const withBreaks = xml
    .replace(/<w:tab[^>]*\/>/g, '\t')
    .replace(/<w:br[^>]*\/>/g, '\n')
    .replace(/<\/w:p>/g, '\n');
  return cleanText(decodeXml(withBreaks.replace(/<[^>]+>/g, '')));
}

function pptxText(buffer) {
  const zip = readZipEntries(buffer);
  const slides = zip.names
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name))
    .sort((a, b) => Number(a.match(/(\d+)\.xml$/)[1]) - Number(b.match(/(\d+)\.xml$/)[1]));
  const parts = slides.map((name, index) => {
    const xml = zip.read(name)?.toString('utf8') ?? '';
    const text = [...xml.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((match) => decodeXml(match[1])).join(' ');
    return text.trim() ? `Bild ${index + 1}: ${text.trim()}` : '';
  }).filter(Boolean);
  return cleanText(parts.join('\n\n'));
}

async function pdfText(buffer) {
  // isEvalSupported/disableFontFace minskar attackytan i PDF.js. De skickas som
  // en variabel: unpdf:s typlista saknar dem, men PDF.js läser dem och den
  // strukturella typen tillåter extra egenskaper.
  const pdfOptions = { isEvalSupported: false, disableFontFace: true };
  const pdf = await getDocumentProxy(new Uint8Array(buffer), pdfOptions);
  if (pdf.numPages > MAX_PDF_PAGES) throw new Error('PDF_TOO_MANY_PAGES');
  const { totalPages, text } = await extractText(pdf, { mergePages: true });
  return { text: cleanText(text), pages: totalPages };
}

/** Extract text from an uploaded document. Images return null text by design. */
export async function extractDocument(buffer, kind) {
  if (kind === 'txt' || kind === 'md') return { text: decodePlainText(buffer), pages: null };
  if (kind === 'pdf') return pdfText(buffer);
  if (kind === 'docx') return { text: docxText(buffer), pages: null };
  if (kind === 'pptx') return { text: pptxText(buffer), pages: null };
  return { text: null, pages: null };
}
