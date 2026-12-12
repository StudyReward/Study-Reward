#!/usr/bin/env node
// H3.6.98: adressgräns för inlösen av premiumkoder.
//
// Testet använder ett minneslager i stället för databasen, så inga riktiga
// räknare skrivs. Det kontrollerar att gränsen slår till, att IPv6 räknas per
// /64, att IPv4-mappad IPv6 hamnar i v4-kvoten, att nycklarna är separata från
// login/AI, och att ett fel i lagret inte stänger av inlösen.
import { check, summary } from '../support/server-harness.mjs';
import {
  checkPremiumRedeemQuota, premiumRedeemBucket,
  DEFAULT_PREMIUM_REDEEM_IP_LIMIT, PREMIUM_REDEEM_USER_LIMIT,
} from '../../server/premium-code-quota.mjs';

const calls = [];
const store = (key, { limit }) => {
  calls.push({ key, limit });
  return { blocked: false, remaining: limit - 1, retryAfter: 1 };
};

// ------------------------------------------------------------- normalisering
check('IPv4 får en egen v4-nyckel', premiumRedeemBucket('203.0.113.7') === 'v4:203.0.113.7');
check('samma IPv4 ger samma nyckel', premiumRedeemBucket('203.0.113.7') === premiumRedeemBucket('203.0.113.7'));
check('IPv4-mappad IPv6 hamnar i v4-kvoten',
  premiumRedeemBucket('::ffff:203.0.113.7') === premiumRedeemBucket('203.0.113.7'),
  premiumRedeemBucket('::ffff:203.0.113.7'));
check('två adresser i samma /64 delar nyckel',
  premiumRedeemBucket('2001:db8:1:2::1') === premiumRedeemBucket('2001:db8:1:2:ffff::9'),
  premiumRedeemBucket('2001:db8:1:2::1'));
check('olika /64 ger olika nycklar',
  premiumRedeemBucket('2001:db8:1:2::1') !== premiumRedeemBucket('2001:db8:1:3::1'));
check('okänd adress får en egen nyckel', premiumRedeemBucket('') === 'unknown');

// -------------------------------------------------------------- gränsen
const first = checkPremiumRedeemQuota('203.0.113.7', { store });
check('ett försök tillåts', first.allowed === true && first.scope === null);
check('båda fönstren räknas', calls.length === 2
  && calls[0].key.endsWith(':window') && calls[1].key.endsWith(':day'));
check('fönstergränsen är 120 per 15 minuter',
  calls[0].limit === DEFAULT_PREMIUM_REDEEM_IP_LIMIT.perWindow && calls[0].key === 'redeem:ip:v4:203.0.113.7:window');
check('dygnsgränsen är 480', calls[1].limit === DEFAULT_PREMIUM_REDEEM_IP_LIMIT.perDay);

const blockedStore = (key) => (key.endsWith(':day')
  ? { blocked: true, retryAfter: 3600 }
  : { blocked: false, retryAfter: 0 });
const blocked = checkPremiumRedeemQuota('203.0.113.7', { store: blockedStore });
check('dygnsgränsen blockerar med retryAfter', blocked.allowed === false
  && blocked.scope === 'day' && blocked.retryAfter === 3600);

const windowBlocked = checkPremiumRedeemQuota('203.0.113.7', {
  store: (key) => (key.endsWith(':window') ? { blocked: true, retryAfter: 42 } : { blocked: false }),
});
check('fönstergränsen blockerar med retryAfter',
  windowBlocked.allowed === false && windowBlocked.scope === 'window' && windowBlocked.retryAfter === 42);

// --------------------------------------------------- inga krockar med andra
const keys = [];
checkPremiumRedeemQuota('198.51.100.9', { store: (key) => { keys.push(key); return { blocked: false }; } });
check('nycklarna krockar inte med login', keys.every((key) => !key.startsWith('login:')));
check('nycklarna krockar inte med AI-kvoten', keys.every((key) => !key.startsWith('ai:ip:')));
check('konto- och adressgränsen är separata',
  PREMIUM_REDEEM_USER_LIMIT.limit === 10 && keys.every((key) => key.startsWith('redeem:ip:')));

// --------------------------------------------------- lagret får inte fälla
const degraded = checkPremiumRedeemQuota('198.51.100.9', {
  store: () => { throw new Error('databasen är otillgänglig'); },
});
check('ett fel i räknarlagret stänger inte av inlösen',
  degraded.allowed === true && degraded.degraded === true);

let typeError = false;
try { checkPremiumRedeemQuota('198.51.100.9'); } catch (error) { typeError = error instanceof TypeError; }
check('utan räknarlager kastas ett tydligt typfel', typeError);

process.exit(summary());
