// H3.6.98: räknarnycklar för klientadresser.
//
// H3.6.97 lämnade en öppen LOW: login-, registrerings- och återställnings-
// räknarna använde den råa adressen. En angripare med ett IPv6-/64 kunde byta
// adress för varje försök och aldrig nå taket, och ::ffff:203.0.113.7 fick en
// egen kvot skild från 203.0.113.7.
//
// Testet prövar nyckelfunktionen isolerat och kontrollerar att serverkoden
// använder den för varje räknare som tidigare använde clientIp() direkt.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { check, summary } from '../support/server-harness.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// Servermodulerna kräver en isolerad datakatalog redan vid import. Utan det
// här avbryter datakatalogsskyddet innan något test har körts (CI blev rött).
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-ip-key-'));
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = path.join(WORK, 'data');
const { clientIp, clientIpKey } = await import('../../server/rate-limit.mjs');
const { aiIpBucket } = await import('../../server/ai-ip-quota.mjs');

try {
  // ------------------------------------------------------------- IPv4
  check('IPv4 lämnas oförändrad', clientIpKey('203.0.113.7') === '203.0.113.7');
  check('tomt värde blir en egen nyckel', clientIpKey('') === 'unknown' && clientIpKey(null) === 'unknown');
  check('okänd adress lämnas oförändrad', clientIpKey('unknown') === 'unknown');

  // ------------------------------------------- IPv4-mappad IPv6
  check('::ffff:203.0.113.7 räknas som 203.0.113.7',
    clientIpKey('::ffff:203.0.113.7') === '203.0.113.7');
  check('mappad och ren IPv4 delar nyckel',
    clientIpKey('::ffff:203.0.113.7') === clientIpKey('203.0.113.7'));
  check('två olika mappade adresser får olika nyckel',
    clientIpKey('::ffff:203.0.113.7') !== clientIpKey('::ffff:198.51.100.7'));
  check('versaler i mappad adress påverkar inte nyckeln',
    clientIpKey('::FFFF:203.0.113.7') === '203.0.113.7');

  // H3.6.99: samma adress i hexform (::ffff:cb00:7107) hamnade tidigare i
  // ::/64-bucketen och delade kvot med ::1.
  check('::ffff:cb00:7107 (hexform) räknas som 203.0.113.7',
    clientIpKey('::ffff:cb00:7107') === '203.0.113.7', clientIpKey('::ffff:cb00:7107'));
  check('hexform och punktform delar nyckel',
    clientIpKey('::ffff:cb00:7107') === clientIpKey('::ffff:203.0.113.7'),
    `${clientIpKey('::ffff:cb00:7107')} / ${clientIpKey('::ffff:203.0.113.7')}`);
  check('hexform delar inte bucket med ::1',
    clientIpKey('::ffff:cb00:7107') !== clientIpKey('::1'));
  check('AI-kvoten mappar hexform till samma v4-bucket',
    aiIpBucket('::ffff:cb00:7107') === aiIpBucket('203.0.113.7'),
    `${aiIpBucket('::ffff:cb00:7107')} / ${aiIpBucket('203.0.113.7')}`);
  check('AI-kvoten ger hexform en egen bucket än ::1',
    aiIpBucket('::ffff:cb00:7107') !== aiIpBucket('::1'));

  // ------------------------------------------------------------- IPv6
  const samePrefixA = '2001:db8:1234:5678::1';
  const samePrefixB = '2001:db8:1234:5678:ffff:ffff:ffff:ffff';
  const otherPrefix = '2001:db8:1234:5679::1';
  check('två adresser i samma /64 delar nyckel',
    clientIpKey(samePrefixA) === clientIpKey(samePrefixB),
    `${clientIpKey(samePrefixA)} / ${clientIpKey(samePrefixB)}`);
  check('adresser i olika /64 får olika nyckel',
    clientIpKey(samePrefixA) !== clientIpKey(otherPrefix));
  check('IPv6-nyckeln är märkt som v6 och /64',
    /^v6:[0-9a-f:]+::\/64$/.test(clientIpKey(samePrefixA)), clientIpKey(samePrefixA));
  check('förkortad och fullständig form av samma adress ger samma nyckel',
    clientIpKey('2001:db8::1') === clientIpKey('2001:0db8:0000:0000:0000:0000:0000:0001'),
    `${clientIpKey('2001:db8::1')} / ${clientIpKey('2001:0db8:0000:0000:0000:0000:0000:0001')}`);
  check('loopback ::1 får en stabil nyckel', clientIpKey('::1') === clientIpKey('0:0:0:0:0:0:0:1'));
  check('IPv6 med inbäddad IPv4 i samma /64 delar nyckel',
    clientIpKey('2001:db8::192.0.2.1') === clientIpKey('2001:db8::192.0.2.2'));
  check('en IPv6-nyckel krockar inte med en IPv4-nyckel',
    clientIpKey('2001:db8::1') !== clientIpKey('2001'));

  // clientIp() behåller den exakta adressen: loggar och granskningsrader ska
  // inte grupperas.
  check('clientIp() returnerar fortfarande den exakta adressen',
    clientIp({ socket: { remoteAddress: '2001:db8:1234:5678::1' } }) === '2001:db8:1234:5678::1');

  // ------------------------------------------------- användning i servern
  const serverSource = fs.readFileSync(path.join(ROOT, 'server/index.mjs'), 'utf8');
  const rawIpKeys = serverSource.match(/:(?:ip|signature):\$\{clientIp\(/g) ?? [];
  check('ingen räknare använder den råa adressen direkt', rawIpKeys.length === 0,
    rawIpKeys.join(', '));
  for (const key of ['register:ip:', 'forgot:ip:', 'reset:ip:', 'verify:ip:', 'webhook:signature:']) {
    check(`${key} använder clientIpKey`, serverSource.includes(`${key}\${clientIpKey(clientIp(`));
  }
  check('login-räknaren använder clientIpKey',
    /const ipKey = `login:ip:\$\{clientIpKey\(ip\)\}`/.test(serverSource));
  // H3.6.99: de tre minnesbaserade taken per källa använde den råa adressen.
  check('autentiseringskroppens budget använder clientIpKey',
    /authBodyBudget\.acquire\(\s*clientIpKey\(clientIp\(req\)\)/.test(serverSource));
  check('uppladdningsbudgeten använder clientIpKey',
    /uploadBodyBudget\.acquire\(clientIpKey\(clientIp\(req\)\)\)/.test(serverSource));
  check('intagskontrollen använder clientIpKey',
    /authAdmission\.acquire\(clientIpKey\(clientIp\(req\)\), admissionClass/.test(serverSource));
} catch (error) {
  console.error(error);
  process.exit(1);
} finally {
  fs.rmSync(WORK, { recursive: true, force: true });
}

process.exit(summary());
