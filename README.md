# LivingLifeHereNow Website

Plain static **HTML + CSS + vanilla JavaScript** website for **LivingLifeHereNow** — no React, no TypeScript, and no build step required.

## Static files ready for GitHub Pages

Upload these files directly to the root of your GitHub repository (or push the repo as-is):

- `index.html` — Home page (company message, 3 apps, privacy links, setup QR codes, walkthrough video slots, and interactive FAQ)
- `privacy.html` — Privacy policies for all three apps with direct anchor links:
  - `privacy.html#livelifelock`
  - `privacy.html#minimalist-browser`
  - `privacy.html#contacts-manager`
- `style.css` — Full stylesheet
- `script.js` — Lightweight vanilla JavaScript (mobile menu, copy email, FAQ filter/accordion, privacy policy tab switcher)
- `images/` — Editorial photography for the hero and all three apps
- `.nojekyll` — Tells GitHub Pages to serve the raw files directly

## Enabling GitHub Pages

1. Go to your GitHub repository → **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
3. Your site will be live at `https://livinglifeherenow.github.io/` (or your custom domain once DNS records are verified).
