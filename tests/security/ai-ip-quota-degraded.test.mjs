#!/usr/bin/env node
// H3.6.99: dokumenterar och låser AI-kvotens beteende när räknarlagret fallerar.
//
// Adresskvoten är ett missbruksskydd, inte en säkerhetsgräns. Den får falla
// öppet (allowed=true) när räknarlagret inte kan användas, men svaret måste
// flagga `degraded` så att felet syns i logg och mätning. Kontokvoten är
// fail-closed och prövas före adresskvoten i HTTP-lagret; det här testet rör
// bara adresskvoten.
//
// Ingen databas och ingen AI-leverantör används: `store` skickas in som en
// enkel testdubbel.
import { check, summary } from '../support/server-harness.mjs';

const { checkAiIpQuota, aiIpBucket } = await import('../../server/ai-ip-quota.mjs');

const blocked = (retryAfter) => () => ({ blocked: true, retryAfter });

try {
  // Räknarlagret kastar: fail-open, men flaggat.
  const failing = await checkAiIpQuota('203.0.113.7', {
    store: () => { throw new Error('store nere'); },
  });
  check('kastande räknarlager: begäran tillåts', failing.allowed === true, JSON.stringify(failing));
  check('kastande räknarlager: svaret är flaggat degraded', failing.degraded === true, JSON.stringify(failing));
  check('kastande räknarlager: bucketen rapporteras', failing.bucket === aiIpBucket('203.0.113.7'), JSON.stringify(failing));

  // Räknarlagret svarar normalt: kvoten gäller.
  const denied = await checkAiIpQuota('203.0.113.7', { store: blocked(30) });
  check('blockerad kvot: begäran nekas', denied.allowed === false, JSON.stringify(denied));
  check('blockerad kvot: retryAfter följer med', denied.retryAfter === 30, JSON.stringify(denied));
  check('blockerad kvot: ingen degraded-flagga', denied.degraded === undefined, JSON.stringify(denied));

  // IPv6 /64 delar bucket, så en adressväxling inom prefixet hjälper inte.
  const a = await checkAiIpQuota('2001:db8:1:2::1', { store: blocked(60) });
  const b = await checkAiIpQuota('2001:db8:1:2::ffff', { store: blocked(60) });
  check('IPv6 inom samma /64 får samma bucket', a.bucket === b.bucket, `${a.bucket} / ${b.bucket}`);

  // Hexform av IPv4-mappad adress delar v4-bucket (H3.6.99).
  check('::ffff:cb00:7107 delar bucket med 203.0.113.7',
    aiIpBucket('::ffff:cb00:7107') === aiIpBucket('203.0.113.7'),
    `${aiIpBucket('::ffff:cb00:7107')} / ${aiIpBucket('203.0.113.7')}`);

  // Standardvärdet för store importeras bara när det behövs; ett okänt värde
  // får aldrig kasta.
  const unknown = await checkAiIpQuota('', { store: () => ({ blocked: false, retryAfter: 0 }) });
  check('okänd adress ger en stabil bucket', unknown.bucket === 'unknown', JSON.stringify(unknown));
} catch (error) {
  console.error(error);
  process.exit(1);
}

process.exit(summary());
