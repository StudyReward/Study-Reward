// Kontrollerar ljudsystemet: materialets omfattning, att knapparna finns i
// vyerna och att ljudmotorn är kopplad till appen.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ljudMaterial } from '../content/ljud.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const check = (condition, message) => { if (!condition) errors.push(message); };

// ---------------------------------------------------------------- materialet
const sections = ljudMaterial.sections ?? [];
const byId = new Map(sections.map((section) => [section.id, section]));
check(sections.length >= 8, `För få ljudavsnitt: ${sections.length}`);
check(byId.size === sections.length, 'Dubblerade avsnitts-id:n i ljudmaterialet.');

const letters = byId.get('alfabetet')?.items ?? [];
check(letters.length === 29, `Alfabetet ska ha 29 bokstäver, har ${letters.length}.`);

const numbers = byId.get('siffror')?.items ?? [];
check(numbers.length >= 21, `Siffrorna ska täcka minst 0–20, har ${numbers.length}.`);

const wordGroups = byId.get('ord')?.groups ?? [];
check(wordGroups.length >= 3, 'Ordavsnittet ska ha svenska ord, engelska ord och begrepp.');
for (const group of wordGroups) check((group.items ?? []).length >= 8, `Ordrgruppen "${group.title}" har för få ord.`);

const sentenceGroups = byId.get('meningar')?.groups ?? [];
check(sentenceGroups.length >= 2, 'Meningar ska finnas på både svenska och engelska.');
for (const group of sentenceGroups) check((group.items ?? []).length >= 6, `Meninggruppen "${group.title}" har för få meningar.`);

check((byId.get('instruktioner')?.items ?? []).length >= 6, 'För få instruktioner.');
check((byId.get('matte')?.items ?? []).length >= 6, 'För få matematikuppgifter att lyssna på.');
check((byId.get('berattelse')?.story?.paragraphs ?? []).length >= 4, 'Berättelsen behöver minst fyra stycken.');
check((byId.get('dialog')?.dialogue?.lines ?? []).length >= 4, 'Dialogen behöver minst fyra rader.');
check((byId.get('fragor')?.items ?? []).length >= 6, 'För få frågor och svar.');

let itemCount = 0;
const walk = (items) => {
  for (const item of items ?? []) {
    itemCount += 1;
    check(typeof item.label === 'string' && item.label.trim().length >= 1, `Ljudpost saknar etikett: ${JSON.stringify(item).slice(0, 60)}`);
    check(typeof item.say === 'string' && item.say.trim().length > 0, `Ljudpost saknar uppläsningstext: ${item.label}`);
    check(item.say.length <= 400, `Uppläsningstexten är för lång för en knapp: ${item.label}`);
  }
};
for (const section of sections) {
  walk(section.items);
  for (const group of section.groups ?? []) walk(group.items);
}
check(itemCount >= 90, `För få ljudposter totalt: ${itemCount}.`);

// ---------------------------------------------------------------- knapparna
const controls = (file) => read(file).includes('audioControl(');
check(controls('public/views/quiz.js'), 'Quizvyn saknar högtalarknappar (audioControl).');
check(controls('public/views/study.js'), 'Studievyn saknar högtalarknappar (audioControl).');
check(controls('public/views/theory.js'), 'Teorivyn saknar högtalarknappar (audioControl).');
check(controls('public/views/prov.js'), 'Provvyn saknar högtalarknappar (audioControl).');
check(controls('public/views/lyssna.js'), 'Lyssnavyn saknar högtalarknappar (audioControl).');

const audio = read('public/audio.js');
for (const token of ['speechSynthesis', 'SpeechSynthesisUtterance', 'pauseAudio', 'resumeAudio', 'stopAudio', 'AUDIO_MODES', 'autoRead', 'audioSettingsCard']) {
  check(audio.includes(token), `Ljudmotorn saknar ${token}.`);
}
check(audio.includes("data-audio-replay"), 'Ljudmotorn saknar "spela igen".');
check(audio.includes('/audio/manifest.json'), 'Ljudmotorn saknar stöd för färdiga ljudfiler.');

const app = read('public/app.js');
check(app.includes("parts[0] === 'lyssna'"), 'Appen saknar route för #/lyssna.');
check(app.includes("path: '/lyssna'"), 'Appen saknar menylänk till Lyssna.');
check(app.includes('initAudio('), 'Appen startar inte ljudmotorn.');
check(app.includes('stopAudio('), 'Appen stoppar inte ljudet vid sidbyte.');

const start = read('public/views/start.js');
check(start.includes('audioSettingsCard('), 'Startsidan saknar ljudinställningen.');
check(start.includes("href=\"#/lyssna\""), 'Startsidan saknar länk till Lyssna och lär.');

const styles = read('public/styles.css');
check(styles.includes('.audio-btn'), 'Stilmallen saknar högtalarknappens utseende.');
check(styles.includes('.audio-mode'), 'Stilmallen saknar ljudinställningens utseende.');

if (errors.length) {
  console.error('Ljudkontrollen hittade fel:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`Ljud: ${sections.length} avsnitt, ${itemCount} ljudposter – alla kontroller godkända.`);
console.log(`  Alfabetet: ${letters.length} bokstäver · Siffror: ${numbers.length} · Ord: ${wordGroups.reduce((sum, group) => sum + group.items.length, 0)} · Meningar: ${sentenceGroups.reduce((sum, group) => sum + group.items.length, 0)}`);
console.log(`  Berättelse: ${byId.get('berattelse').story.paragraphs.length} stycken · Dialog: ${byId.get('dialog').dialogue.lines.length} rader · Frågor och svar: ${byId.get('fragor').items.length}`);
