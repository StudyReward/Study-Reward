# Edge, proxy och hastighetsbegränsning (H3.6.77)

Hur StudyReward avgör klientadress, vilka proxys som får litas på, vilka gränser
appen själv har och vilka regler som rekommenderas vid kanten (Cloudflare).
Allt i det här dokumentet är läst ur koden i den här arbetskatalogen; ingenting
har tillämpats på ett riktigt Cloudflare-konto.

## 1. Förtroendemodell

Källan till klientadressen är `clientIp()` i `server/rate-limit.mjs`.

| Regel | Beteende | Kod |
|---|---|---|
| Ingen proxy betrodd (standard) | Adressen är socket-adressen. `X-Forwarded-For` ignoreras helt. | `clientIp()` |
| `TRUST_PROXY=1` | `X-Forwarded-For` läses från **höger**, på position `längd − TRUST_PROXY_HOPS`. Det är den adress den närmaste betrodda proxyn själv skrev. | `forwardedValue()` |
| Kedjan kortare än hoppantalet | Ingen adress kan fastställas → socket-adressen används. Det vänstra (klientstyrda) värdet används aldrig. | `forwardedValue()` returnerar `null` |
| Värdet är ingen giltig IP-literal | Ignoreras; socket-adressen används. | `normalizeIp()` |
| `TRUST_PROXY_HOPS` | Heltal 1–5. `MAX_TRUST_PROXY_HOPS = 5`. | `server/rate-limit.mjs` |
| `CF-Connecting-IP` | **Används aldrig.** Headern kan sättas av vem som helst och socket-adressen kan inte verifieras mot Cloudflares nät utan en aktuell CIDR-lista. | `clientIp()` kommentar |
| `X-Forwarded-Proto` | Läses bara när proxykedjan är betrodd, och bara värdet `https`/`http`. Styr `Secure`-cookien i `auto`-läget. | `forwardedProto()` |

### Caddy i kedjan (H3.6.94)

Appen ligger bakom Caddy (`deploy/Caddyfile`, `reverse_proxy 127.0.0.1:8080`).
Caddy sätter `X-Forwarded-For` själv. Enligt Caddys dokumentation ignoreras
inkommande `X-Forwarded-*` som standard (spoofingskydd); i äldre versioner
lämnas det inkommande värdet kvar och det nya läggs sist. I båda fallen är det
**sista** värdet den omedelbara peer-adressen, alltså Caddy själv eller, om
Cloudflare står framför, Cloudflares nod.

- **Utan Cloudflare:** klient → Caddy → app. Caddy skriver klientens adress,
och `TRUST_PROXY=1` + `TRUST_PROXY_HOPS=1` ger rätt adress. Det är den
konfiguration som är versionssatt i `deploy/env.production.example`.
- **Med Cloudflare framför Caddy:** den sista adressen är Cloudflares nod, inte
klienten. Alla klienter bakom samma nod delar då rate-limit. Åtgärden är att
låta Caddy lita på Cloudflares publicerade CIDR:er
(`servers { trusted_proxies … }`) och verifiera med en rad i access-loggen.
Att bara höja `TRUST_PROXY_HOPS` räcker inte: när Caddy har skrivit ett enda
värde finns ingen klientadress att läsa, oavsett hoppantal.

`deploy/Caddyfile` sätter medvetet ingen `trusted_proxies`, eftersom listan
måste underhållas och en inaktuell lista är värre än ingen. Lägg till den
**tillsammans med** Cloudflare-reglerna och verifiera hoppantalet mot den
riktiga topologin innan trafik släpps på.

### Vad som vägrar starta i produktion

`NODE_ENV=production` kör en fail-closed konfigurationskontroll i
`server/index.mjs` (rad ~119–210). Följande stoppar processen innan den lyssnar,
och testerna i `tests/security/production-config.test.mjs` verifierar varje fall:

- `NODE_ENV` saknas eller är okänt.
- `APP_ORIGIN` saknas, är inte `https`, innehåller sökväg eller inloggningsuppgifter.
- `COOKIE_SECURE=0`.
- `COOKIE_SECURE=auto` utan `TRUST_PROXY=1` (ingen `Secure`-cookie kan då sättas).
- `COOKIE_SAMESITE=none` (eller okänt värde).
- `COOKIE_PARTITIONED=1` (endast för inbäddade HTTPS-förhandsvisningar i utvecklingsläge).
- `TRUST_PROXY=1` utan `TRUST_PROXY_HOPS`, eller med hops utanför 1–5.
- `TRUST_CF_CONNECTING_IP=1`.
- `REQUIRE_EMAIL_VERIFICATION=0`, eller `=1` utan `RESEND_API_KEY`/`MAIL_FROM`.
- `RATE_LIMIT_STORE=memory` (gränsen skulle bli per process och nollställas vid omstart).
- `PAYMENT_RECONCILIATION=off` när Stripe är aktiverat.

## 2. Appens egna gränser (verifierade ur koden)

Räknarna ligger i SQLite-tabellen `rate_limits` (`RATE_LIMIT_STORE=sqlite`,
standard), så de överlever omstart och delas av processer som använder samma
databasfil. `RATE_LIMIT_DISABLED=1` fungerar bara utanför produktion.

H3.7.12 (M-1): den hårda 15-minutersspärren per e-postadress är borta. Fyra fel
på rad ger ingen fördröjning. Från och med det femte misslyckade försöket väntar
**bara det misslyckade svaret** i 60 sekunder; åtta fel ger 5 minuter och tolv fel
30 minuter. Ett lyckat försök svarar direkt och nollställer räknaren, så en
angripare kan aldrig låsa ute den som kan sitt lösenord. Högst 32 svar väntar
samtidigt; är kön full skickas 401 direkt. Väntan använder `setTimeout` och
blockerar inte event-loopen. `LOGIN_DELAY_SCALE` läses bara utanför produktion.

H3.7.13: en väntande inloggning lämnar tillbaka sin intagsplats innan väntan
börjar. Fyra väntande fel på ett konto kan därför inte längre ge rätt lösenord
`503`, och 18 väntande svar kan inte stänga hela intaget i 30 minuter. En klient
som kopplar ner avbryter sin egen väntan, och vid kontrollerad avstängning
avbryts alla väntande svar (`cancelAll`), så ingen timer håller kvar processen.
Scrypt-kön ger verifieringar hög prioritet, men ett väntande registrerings-
eller återställningsarbete får varannan plats, så ingen klass svälts ut.

IP-kontrollen ligger **före** verifieringen. Når den mjuka räknaren 50 får
därför alla klienter bakom samma IP 429 i upp till 15 minuter, även med rätt
lösenord. En lyckad inloggning nollställer räknaren bara innan taket är nått.
Den hårda räknaren (200) löper alltid hela fönstret. Det spelar stor roll bakom
skol-NAT, där många elever delar en publik adress.

| Väg | Nyckel | Gräns | Fönster | Svar | Kod |
|---|---|---|---|---|---|
| `POST /api/auth/login` | `login:fail:<sha256>` | kontoanknuten trappstegsfördröjning, ingen spärr (5→60 s, 8→5 min, 12→30 min) | 24 h | 401 efter fördröjningen | `server/login-delay.mjs` |
| `POST /api/auth/login` | `login:ip:<ip>` | 50 misslyckade (mjuk; nollställs av en lyckad inloggning **endast innan taket är nått**) | 15 min | 429 + `Retry-After` | `index.mjs` |
| `POST /api/auth/login` | `login:ip-hard:<ip>` | 200 misslyckade (hård; nollställs aldrig av en inloggning) | 15 min | 429 + `Retry-After` | `index.mjs` |
| `POST /api/auth/login` (förkontroll) | `login:ip:<ip>` | IP-spärren kontrolleras före verifiering | — | 429 | `guardLocked()` |
| `POST /api/auth/register` | `register:ip:<ip>` | 10 | 10 min | 429 | `index.mjs:1535` |
| `POST /api/auth/forgot` | `forgot:ip:<ip>` | 20 | 60 min | 429 | `index.mjs:1663` |
| `POST /api/auth/forgot` | `forgot:email:<sha256>` | 3 | 15 min | 429 | `index.mjs:1668` |
| `POST /api/auth/reset` | `reset:ip:<ip>` | 20 | 15 min | 429 | `index.mjs:1690` |
| `DELETE /api/auth/account` | `delete:user:<id>` | 5 | 15 min | 429 | `index.mjs:1726` |
| `POST /api/subscription/checkout` | `checkout:user:<id>` | 10 | 10 min | 429 | `index.mjs:3006` |
| `POST /api/uploads` | `upload:user:<id>` | 20 | 60 min | 429 | `index.mjs:2792` |
| `POST /api/chat` (AI) | konto + dag | 10/dag (gratis), 300/dag (premium mjukt tak), 20/min (premium) | — | 429 `AI_LIMIT`/`AI_RATE` | `server/plans.mjs:1553–1555` |
| Stripe webhook (misslyckanden) | event-nyckel | 120 | 10 min | pausas | `index.mjs:308` |
| `GET /api/admin/incidents` | admin-id | 120 | 15 min | 429 | `index.mjs:4030` |
| `GET /api/admin/incidents/:id` | admin-id | 240 | 15 min | 429 | `index.mjs:4069` |
| `POST /api/admin/incidents/:id` | admin-id | 60 | 15 min | 429 | `index.mjs:4080` |
| `POST /api/admin/reconciliation` | admin-id | 10 | 15 min | 429 | `index.mjs:4008` |

Utöver räknarna finns tre samtidighetsgränser (H3.6.70–H3.6.73):

| Skydd | Gräns | Svar | Fil |
|---|---|---|---|
| Auth-intag (admission) | 18 samtidiga, varav 12 lågprioriterade (register/reset), 4 per källa, 4 per konto (HMAC:ad nyckel) | 503 `SERVICE_BUSY`, `Retry-After: 2` | `server/auth-admission.mjs` |
| Auth-body-budget | 64 samtidiga kroppar, 48 lågprioriterade, 4 per källa | 503, `Retry-After: 1` | `server/auth-body-budget.mjs` |
| Scrypt-kö | 2 aktiva, 16 väntande, 5 s väntetid | 503, `Retry-After: 2` | `server/scrypt-queue.mjs` |

Auth-kroppar har dessutom 16 KiB tak och 10 s tidsgräns (408).

### Varför gränserna inte kan flyttas till kanten

Appens gränser är per konto/nyckel och kräver databasen (t.ex. 5 misslyckade
per e-postadress, 10 ordrar per konto). Edge-regler ser bara IP, väg och metod.
Edge ska därför vara **grövre och lösare** än appen: appen är den exakta
gränsen, edge skyddar mot volymattacker innan de når scrypt-kön.

## 3. Rekommenderade Cloudflare-regler

Utgångspunkt: en normal användare loggar in några gånger per dag, begär
återställning sällan och checkar ut en gång. Reglerna nedan ligger medvetet
över appens gränser så att en legitim användare aldrig möter edge först.

| Väg | Metod | Edge-gräns | Period | Åtgärd | Varför |
|---|---|---|---|---|---|
| `/api/auth/login` | POST | 30 | 1 min | block 60 s | Appen tillåter 5 misslyckade/15 min per konto och 50 per IP; 30/min fångar flood utan att störa inloggning. |
| `/api/auth/register` | POST | 10 | 1 min | block 60 s | Appen: 10/10 min per IP. Edge ska bara stoppa maskinell massregistrering. |
| `/api/auth/forgot` | POST | 10 | 1 min | managed challenge | Appen: 20/h per IP, 3/15 min per adress. |
| `/api/auth/reset` | POST | 10 | 1 min | block 60 s | Appen: 20/15 min per IP. |
| `/api/subscription/checkout` | POST | 10 | 1 min | managed challenge | Appen: 10/10 min per konto (kräver session). |
| `/api/auth/account` | DELETE | 3 | 1 h | block | Oåterkallelig handling; appen tillåter 5/15 min. |
| `/api/auth/*` | POST | 60 | 1 min | managed challenge | Skydd mot slow-body-flood: appens body-budget är 64 per process; edge ska hålla volymen lägre. |
| Alla | POST | 15 MB | — | block 413 | `MAX_UPLOAD = 15 MiB`; större kroppar avvisas ändå av appen. |

Maskinläsbar form: [`deploy/cloudflare-rate-limits.example.json`](../deploy/cloudflare-rate-limits.example.json).
Filen är ett **exempel** i Ruleset Engine-format och är inte validerad mot ett
riktigt konto.

## 4. Samspel edge ↔ app

1. **Ordning:** edge → Cloudflare → Caddy (TLS) → app. Edge ser den riktiga
   klientadressen i `CF-Connecting-IP`; appen ser Caddys adress och läser
   `X-Forwarded-For` från höger enligt `TRUST_PROXY_HOPS`. Caddy måste först
   lita på Cloudflares adresser, annars skriver Caddy Cloudflares nod som
   klientadress (se “Caddy i kedjan” ovan).
2. **Hoppantal:** utan Cloudflare är `TRUST_PROXY=1` och `TRUST_PROXY_HOPS=1`
   korrekt (klient → Caddy → app). Med Cloudflare framför Caddy räcker inte ett
   höjt hoppantal: konfigurera `trusted_proxies` i Caddy och verifiera sedan
   hoppantalet mot den riktiga kedjan. Felaktigt hoppantal gör att appen läser
   en klientstyrd adress eller proxyns adress – därför kontrolleras värdet vid
   start och taket är 5.
3. **Edge måste vara lösare.** Om edge tillåter färre förfrågningar än appen
   flyttas den verkliga gränsen till edge, och en användare som råkar ut för den
   får ett Cloudflare-svar i stället för appens `Retry-After`. Det gör också
   felsökning svårare.
4. **Process-lokala gränser.** Admission, body-budget och scrypt-kö gäller per
   process. Två instanser ger dubbla tak (se
   [`multi-instance-policy.md`](multi-instance-policy.md)). Räknarna i
   `rate_limits` delas bara om instanserna delar samma SQLite-fil, vilket inte
   är en säker driftform över flera värdar.
5. **Konsekvens för edge:** edge-reglerna är det enda skyddet som gäller hela
   tjänsten oberoende av antal instanser. De ska därför finnas även om appens
   gränser är striktare per användare.

## 5. Övriga skydd som hör ihop med proxyn

- **CSRF/same-origin:** `sameOrigin()` (`index.mjs` ~515) avvisar
  `Sec-Fetch-Site: cross-site` och `same-site`, kräver `Origin`/`Referer` som
  matchar `Host`/`X-Forwarded-Host`/`APP_ORIGINS`, och kräver
  `X-Requested-With: studyreward` när ingen webbläsarattestering finns.
- **Host-validering:** ogiltig eller saknad `Host` ger 400 `BAD_HOST`
  (`index.mjs` ~5881).
- **Cookies:** `HttpOnly`, `SameSite=Lax` (standard), `Secure` när
  `COOKIE_SECURE=1` eller `auto` bakom betrodd TLS-proxy. Appen sätter HSTS
  `max-age=15552000` när förfrågan är HTTPS; Caddy skriver över det med
  `max-age=31536000; includeSubDomains` (ett enda fält, se `deploy/Caddyfile`).
- **Origin för länkar:** `APP_ORIGIN` används för verifierings-, återställnings-
  och betalningslänkar. `Host`-headern används aldrig för att bygga dem.

## 6. NOT VERIFIED

- Inget Cloudflare-konto finns i den här miljön. Inga regler har skapats,
  testats eller validerats mot ett riktigt edge.
- Den faktiska proxykedjan (antal hopp, `X-Forwarded-For`-format, TLS-terminering)
  är inte känd; `TRUST_PROXY_HOPS` måste verifieras mot den riktiga topologin.
- Edge-reglernas exakta syntax (Ruleset Engine-fält) är inte validerad mot
  Cloudflares API.
- Inga lasttester har körts genom en riktig proxy; mätningarna i
  `docs/monitoring.md` är direkta mot appen.
