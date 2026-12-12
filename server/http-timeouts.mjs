// HTTP-tidsgränser för keep-alive (H3.6.73).
//
// Node stänger en ledig keep-alive-anslutning efter `server.keepAliveTimeout`,
// som standard 5 sekunder. Det är kortare än vad klienter och proxys förväntar
// sig. Två problem följer:
//
//  1. En klient som håller en anslutning i sin pool kan skicka nästa förfrågan
//     precis när servern stänger den. Har klienten dessutom varit upptagen (till
//     exempel en synkron databasskrivning) hinner den inte läsa serverns FIN,
//     och förfrågan går ut på en död socket. Resultatet är ett intermittent
//     "other side closed" (UND_ERR_SOCKET) i stället för ett svar – för en POST
//     som webbläsaren aldrig försöker igen. Det här var den verkliga orsaken
//     till att testsviten föll sporadiskt.
//  2. Bakom en proxy (Cloudflare, nginx, ALB) återanvänder proxyn anslutningar
//     till servern. Stänger servern dem efter 5 sekunder kan proxyn skicka en
//     förfrågan på en stängd anslutning och svara 502 för användaren.
//
// Därför är taket 65 sekunder: längre än de vanliga 60 sekunderna hos en proxy
// och klart längre än undici/webbläsares egen lediga anslutning (4 sekunder), så
// klienten stänger först och servern aldrig hinner före. `headersTimeout` måste
// vara strikt större än `keepAliveTimeout`; annars avvisar Node konfigurationen.
//
// Värdet kan sänkas i test (`HTTP_KEEPALIVE_TIMEOUT_MS`), men aldrig under
// 1 sekund. Produktionskontrollen kräver inget särskilt värde; standardvärdet är
// det säkra.
export const DEFAULT_KEEP_ALIVE_TIMEOUT_MS = 65_000;
export const HEADERS_TIMEOUT_EXTRA_MS = 1_000;
export const MIN_KEEP_ALIVE_TIMEOUT_MS = 1_000;
export const MAX_KEEP_ALIVE_TIMEOUT_MS = 600_000;

/** Läser HTTP-tidsgränserna. Ogiltiga värden faller tillbaka på standarden. */
export function httpTimeoutsFromEnv(env = process.env) {
  const raw = String(env.HTTP_KEEPALIVE_TIMEOUT_MS ?? '').trim();
  let keepAliveTimeout = DEFAULT_KEEP_ALIVE_TIMEOUT_MS;
  if (raw) {
    const value = Number(raw);
    if (Number.isInteger(value)
      && value >= MIN_KEEP_ALIVE_TIMEOUT_MS
      && value <= MAX_KEEP_ALIVE_TIMEOUT_MS) {
      keepAliveTimeout = value;
    }
  }
  return { keepAliveTimeout, headersTimeout: keepAliveTimeout + HEADERS_TIMEOUT_EXTRA_MS };
}
