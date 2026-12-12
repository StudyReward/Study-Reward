#!/usr/bin/env node
// H3.7.00: regressionstester för den gemensamma IP-normaliseringen.
//
// Testet bevisar att rate-limit och AI-kvoten ger samma svar för samma adress
// (ingen drift mellan två kopior), att IPv4-mappad IPv6 i punkt- och hexform
// hamnar i v4, att IPv6 delas per /64 och att NAT-adresser behandlas som en
// källa. Ingen databas och inget nätverk används.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { check, summary } from '../support/server-harness.mjs';

// rate-limit importerar databasen. En isolerad tillfällig katalog krävs, annars
// vägrar db.mjs att öppna standardkatalogen ./data.
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-ip-key-'));
process.env.NODE_ENV = 'test';
process.env.DATA_DIR = dataDir;

const { clientIpKey } = await import('../../server/rate-limit.mjs');
const { aiIpBucket, DEFAULT_AI_IP_QUOTA } = await import('../../server/ai-ip-quota.mjs');
const { premiumRedeemBucket } = await import('../../server/premium-code-quota.mjs');
const { ipv6Groups, mappedIpv4Of, ipv6Prefix64 } = await import('../../server/ip-key.mjs');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

try {
  // ---------------------------------------------------- samma svar i båda
  const sameBucket = (ip) => {
    const rate = clientIpKey(ip);
    const ai = aiIpBucket(ip);
    const stripped = ai.startsWith('v4:') ? ai.slice(3) : ai;
    return rate === stripped;
  };

  const shared = [
    '203.0.113.7',
    '198.51.100.9',
    '::ffff:203.0.113.7',
    '::FFFF:203.0.113.7',
    '::ffff:cb00:7107',
    '::ffff:198.51.100.9',
    '2001:db8:1:2::1',
    '2001:db8:1:2:ffff::9',
    '2001:0db8:0000:0000:0000:0000:0000:0001',
    '::1',
    '0:0:0:0:0:0:0:1',
    'fe80::1',
    '2001:db8::192.0.2.1',
    'unknown',
    '',
  ];
  check('rate-limit och AI-kvoten ger samma bucket för alla prov',
    shared.every(sameBucket),
    shared.filter((ip) => !sameBucket(ip)).join(', '));

  // --------------------------------------------------------- IPv4-mappning
  check('hexform av IPv4-mappad IPv6 blir samma v4 som punktformen',
    clientIpKey('::ffff:cb00:7107') === '203.0.113.7'
    && aiIpBucket('::ffff:cb00:7107') === 'v4:203.0.113.7',
    `${clientIpKey('::ffff:cb00:7107')} / ${aiIpBucket('::ffff:cb00:7107')}`);
  check('hexformen delar inte bucket med ::1',
    aiIpBucket('::ffff:cb00:7107') !== aiIpBucket('::1')
    && clientIpKey('::ffff:cb00:7107') !== clientIpKey('::1'));
  // H3.7.01: den fullt utskrivna formen gick tidigare förbi den gemensamma
  // kontrollen och hamnade i en gemensam /64-kvot för alla mappade adresser.
  check('fullt utskriven IPv4-mappad IPv6 blir samma v4 som punktformen',
    clientIpKey('0:0:0:0:0:ffff:102:304') === '1.2.3.4'
    && mappedIpv4Of('0:0:0:0:0:ffff:102:304') === '1.2.3.4'
    && aiIpBucket('0:0:0:0:0:ffff:102:304') === 'v4:1.2.3.4',
    `${clientIpKey('0:0:0:0:0:ffff:102:304')} / ${aiIpBucket('0:0:0:0:0:ffff:102:304')}`);
  check('mappedIpv4Of avvisar en vanlig IPv4-adress',
    mappedIpv4Of('203.0.113.7') === null);
  check('mappedIpv4Of avvisar en vanlig IPv6-adress',
    mappedIpv4Of('2001:db8::1') === null);

  // ----------------------------------------------------------- IPv6 per /64
  const a = '2001:db8:1:2::1';
  const b = '2001:db8:1:2:ffff::9';
  const c = '2001:db8:1:3::1';
  check('samma /64 ger samma nyckel i båda modulerna',
    clientIpKey(a) === clientIpKey(b) && aiIpBucket(a) === aiIpBucket(b));
  check('olika /64 ger olika nyckel i båda modulerna',
    clientIpKey(a) !== clientIpKey(c) && aiIpBucket(a) !== aiIpBucket(c));
  check('nyckeln har formen v6:<prefix>::/64',
    /^v6:[0-9a-f:]+::\/64$/.test(aiIpBucket(a)), aiIpBucket(a));
  check('ipv6Prefix64 normaliserar lång och kort form',
    ipv6Prefix64('2001:db8::1') === ipv6Prefix64('2001:0db8:0000:0000:0000:0000:0000:0001'));

  // --------------------------------------------------------------- zon-id
  check('zon-id tas bort före expansion',
    Array.isArray(ipv6Groups('fe80::1%eth0')) && ipv6Groups('fe80::1%eth0')[7] === '1',
    JSON.stringify(ipv6Groups('fe80::1%eth0')));
  check('zon-id påverkar inte /64-prefixet',
    ipv6Prefix64('fe80::1') === 'v6:fe80:0:0:0::/64',
    String(ipv6Prefix64('fe80::1')));

  // ------------------------------------------------------------ NAT och skola
  // Flera v4-adresser bakom samma NAT får en gemensam kvot. Det är avsiktligt:
  // annars kunde en angripare byta adress inom NAT:et och få en ny kvot.
  check('två IPv4-adresser bakom samma NAT får olika nyckel (per adress)',
    clientIpKey('203.0.113.7') !== clientIpKey('203.0.113.8'));
  check('en hel skola i samma /64 delar en kvot',
    clientIpKey('2001:db8:5:6::10') === clientIpKey('2001:db8:5:6::99'));
  check('AI-kvotens standardtak är oförändrat',
    DEFAULT_AI_IP_QUOTA.perMinute === 60 && DEFAULT_AI_IP_QUOTA.perDay === 480,
    JSON.stringify(DEFAULT_AI_IP_QUOTA));

  // ------------------------------------------------------- premium-kvoten
  check('premium-inlösen använder samma bucket som AI-kvoten',
    premiumRedeemBucket('::ffff:cb00:7107') === aiIpBucket('::ffff:cb00:7107')
    && premiumRedeemBucket('2001:db8:1:2::1') === aiIpBucket('2001:db8:1:2::1'));

  // ------------------------------------------------- ingen lokal kopia kvar
  const rateSource = fs.readFileSync(path.join(ROOT, 'server/rate-limit.mjs'), 'utf8');
  const aiSource = fs.readFileSync(path.join(ROOT, 'server/ai-ip-quota.mjs'), 'utf8');
  check('rate-limit importerar den gemensamma modulen',
    /from '\.\/ip-key\.mjs'/.test(rateSource));
  check('ai-ip-quota importerar den gemensamma modulen',
    /from '\.\/ip-key\.mjs'/.test(aiSource));
  check('ingen modul definierar en egen ipv6Groups',
    !/function ipv6Groups/.test(rateSource) && !/function ipv6Groups/.test(aiSource));
  check('ingen modul definierar en egen mappedIpv4',
    !/function mappedIpv4/.test(rateSource) && !/function mappedIpv4/.test(aiSource));
} catch (error) {
  console.error(error);
  process.exit(1);
} finally {
  try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch { /* städning */ }
}

process.exit(summary());
