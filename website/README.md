# StudyReward – fristående informationssida

Den här katalogen är en egen, statisk sida. Den använder inga filer från appen
och har ingen koppling till server, databas, inloggning eller betalning.

## Filer

| Fil | Innehåll |
|---|---|
| `index.html` | Sidan |
| `styles.css` | All styling (pembe, vit, bordo) |
| `script.js` | Endast meny och årtal |
| `assets/logo.png` | Logotyp, exakt kopia av `public/assets/logo.png` (favicon) |
| `assets/logo-cropped.png` | Samma logotyp med vit marginal bortskuren, används i sidan |

Sidan kan öppnas direkt från filsystemet eller via vilken statisk webbserver som
helst. Inga byggsteg och inga beroenden finns.

## Publicera med GitHub Pages

1. Gå till **Settings → Pages** i GitHub.
2. Välj **Deploy from a branch**.
3. Välj branch `website-restore` och mappen `/website`.
4. Spara. Adressen blir `https://<användare>.github.io/Study-Reward/`.

## Regler för innehållet

- Poäng kommer från rätta svar, aldrig från tid.
- Inga partnerskap eller rabatter beskrivs som aktiva.
- Inga inloggnings- eller registreringsknappar.
