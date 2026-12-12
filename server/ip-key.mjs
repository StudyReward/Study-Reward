// H3.7.00 – gemensam IP-normalisering för alla räknare.
//
// Tidigare fanns två nästan identiska kopior av `ipv6Groups`/`mappedIpv4` i
// `rate-limit.mjs` och `ai-ip-quota.mjs`. En ändring i den ena (t.ex.
// hexformen av en IPv4-mappad adress, H3.6.99) kunde lämna den andra kvar med
// ett annat svar, så samma klient fick två olika kvoter. All normalisering
// ligger därför här och båda modulerna importerar den.
//
// Modulen rör aldrig nätverk, databas eller miljövariabler. Den är ren och kan
// prövas utan server.
import { isIP } from 'node:net';

/**
 * Expanderar en IPv6-adress till åtta grupper. Returnerar null när värdet inte
 * är en fullständig IPv6-literal. Zon-id (`fe80::1%eth0`) tas bort, eftersom
 * det hör till länken och inte till adressen. Inbäddad IPv4 i sista gruppen
 * (`::ffff:1.2.3.4`) skrivs om till två hextett-par.
 *
 * @param {unknown} value
 * @returns {string[]|null}
 */
export function ipv6Groups(value) {
  let raw = String(value ?? '').trim();
  const zone = raw.indexOf('%');
  if (zone !== -1) raw = raw.slice(0, zone);
  if (!raw) return null;
  const halves = raw.split('::');
  if (halves.length > 2) return null;
  const expand = (parts) => {
    const out = [];
    for (let index = 0; index < parts.length; index += 1) {
      const part = parts[index];
      if (index === parts.length - 1 && part.includes('.')) {
        const octets = part.split('.').map((octet) => Number(octet));
        if (octets.length !== 4 || octets.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
        out.push(((octets[0] * 256) + octets[1]).toString(16), ((octets[2] * 256) + octets[3]).toString(16));
      } else {
        if (!/^[0-9a-f]{1,4}$/i.test(part)) return null;
        out.push(part.toLowerCase());
      }
    }
    return out;
  };
  const head = halves[0] ? expand(halves[0].split(':')) : [];
  const tail = halves.length === 2 && halves[1] ? expand(halves[1].split(':')) : [];
  if (!head || !tail) return null;
  let groups;
  if (halves.length === 1) {
    if (head.length !== 8) return null;
    groups = head;
  } else {
    const missing = 8 - head.length - tail.length;
    if (missing < 1) return null;
    groups = [...head, ...Array(missing).fill('0'), ...tail];
  }
  if (groups.length !== 8) return null;
  return groups.map((group) => group.replace(/^0+(?=.)/, ''));
}

/**
 * IPv4-mappad IPv6 i hexform (`::ffff:cb00:7107`) är samma adress som
 * `::ffff:203.0.113.7`. Returnerar punktformen, annars null.
 *
 * @param {string[]|null} groups
 * @returns {string|null}
 */
export function mappedIpv4(groups) {
  if (!groups || groups.length !== 8) return null;
  if (!groups.slice(0, 5).every((group) => group === '0')) return null;
  if (groups[5] !== 'ffff') return null;
  const high = Number.parseInt(groups[6], 16);
  const low = Number.parseInt(groups[7], 16);
  if (!Number.isInteger(high) || !Number.isInteger(low)) return null;
  return `${high >> 8}.${high & 0xff}.${low >> 8}.${low & 0xff}`;
}

/**
 * Punktformen av en IPv4-mappad IPv6-adress, i både punkt- och hexform.
 * Returnerar null för alla andra adresser. En ren IPv4-adress returneras inte
 * här: anroparen hanterar den redan som IPv4.
 *
 * @param {unknown} ip
 * @returns {string|null}
 */
export function mappedIpv4Of(ip) {
  const value = String(ip ?? '').trim();
  // H3.7.01: den gamla förkontrollen `/^::ffff:/` släppte inte igenom den
  // fullt utskrivna formen `0:0:0:0:0:ffff:102:304`. Då slog den gren som
  // redan fanns aldrig till, och alla IPv4-mappade klienter i den formen hamnade
  // i en gemensam /64-kvot. Nu avgör isIP + expansionen, som täcker punktform,
  // hexform, stora bokstäver och den utskrivna formen.
  if (isIP(value) !== 6) return null;
  return mappedIpv4(ipv6Groups(value));
}

/**
 * Stabil nyckel för en IPv6-adress per /64, i formen `v6:<prefix>::/64`.
 * Returnerar null för allt som inte är IPv6 eller inte kan expanderas.
 *
 * /64 är den minsta tilldelning en abonnent normalt får. En angripare som äger
 * ett /64 kan därför inte byta adress för att få en ny kvot.
 *
 * @param {unknown} ip
 * @returns {string|null}
 */
export function ipv6Prefix64(ip) {
  const value = String(ip ?? '').trim();
  if (isIP(value) !== 6) return null;
  const groups = ipv6Groups(value);
  if (!groups) return null;
  return `v6:${groups.slice(0, 4).join(':')}::/64`;
}
