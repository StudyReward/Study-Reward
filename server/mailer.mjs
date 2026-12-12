// E-postutskick för e-postverifiering och lösenordsåterställning.
//
// Använder Resend (https://resend.com) över HTTPS, vilket inte kräver någon
// extra npm-beroende. Konfigureras med RESEND_API_KEY och MAIL_FROM. Utan dem
// stängs utskicken av: appen fungerar som vanligt men inga mejl skickas, och
// anropande kod får { sent: false, reason: 'NOT_CONFIGURED' }.
//
// Varken mottagare eller token loggas – loggen ska inte kunna användas för att
// komma åt konton.

const apiKey = () => String(process.env.RESEND_API_KEY || '').trim();
const fromAddress = () => String(process.env.MAIL_FROM || '').trim();

export const mailConfigured = () => Boolean(apiKey() && fromAddress());

// H3.7.11: testsviten pekar mot en lokal attrapp, så att både lyckat och
// misslyckat utskick kan prövas utan nätverk. Adressen används bara när
// NODE_ENV är exakt "test"; i drift gäller alltid api.resend.com.
const endpoint = () => (process.env.NODE_ENV === 'test' && process.env.RESEND_API_BASE
  ? `${String(process.env.RESEND_API_BASE).replace(/\/+$/, '')}/emails`
  : 'https://api.resend.com/emails');

export async function sendMail({ to, subject, text }) {
  if (!mailConfigured()) return { sent: false, reason: 'NOT_CONFIGURED' };
  try {
    const response = await fetch(endpoint(), {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from: fromAddress(), to: [to], subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`E-post: utskicket misslyckades (HTTP ${response.status}).`);
      return { sent: false, reason: 'FAILED' };
    }
    return { sent: true };
  } catch (caught) {
    // Typen i en catch är unknown. Samma text som förut: felmeddelandet när
    // värdet är ett Error, annars värdets strängform.
    console.error('E-post: kunde inte nå tjänsten.', caught instanceof Error ? caught.message : caught);
    return { sent: false, reason: 'UNREACHABLE' };
  }
}
