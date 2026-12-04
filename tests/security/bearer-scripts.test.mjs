#!/usr/bin/env node
// H3.6.19 – regression för de två AI-testskripten.
//
// Skripten använde tidigare en Bearer-token från registreringssvaret. Sedan
// H3.6.12/13 är HttpOnly-sessioncookien enda autentiseringen, så skripten får
// inte kunna gå tillbaka till den gamla modellen utan att det här testet
// fallerar. Testet läser skriptens källa statiskt och kör dem sedan på riktigt
// mot en lokal appinstans, en lokal AI-attrapp och en tillfällig DATA_DIR.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { check, summary, ROOT } from '../support/server-harness.mjs';

const SCRIPTS = ['scripts/ai-live-test.mjs', 'scripts/ai-e2e.mjs'];

// Minimal, ärftlig miljö: testkörningens DATA_DIR/NODE_ENV/nycklar får inte läcka
// in i skripten. Skripten sätter själva NODE_ENV=test för serverprocessen.
const envForScripts = () => {
  const env = {};
  for (const key of ['PATH', 'HOME', 'LANG', 'LC_ALL', 'TMPDIR', 'SystemRoot', 'TEMP', 'TMP']) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  return env;
};

for (const script of SCRIPTS) {
  const source = fs.readFileSync(path.join(ROOT, script), 'utf8');
  const label = path.basename(script);

  check(`${label}: ingen Bearer-autentisering i källan`, !/Bearer/i.test(source));
  check(`${label}: sätter inget Authorization-huvud`, !/['"]Authorization['"]/i.test(source));
  check(`${label}: läser ingen token från registreringen`,
    !/\.data\.(session)?[tT]oken\b/.test(source));
  check(`${label}: använder HttpOnly-sessionscookien`,
    /sr_session/.test(source) && /Cookie/i.test(source));
  check(`${label}: skickar CSRF-headern som appen kräver`,
    /'X-Requested-With': 'studyreward'/.test(source));
  check(`${label}: skriver inga filer (och därmed inga cookies till disk)`,
    !/writeFileSync|appendFileSync|createWriteStream/.test(source));
  check(`${label}: loggar aldrig lösenord eller cookievärde`,
    !/console\.(log|error)\([^)]*PASSWORD/.test(source)
      && !/console\.(log|error)\([^)]*(cookie|jar)\b/i.test(source));
  check(`${label}: använder en tillfällig DATA_DIR under TMPDIR`,
    /mkdtempSync\(path\.join\(os\.tmpdir\(\)/.test(source)
      && /fs\.realpathSync\(DATA_DIR\)/.test(source));
  check(`${label}: kör servern med NODE_ENV=test och icke-säker cookie`,
    /NODE_ENV: 'test'/.test(source) && /COOKIE_SECURE: '0'/.test(source));
  check(`${label}: AI-anropet går till en attrapp på loopback`,
    /AI_BASE_URL: AI_BASE/.test(source) && /AI_BASE = `http:\/\/\$\{HOST\}/.test(source)
      && /const HOST = '127\.0\.0\.1'/.test(source));
  check(`${label}: riktiga AI-nycklar skrivs över`, /OPENAI_API_KEY: ''/.test(source)
    && /GROQ_API_KEY: 'test-key'/.test(source));
  check(`${label}: vägrar köra med NODE_ENV=production`, /NODE_ENV === 'production'/.test(source));
  check(`${label}: kontrollerar att registreringen inte läcker någon token`,
    /!?\('token' in register\.data\)/.test(source));
}

// Kör skripten på riktigt. De startar egna servrar på lediga portar, använder
// en egen tillfällig datakatalog och städar efter sig.
for (const script of SCRIPTS) {
  const label = path.basename(script);
  const run = spawnSync(process.execPath, [script], {
    cwd: ROOT,
    env: envForScripts(),
    encoding: 'utf8',
    timeout: 150_000,
  });
  const output = `${run.stdout || ''}\n${run.stderr || ''}`;
  check(`${label}: körs grönt mot cookie-only-servern`, run.status === 0,
    output.trim().split('\n').slice(-12).join('\n'));
  check(`${label}: rapporterar att alla kontroller passerade`,
    /LIVE_AI_OK|\d+ kontroller passerade/.test(run.stdout || ''));
  check(`${label}: skriver inga cookies eller lösenord i utdata`,
    !/sr_session=|password/i.test(output));
}

process.exit(summary() === 0 ? 0 : 1);
