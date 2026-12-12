// Publik basadress för länkar i e-post (lösenordsåterställning och verifiering).
//
// Länkar får aldrig byggas från Host eller X-Forwarded-Host: de headrarna
// kontrolleras av den som skickar förfrågan och kan användas för att skicka
// offret en länk till angriparens domän. I stället används APP_ORIGIN, som
// måste vara en ren origin utan sökväg, fråga eller inloggningsuppgifter.
//
// I produktion är APP_ORIGIN obligatorisk: saknas eller är den ogiltig returneras
// null och anropande kod ska vägra skicka någon länk. I utveckling används en
// fast localhost-adress så att länkar aldrig påverkas av förfrågans headers.

/** Tolkar en konfigurerad origin. Returnerar null om den inte är säker att använda. */
export function parsePublicOrigin(value, env = process.env) {
  const raw = String(value ?? '').trim();
  if (!raw) return null;
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  // I produktion får länkar och betalningsreturer aldrig gå över klartext.
  if (env.NODE_ENV === 'production' && url.protocol !== 'https:') return null;
  if (url.username || url.password) return null;
  if (url.pathname !== '/' || url.search || url.hash) return null;
  return url.origin;
}

// H3.6.93 (LOW-6): APP_ORIGINS utökar vilka värdar som får skicka formulär
// till appen. En felstavad eller för bred post ("*", en sökväg, en
// inloggningsuppgift eller en post utan https) får därför aldrig tyst bli en
// betrodd värd. Ogiltiga poster ignoreras i utveckling och stoppar starten i
// drift, där listan granskas av validateProductionConfig.
const EXTRA_ORIGIN_MAX = 20;

/** Varför en post i APP_ORIGINS inte får användas, eller null när den är giltig. */
function extraOriginProblem(entry, env) {
  if (entry.includes('*')) return 'jokertecken stöds inte';
  let url;
  try {
    url = new URL(entry.includes('://') ? entry : `https://${entry}`);
  } catch {
    return 'ogiltig adress';
  }
  if (url.username || url.password) return 'inloggningsuppgifter får inte anges';
  if (url.pathname !== '/' || url.search || url.hash) return 'ange bara värd och port, ingen sökväg';
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return 'okänt protokoll';
  if (env.NODE_ENV === 'production' && url.protocol !== 'https:') return 'endast https i drift';
  if (/^([a-z0-9-]+\.)*app\.example\.com$/i.test(url.hostname)) return 'mallens app.example.com';
  return null;
}

/**
 * Tolkar APP_ORIGINS till en mängd betrodda värdar och en lista med giltiga
 * poster som avvisades. Ingen post kan bli betrodd utan att ha gått igenom
 * hela kontrollen.
 */
export function parseExtraOriginHosts(value, env = process.env) {
  const hosts = new Set();
  const invalid = [];
  const raw = String(value ?? '').trim();
  if (!raw) return { hosts, invalid };
  const entries = raw.split(/[\s,]+/).filter(Boolean);
  if (entries.length > EXTRA_ORIGIN_MAX) {
    invalid.push(`för många poster (${entries.length} > ${EXTRA_ORIGIN_MAX})`);
    return { hosts, invalid };
  }
  for (const entry of entries) {
    const problem = extraOriginProblem(entry, env);
    if (problem) {
      invalid.push(`${entry.slice(0, 80)}: ${problem}`);
      continue;
    }
    hosts.add(new URL(entry.includes('://') ? entry : `https://${entry}`).host.toLowerCase());
  }
  return { hosts, invalid };
}

/** Publik basadress, eller null när den inte kan fastställas säkert. */
export function publicBaseUrl(env = process.env) {
  const configured = parsePublicOrigin(env.APP_ORIGIN, env);
  if (configured) return configured;
  if (env.NODE_ENV === 'production') return null;
  return `http://localhost:${Number(env.PORT) || 3000}`;
}
