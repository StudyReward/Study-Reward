// Textutdrag ur elevens material: PDF, DOCX, PPTX, TXT/MD.
// PDF läses med unpdf (PDF.js). DOCX/PPTX är zip-arkiv och läses med node:zlib,
// så inga externa binärer eller native-moduler behövs. Bilder skickas i stället
// direkt till AI:ns bildtolkning när de bifogas ett chattmeddelande.
import zlib from 'node:zlib';
import { extractText, getDocumentProxy } from 'unpdf';

const MAX_TEXT = 200_000;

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
    const name = buffer.toString('utf8', offset + 46, offset + 46 + nameLen);
    entries.set(name, { method, compressedSize, localOffset });
    offset += 46 + nameLen + extraLen + commentLen;
  }
  return {
    names: [...entries.keys()],
    read(name) {
      const entry = entries.get(name);
      if (!entry) return null;
      if (buffer.readUInt32LE(entry.localOffset) !== 0x04034b50) throw new Error('ZIP_LOCAL');
      const nameLen = buffer.readUInt16LE(entry.localOffset + 26);
      const extraLen = buffer.readUInt16LE(entry.localOffset + 28);
      const dataStart = entry.localOffset + 30 + nameLen + extraLen;
      const data = buffer.subarray(dataStart, dataStart + entry.compressedSize);
      if (entry.method === 0) return data;
      if (entry.method === 8) return zlib.inflateRawSync(data);
      throw new Error('ZIP_METHOD');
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
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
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
