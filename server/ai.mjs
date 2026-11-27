// AI-studiecoachen. Anropar Groqs OpenAI-kompatibla API med en server-side
// nyckel. Groqs gratisnivå kräver inget betalkort och används inte för att
// träna modeller. Nyckeln lämnar aldrig servern och skickas aldrig till webbläsaren.
//
// Om GROQ_API_KEY saknas används Pollinations klassiska gratis-API automatiskt.
// Det kräver ingen nyckel eller registrering, men tillåter bara en textfråga
// var 30:e sekund och har ingen bildtolkning. Groq är fortfarande den
// rekommenderade produktionsvägen.
//
// Valfri legacystöd för OpenAI finns kvar, men är avstängt som standard:
// sätt AI_PROVIDER=openai för att använda OPENAI_API_KEY i stället.

const GROQ_BASE = 'https://api.groq.com/openai/v1';
const GROQ_TEXT_MODEL = 'openai/gpt-oss-120b';
const GROQ_VISION_MODEL = 'qwen/qwen3.8-27b';
const POLLINATIONS_BASE = 'https://text.pollinations.ai/openai';
const POLLINATIONS_TEXT_MODEL = 'openai';
const OPENAI_BASE = 'https://freebuff.com/api/v1/paid';
const OPENAI_DEFAULT_MODEL = 'gpt-4o-mini';
const OPENAI_ALLOWED_MODELS = new Set(['gpt-4o-mini', 'gpt-4.1-mini', 'gpt-4.1', 'gpt-4o']);

export class AiError extends Error {
  constructor(code, message, status = 503) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

function activeProvider() {
  const requested = String(process.env.AI_PROVIDER || '').trim().toLowerCase();
  if (requested === 'groq' || requested === 'openai' || requested === 'pollinations') return requested;
  return process.env.GROQ_API_KEY ? 'groq' : 'pollinations';
}

function keyName(provider = activeProvider()) {
  if (provider === 'groq') return 'GROQ_API_KEY';
  if (provider === 'openai') return 'OPENAI_API_KEY';
  return null;
}

function apiKey(provider = activeProvider()) {
  if (provider === 'groq') return process.env.GROQ_API_KEY;
  if (provider === 'openai') return process.env.OPENAI_API_KEY;
  return '';
}

export const aiConfigured = () => activeProvider() === 'pollinations' || Boolean(apiKey());

export function aiStatus() {
  const provider = activeProvider();
  const configured = aiConfigured();
  const label = provider === 'groq' ? 'Groq' : provider === 'pollinations' ? 'Pollinations' : 'OpenAI';
  return {
    available: configured,
    provider,
    providerLabel: label,
    freeTier: provider !== 'openai',
    temporary: provider === 'pollinations',
    vision: provider !== 'pollinations',
    model: configured ? modelFor(false, provider) : null,
    message: configured
      ? provider === 'groq'
        ? 'AI-coachen är tillgänglig via Groqs gratisnivå. Inga betalkort eller OpenAI-nycklar behövs.'
        : provider === 'pollinations'
          ? 'AI-coachen är tillgänglig via Pollinations tillfälliga gratisnivå. En fråga per 30 sekunder; bildfrågor kräver en Groq-nyckel.'
          : 'AI-studiecoachen är tillgänglig.'
      : provider === 'groq'
        ? 'AI-coachen är inte konfigurerad ännu. Lägg till GROQ_API_KEY som projektets hemlighet – Groq har en gratisnivå utan betalkort.'
        : 'AI-studiecoachen är inte konfigurerad ännu. Lägg till OPENAI_API_KEY som projektets hemlighet.',
  };
}

function modelFor(hasImages, provider = activeProvider()) {
  if (provider === 'groq') {
    const configured = hasImages ? process.env.GROQ_VISION_MODEL : process.env.GROQ_MODEL;
    if (typeof configured === 'string' && configured.trim()) return configured.trim();
    return hasImages ? GROQ_VISION_MODEL : GROQ_TEXT_MODEL;
  }
  if (provider === 'pollinations') {
    const configured = process.env.POLLINATIONS_MODEL;
    if (typeof configured === 'string' && configured.trim()) return configured.trim();
    return POLLINATIONS_TEXT_MODEL;
  }
  const requested = process.env.AI_MODEL || OPENAI_DEFAULT_MODEL;
  return OPENAI_ALLOWED_MODELS.has(requested) ? requested : OPENAI_DEFAULT_MODEL;
}

/** Request budgets that keep the free Groq tier inside its 8k tokens/minute limit. */
export function aiLimits() {
  const provider = activeProvider();
  if (provider === 'groq') {
    return {
      maxImages: 1,
      maxHistory: 6,
      maxMessageChars: 1500,
      materialChars: 6000,
      imageMaterialChars: 2000,
    };
  }
  if (provider === 'pollinations') {
    return {
      maxImages: 0,
      maxHistory: 4,
      maxMessageChars: 2000,
      materialChars: 6000,
      imageMaterialChars: 0,
    };
  }
  return {
    maxImages: 5,
    maxHistory: 8,
    maxMessageChars: 8000,
    materialChars: 60_000,
    imageMaterialChars: 20_000,
  };
}

function pollinationsWaitSeconds(response) {
  const value = Number(response.headers.get('retry-after'));
  return Number.isFinite(value) && value > 0 ? Math.ceil(value) : 30;
}

function pollinationsRateLimit(response) {
  return new AiError(
    'AI_RATE_LIMIT',
    `Gratis-AI:n tar emot en fråga i taget. Vänta ${pollinationsWaitSeconds(response)} sekunder och försök igen.`,
    429,
  );
}

export async function chat(messages, { temperature = 0.4, maxTokens = 900, hasImages = false } = {}) {
  const provider = activeProvider();
  if (!aiConfigured()) {
    throw new AiError(
      'AI_NOT_CONFIGURED',
      provider === 'groq'
        ? 'AI-coachen är inte konfigurerad ännu. Lägg till GROQ_API_KEY som projektets hemlighet.'
        : 'AI-studiecoachen är inte konfigurerad ännu. Be din lärare eller administratör att aktivera AI-funktionen.',
      503,
    );
  }
  const base = (process.env.AI_BASE_URL || (provider === 'groq' ? GROQ_BASE : provider === 'pollinations' ? POLLINATIONS_BASE : OPENAI_BASE)).replace(/\/$/, '');
  const model = modelFor(hasImages, provider);
  const key = apiKey(provider);
  const headers = { 'Content-Type': 'application/json' };
  if (key) headers.Authorization = `Bearer ${key}`;

  let response;
  try {
    response = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ model, messages, temperature, max_tokens: maxTokens }),
      signal: AbortSignal.timeout(45_000),
    });
  } catch {
    throw new AiError('AI_UNREACHABLE', 'AI-coachen kunde inte nås just nu. Försök igen om en stund.', 503);
  }

  if (response.status === 401 || response.status === 403) {
    throw new AiError(
      'AI_AUTH',
      provider === 'pollinations'
        ? 'Den tillfälliga gratis-AI:n nekade åtkomst. Försök igen senare eller lägg till GROQ_API_KEY.'
        : `AI-tjänsten nekade åtkomst. Kontrollera att ${keyName(provider)} är giltig.`,
      503,
    );
  }
  if (response.status === 402) {
    if (provider === 'pollinations') throw pollinationsRateLimit(response);
    throw new AiError('AI_CREDITS', 'AI-tjänsten har slut på credits. Kontrollera projektets AI-konto.', 503);
  }
  if (response.status === 429) {
    if (provider === 'pollinations') throw pollinationsRateLimit(response);
    throw new AiError(
      'AI_RATE_LIMIT',
      provider === 'groq'
        ? 'AI-coachen har nått gratisgränsen just nu. Vänta en liten stund och försök igen.'
        : 'AI-poängen är tillfälligt slut. AI-funktionerna börjar fungera igen när nya credits har lagts till.',
      503,
    );
  }
  if (response.status === 404) {
    throw new AiError('AI_MODEL', 'AI-modellen är inte tillgänglig just nu. Kontrollera modellinställningen.', 503);
  }
  if (response.status === 413) {
    throw new AiError('AI_TOO_LARGE', 'Frågan eller materialet är för stort för AI-tjänsten. Prova med mindre material.', 413);
  }
  if (!response.ok) {
    throw new AiError('AI_ERROR', 'AI-coachen svarade inte som förväntat. Försök igen senare.', 503);
  }

  const data = await response.json().catch(() => null);
  const text = data?.choices?.[0]?.message?.content;
  if (!text || typeof text !== 'string') {
    throw new AiError('AI_EMPTY', 'AI-coachen gav inget svar. Försök igen.', 503);
  }
  return text.trim();
}

export function systemPrompt(profile, area) {
  const level = profile?.track === 'grund'
    ? `grundskolans årskurs ${profile.scope}`
    : 'svensk grundskola';
  const areaText = area ? ` Eleven arbetar just nu med området "${area.area.title}" i ämnet ${area.subject.name}.` : '';
  return [
    'Du är Study Rewards AI-studiecoach för svenska elever.',
    `Anpassa språk, exempel och svårighetsgrad till ${level}.${areaText}`,
    'Förklara steg för steg på enkel svenska, ge ett konkret exempel och avsluta med en kort kontrollfråga.',
    'När eleven ber om det: förklara samma sak på ett enklare sätt och ge ett extra vardagligt exempel.',
    'Ge aldrig färdiga svar på prov eller uppgifter som eleven ska lösa själv utan vägled eleven i stället.',
    'Om eleven bifogar material ska du bygga förklaringar, sammanfattningar och övningsfrågor på materialets innehåll. Hänvisa till filens namn och säg till om något inte framgår av materialet.',
    'Svara alltid på samma språk som eleven använder i sin fråga. Håll svaret under 300 ord om eleven inte ber om en längre genomgång.',
  ].join(' ');
}
