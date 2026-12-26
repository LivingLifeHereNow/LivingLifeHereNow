import { ArrowUpRight, Check, ChevronDown, Copy, Mail, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { THEME_PALETTES } from '../data/defaultSiteConfig';
import { SiteConfig } from '../types/site';
import { getVideoEmbedUrl, sanitizeUrl } from '../utils/media';
import { EditorialImage } from './EditorialImage';
import { QrCodeBlock } from './QrCodeBlock';

export type PreviewFocus = 'all' | 'privacy' | 'setup';

interface SitePreviewProps {
  config: SiteConfig;
  focus?: PreviewFocus;
  compact?: boolean;
  onExportPolicy?: (appId: string) => void;
  onOpenEditor?: (section: 'company' | 'apps' | 'privacy' | 'setup') => void;
}

export function SitePreview({
  config,
  focus = 'all',
  compact = false,
  onExportPolicy,
  onOpenEditor,
}: SitePreviewProps) {
  const palette = THEME_PALETTES[config.themeId] || THEME_PALETTES.pine;
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>(
    config.privacyPolicies[0]?.appId || ''
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(config.faqs[0]?.id || null);
  const [faqCategory, setFaqCategory] = useState<string>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activePolicy =
    config.privacyPolicies.find((p) => p.appId === selectedPolicyId) || config.privacyPolicies[0];

  const faqCategories = ['All', ...Array.from(new Set(config.faqs.map((f) => f.category)))];
  const visibleFaqs =
    faqCategory === 'All' ? config.faqs : config.faqs.filter((f) => f.category === faqCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const containerPad = compact ? 'px-5 md:px-8' : 'px-6 md:px-10 lg:px-12';
  const sectionPad = compact ? 'py-10 md:py-14' : 'py-16 md:py-20';

  const showMainMarketing = focus === 'all';
  const showPrivacySection = focus === 'privacy' || (focus === 'all' && config.visibility.showPrivacySummary);
  const showSetupSection = focus === 'setup' || focus === 'all';

  return (
    <div
      className="min-h-full w-full transition-colors duration-200"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      <div className={`mx-auto max-w-[1160px] ${containerPad}`}>
        {/* Hero & Mission */}
        {showMainMarketing && (
          <>
            <section
              className={`grid items-stretch gap-10 border-b ${sectionPad} ${
                compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-12'
              }`}
              style={{ borderColor: palette.border }}
            >
              <div
                className={`flex flex-col justify-center ${compact ? '' : 'lg:col-span-6'}`}
              >
                <div className="mb-4 text-[13px]" style={{ color: palette.muted }}>
                  {config.heroKicker}
                </div>
                <h1
                  className={`font-display font-medium tracking-[-0.025em] leading-[1.08] ${
                    compact ? 'text-3xl md:text-4xl' : 'text-[clamp(2.35rem,4.1vw,3.6rem)]'
                  }`}
                  style={{ color: palette.ink }}
                >
                  {config.heroHeadline}
                </h1>
                <p
                  className="mt-5 max-w-[54ch] text-base leading-[1.65]"
                  style={{ color: palette.muted }}
                >
                  {config.heroSubheadline}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#site-apps"
                    className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors"
                    style={{ backgroundColor: palette.accent }}
                  >
                    {config.heroCtaLabel}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors hover:bg-black/5"
                    style={{ borderColor: palette.border, color: palette.ink }}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Copied email
                      </>
                    ) : (
                      <>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        {config.contactEmail}
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div
                className={`overflow-hidden rounded-xl ${
                  compact ? 'aspect-[16/9]' : 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]'
                }`}
                style={{ backgroundColor: palette.accentSoft }}
              >
                <EditorialImage
                  src={config.heroImageUrl}
                  alt={config.heroImageAlt}
                  title={config.brandName}
                  accentColor={palette.accent}
                  softBg={palette.accentSoft}
                />
              </div>
            </section>

            {/* Mission / Message */}
            <section
              className={`border-b ${sectionPad}`}
              style={{ borderColor: palette.border }}
            >
              <div
                className={`grid gap-8 ${
                  compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 lg:gap-12'
                }`}
              >
                <div className={compact ? '' : 'lg:col-span-3'}>
                  <div className="text-sm font-medium" style={{ color: palette.muted }}>
                    The {config.brandName} message
                  </div>
                </div>
                <div className={compact ? '' : 'lg:col-span-9'}>
                  <h2
                    className={`font-display font-medium tracking-[-0.02em] leading-[1.16] ${
                      compact ? 'text-2xl' : 'text-[clamp(1.75rem,3vw,2.4rem)]'
                    }`}
                  >
                    {config.missionHeading}
                  </h2>
                  <div className="mt-6 space-y-4">
                    {config.missionBody.map((paragraph, i) => (
                      <p
                        key={i}
                        className="max-w-[66ch] text-base leading-[1.7]"
                        style={{ color: palette.muted }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <p
                    className="font-display mt-8 max-w-[54ch] border-t pt-6 text-xl leading-[1.45]"
                    style={{ borderColor: palette.border, color: palette.ink }}
                  >
                    {config.missionStatement}
                  </p>
                </div>
              </div>

              {config.visibility.showPrinciples && (
                <div
                  className={`mt-14 grid gap-8 border-t pt-12 ${
                    compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
                  }`}
                  style={{ borderColor: palette.border }}
                >
                  {config.principles.map((item) => (
                    <div key={item.id}>
                      <h3 className="font-display text-lg font-medium">{item.title}</h3>
                      <p
                        className="mt-2.5 text-[15px] leading-[1.6]"
                        style={{ color: palette.muted }}
                      >
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Solutions / 3 Apps */}
            {config.visibility.showApps && (
              <section
                id="site-apps"
                className={`border-b ${sectionPad}`}
                style={{ borderColor: palette.border }}
              >
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-[60ch]">
                    <div className="mb-2 text-[13px]" style={{ color: palette.muted }}>
                      Solutions · {config.apps.length} apps
                    </div>
                    <h2
                      className={`font-display font-medium tracking-[-0.02em] ${
                        compact ? 'text-2xl' : 'text-[clamp(1.85rem,3vw,2.5rem)]'
                      }`}
                    >
                      Apps built to give your time back
                    </h2>
                  </div>
                  {onOpenEditor && (
                    <button
                      type="button"
                      onClick={() => onOpenEditor('apps')}
                      className="text-sm font-medium underline-offset-4 hover:underline whitespace-nowrap"
                      style={{ color: palette.accent }}
                    >
                      Edit apps
                    </button>
                  )}
                </div>

                <div className="space-y-8">
                  {config.apps.map((app, index) => {
                    const safePlayUrl = sanitizeUrl(app.playStoreUrl);
                    const isEven = index % 2 === 1;
                    return (
                      <article
                        key={app.id}
                        className={`grid items-stretch gap-8 rounded-xl border p-6 md:p-8 ${
                          compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
                        }`}
                        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                      >
                        <div
                          className={`overflow-hidden rounded-lg ${
                            compact
                              ? 'aspect-[4/3]'
                              : `aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[280px] ${
                                  isEven ? 'lg:order-2' : ''
                                }`
                          }`}
                          style={{ backgroundColor: palette.accentSoft }}
                        >
                          <EditorialImage
                            src={app.imageUrl}
                            alt={app.imageAlt}
                            title={app.shortName}
                            accentColor={palette.accent}
                            softBg={palette.accentSoft}
                          />
                        </div>

                        <div
                          className={`flex flex-col justify-center ${
                            compact ? '' : `lg:col-span-7 ${isEven ? 'lg:order-1' : ''}`
                          }`}
                        >
                          <div
                            className="mb-3 flex flex-wrap items-center gap-2 text-[13px]"
                            style={{ color: palette.muted }}
                          >
                            <span>0{index + 1}. {app.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{app.platform}</span>
                            <span aria-hidden="true">·</span>
                            <span>{app.status}</span>
                          </div>
                          <h3 className="font-display text-2xl font-medium md:text-[1.75rem]">
                            {app.name}
                          </h3>
                          <p className="mt-2 text-base font-medium" style={{ color: palette.ink }}>
                            {app.tagline}
                          </p>
                          <p
                            className="mt-3 max-w-[60ch] text-[15px] leading-[1.65]"
                            style={{ color: palette.muted }}
                          >
                            {app.description}
                          </p>
                          <ul
                            className="mt-4 grid gap-2 text-sm sm:grid-cols-2"
                            style={{ color: palette.muted }}
                          >
                            {app.highlights.map((h, hi) => (
                              <li key={hi} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full"
                                  style={{ backgroundColor: palette.accent }}
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-6 flex flex-wrap items-center gap-4 border-t pt-5" style={{ borderColor: palette.border }}>
                            {safePlayUrl ? (
                              <a
                                href={safePlayUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors"
                                style={{ backgroundColor: palette.accent }}
                              >
                                Google Play
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            ) : (
                              <span className="text-xs" style={{ color: palette.muted }}>
                                Add Play Store link in Edit Content
                              </span>
                            )}
                            <span className="text-xs" style={{ color: palette.muted }}>
                              {app.audience}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {config.visibility.showTransitionNote && (
                  <div
                    className="mt-10 rounded-xl p-8 md:p-10"
                    style={{ backgroundColor: palette.accentSoft }}
                  >
                    <h3
                      className="font-display max-w-[34ch] text-2xl font-medium leading-[1.2]"
                      style={{ color: palette.accentText }}
                    >
                      {config.transitionHeading}
                    </h3>
                    <p
                      className="mt-3 max-w-[70ch] text-[15px] leading-[1.68]"
                      style={{ color: palette.ink }}
                    >
                      {config.transitionBody}
                    </p>
                  </div>
                )}
              </section>
            )}
          </>
        )}

        {/* Privacy Policies */}
        {showPrivacySection && (
          <section
            id="site-privacy"
            className={`border-b ${sectionPad}`}
            style={{ borderColor: palette.border }}
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-[62ch]">
                <div className="mb-2 text-[13px]" style={{ color: palette.muted }}>
                  Play Store hosting · {config.privacyPolicies.length} app policies
                </div>
                <h2
                  className={`font-display font-medium tracking-[-0.02em] ${
                    compact ? 'text-2xl' : 'text-[clamp(1.85rem,3vw,2.45rem)]'
                  }`}
                >
                  Privacy Policies
                </h2>
                <p className="mt-2 text-[15px]" style={{ color: palette.muted }}>
                  Each app has its own standalone privacy policy ready to host on a dedicated Google
                  Sites sub-page and paste into Google Play Console.
                </p>
              </div>
              {onOpenEditor && (
                <button
                  type="button"
                  onClick={() => onOpenEditor('privacy')}
                  className="text-sm font-medium underline-offset-4 hover:underline whitespace-nowrap"
                  style={{ color: palette.accent }}
                >
                  Edit policies
                </button>
              )}
            </div>

            <div
              className="mb-6 inline-flex flex-wrap gap-1 rounded-lg border p-1"
              role="tablist"
              aria-label="Choose app privacy policy"
              style={{ backgroundColor: palette.surface, borderColor: palette.border }}
            >
              {config.privacyPolicies.map((policy) => {
                const isActive = activePolicy?.appId === policy.appId;
                return (
                  <button
                    key={policy.appId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedPolicyId(policy.appId)}
                    className="rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors"
                    style={
                      isActive
                        ? { backgroundColor: palette.accent, color: '#FFFFFF' }
                        : { color: palette.muted }
                    }
                  >
                    {policy.appName}
                  </button>
                );
              })}
            </div>

            {activePolicy && (
              <article
                className="rounded-xl border p-6 md:p-10"
                style={{ backgroundColor: palette.surface, borderColor: palette.border }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div
                      className="flex flex-wrap items-center gap-2 text-[13px]"
                      style={{ color: palette.muted }}
                    >
                      <span>Privacy Policy</span>
                      <span aria-hidden="true">·</span>
                      <span>Developer: {activePolicy.developerName}</span>
                      <span aria-hidden="true">·</span>
                      <span>Last updated {activePolicy.effectiveDate}</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-medium md:text-3xl">
                      {activePolicy.appName}
                    </h3>
                  </div>
                  {onExportPolicy && (
                    <button
                      type="button"
                      onClick={() => onExportPolicy(activePolicy.appId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-black/5"
                      style={{ borderColor: palette.border, color: palette.ink }}
                    >
                      Export this policy page
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <p className="mt-4 max-w-[68ch] text-base leading-[1.65]" style={{ color: palette.ink }}>
                  {activePolicy.summary}
                </p>

                {activePolicy.permissions.length > 0 && (
                  <div
                    className="mt-8 border-t pt-6"
                    style={{ borderColor: palette.border }}
                  >
                    <h4 className="text-sm font-semibold">Permissions overview</h4>
                    <div className="mt-3 divide-y" style={{ borderColor: palette.border }}>
                      {activePolicy.permissions.map((perm) => (
                        <div
                          key={perm.id}
                          className="grid gap-2 py-3 text-sm md:grid-cols-[240px_1fr] md:gap-6"
                          style={{ borderColor: palette.border }}
                        >
                          <div className="font-medium" style={{ color: palette.ink }}>
                            {perm.name}
                          </div>
                          <div style={{ color: palette.muted }}>{perm.purpose}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 space-y-6 border-t pt-6" style={{ borderColor: palette.border }}>
                  {activePolicy.sections.map((section) => (
                    <div key={section.id}>
                      <h4 className="text-[15px] font-semibold" style={{ color: palette.ink }}>
                        {section.heading}
                      </h4>
                      <p
                        className="mt-1.5 max-w-[70ch] text-[15px] leading-[1.68]"
                        style={{ color: palette.muted }}
                      >
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm"
                  style={{ borderColor: palette.border, color: palette.muted }}
                >
                  <span>
                    Contact for privacy requests:{' '}
                    <a
                      href={`mailto:${activePolicy.contactEmail}`}
                      className="font-medium underline-offset-4 hover:underline"
                      style={{ color: palette.accent }}
                    >
                      {activePolicy.contactEmail}
                    </a>
                  </span>
                  <span className="font-mono-code text-xs">
                    Suggested page path: /{activePolicy.slug}
                  </span>
                </div>
              </article>
            )}
          </section>
        )}

        {/* Future-Ready Setup Hub: QR Codes, Videos, FAQ */}
        {showSetupSection && (
          <section id="site-setup" className={sectionPad}>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-[60ch]">
                <div className="mb-2 text-[13px]" style={{ color: palette.muted }}>
                  Setup &amp; support · Future-ready hub
                </div>
                <h2
                  className={`font-display font-medium tracking-[-0.02em] ${
                    compact ? 'text-2xl' : 'text-[clamp(1.85rem,3vw,2.45rem)]'
                  }`}
                >
                  Setup QR codes, walkthroughs &amp; FAQ
                </h2>
                <p className="mt-2 text-[15px]" style={{ color: palette.muted }}>
                  Ready to go live as soon as your download links and videos are recorded. Toggle
                  each card between Coming Soon and Live inside Edit Content.
                </p>
              </div>
              {onOpenEditor && (
                <button
                  type="button"
                  onClick={() => onOpenEditor('setup')}
                  className="text-sm font-medium underline-offset-4 hover:underline whitespace-nowrap"
                  style={{ color: palette.accent }}
                >
                  Edit setup hub
                </button>
              )}
            </div>

            {config.visibility.showQrCodes && (
              <div className="mb-14">
                <h3 className="font-display text-xl font-medium">Setup QR codes</h3>
                <p className="mt-1 text-sm" style={{ color: palette.muted }}>
                  Real scannable SVG/PNG QR codes generated from each app’s setup or Play Store URL.
                </p>
                <div
                  className={`mt-6 grid gap-6 ${
                    compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
                  }`}
                >
                  {config.qrCodes.map((qr) => (
                    <QrCodeBlock key={qr.id} item={qr} palette={palette} />
                  ))}
                </div>
              </div>
            )}

            {config.visibility.showVideos && (
              <div className="mb-14">
                <h3 className="font-display text-xl font-medium">Setup &amp; usage videos</h3>
                <p className="mt-1 text-sm" style={{ color: palette.muted }}>
                  Paste any YouTube or Vimeo URL in Edit Content to replace a placeholder with a live
                  embedded walkthrough.
                </p>
                <div
                  className={`mt-6 grid gap-6 ${
                    compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
                  }`}
                >
                  {config.videos.map((video) => {
                    const embedUrl = !video.comingSoon ? getVideoEmbedUrl(video.videoUrl) : null;
                    return (
                      <div
                        key={video.id}
                        className="flex flex-col rounded-xl border p-5"
                        style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                      >
                        <div
                          className="aspect-video w-full overflow-hidden rounded-lg"
                          style={{ backgroundColor: palette.accentSoft }}
                        >
                          {embedUrl ? (
                            <iframe
                              src={embedUrl}
                              title={video.title}
                              className="h-full w-full border-0"
                              loading="lazy"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          ) : (
                            <div
                              className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
                              style={{ color: palette.accent }}
                            >
                              <PlayCircle className="h-8 w-8 opacity-80" strokeWidth={1.5} aria-hidden="true" />
                              <span className="text-xs font-medium">
                                Walkthrough video slot ready
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="mt-4 text-xs" style={{ color: palette.muted }}>
                          {video.duration}
                        </div>
                        <h4 className="mt-1 text-base font-semibold leading-snug" style={{ color: palette.ink }}>
                          {video.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed" style={{ color: palette.muted }}>
                          {video.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {config.visibility.showFaq && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-medium">Frequently asked questions</h3>
                    <p className="mt-1 text-sm" style={{ color: palette.muted }}>
                      Helpful answers for people switching to feature phones or using our tools.
                    </p>
                  </div>
                  {faqCategories.length > 2 && (
                    <div
                      className="flex flex-wrap gap-1 rounded-lg border p-1"
                      style={{ backgroundColor: palette.surface, borderColor: palette.border }}
                    >
                      {faqCategories.map((cat) => {
                        const active = faqCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setFaqCategory(cat)}
                            className="rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors"
                            style={
                              active
                                ? { backgroundColor: palette.accent, color: '#FFFFFF' }
                                : { color: palette.muted }
                            }
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div
                  className="mt-6 divide-y border-t border-b"
                  style={{ borderColor: palette.border }}
                >
                  {visibleFaqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div key={faq.id} style={{ borderColor: palette.border }}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left"
                        >
                          <div className="pr-2">
                            <div className="text-base font-medium" style={{ color: palette.ink }}>
                              {faq.question}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-4">
                            <span className="hidden text-xs sm:inline" style={{ color: palette.muted }}>
                              {faq.category}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              style={{ color: palette.muted }}
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                        {isOpen && (
                          <p
                            className="max-w-[72ch] pb-5 text-[15px] leading-[1.68]"
                            style={{ color: palette.muted }}
                          >
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Footer */}
        <footer
          className="flex flex-wrap items-center justify-between gap-4 border-t py-8 text-sm"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <div>
            {config.brandName} · {config.footerNote}
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline"
            style={{ color: palette.accent }}
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {copiedEmail ? 'Email copied' : config.contactEmail}
          </button>
        </footer>
      </div>
    </div>
  );
}
