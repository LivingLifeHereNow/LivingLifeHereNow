import { SiteConfig, ThemeId, ThemePalette } from '../types/site';

export const THEME_PALETTES: Record<ThemeId, ThemePalette> = {
  pine: {
    id: 'pine',
    name: 'Deep Pine',
    description: 'Calm botanical green on soft daylight stone',
    accent: '#1B4332',
    accentHover: '#143326',
    accentSoft: '#E8F0EC',
    accentText: '#143326',
    canvas: '#F8F9F7',
    surface: '#FFFFFF',
    border: '#DDE2DC',
    ink: '#17211C',
    muted: '#526059',
  },
  slate: {
    id: 'slate',
    name: 'Coastal Slate',
    description: 'Steady harbor navy on crisp mist white',
    accent: '#1E3A5F',
    accentHover: '#152A45',
    accentSoft: '#EAF0F6',
    accentText: '#152A45',
    canvas: '#F7F8FA',
    surface: '#FFFFFF',
    border: '#DCE1E7',
    ink: '#141B24',
    muted: '#4E5B6B',
  },
  charcoal: {
    id: 'charcoal',
    name: 'Quiet Charcoal',
    description: 'Editorial monochrome ink on gallery paper',
    accent: '#232323',
    accentHover: '#111111',
    accentSoft: '#ECECEB',
    accentText: '#1A1A1A',
    canvas: '#F9F9F8',
    surface: '#FFFFFF',
    border: '#DFDFDC',
    ink: '#181817',
    muted: '#5A5A56',
  },
  indigo: {
    id: 'indigo',
    name: 'Dusk Indigo',
    description: 'Thoughtful slate indigo on cool paper',
    accent: '#2E3A6E',
    accentHover: '#222B54',
    accentSoft: '#ECEEF6',
    accentText: '#222B54',
    canvas: '#F7F8FA',
    surface: '#FFFFFF',
    border: '#DCDFE8',
    ink: '#181B26',
    muted: '#535A6E',
  },
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'LivingLifeHereNow',
  contactEmail: 'lifelivingherenow@gmail.com',
  websiteUrl: 'https://sites.google.com/view/livinglifeherenow',
  heroKicker: 'Digital wellbeing · Quiet mobile tools',
  heroHeadline: 'Take your attention back from your phone.',
  heroSubheadline:
    'LivingLifeHereNow builds simple, private Android tools that quiet screen distractions, protect focused time, and make moving to a simpler phone effortless.',
  heroCtaLabel: 'Explore the apps',
  heroImageUrl: '/src/assets/images/hero_present_living_1797882274858.jpg',
  heroImageAlt: 'Open book and ceramic coffee mug beside a sunlit garden window with a smartphone resting face-down off to the side',
  missionHeading: 'Technology should support your life, never compete for it.',
  missionBody: [
    'Modern smartphones are built to pull us out of the room we are actually standing in. A quick check turns into twenty minutes of scrolling, interrupted conversations, and quiet exhaustion.',
    'LivingLifeHereNow exists for a calmer alternative. We design practical, straightforward software for people who want to be present with family, finish meaningful work, and live their days outside of glowing rectangles — whether by taming the phone already in their pocket or switching to a classic feature phone.',
  ],
  missionStatement:
    'Built with respect for your time, your attention, and your privacy — with zero noisy feeds or unnecessary accounts.',
  transitionHeading: 'Moving to a feature phone without losing the people you love.',
  transitionBody:
    'Many people hesitate to try a simpler keypad phone because their entire life of contacts lives inside a smartphone cloud. Contacts Manager – Best Copy to SIM bridges that gap in minutes, moving phone numbers cleanly onto your physical SIM card so you can step into a quieter daily rhythm with confidence.',
  footerNote: 'Practical tools for living in the present moment.',
  themeId: 'pine',
  visibility: {
    showPrinciples: true,
    showApps: true,
    showTransitionNote: true,
    showPrivacySummary: true,
    showQrCodes: true,
    showFaq: true,
    showVideos: true,
  },
  principles: [
    {
      id: 'present',
      title: '01. Live in the present',
      description:
        'Every app is shaped around one goal: helping you finish what you needed on your phone and return smoothly to real life.',
    },
    {
      id: 'simple',
      title: '02. Calm by design',
      description:
        'No endless feeds, manipulative streaks, or distracting pop-ups. Just plain interfaces that do their job quietly.',
    },
    {
      id: 'private',
      title: '03. Local-first respect',
      description:
        'Your contacts, focus schedules, and browsing habits belong to you. We design our tools to keep personal data on your device.',
    },
  ],
  apps: [
    {
      id: 'livelifelock',
      slug: 'livelifelock',
      name: 'LiveLifeLock',
      shortName: 'LiveLifeLock',
      category: 'Focus & screen time',
      platform: 'Android',
      status: 'Available on account',
      tagline: 'Step away from your screen and protect the hours that matter.',
      description:
        'LiveLifeLock helps you reclaim uninterrupted time from compulsive phone checking. Set deliberate lock periods for family dinners, deep work, study sessions, or evenings off — creating calm physical friction so you stay grounded in the moment instead of reaching for your screen. This app supports your determination rather than replacing your willpower: decide your rules clearly beforehand, and let it back up your resolve when temptation strikes.',
      audience:
        'For people who have tried other screen-time and blocker apps that did not hold up—and want firm rules that stand when the urge hits to break them.',
      highlights: [
        'Encourages intentional breaks with firm, reliable focus sessions',
        'Supports healthier daily boundaries during sleep, study, and family time',
        'Clean, calm controls with zero distracting feeds or reward loops',
        'Designed to work privately on your device',
      ],
      playStoreUrl: '',
      imageUrl: '/src/assets/images/app_livelifelock_1797882275139.jpg',
      imageAlt: 'Smartphone resting face-down on stone beside an analog wristwatch and linen notebook',
    },
    {
      id: 'minimalist-browser',
      slug: 'minimalist-browser',
      name: 'Minimalist Browser',
      shortName: 'Minimalist Browser',
      category: 'Distraction-free web',
      platform: 'Android',
      status: 'Available on account',
      tagline: 'Look up what you need, then put your phone back down.',
      description:
        'Most mobile browsers invite you to linger with news cards, algorithmic feeds, and noisy start screens. Minimalist Browser strips the web back to a calm utility — giving you quick access to essential information without pulling you down rabbit holes.',
      audience: 'For readers, students, and mindful phone users who want the web as a tool, not a trap.',
      highlights: [
        'Uncluttered start experience free of algorithmic news feeds',
        'Lightweight, straightforward navigation focused on deliberate searches',
        'Helps turn casual browsing back into quick, purposeful tasks',
        'Built with respect for personal privacy on your phone',
      ],
      playStoreUrl: '',
      imageUrl: '/src/assets/images/app_minimalist_browser_1797882276503.jpg',
      imageAlt: 'Calm wooden and stone workspace with teacup, fountain pen, notebook, and minimalist phone',
    },
    {
      id: 'contacts-manager',
      slug: 'contacts-manager',
      name: 'Contacts Manager – Best Copy to SIM',
      shortName: 'Contacts Manager',
      category: 'Feature phone transition',
      platform: 'Android',
      status: 'Available on account',
      tagline: 'The simplest way to copy your contacts onto a SIM card.',
      description:
        'Switching from a smartphone to a feature phone should feel freeing, not frustrating. Contacts Manager – Best Copy to SIM is built specifically for people moving to simpler phones: it cleanly reads your saved contacts and copies them directly to your SIM card so you can take your essential phonebook anywhere without wrestling with cloud exports.',
      audience:
        'For people who have tried other apps to limit phone use and none worked for them—and who are ready to move to a feature phone so they stay firm against the urge to fall back into smartphone habits.',
      highlights: [
        'Built specifically for reliable phone-to-SIM contact copying',
        'Helps bridge the gap when leaving smartphone ecosystems for a keypad phone',
        'Straightforward selection so you copy only the numbers you truly need',
        'Processes your contacts directly on your device without uploading them to a cloud server',
      ],
      playStoreUrl: '',
      imageUrl: '/src/assets/images/app_contacts_sim_1797882275619.jpg',
      imageAlt: 'Classic keypad feature phone placed beside a smartphone and a gold SIM card on pale stone',
    },
  ],
  privacyPolicies: [
    {
      appId: 'livelifelock',
      appName: 'LiveLifeLock',
      slug: 'privacy-livelifelock',
      effectiveDate: 'December 21, 2026',
      developerName: 'LivingLifeHereNow',
      contactEmail: 'lifelivingherenow@gmail.com',
      summary:
        'LiveLifeLock is built to help you regain focus from your phone while respecting your privacy. Settings and lock preferences stay directly on your device.',
      permissions: [
        {
          id: 'lll-p1',
          name: 'Device Owner / Device Administration (Required during setup)',
          purpose:
            'Applies the intentional lock and focus boundaries you configure on your device. Does not transmit personal data off-device.',
        },
        {
          id: 'lll-p2',
          name: 'Accessibility Service (Required during setup)',
          purpose:
            'Supports deterministic, rule-based focus and distraction-blocking features you enable. Not used to read passwords, record keystrokes, bypass Android security, or collect personal data.',
        },
        {
          id: 'lll-p3',
          name: 'Battery optimization exemption (User-optional)',
          purpose:
            'Helps prevent Android power management from stopping active focus sessions or scheduled locks. Accesses zero personal data.',
        },
        {
          id: 'lll-p4',
          name: 'VPN Service / Local VPN filtering (User-optional · where enabled)',
          purpose:
            'Used strictly to enforce user-selected distraction or website filtering rules on the device. LivingLifeHereNow does not log, sell, or route personal browsing traffic to its own servers.',
        },
        {
          id: 'lll-p5',
          name: 'DNS / Private DNS filtering (User-optional · where enabled)',
          purpose:
            'Applies user-selected domain blocking or filtering settings. If you choose a third-party DNS provider, DNS lookup queries are handled by that provider under its own privacy policy.',
        },
        {
          id: 'lll-p6',
          name: 'Notifications (User-optional)',
          purpose:
            'Displays quiet session reminders or active lock status only when you choose to enable them.',
        },
        {
          id: 'lll-p7',
          name: 'Internet access — built-in browser (User-optional)',
          purpose:
            'Used solely when you choose to open websites or searches inside the built-in browser.',
        },
        {
          id: 'lll-p8',
          name: 'Location — built-in browser (User-optional · prompted on first use)',
          purpose:
            'Shared only with websites you choose to visit that request location after you approve the Android prompt.',
        },
        {
          id: 'lll-p9',
          name: 'Microphone — built-in browser (User-optional · prompted on first use)',
          purpose:
            'Used only for voice or audio input on websites you choose to visit after you approve the Android prompt.',
        },
        {
          id: 'lll-p10',
          name: 'Device storage read / write — built-in browser (User-optional · prompted on first use)',
          purpose:
            'Used strictly when you choose to upload a file to a website or save a download to your device.',
        },
      ],
      sections: [
        {
          id: 'lll-s1',
          heading: '1. Information We Collect',
          body: 'LiveLifeLock does not require a LivingLifeHereNow account and does not collect your name, email address, contacts, messages, or photos on LivingLifeHereNow servers. Focus schedules and app preferences stay locally on your Android device. If you choose to use the built-in browser and sign into a third-party website, those login credentials and session cookies go directly to the website you visit—never to LivingLifeHereNow.',
        },
        {
          id: 'lll-s2',
          heading: '2. How Permissions & System Features Are Used',
          body: 'Setup permissions (Device Owner and Accessibility Service) and any user-optional features you turn on (such as battery optimization exemption, local VPN filtering, DNS filtering, notifications, or built-in browser prompts) are used exclusively to deliver the core locking, focus, and browsing features you configure. Optional permissions can be declined or revoked anytime in Android settings. We do not sell, rent, or trade personal data to advertisers or data brokers.',
        },
        {
          id: 'lll-s3',
          heading: '3. Third-Party Services',
          body: 'If you download LiveLifeLock through Google Play, Google may process standard platform diagnostics, crash reports, or billing information under Google’s own Privacy Policy. LivingLifeHereNow does not attach hidden advertising profiles to your usage.',
        },
        {
          id: 'lll-s4',
          heading: '4. Data Retention & Deletion',
          body: 'Because your preferences are saved locally on your phone, you can clear all app data at any time in your Android system settings or by uninstalling LiveLifeLock.',
        },
        {
          id: 'lll-s5',
          heading: '5. Children’s Privacy',
          body: 'LiveLifeLock does not knowingly collect personal information from children under 13. If you are a parent or guardian with a question about this policy, please reach out by email.',
        },
        {
          id: 'lll-s6',
          heading: '6. Changes to This Policy',
          body: 'We may update this privacy policy from time to time if our data or privacy practices materially change. Routine app updates, bug fixes, and improvements that do not change how information is handled do not require updating this policy. Any updates will be posted on this page, and continued use of the app indicates acceptance of the updated policy.',
        },
        {
          id: 'lll-s7',
          heading: '7. Contact Us',
          body: 'If you have questions about LiveLifeLock or this privacy policy, please email LivingLifeHereNow at lifelivingherenow@gmail.com.',
        },
      ],
    },
    {
      appId: 'minimalist-browser',
      appName: 'Minimalist Browser',
      slug: 'privacy-minimalist-browser',
      effectiveDate: 'December 21, 2026',
      developerName: 'LivingLifeHereNow',
      contactEmail: 'lifelivingherenow@gmail.com',
      summary:
        'Minimalist Browser is designed for quiet, intentional browsing. We do not collect or sell your browsing history.',
      permissions: [
        {
          id: 'mb-p1',
          name: 'Internet access (Required for core browsing)',
          purpose:
            'Required solely to load the web pages and search queries you choose to visit.',
        },
        {
          id: 'mb-p2',
          name: 'Location (User-optional · prompted on first use)',
          purpose:
            'Shared only with websites that request location after you approve the Android prompt.',
        },
        {
          id: 'mb-p3',
          name: 'Microphone (User-optional · prompted on first use)',
          purpose:
            'Used only for voice or audio features on websites you choose to visit after you approve the Android prompt.',
        },
        {
          id: 'mb-p4',
          name: 'Device storage read / write (User-optional · prompted on first use)',
          purpose:
            'Used strictly when you choose to upload a file to a website or save a download to your device.',
        },
      ],
      sections: [
        {
          id: 'mb-s1',
          heading: '1. Information We Collect',
          body: 'Minimalist Browser does not require a LivingLifeHereNow account. LivingLifeHereNow does not operate remote servers that log, profile, or store the websites you visit, your search queries, or your bookmarks. Optional permissions (location, microphone, and device storage) can be declined or revoked anytime in Android settings without preventing standard browsing.',
        },
        {
          id: 'mb-s2',
          heading: '2. Website Logins & External Websites',
          body: 'If you choose to sign into a third-party website inside Minimalist Browser, any usernames, passwords, or session cookies go directly to that website and stay between you, your device, and the site you visited—never on LivingLifeHereNow servers. External websites may use their own cookies, server logs, or privacy practices outside our control; we encourage reviewing their privacy policies.',
        },
        {
          id: 'mb-s3',
          heading: '3. Local Storage on Your Device',
          body: 'Any bookmarks, cached web resources, or basic browser settings remain stored locally inside the app on your device. You may remove them anytime by clearing app storage or uninstalling the app.',
        },
        {
          id: 'mb-s4',
          heading: '4. Third-Party Distribution',
          body: 'Apps distributed through Google Play may be subject to standard Google Play diagnostics and platform terms. We do not sell personal information to third parties.',
        },
        {
          id: 'mb-s5',
          heading: '5. Children’s Privacy',
          body: 'LivingLifeHereNow does not knowingly collect personal information from children under 13 through Minimalist Browser.',
        },
        {
          id: 'mb-s6',
          heading: '6. Changes to This Policy',
          body: 'We may update this privacy policy from time to time if our data or privacy practices materially change. Routine app updates, bug fixes, and improvements that do not change how information is handled do not require updating this policy. Any updates will be posted on this page, and continued use of the app indicates acceptance of the updated policy.',
        },
        {
          id: 'mb-s7',
          heading: '7. Contact Us',
          body: 'For any privacy questions or feedback regarding Minimalist Browser, contact lifelivingherenow@gmail.com.',
        },
      ],
    },
    {
      appId: 'contacts-manager',
      appName: 'Contacts Manager – Best Copy to SIM',
      slug: 'privacy-contacts-manager',
      effectiveDate: 'December 21, 2026',
      developerName: 'LivingLifeHereNow',
      contactEmail: 'lifelivingherenow@gmail.com',
      summary:
        'Contacts Manager – Best Copy to SIM reads and copies your contacts strictly on your device to help move them to your SIM card. Your address book is never uploaded to LivingLifeHereNow servers.',
      permissions: [
        {
          id: 'cm-p1',
          name: 'Read & Write Contacts (Required for core feature)',
          purpose:
            'Essential to view your device address book and write the contacts you select onto your SIM card. All processing stays locally on your device.',
        },
        {
          id: 'cm-p2',
          name: 'Phone / SIM State (Required where needed by Android)',
          purpose:
            'Used solely to detect available SIM card slots and capacity so contacts can be copied safely.',
        },
      ],
      sections: [
        {
          id: 'cm-s1',
          heading: '1. Sensitive Data & Contacts Access',
          body: 'To fulfill its core purpose of copying contacts to your SIM card, Contacts Manager – Best Copy to SIM requests permission to read and write contacts on your device. All contact reading, filtering, and SIM copying happens strictly locally on your phone.',
        },
        {
          id: 'cm-s2',
          heading: '2. Zero Upload of Your Address Book',
          body: 'LivingLifeHereNow does NOT upload, transmit, collect, back up, sell, or share your contact names, phone numbers, emails, or SIM card contents with any external server or third party.',
        },
        {
          id: 'cm-s3',
          heading: '3. How Permissions Are Used',
          body: 'Permissions are requested only when needed to display your contacts, check your SIM card storage, and copy the specific entries you choose. You can revoke contacts permission at any time through your Android system settings.',
        },
        {
          id: 'cm-s4',
          heading: '4. Data Retention & Deletion',
          body: 'LivingLifeHereNow retains no copy of your contacts outside your own device and SIM card. Uninstalling the app immediately removes the app’s local workspace; contacts already saved on your SIM card or device remain under your control.',
        },
        {
          id: 'cm-s5',
          heading: '5. Children’s Privacy',
          body: 'Contacts Manager – Best Copy to SIM does not knowingly collect personal information from children under 13.',
        },
        {
          id: 'cm-s6',
          heading: '6. Changes to This Policy',
          body: 'We may update this privacy policy from time to time if our data or privacy practices materially change. Routine app updates, bug fixes, and improvements that do not change how information is handled do not require updating this policy. Any updates will be posted on this page, and continued use of the app indicates acceptance of the updated policy.',
        },
        {
          id: 'cm-s7',
          heading: '7. Contact Us',
          body: 'If you have questions about how Contacts Manager – Best Copy to SIM handles permissions or privacy, please write to lifelivingherenow@gmail.com.',
        },
      ],
    },
  ],
  qrCodes: [
    {
      id: 'qr-livelifelock',
      appId: 'livelifelock',
      label: 'LiveLifeLock Setup',
      subtitle: 'Quick install & setup link',
      targetUrl: 'https://sites.google.com/view/livinglifeherenow',
      comingSoon: true,
    },
    {
      id: 'qr-minimalist-browser',
      appId: 'minimalist-browser',
      label: 'Minimalist Browser Setup',
      subtitle: 'Quick install & setup link',
      targetUrl: 'https://sites.google.com/view/livinglifeherenow',
      comingSoon: true,
    },
    {
      id: 'qr-contacts-manager',
      appId: 'contacts-manager',
      label: 'Contacts Manager – Best Copy to SIM',
      subtitle: 'Feature phone contact guide & install',
      targetUrl: 'https://sites.google.com/view/livinglifeherenow',
      comingSoon: true,
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      category: 'Contacts Manager',
      question: 'Why copy contacts to a SIM card when moving to a feature phone?',
      answer:
        'Feature phones and simple keypad phones rarely connect to modern smartphone cloud accounts. Storing your essential names and phone numbers directly on the SIM card lets you insert that SIM into a simpler phone and keep everyone you care about ready to call right away.',
    },
    {
      id: 'faq-2',
      category: 'Contacts Manager',
      question: 'How many contacts can a standard SIM card hold?',
      answer:
        'Most physical SIM cards store between 250 and 500 entries, and older cards shorten very long contact names. Before switching, choose the people you actually reach out to regularly — it is also a surprisingly freeing way to simplify your phonebook.',
    },
    {
      id: 'faq-3',
      category: 'Privacy',
      question: 'Are my contacts uploaded anywhere when I use Contacts Manager?',
      answer:
        'No. Copying contacts to your SIM card happens directly on your Android device. LivingLifeHereNow does not upload or store your address book on external servers.',
    },
    {
      id: 'faq-4',
      category: 'LiveLifeLock',
      question: 'Who is LiveLifeLock designed for?',
      answer:
        'LiveLifeLock is for anyone who wants firmer boundaries with their smartphone — students studying for exams, parents protecting family dinners, or individuals cutting down on evening scrolling without giving up a smartphone completely.',
    },
    {
      id: 'faq-5',
      category: 'Minimalist Browser',
      question: 'How is Minimalist Browser different from a standard browser?',
      answer:
        'It removes the distracting algorithmic feeds, news recommendations, and noisy dashboards that turn a quick lookup into a long scroll session, keeping the web straightforward and quiet.',
    },
    {
      id: 'faq-6',
      category: 'Support',
      question: 'How can I contact LivingLifeHereNow for help or feedback?',
      answer:
        'Write directly to lifelivingherenow@gmail.com. We read feedback carefully and continue improving setup guides, FAQs, and video walkthroughs based on real questions.',
    },
  ],
  videos: [
    {
      id: 'vid-2',
      appId: 'livelifelock',
      title: 'LiveLifeLock initial setup & permissions guide',
      description:
        'Complete 3:45 walkthrough covering Device Owner setup, Accessibility, focus locks, and getting started smoothly.',
      duration: 'LiveLifeLock · 3:45 walkthrough',
      videoUrl: 'https://youtu.be/R17yqLvZ99o',
      comingSoon: false,
    },
    {
      id: 'vid-1',
      appId: 'contacts-manager',
      title: 'Copy smartphone contacts to your SIM card for a feature phone',
      description:
        'A short step-by-step walkthrough showing how to select your contacts, verify SIM capacity, and move smoothly into a keypad phone.',
      duration: 'Contacts Manager · Coming soon',
      videoUrl: '',
      comingSoon: true,
    },
    {
      id: 'vid-3',
      appId: 'minimalist-browser',
      title: 'Setting up Minimalist Browser for quiet browsing',
      description:
        'Tips for keeping web lookups quick, focused, and free from endless scrolling.',
      duration: 'Minimalist Browser · Coming soon',
      videoUrl: '',
      comingSoon: true,
    },
  ],
};
