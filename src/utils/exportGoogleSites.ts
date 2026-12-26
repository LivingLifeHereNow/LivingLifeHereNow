import { THEME_PALETTES } from '../data/defaultSiteConfig';
import { AppEntry, PrivacyPolicyDoc, SiteConfig } from '../types/site';
import { getVideoEmbedUrl, imageUrlToEmbeddedDataUrl, sanitizeUrl } from './media';
import { generateQrSvg } from './qr';

export type ExportScope =
  | { type: 'full' }
  | { type: 'home' }
  | { type: 'apps' }
  | { type: 'setup' }
  | { type: 'privacy'; appId: string };

function esc(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildFallbackArt(title: string, accent: string, accentSoft: string): string {
  return `<div class="img-fallback" style="background:${accentSoft};color:${accent};">
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3"></rect>
      <circle cx="8.5" cy="8.5" r="1.5"></circle>
      <path d="M21 15l-5-5L5 21"></path>
    </svg>
    <span>${esc(title)}</span>
  </div>`;
}

function buildImageTag(
  resolvedSrc: string | null,
  alt: string,
  title: string,
  accent: string,
  accentSoft: string
): string {
  const safe = resolvedSrc ? sanitizeUrl(resolvedSrc, true) : '';
  const isLocalOnly = safe.startsWith('/src/');
  if (!safe || isLocalOnly) {
    return buildFallbackArt(title, accent, accentSoft);
  }
  return `<img src="${esc(safe)}" alt="${esc(alt)}" referrerpolicy="no-referrer" loading="lazy" />`;
}

function renderPolicyArticle(policy: PrivacyPolicyDoc): string {
  const permsHtml =
    policy.permissions.length > 0
      ? `<div class="policy-block">
          <h3>Permissions overview</h3>
          <div class="perm-table">
            ${policy.permissions
              .map(
                (p) => `<div class="perm-row">
                  <div class="perm-name">${esc(p.name)}</div>
                  <div class="perm-purpose">${esc(p.purpose)}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>`
      : '';

  const sectionsHtml = policy.sections
    .map(
      (s) => `<div class="policy-block">
        <h3>${esc(s.heading)}</h3>
        <p>${esc(s.body)}</p>
      </div>`
    )
    .join('');

  return `<article class="policy-doc">
    <div class="meta-line">
      <span>Privacy Policy</span>
      <span>·</span>
      <span>Developer: ${esc(policy.developerName)}</span>
      <span>·</span>
      <span>Last updated ${esc(policy.effectiveDate)}</span>
    </div>
    <h2 class="policy-title">${esc(policy.appName)}</h2>
    <p class="policy-summary">${esc(policy.summary)}</p>
    ${permsHtml}
    ${sectionsHtml}
    <div class="policy-footer">
      Questions regarding this policy may be sent to
      <a href="mailto:${esc(policy.contactEmail)}">${esc(policy.contactEmail)}</a>.
    </div>
  </article>`;
}

function renderAppCard(
  app: AppEntry,
  index: number,
  imgSrc: string | null,
  accent: string,
  accentSoft: string
): string {
  const safePlayUrl = sanitizeUrl(app.playStoreUrl);
  const storeAction = safePlayUrl
    ? `<a class="btn-secondary" href="${esc(safePlayUrl)}" target="_blank" rel="noopener noreferrer">Open on Google Play</a>`
    : `<span class="quiet-note">Google Play link ready to add</span>`;

  return `<article class="app-row">
    <div class="app-media">
      ${buildImageTag(imgSrc, app.imageAlt, app.shortName, accent, accentSoft)}
    </div>
    <div class="app-body">
      <div class="meta-line">
        <span>0${index + 1}. ${esc(app.category)}</span>
        <span>·</span>
        <span>${esc(app.platform)}</span>
        <span>·</span>
        <span>${esc(app.status)}</span>
      </div>
      <h3>${esc(app.name)}</h3>
      <p class="app-tagline">${esc(app.tagline)}</p>
      <p class="app-desc">${esc(app.description)}</p>
      <ul class="app-highlights">
        ${app.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
      </ul>
      <div class="app-actions">
        ${storeAction}
      </div>
    </div>
  </article>`;
}

export interface ExportOptions {
  embedPhotos: boolean;
}

export async function generateGoogleSitesHtml(
  config: SiteConfig,
  scope: ExportScope,
  options: ExportOptions
): Promise<string> {
  const palette = THEME_PALETTES[config.themeId] || THEME_PALETTES.pine;

  // Optionally inline images as JPEG data URLs so exported Google Sites embeds work standalone
  const resolvedHeroImg = options.embedPhotos
    ? await imageUrlToEmbeddedDataUrl(config.heroImageUrl, 1200, 0.78)
    : sanitizeUrl(config.heroImageUrl, true);

  const resolvedAppImgs: Record<string, string | null> = {};
  if (scope.type === 'full' || scope.type === 'apps') {
    for (const app of config.apps) {
      resolvedAppImgs[app.id] = options.embedPhotos
        ? await imageUrlToEmbeddedDataUrl(app.imageUrl, 860, 0.76)
        : sanitizeUrl(app.imageUrl, true);
    }
  }

  // Generate inline SVG QR codes for setup hub
  const qrSvgs: Record<string, string> = {};
  if ((scope.type === 'full' || scope.type === 'setup') && config.visibility.showQrCodes) {
    for (const qr of config.qrCodes) {
      qrSvgs[qr.id] = await generateQrSvg(qr.targetUrl, palette.ink, '#FFFFFF', 164);
    }
  }

  const showHome = scope.type === 'full' || scope.type === 'home';
  const showApps = scope.type === 'full' || scope.type === 'apps';
  const showSetup = scope.type === 'full' || scope.type === 'setup';
  const showPrivacy = scope.type === 'full' || scope.type === 'privacy';

  const heroSectionHtml = showHome
    ? `<section class="hero">
        <div class="hero-copy">
          <div class="meta-line">${esc(config.heroKicker)}</div>
          <h1>${esc(config.heroHeadline)}</h1>
          <p class="lead">${esc(config.heroSubheadline)}</p>
          <div class="hero-actions">
            ${
              scope.type === 'full'
                ? `<button type="button" class="btn-primary" onclick="showTab('apps')">${esc(config.heroCtaLabel)}</button>`
                : `<a class="btn-primary" href="#apps">${esc(config.heroCtaLabel)}</a>`
            }
            <a class="text-link" href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a>
          </div>
        </div>
        <div class="hero-media">
          ${buildImageTag(resolvedHeroImg, config.heroImageAlt, config.brandName, palette.accent, palette.accentSoft)}
        </div>
      </section>
      <section class="mission">
        <div class="section-grid">
          <div class="section-label">Our message</div>
          <div>
            <h2>${esc(config.missionHeading)}</h2>
            ${config.missionBody.map((p) => `<p class="body-p">${esc(p)}</p>`).join('')}
            <p class="mission-note">${esc(config.missionStatement)}</p>
          </div>
        </div>
      </section>
      ${
        config.visibility.showPrinciples
          ? `<section class="principles">
              ${config.principles
                .map(
                  (pr) => `<div class="principle-item">
                    <h3>${esc(pr.title)}</h3>
                    <p>${esc(pr.description)}</p>
                  </div>`
                )
                .join('')}
            </section>`
          : ''
      }`
    : '';

  const appsSectionHtml =
    showApps && config.visibility.showApps
      ? `<section id="apps" class="apps-section">
          <div class="section-head">
            <div class="meta-line">Solutions</div>
            <h2>Tools built for calmer living</h2>
            <p class="sub">Three focused apps created by ${esc(config.brandName)} to reduce distraction and simplify switching to a feature phone.</p>
          </div>
          <div class="apps-list">
            ${config.apps
              .map((app, idx) =>
                renderAppCard(app, idx, resolvedAppImgs[app.id] || null, palette.accent, palette.accentSoft)
              )
              .join('')}
          </div>
          ${
            config.visibility.showTransitionNote
              ? `<div class="transition-band">
                  <h3>${esc(config.transitionHeading)}</h3>
                  <p>${esc(config.transitionBody)}</p>
                </div>`
              : ''
          }
        </section>`
      : '';

  const privacySectionHtml = showPrivacy
    ? scope.type === 'privacy'
      ? (() => {
          const policy =
            config.privacyPolicies.find((p) => p.appId === scope.appId) ||
            config.privacyPolicies[0];
          return policy ? `<section class="privacy-section">${renderPolicyArticle(policy)}</section>` : '';
        })()
      : `<section class="privacy-section">
          <div class="section-head">
            <div class="meta-line">Transparency &amp; Play Store compliance</div>
            <h2>Privacy Policies</h2>
            <p class="sub">Select any app below to view its full privacy policy, permission notes, and contact details.</p>
          </div>
          <div class="seg-tabs" role="tablist" aria-label="Choose app privacy policy">
            ${config.privacyPolicies
              .map(
                (p, idx) => `<button type="button" role="tab" class="seg-btn ${idx === 0 ? 'active' : ''}" data-policy-btn="${esc(p.appId)}" onclick="selectPolicy('${esc(p.appId)}')">${esc(p.appName)}</button>`
              )
              .join('')}
          </div>
          ${config.privacyPolicies
            .map(
              (p, idx) => `<div class="policy-panel ${idx === 0 ? 'active' : ''}" data-policy-panel="${esc(p.appId)}">
                ${renderPolicyArticle(p)}
              </div>`
            )
            .join('')}
        </section>`
    : '';

  const qrHtml = config.visibility.showQrCodes
    ? `<div class="sub-block">
        <div class="block-head">
          <h3>Setup QR Codes</h3>
          <p>Scan to jump directly to app downloads and future setup walkthroughs.</p>
        </div>
        <div class="qr-grid">
          ${config.qrCodes
            .map(
              (qr) => `<div class="qr-card">
                <div class="qr-frame ${qr.comingSoon ? 'is-soon' : ''}">
                  ${qrSvgs[qr.id] || ''}
                  ${qr.comingSoon ? `<div class="qr-soon-note">Coming soon</div>` : ''}
                </div>
                <div class="qr-title">${esc(qr.label)}</div>
                <div class="qr-sub">${esc(qr.subtitle)}</div>
              </div>`
            )
            .join('')}
        </div>
      </div>`
    : '';

  const videosHtml = config.visibility.showVideos
    ? `<div class="sub-block">
        <div class="block-head">
          <h3>Setup &amp; Usage Videos</h3>
          <p>Short walkthroughs explaining how to copy contacts to SIM, lock distractions, and browse calmly.</p>
        </div>
        <div class="video-grid">
          ${config.videos
            .map((v) => {
              const embedUrl = !v.comingSoon ? getVideoEmbedUrl(v.videoUrl) : null;
              return `<div class="video-card">
                <div class="video-frame">
                  ${
                    embedUrl
                      ? `<iframe src="${esc(embedUrl)}" title="${esc(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
                      : `<div class="video-placeholder">
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"></circle>
                            <polygon points="10 8 16 12 10 16 10 8"></polygon>
                          </svg>
                          <span>Video walkthrough coming soon</span>
                        </div>`
                  }
                </div>
                <div class="meta-line" style="margin-top:12px;">${esc(v.duration)}</div>
                <div class="video-title">${esc(v.title)}</div>
                <p class="video-desc">${esc(v.description)}</p>
              </div>`;
            })
            .join('')}
        </div>
      </div>`
    : '';

  const faqHtml = config.visibility.showFaq
    ? `<div class="sub-block">
        <div class="block-head">
          <h3>Frequently Asked Questions</h3>
          <p>Common questions about digital wellbeing, copying contacts to SIM cards, and feature phone transitions.</p>
        </div>
        <div class="faq-list">
          ${config.faqs
            .map(
              (f) => `<details class="faq-item">
                <summary>
                  <span>${esc(f.question)}</span>
                  <span class="faq-cat">${esc(f.category)}</span>
                </summary>
                <p>${esc(f.answer)}</p>
              </details>`
            )
            .join('')}
        </div>
      </div>`
    : '';

  const setupSectionHtml = showSetup
    ? `<section class="setup-section">
        <div class="section-head">
          <div class="meta-line">Setup &amp; support</div>
          <h2>Guides, QR Codes &amp; FAQ</h2>
          <p class="sub">Everything new users need to install, transition to a simpler phone, and find answers quickly.</p>
        </div>
        ${qrHtml}
        ${videosHtml}
        ${faqHtml}
      </section>`
    : '';

  const pageTitle =
    scope.type === 'privacy'
      ? `${config.privacyPolicies.find((p) => p.appId === scope.appId)?.appName || config.brandName} — Privacy Policy`
      : scope.type === 'apps'
      ? `${config.brandName} — Our Apps`
      : scope.type === 'setup'
      ? `${config.brandName} — Setup, QR Codes & FAQ`
      : `${config.brandName} — Digital Wellbeing Apps`;

  const topNavHtml =
    scope.type === 'full'
      ? `<header class="site-header">
          <a href="#top" class="brand" onclick="showTab('home'); return false;">${esc(config.brandName)}</a>
          <nav class="site-nav" aria-label="Primary navigation">
            <button type="button" class="nav-link active" data-tab-btn="home" onclick="showTab('home')">Home</button>
            <button type="button" class="nav-link" data-tab-btn="apps" onclick="showTab('apps')">Apps</button>
            <button type="button" class="nav-link" data-tab-btn="privacy" onclick="showTab('privacy')">Privacy Policies</button>
            <button type="button" class="nav-link" data-tab-btn="setup" onclick="showTab('setup')">Setup &amp; FAQ</button>
          </nav>
          <a href="mailto:${esc(config.contactEmail)}" class="header-cta">Contact</a>
        </header>`
      : '';

  const mainContentHtml =
    scope.type === 'full'
      ? `<div class="tab-panel active" data-tab-panel="home">${heroSectionHtml}</div>
         <div class="tab-panel" data-tab-panel="apps">${appsSectionHtml}</div>
         <div class="tab-panel" data-tab-panel="privacy">${privacySectionHtml}</div>
         <div class="tab-panel" data-tab-panel="setup">${setupSectionHtml}</div>`
      : `${heroSectionHtml}${appsSectionHtml}${privacySectionHtml}${setupSectionHtml}`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(pageTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --canvas: ${palette.canvas};
      --surface: ${palette.surface};
      --border: ${palette.border};
      --ink: ${palette.ink};
      --muted: ${palette.muted};
      --accent: ${palette.accent};
      --accent-hover: ${palette.accentHover};
      --accent-soft: ${palette.accentSoft};
      --accent-text: ${palette.accentText};
    }
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--canvas);
      color: var(--ink);
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 16px;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }
    h1, h2, h3 {
      font-family: "Fraunces", Georgia, serif;
      font-weight: 500;
      letter-spacing: -0.02em;
      line-height: 1.15;
      margin: 0;
      text-wrap: balance;
    }
    p { margin: 0; }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
    .site-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      padding: 20px 0;
      border-bottom: 1px solid var(--border);
      flex-wrap: wrap;
    }
    .brand {
      font-family: "Fraunces", Georgia, serif;
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--ink);
      white-space: nowrap;
      text-decoration: none;
    }
    .site-nav { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
    .nav-link {
      background: none;
      border: 0;
      padding: 4px 0;
      font: inherit;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--muted);
      cursor: pointer;
      white-space: nowrap;
      border-bottom: 2px solid transparent;
      transition: color 0.15s ease, border-color 0.15s ease;
    }
    .nav-link:hover, .nav-link.active { color: var(--ink); border-color: var(--accent); }
    .header-cta {
      display: inline-flex;
      align-items: center;
      padding: 9px 18px;
      border-radius: 8px;
      background: var(--accent);
      color: #FFFFFF;
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
      text-decoration: none;
    }
    .header-cta:hover { background: var(--accent-hover); text-decoration: none; }
    .meta-line {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.8125rem;
      color: var(--muted);
      margin-bottom: 12px;
    }
    .hero {
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      gap: 48px;
      align-items: stretch;
      padding: 56px 0;
      border-bottom: 1px solid var(--border);
    }
    .hero-copy { display: flex; flex-direction: column; justify-content: center; }
    .hero h1 { font-size: clamp(2.2rem, 4vw, 3.4rem); margin-bottom: 20px; }
    .lead { font-size: 1.0625rem; color: var(--muted); max-width: 52ch; margin-bottom: 28px; }
    .hero-actions { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      padding: 12px 24px;
      background: var(--accent);
      color: #FFFFFF;
      border: 0;
      border-radius: 8px;
      font: inherit;
      font-size: 0.9375rem;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      text-decoration: none;
    }
    .btn-primary:hover { background: var(--accent-hover); text-decoration: none; }
    .btn-secondary {
      display: inline-flex;
      align-items: center;
      padding: 9px 18px;
      background: var(--surface);
      color: var(--ink);
      border: 1px solid var(--border);
      border-radius: 8px;
      font: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
      text-decoration: none;
    }
    .btn-secondary:hover { background: var(--accent-soft); text-decoration: none; }
    .text-link { font-size: 0.9rem; font-weight: 500; color: var(--muted); }
    .hero-media {
      border-radius: 12px;
      overflow: hidden;
      background: var(--accent-soft);
      min-height: 300px;
    }
    .hero-media img, .app-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .img-fallback {
      width: 100%;
      height: 100%;
      min-height: 240px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 0.9rem;
      font-weight: 500;
      padding: 24px;
      text-align: center;
    }
    .mission { padding: 56px 0; border-bottom: 1px solid var(--border); }
    .section-grid { display: grid; grid-template-columns: 200px 1fr; gap: 32px; }
    .section-label { font-size: 0.875rem; color: var(--muted); padding-top: 6px; }
    .mission h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); margin-bottom: 20px; max-width: 24ch; }
    .body-p { color: var(--muted); max-width: 65ch; margin-bottom: 16px; }
    .mission-note {
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
      font-family: "Fraunces", Georgia, serif;
      font-size: 1.15rem;
      color: var(--ink);
      max-width: 56ch;
    }
    .principles {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
      padding: 48px 0;
    }
    .principle-item h3 { font-size: 1.15rem; margin-bottom: 10px; }
    .principle-item p { font-size: 0.9375rem; color: var(--muted); }
    .section-head { padding: 48px 0 32px; max-width: 64ch; }
    .section-head h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); margin-bottom: 12px; }
    .sub { color: var(--muted); font-size: 1rem; }
    .apps-list { display: flex; flex-direction: column; gap: 40px; }
    .app-row {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 36px;
      padding: 28px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      align-items: stretch;
    }
    .app-media { border-radius: 8px; overflow: hidden; min-height: 240px; background: var(--accent-soft); }
    .app-body { display: flex; flex-direction: column; justify-content: center; }
    .app-body h3 { font-size: 1.65rem; margin-bottom: 8px; }
    .app-tagline { font-weight: 500; color: var(--ink); margin-bottom: 12px; }
    .app-desc { color: var(--muted); font-size: 0.95rem; margin-bottom: 16px; }
    .app-highlights { margin: 0 0 20px; padding-left: 18px; color: var(--muted); font-size: 0.92rem; }
    .app-highlights li { margin-bottom: 6px; }
    .quiet-note { font-size: 0.85rem; color: var(--muted); }
    .transition-band {
      margin: 48px 0 16px;
      padding: 36px;
      background: var(--accent-soft);
      border-radius: 12px;
    }
    .transition-band h3 { font-size: 1.5rem; color: var(--accent-text); margin-bottom: 12px; max-width: 34ch; }
    .transition-band p { color: var(--ink); max-width: 68ch; font-size: 0.975rem; }
    .seg-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 4px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      margin-bottom: 24px;
    }
    .seg-btn {
      background: transparent;
      border: 0;
      padding: 8px 16px;
      border-radius: 7px;
      font: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--muted);
      cursor: pointer;
    }
    .seg-btn.active { background: var(--accent); color: #FFFFFF; }
    .policy-panel { display: none; }
    .policy-panel.active { display: block; }
    .policy-doc {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 36px;
      max-width: 820px;
    }
    .policy-title { font-size: 1.85rem; margin-bottom: 12px; }
    .policy-summary { font-size: 1rem; color: var(--ink); margin-bottom: 28px; }
    .policy-block { padding-top: 20px; margin-top: 20px; border-top: 1px solid var(--border); }
    .policy-block h3 { font-family: "Plus Jakarta Sans", sans-serif; font-size: 1rem; font-weight: 600; margin-bottom: 8px; }
    .policy-block p { color: var(--muted); font-size: 0.95rem; }
    .perm-table { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
    .perm-row {
      display: grid;
      grid-template-columns: 220px 1fr;
      gap: 16px;
      font-size: 0.9rem;
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
    }
    .perm-row:last-child { border-bottom: 0; }
    .perm-name { font-weight: 600; color: var(--ink); }
    .perm-purpose { color: var(--muted); }
    .policy-footer {
      margin-top: 28px;
      padding-top: 18px;
      border-top: 1px solid var(--border);
      font-size: 0.9rem;
      color: var(--muted);
    }
    .sub-block { margin-bottom: 56px; }
    .block-head { margin-bottom: 20px; }
    .block-head h3 { font-size: 1.45rem; margin-bottom: 6px; }
    .block-head p { color: var(--muted); font-size: 0.95rem; }
    .qr-grid, .video-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
    .qr-card, .video-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
    }
    .qr-frame {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 14px;
    }
    .qr-frame svg { width: 148px; height: 148px; display: block; }
    .qr-frame.is-soon svg { opacity: 0.25; filter: grayscale(1); }
    .qr-soon-note {
      position: absolute;
      inset: auto 12px;
      text-align: center;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--ink);
      background: rgba(255,255,255,0.92);
      padding: 6px 10px;
      border-radius: 6px;
      border: 1px solid var(--border);
    }
    .qr-title, .video-title { font-weight: 600; font-size: 0.975rem; margin-bottom: 4px; color: var(--ink); }
    .qr-sub, .video-desc { font-size: 0.875rem; color: var(--muted); }
    .video-frame {
      aspect-ratio: 16 / 9;
      background: var(--accent-soft);
      border-radius: 8px;
      overflow: hidden;
    }
    .video-frame iframe { width: 100%; height: 100%; border: 0; }
    .video-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--accent);
      font-size: 0.85rem;
      font-weight: 500;
      padding: 16px;
      text-align: center;
    }
    .faq-list { border-top: 1px solid var(--border); }
    .faq-item { border-bottom: 1px solid var(--border); padding: 18px 0; }
    .faq-item summary {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 16px;
      cursor: pointer;
      font-weight: 600;
      font-size: 1rem;
      list-style: none;
    }
    .faq-item summary::-webkit-details-marker { display: none; }
    .faq-cat { font-size: 0.8rem; font-weight: 400; color: var(--muted); white-space: nowrap; }
    .faq-item p { margin-top: 12px; color: var(--muted); max-width: 72ch; font-size: 0.95rem; }
    .tab-panel { display: none; }
    .tab-panel.active { display: block; }
    .site-footer {
      margin-top: 64px;
      padding: 28px 0 40px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 0.875rem;
      color: var(--muted);
    }
    @media (max-width: 860px) {
      .hero, .app-row, .section-grid, .perm-row { grid-template-columns: 1fr; }
      .principles, .qr-grid, .video-grid { grid-template-columns: 1fr; }
      .hero { gap: 28px; padding: 36px 0; }
      .app-row, .policy-doc { padding: 20px; }
    }
  </style>
</head>
<body id="top">
  <div class="container">
    ${topNavHtml}
    <main>
      ${mainContentHtml}
    </main>
    <footer class="site-footer">
      <div>${esc(config.brandName)} · ${esc(config.footerNote)}</div>
      <div><a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a></div>
    </footer>
  </div>
  <script>
    function showTab(name) {
      document.querySelectorAll('[data-tab-panel]').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-tab-panel') === name);
      });
      document.querySelectorAll('[data-tab-btn]').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-tab-btn') === name);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function selectPolicy(appId) {
      document.querySelectorAll('[data-policy-panel]').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-policy-panel') === appId);
      });
      document.querySelectorAll('[data-policy-btn]').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-policy-btn') === appId);
      });
    }
  </script>
</body>
</html>`;
}

export function getExportFilename(scope: ExportScope, config: SiteConfig): string {
  if (scope.type === 'full') return 'livinglifeherenow-site.html';
  if (scope.type === 'home') return 'livinglifeherenow-home.html';
  if (scope.type === 'apps') return 'livinglifeherenow-apps.html';
  if (scope.type === 'setup') return 'livinglifeherenow-setup-faq.html';
  const policy = config.privacyPolicies.find((p) => p.appId === scope.appId);
  return `${policy?.slug || 'privacy-policy'}.html`;
}
