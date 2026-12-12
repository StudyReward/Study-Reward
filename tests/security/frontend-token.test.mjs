#!/usr/bin/env node
// H3.7.04: statisk kontraktkontroll för token i adressfältet.
//
// En riktig webbläsare finns inte i den här miljön, så testet läser frontend-
// källan och kontrollerar ordningen och frånvaron av läckvägar. Det ersätter
// inte ett browsertest; det hindrar att rensningen tas bort av misstag.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { check, summary } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const source = fs.readFileSync(path.join(ROOT, 'public/views/auth.js'), 'utf8');

const replaceIndex = source.indexOf("if (token) history.replaceState");
const verifyPost = source.indexOf("ctx.api.post('/api/auth/verify'");
const resetPost = source.indexOf("ctx.api.post('/api/auth/reset'");

check('token tas bort från adressfältet', replaceIndex !== -1);
check('borttagningen sker före verifieringsanropet',
  replaceIndex !== -1 && verifyPost !== -1 && replaceIndex < verifyPost,
  `${replaceIndex} < ${verifyPost}`);
check('borttagningen sker före återställningsanropet',
  replaceIndex !== -1 && resetPost !== -1 && replaceIndex < resetPost,
  `${replaceIndex} < ${resetPost}`);
check('token skrivs inte till konsolen', !/console\.(log|info|warn|error)/.test(source));
check('token sparas inte i localStorage eller sessionStorage',
  !/(localStorage|sessionStorage)/.test(source));
check('token läggs inte i en query-sträng eller ett formulärfält',
  !/token.*searchParams|searchParams.*token|name=["']token/.test(source));
check('token skickas bara i JSON-kroppen till API:t',
  /ctx\.api\.post\('\/api\/auth\/verify', \{ token \}\)/.test(source)
  && /ctx\.api\.post\('\/api\/auth\/reset', \{ token, password \}\)/.test(source));
check('återställningsformuläret kräver fortfarande en token innan anropet',
  /if \(mode === 'reset'\) \{\s*\n\s*if \(!token\)/.test(source));

process.exit(summary() === 0 ? 0 : 1);
