// Kontrollerar att CI-jobben i .github/workflows inte glider tillbaka till
// GitHubs egna Ubuntu-runners. Varje Ubuntu-jobb ska ha
// runs-on: ionrift-2vcpu-ubuntu-2404 (eller en annan IonRift-etikett).
//
// macOS-, Windows- och self-hosted-jobb lämnas orörda: de kör inte på Ubuntu
// och omfattas inte av IonRift-migreringen.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const workflowDir = path.join(root, '.github', 'workflows');

const IONRIFT = /^ionrift-(\d+vcpu|auto)-ubuntu-(2404|2204)$/;
const GITHUB_UBUNTU = /^ubuntu-/;

const errors = [];
const onIonRift = [];

const files = fs.existsSync(workflowDir)
  ? fs.readdirSync(workflowDir).filter((name) => /\.ya?ml$/.test(name)).sort()
  : [];

if (files.length === 0) errors.push('Inga workflow-filer hittades i .github/workflows.');

for (const file of files) {
  const lines = fs.readFileSync(path.join(workflowDir, file), 'utf8').split('\n');
  lines.forEach((line, index) => {
    const match = /^\s*runs-on:\s*(.+?)\s*$/.exec(line);
    if (!match) return;
    const value = match[1].replace(/^['"]|['"]$/g, '').trim();
    // Uttryck (${{ ... }}) kan inte avgöras statiskt och lämnas till granskning.
    if (value.startsWith('${{')) return;
    if (GITHUB_UBUNTU.test(value)) {
      errors.push(`${file}:${index + 1}: ${value} är en GitHub-hostad Ubuntu-runner – använd en IonRift-etikett.`);
      return;
    }
    if (IONRIFT.test(value)) onIonRift.push(`${file}:${index + 1} ${value}`);
  });
}

if (onIonRift.length === 0 && errors.length === 0) {
  errors.push('Ingen workflow kör på en IonRift-runner.');
}

if (errors.length > 0) {
  console.error('Workflow-kontrollen misslyckades:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`Workflow-kontrollen är godkänd: ${onIonRift.length} jobb kör på IonRift.`);
for (const job of onIonRift) console.log(`  ${job}`);
