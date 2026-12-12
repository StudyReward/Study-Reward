#!/usr/bin/env node
// H3.6.96: regressionstest för kataloggränsen i den statiska filservern.
//
// Före rättningen jämfördes sökvägen med `startsWith(PUBLIC_DIR)`. En
// syskonkatalog som börjar med samma namn (t.ex. `public-old`) hade då
// godkänts. Testet prövar själva gränsfunktionen, även med Windows-semantik,
// och kontrollerar att serveStatic använder den.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { isInside } from '../../server/db-guard.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
let pass = 0;
let fail = 0;

function check(name, ok, detail = '') {
  if (ok) { pass += 1; console.log(`PASS ${name}`); }
  else { fail += 1; console.log(`FAIL ${name}${detail ? ` – ${detail}` : ''}`); }
}

// ---------------------------------------------------------- POSIX
const pub = '/srv/studyreward/public';
check('fil i public-katalogen godkänns', isInside(pub, path.join(pub, 'index.html')));
check('public-katalogen själv godkänns', isInside(pub, pub));
check('överordnad katalog avvisas', isInside(pub, '/srv/studyreward') === false);
check('syskonkatalog med samma prefix avvisas', isInside(pub, '/srv/studyreward/public-old/x') === false);
check('katalog med längre prefix avvisas', isInside(pub, '/srv/studyreward/publicX') === false);
check('traversering avvisas', isInside(pub, path.join(pub, '..', 'server', 'auth.mjs')) === false);

// ---------------------------------------------------------- Windows
const winPub = 'C:\\app\\public';
check('Windows: fil i public godkänns', isInside(winPub, 'C:\\app\\public\\app.js', path.win32));
check('Windows: syskonkatalog avvisas', isInside(winPub, 'C:\\app\\public-old\\app.js', path.win32) === false);
check('Windows: backslash-traversering avvisas', isInside(winPub, 'C:\\app\\public\\..\\server\\auth.mjs', path.win32) === false);
check('Windows: annan enhet avvisas', isInside(winPub, 'D:\\app\\public\\app.js', path.win32) === false);

// ---------------------------------------------------------- kallstället
const source = fs.readFileSync(path.join(ROOT, 'server/index.mjs'), 'utf8');
const start = source.indexOf('function serveStatic(');
const end = start === -1 ? -1 : source.indexOf('\n}', start);
const body = start === -1 || end === -1 ? '' : source.slice(start, end);
check('serveStatic hittades', body.length > 0);
check('serveStatic använder kataloggränsen isInside', body.includes('isInside(PUBLIC_DIR, filePath)'));
check('serveStatic använder inte strängprefix på PUBLIC_DIR', body.includes('startsWith(PUBLIC_DIR)') === false);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
