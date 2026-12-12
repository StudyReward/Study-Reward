// H3.6.97 (§4): FRAME_ANCESTORS får inte kunna bli rå CSP-text.
//
// Ett värde med `;`, CR/LF eller ett okänt nyckelord kunde tidigare lägga till
// en egen CSP-direktiv. Testet startar riktiga servrar med olika värden och
// läser den faktiska headern. Det kontrollerar också att X-Frame-Options bara
// sätts när CSP:n begränsar inbäddning till samma origin.
import { check, summary, startServer } from '../support/server-harness.mjs';

const CSP = 'content-security-policy';

async function headerFor(env) {
  const server = await startServer({ label: 'frame-ancestors', env });
  try {
    const response = await fetch(`${server.base}/api/health`);
    await response.text();
    return {
      csp: response.headers.get(CSP) || '',
      xfo: response.headers.get('x-frame-options'),
    };
  } finally {
    await server.stop();
  }
}

try {
  // ------------------------------------------------------ standard
  const standard = await headerFor({});
  check('utan FRAME_ANCESTORS är frame-ancestors \'self\'',
    /frame-ancestors 'self'/.test(standard.csp), standard.csp);
  check('utan FRAME_ANCESTORS sätts X-Frame-Options: SAMEORIGIN',
    standard.xfo === 'SAMEORIGIN', String(standard.xfo));

  // --------------------------------------------------- giltiga värden
  const allowed = await headerFor({ FRAME_ANCESTORS: "'self' https://skola.example https://*.example.org" });
  check('giltiga origins och jokertecken accepteras oförändrade',
    /frame-ancestors 'self' https:\/\/skola\.example https:\/\/\*\.example\.org/.test(allowed.csp),
    allowed.csp);
  check('X-Frame-Options utelämnas när CSP tillåter en lista',
    allowed.xfo === null, String(allowed.xfo));

  // --------------------------------------------------- injektionsförsök
  const injected = await headerFor({ FRAME_ANCESTORS: "https://good.example; script-src *" });
  check('ett värde med semikolon avvisas helt',
    /frame-ancestors 'self'/.test(injected.csp), injected.csp);
  check('ingen extra direktiv från FRAME_ANCESTORS hamnar i CSP:n',
    !/script-src \*/.test(injected.csp) && injected.csp.split('; ').length === 11,
    injected.csp);

  const newline = await headerFor({ FRAME_ANCESTORS: "https://good.example\r\nX-Injected: 1" });
  check('CRLF i värdet avvisas', /frame-ancestors 'self'/.test(newline.csp), newline.csp);
  check('ingen header injicerades', !/x-injected/i.test(JSON.stringify(newline)), JSON.stringify(newline));

  const keywords = await headerFor({ FRAME_ANCESTORS: "'unsafe-inline' 'unsafe-eval' data:" });
  check('osäkra nyckelord och scheman avvisas',
    /frame-ancestors 'self'/.test(keywords.csp), keywords.csp);

  const pathValue = await headerFor({ FRAME_ANCESTORS: 'https://good.example/path' });
  check('en origin med sökväg avvisas', /frame-ancestors 'self'/.test(pathValue.csp), pathValue.csp);

  const quoted = await headerFor({ FRAME_ANCESTORS: "https://good.example\"; script-src *; \"" });
  check('citattecken kan inte bryta direktivet',
    /frame-ancestors 'self'/.test(quoted.csp)
    && !/script-src \*/.test(quoted.csp) && !/unsafe-eval/.test(quoted.csp)
    && quoted.csp.split('; ').length === 11, quoted.csp);

  const mixed = await headerFor({ FRAME_ANCESTORS: "https://good.example https://bad.example;evil" });
  check('giltiga poster behålls och ogiltiga tas bort',
    /frame-ancestors https:\/\/good\.example$/.test(mixed.csp), mixed.csp);

  // Klartext är bara tillåtet mot localhost i utveckling/test. En riktig
  // produktionsserver kräver hela produktionskonfigurationen och startas
  // därför inte här; regeln prövas av production-config-testet.
  const plainHttp = await headerFor({ FRAME_ANCESTORS: 'http://skola.example' });
  check('klartext-origin till en extern värd avvisas',
    /frame-ancestors 'self'/.test(plainHttp.csp), plainHttp.csp);
  const devLocalhost = await headerFor({ FRAME_ANCESTORS: 'http://localhost:5173' });
  check('klartext mot localhost accepteras i test/utveckling',
    /frame-ancestors http:\/\/localhost:5173/.test(devLocalhost.csp), devLocalhost.csp);
} finally {
  /* servrarna städas i headerFor */
}

process.exit(summary());
