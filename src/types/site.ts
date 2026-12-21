export type ThemeId = 'pine' | 'slate' | 'charcoal' | 'indigo';

export type BuilderTab = 'preview' | 'editor' | 'privacy' | 'setup';

export type EditorSection = 'company' | 'apps' | 'privacy' | 'setup' | 'design';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  description: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  accentText: string;
  canvas: string;
  surface: string;
  border: string;
  ink: string;
  muted: string;
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
}

export interface AppEntry {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  platform: string;
  status: string;
  tagline: string;
  description: string;
  audience: string;
  highlights: string[];
  playStoreUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PrivacyPolicySection {
  id: string;
  heading: string;
  body: string;
}

export interface PermissionNote {
  id: string;
  name: string;
  purpose: string;
}

export interface PrivacyPolicyDoc {
  appId: string;
  appName: string;
  slug: string;
  effectiveDate: string;
  developerName: string;
  contactEmail: string;
  summary: string;
  permissions: PermissionNote[];
  sections: PrivacyPolicySection[];
}

export interface QrItem {
  id: string;
  appId: string;
  label: string;
  subtitle: string;
  targetUrl: string;
  comingSoon: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface VideoItem {
  id: string;
  appId: string;
  title: string;
  description: string;
  duration: string;
  videoUrl: string;
  comingSoon: boolean;
}

export interface SectionVisibility {
  showPrinciples: boolean;
  showApps: boolean;
  showTransitionNote: boolean;
  showPrivacySummary: boolean;
  showQrCodes: boolean;
  showFaq: boolean;
  showVideos: boolean;
}

export interface SiteConfig {
  brandName: string;
  contactEmail: string;
  websiteUrl: string;
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaLabel: string;
  heroImageUrl: string;
  heroImageAlt: string;
  missionHeading: string;
  missionBody: string[];
  missionStatement: string;
  transitionHeading: string;
  transitionBody: string;
  footerNote: string;
  themeId: ThemeId;
  visibility: SectionVisibility;
  principles: PrincipleItem[];
  apps: AppEntry[];
  privacyPolicies: PrivacyPolicyDoc[];
  qrCodes: QrItem[];
  faqs: FaqItem[];
  videos: VideoItem[];
}
