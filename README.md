# LivingLifeHereNow Website

Plain static **HTML + CSS + vanilla JavaScript** website for **LivingLifeHereNow** — no React, no TypeScript, and no build step required.

## Static files ready for GitHub Pages

Upload these files directly to the root of your GitHub repository (or push the repo as-is):

- `index.html` — Home page (company message, 3 apps, privacy links, setup QR codes, click-to-play setup videos, and interactive FAQ)
- `privacy.html` — Privacy policies for all three apps with direct anchor links:
  - `privacy.html#livelifelock`
  - `privacy.html#minimalist-browser`
  - `privacy.html#contacts-manager`
- `style.css` — Full stylesheet
- `script.js` — Lightweight vanilla JavaScript (mobile menu, copy email, FAQ filter/accordion, privacy policy tab switcher, click-to-play YouTube embed)
- `images/` — Editorial photography and `livelifelock-setup-thumb.jpg`
- `.nojekyll` — Tells GitHub Pages to serve the raw files directly

## LiveLifeLock Setup Video (Live)

The 3:45 LiveLifeLock setup video is embedded directly on `index.html` using the privacy-enhanced YouTube player (`data-youtube-id="R17yqLvZ99o"`):

- **Direct YouTube link:** `https://youtu.be/R17yqLvZ99o`
- **Website setup video link (recommended for the app — calm, distraction-free):**
  `https://livinglifeherenow.github.io/LivingLifeHereNow/#livelifelock-setup`

## Linking the Setup Video Inside the LiveLifeLock Android App

Use a lightweight clickable thumbnail (`images/livelifelock-setup-thumb.jpg`) instead of an in-app video player so your APK stays small and simple:

```kotlin
val setupVideoUrl = "https://livinglifeherenow.github.io/LivingLifeHereNow/#livelifelock-setup"
thumbnailCard.setOnClickListener {
    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(setupVideoUrl)))
}
```
