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

/** Publik basadress, eller null när den inte kan fastställas säkert. */
export function publicBaseUrl(env = process.env) {
  const configured = parsePublicOrigin(env.APP_ORIGIN, env);
  if (configured) return configured;
  if (env.NODE_ENV === 'production') return null;
  return `http://localhost:${Number(env.PORT) || 3000}`;
}
