import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { THEME_PALETTES } from '../data/defaultSiteConfig';
import {
  AppEntry,
  EditorSection,
  PrivacyPolicyDoc,
  SectionVisibility,
  SiteConfig,
  ThemeId,
} from '../types/site';

interface BuilderEditorProps {
  config: SiteConfig;
  activeSection: EditorSection;
  onChangeSection: (section: EditorSection) => void;
  onUpdate: (updater: (prev: SiteConfig) => SiteConfig) => void;
  onResetDefaults: () => void;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[#D4DAD2] bg-white px-3 py-2 text-sm text-[#17211C] placeholder-[#829088] transition-colors focus:border-[#1B4332] focus:outline-none';
const LABEL_CLASS = 'mb-1.5 block text-xs font-medium text-[#44524B]';

export function BuilderEditor({
  config,
  activeSection,
  onChangeSection,
  onUpdate,
  onResetDefaults,
}: BuilderEditorProps) {
  const [selectedAppId, setSelectedAppId] = useState<string>(config.apps[0]?.id || '');
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>(
    config.privacyPolicies[0]?.appId || ''
  );

  const selectedApp: AppEntry | undefined =
    config.apps.find((a) => a.id === selectedAppId) || config.apps[0];
  const selectedPolicy: PrivacyPolicyDoc | undefined =
    config.privacyPolicies.find((p) => p.appId === selectedPolicyId) || config.privacyPolicies[0];

  const tabs: { id: EditorSection; label: string }[] = [
    { id: 'company', label: 'Company' },
    { id: 'apps', label: 'Apps' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'setup', label: 'Setup & QR' },
    { id: 'design', label: 'Design' },
  ];

  const updateApp = (appId: string, patch: Partial<AppEntry>) => {
    onUpdate((prev) => ({
      ...prev,
      apps: prev.apps.map((app) => (app.id === appId ? { ...app, ...patch } : app)),
    }));
  };

  const updatePolicy = (appId: string, patch: Partial<PrivacyPolicyDoc>) => {
    onUpdate((prev) => ({
      ...prev,
      privacyPolicies: prev.privacyPolicies.map((pol) =>
        pol.appId === appId ? { ...pol, ...patch } : pol
      ),
    }));
  };

  const addNewApp = () => {
    const id = `app-${Date.now()}`;
    const newApp: AppEntry = {
      id,
      slug: id,
      name: 'New Wellbeing App',
      shortName: 'New App',
      category: 'Digital wellbeing',
      platform: 'Android',
      status: 'Planned',
      tagline: 'Short promise describing how this app restores calm.',
      description: 'Explain the problem this app solves and how it helps people live in the present.',
      audience: 'For anyone seeking calmer daily phone habits.',
      highlights: ['Simple focused purpose', 'Private and local-first'],
      playStoreUrl: '',
      imageUrl: '',
      imageAlt: 'New LivingLifeHereNow app preview',
    };
    const newPolicy: PrivacyPolicyDoc = {
      appId: id,
      appName: newApp.name,
      slug: `privacy-${id}`,
      effectiveDate: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      developerName: config.brandName,
      contactEmail: config.contactEmail,
      summary: `${newApp.name} is designed to respect your privacy and keep your personal data under your control.`,
      permissions: [],
      sections: [
        {
          id: `${id}-s1`,
          heading: '1. Information We Collect',
          body: 'Describe whether this app collects any personal data or keeps settings strictly local on the device.',
        },
        {
          id: `${id}-s2`,
          heading: '2. Contact Us',
          body: `For privacy questions, contact ${config.contactEmail}.`,
        },
      ],
    };
    onUpdate((prev) => ({
      ...prev,
      apps: [...prev.apps, newApp],
      privacyPolicies: [...prev.privacyPolicies, newPolicy],
    }));
    setSelectedAppId(id);
    setSelectedPolicyId(id);
  };

  const removeApp = (appId: string) => {
    if (config.apps.length <= 1) return;
    onUpdate((prev) => ({
      ...prev,
      apps: prev.apps.filter((a) => a.id !== appId),
      privacyPolicies: prev.privacyPolicies.filter((p) => p.appId !== appId),
    }));
  };

  const addFaq = () => {
    const id = `faq-${Date.now()}`;
    onUpdate((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          id,
          category: 'General',
          question: 'New question',
          answer: 'Write a clear, helpful answer here.',
        },
      ],
    }));
  };

  const addVideo = () => {
    const id = `vid-${Date.now()}`;
    onUpdate((prev) => ({
      ...prev,
      videos: [
        ...prev.videos,
        {
          id,
          appId: config.apps[0]?.id || '',
          title: 'New setup video walkthrough',
          description: 'Short explanation of what viewers will learn.',
          duration: 'Walkthrough · Coming soon',
          videoUrl: '',
          comingSoon: true,
        },
      ],
    }));
  };

  return (
    <div className="flex h-full flex-col border-r border-[#DDE2DC] bg-[#F4F6F3]">
      {/* Section Tabs */}
      <div className="border-b border-[#DDE2DC] bg-white px-4 py-3">
        <div className="flex flex-wrap gap-1">
          {tabs.map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeSection(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#526059] hover:bg-[#EDF1EC] hover:text-[#17211C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Editor Fields */}
      <div className="flex-1 overflow-y-auto p-5">
        {activeSection === 'company' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-[#17211C]">Brand &amp; contact</h3>
              <p className="mt-0.5 text-xs text-[#526059]">
                Shown across the header, privacy policies, and footer.
              </p>
            </div>
            <div className="grid gap-4">
              <div>
                <label className={LABEL_CLASS}>Company name</label>
                <input
                  className={INPUT_CLASS}
                  value={config.brandName}
                  onChange={(e) => onUpdate((p) => ({ ...p, brandName: e.target.value }))}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Contact email</label>
                <input
                  type="email"
                  className={INPUT_CLASS}
                  value={config.contactEmail}
                  onChange={(e) => onUpdate((p) => ({ ...p, contactEmail: e.target.value }))}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Google Sites URL (optional)</label>
                <input
                  type="url"
                  className={INPUT_CLASS}
                  value={config.websiteUrl}
                  placeholder="https://sites.google.com/view/your-site"
                  onChange={(e) => onUpdate((p) => ({ ...p, websiteUrl: e.target.value }))}
                />
              </div>
            </div>

            <div className="border-t border-[#DDE2DC] pt-5">
              <h3 className="text-sm font-semibold text-[#17211C]">Hero section</h3>
              <div className="mt-3 space-y-4">
                <div>
                  <label className={LABEL_CLASS}>Kicker line</label>
                  <input
                    className={INPUT_CLASS}
                    value={config.heroKicker}
                    onChange={(e) => onUpdate((p) => ({ ...p, heroKicker: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Headline</label>
                  <input
                    className={INPUT_CLASS}
                    value={config.heroHeadline}
                    onChange={(e) => onUpdate((p) => ({ ...p, heroHeadline: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Subheadline</label>
                  <textarea
                    rows={3}
                    className={INPUT_CLASS}
                    value={config.heroSubheadline}
                    onChange={(e) => onUpdate((p) => ({ ...p, heroSubheadline: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Primary button text</label>
                  <input
                    className={INPUT_CLASS}
                    value={config.heroCtaLabel}
                    onChange={(e) => onUpdate((p) => ({ ...p, heroCtaLabel: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Hero photo URL</label>
                  <input
                    className={INPUT_CLASS}
                    value={config.heroImageUrl}
                    placeholder="https://... or keep built-in photo"
                    onChange={(e) => onUpdate((p) => ({ ...p, heroImageUrl: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#DDE2DC] pt-5">
              <h3 className="text-sm font-semibold text-[#17211C]">Company message</h3>
              <div className="mt-3 space-y-4">
                <div>
                  <label className={LABEL_CLASS}>Mission heading</label>
                  <input
                    className={INPUT_CLASS}
                    value={config.missionHeading}
                    onChange={(e) => onUpdate((p) => ({ ...p, missionHeading: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Mission paragraphs (blank line between paragraphs)</label>
                  <textarea
                    rows={5}
                    className={INPUT_CLASS}
                    value={config.missionBody.join('\n\n')}
                    onChange={(e) =>
                      onUpdate((p) => ({
                        ...p,
                        missionBody: e.target.value
                          .split(/\n{2,}/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Closing statement</label>
                  <textarea
                    rows={2}
                    className={INPUT_CLASS}
                    value={config.missionStatement}
                    onChange={(e) => onUpdate((p) => ({ ...p, missionStatement: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Feature phone highlight heading</label>
                  <input
                    className={INPUT_CLASS}
                    value={config.transitionHeading}
                    onChange={(e) => onUpdate((p) => ({ ...p, transitionHeading: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Feature phone highlight text</label>
                  <textarea
                    rows={3}
                    className={INPUT_CLASS}
                    value={config.transitionBody}
                    onChange={(e) => onUpdate((p) => ({ ...p, transitionBody: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#DDE2DC] pt-5">
              <h3 className="text-sm font-semibold text-[#17211C]">Core principles</h3>
              <div className="mt-3 space-y-4">
                {config.principles.map((pr, idx) => (
                  <div key={pr.id} className="rounded-lg border border-[#DDE2DC] bg-white p-3.5">
                    <label className={LABEL_CLASS}>Principle {idx + 1} title</label>
                    <input
                      className={INPUT_CLASS}
                      value={pr.title}
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          principles: prev.principles.map((item) =>
                            item.id === pr.id ? { ...item, title: e.target.value } : item
                          ),
                        }))
                      }
                    />
                    <label className={`${LABEL_CLASS} mt-3`}>Description</label>
                    <textarea
                      rows={2}
                      className={INPUT_CLASS}
                      value={pr.description}
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          principles: prev.principles.map((item) =>
                            item.id === pr.id ? { ...item, description: e.target.value } : item
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'apps' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#17211C]">Your apps</h3>
              <button
                type="button"
                onClick={addNewApp}
                className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1.5 text-xs font-medium text-[#1B4332] border border-[#D4DAD2] hover:bg-[#EDF1EC] whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add app
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {config.apps.map((app) => {
                const active = selectedApp?.id === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedAppId(app.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#1B4332] bg-[#E8F0EC] text-[#143326]'
                        : 'border-[#DDE2DC] bg-white text-[#526059] hover:text-[#17211C]'
                    }`}
                  >
                    {app.shortName}
                  </button>
                );
              })}
            </div>

            {selectedApp && (
              <div className="space-y-4 rounded-xl border border-[#DDE2DC] bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#526059]">Editing app details</span>
                  {config.apps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeApp(selectedApp.id)}
                      className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  )}
                </div>

                <div>
                  <label className={LABEL_CLASS}>Full app name</label>
                  <input
                    className={INPUT_CLASS}
                    value={selectedApp.name}
                    onChange={(e) => updateApp(selectedApp.id, { name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Short tab label</label>
                    <input
                      className={INPUT_CLASS}
                      value={selectedApp.shortName}
                      onChange={(e) => updateApp(selectedApp.id, { shortName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Category</label>
                    <input
                      className={INPUT_CLASS}
                      value={selectedApp.category}
                      onChange={(e) => updateApp(selectedApp.id, { category: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Platform</label>
                    <input
                      className={INPUT_CLASS}
                      value={selectedApp.platform}
                      onChange={(e) => updateApp(selectedApp.id, { platform: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Status label</label>
                    <input
                      className={INPUT_CLASS}
                      value={selectedApp.status}
                      onChange={(e) => updateApp(selectedApp.id, { status: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className={LABEL_CLASS}>Tagline</label>
                  <input
                    className={INPUT_CLASS}
                    value={selectedApp.tagline}
                    onChange={(e) => updateApp(selectedApp.id, { tagline: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Description</label>
                  <textarea
                    rows={4}
                    className={INPUT_CLASS}
                    value={selectedApp.description}
                    onChange={(e) => updateApp(selectedApp.id, { description: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Key highlights (one per line)</label>
                  <textarea
                    rows={4}
                    className={INPUT_CLASS}
                    value={selectedApp.highlights.join('\n')}
                    onChange={(e) =>
                      updateApp(selectedApp.id, {
                        highlights: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Who it is for</label>
                  <input
                    className={INPUT_CLASS}
                    value={selectedApp.audience}
                    onChange={(e) => updateApp(selectedApp.id, { audience: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Google Play Store URL (optional)</label>
                  <input
                    type="url"
                    className={INPUT_CLASS}
                    value={selectedApp.playStoreUrl}
                    placeholder="https://play.google.com/store/apps/details?id=..."
                    onChange={(e) => updateApp(selectedApp.id, { playStoreUrl: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>App image URL</label>
                  <input
                    className={INPUT_CLASS}
                    value={selectedApp.imageUrl}
                    placeholder="https://... or keep built-in photo"
                    onChange={(e) => updateApp(selectedApp.id, { imageUrl: e.target.value })}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === 'privacy' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-[#17211C]">App privacy policies</h3>
              <p className="mt-0.5 text-xs text-[#526059]">
                Review and tailor each policy before submitting URLs to Google Play Console.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {config.privacyPolicies.map((pol) => {
                const active = selectedPolicy?.appId === pol.appId;
                return (
                  <button
                    key={pol.appId}
                    type="button"
                    onClick={() => setSelectedPolicyId(pol.appId)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#1B4332] bg-[#E8F0EC] text-[#143326]'
                        : 'border-[#DDE2DC] bg-white text-[#526059] hover:text-[#17211C]'
                    }`}
                  >
                    {pol.appName}
                  </button>
                );
              })}
            </div>

            {selectedPolicy && (
              <div className="space-y-4">
                <div className="space-y-3 rounded-xl border border-[#DDE2DC] bg-white p-4">
                  <div>
                    <label className={LABEL_CLASS}>Policy app name</label>
                    <input
                      className={INPUT_CLASS}
                      value={selectedPolicy.appName}
                      onChange={(e) => updatePolicy(selectedPolicy.appId, { appName: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Developer name</label>
                      <input
                        className={INPUT_CLASS}
                        value={selectedPolicy.developerName}
                        onChange={(e) =>
                          updatePolicy(selectedPolicy.appId, { developerName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Effective date</label>
                      <input
                        className={INPUT_CLASS}
                        value={selectedPolicy.effectiveDate}
                        onChange={(e) =>
                          updatePolicy(selectedPolicy.appId, { effectiveDate: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Contact email</label>
                    <input
                      className={INPUT_CLASS}
                      value={selectedPolicy.contactEmail}
                      onChange={(e) =>
                        updatePolicy(selectedPolicy.appId, { contactEmail: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Opening summary</label>
                    <textarea
                      rows={3}
                      className={INPUT_CLASS}
                      value={selectedPolicy.summary}
                      onChange={(e) => updatePolicy(selectedPolicy.appId, { summary: e.target.value })}
                    />
                  </div>
                </div>

                {/* Policy Permissions */}
                <div className="space-y-3 rounded-xl border border-[#DDE2DC] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-[#17211C]">Permissions disclosed</h4>
                    <button
                      type="button"
                      onClick={() =>
                        updatePolicy(selectedPolicy.appId, {
                          permissions: [
                            ...selectedPolicy.permissions,
                            {
                              id: `perm-${Date.now()}`,
                              name: 'Permission name',
                              purpose: 'Explain why this permission is required.',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add
                    </button>
                  </div>
                  {selectedPolicy.permissions.map((perm) => (
                    <div key={perm.id} className="space-y-2 border-t border-[#EDF1EC] pt-3">
                      <div className="flex items-center gap-2">
                        <input
                          className={INPUT_CLASS}
                          value={perm.name}
                          onChange={(e) =>
                            updatePolicy(selectedPolicy.appId, {
                              permissions: selectedPolicy.permissions.map((p) =>
                                p.id === perm.id ? { ...p, name: e.target.value } : p
                              ),
                            })
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updatePolicy(selectedPolicy.appId, {
                              permissions: selectedPolicy.permissions.filter((p) => p.id !== perm.id),
                            })
                          }
                          aria-label="Remove permission"
                          className="rounded-md p-2 text-[#64736B] hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        className={INPUT_CLASS}
                        value={perm.purpose}
                        onChange={(e) =>
                          updatePolicy(selectedPolicy.appId, {
                            permissions: selectedPolicy.permissions.map((p) =>
                              p.id === perm.id ? { ...p, purpose: e.target.value } : p
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                </div>

                {/* Policy Sections */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-[#17211C]">Policy sections</h4>
                    <button
                      type="button"
                      onClick={() =>
                        updatePolicy(selectedPolicy.appId, {
                          sections: [
                            ...selectedPolicy.sections,
                            {
                              id: `sec-${Date.now()}`,
                              heading: `${selectedPolicy.sections.length + 1}. Additional section`,
                              body: 'Enter your policy details here.',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[#D4DAD2] bg-white px-2.5 py-1 text-xs font-medium text-[#1B4332] hover:bg-[#EDF1EC]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add section
                    </button>
                  </div>
                  {selectedPolicy.sections.map((sec) => (
                    <div key={sec.id} className="space-y-2 rounded-xl border border-[#DDE2DC] bg-white p-3.5">
                      <div className="flex items-center gap-2">
                        <input
                          className={INPUT_CLASS}
                          value={sec.heading}
                          onChange={(e) =>
                            updatePolicy(selectedPolicy.appId, {
                              sections: selectedPolicy.sections.map((s) =>
                                s.id === sec.id ? { ...s, heading: e.target.value } : s
                              ),
                            })
                          }
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updatePolicy(selectedPolicy.appId, {
                              sections: selectedPolicy.sections.filter((s) => s.id !== sec.id),
                            })
                          }
                          aria-label="Remove section"
                          className="rounded-md p-2 text-[#64736B] hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        className={INPUT_CLASS}
                        value={sec.body}
                        onChange={(e) =>
                          updatePolicy(selectedPolicy.appId, {
                            sections: selectedPolicy.sections.map((s) =>
                              s.id === sec.id ? { ...s, body: e.target.value } : s
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === 'setup' && (
          <div className="space-y-6">
            {/* QR Codes */}
            <div>
              <h3 className="text-sm font-semibold text-[#17211C]">Setup QR codes</h3>
              <p className="mt-0.5 text-xs text-[#526059]">
                Uncheck "Coming soon" and paste the real Play Store or setup URL to activate downloads.
              </p>
              <div className="mt-3 space-y-3">
                {config.qrCodes.map((qr) => (
                  <div key={qr.id} className="space-y-2.5 rounded-xl border border-[#DDE2DC] bg-white p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#17211C]">{qr.label}</span>
                      <label className="flex items-center gap-1.5 text-xs text-[#526059]">
                        <input
                          type="checkbox"
                          checked={qr.comingSoon}
                          onChange={(e) =>
                            onUpdate((prev) => ({
                              ...prev,
                              qrCodes: prev.qrCodes.map((item) =>
                                item.id === qr.id ? { ...item, comingSoon: e.target.checked } : item
                              ),
                            }))
                          }
                        />
                        Coming soon
                      </label>
                    </div>
                    <input
                      className={INPUT_CLASS}
                      value={qr.label}
                      placeholder="Label"
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          qrCodes: prev.qrCodes.map((item) =>
                            item.id === qr.id ? { ...item, label: e.target.value } : item
                          ),
                        }))
                      }
                    />
                    <input
                      type="url"
                      className={INPUT_CLASS}
                      value={qr.targetUrl}
                      placeholder="https://play.google.com/store/apps/..."
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          qrCodes: prev.qrCodes.map((item) =>
                            item.id === qr.id ? { ...item, targetUrl: e.target.value } : item
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Videos */}
            <div className="border-t border-[#DDE2DC] pt-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#17211C]">Setup &amp; usage videos</h3>
                <button
                  type="button"
                  onClick={addVideo}
                  className="inline-flex items-center gap-1 rounded-md border border-[#D4DAD2] bg-white px-2.5 py-1 text-xs font-medium text-[#1B4332] hover:bg-[#EDF1EC]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add video
                </button>
              </div>
              <div className="mt-3 space-y-3">
                {config.videos.map((video) => (
                  <div key={video.id} className="space-y-2.5 rounded-xl border border-[#DDE2DC] bg-white p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="flex items-center gap-1.5 text-xs text-[#526059]">
                        <input
                          type="checkbox"
                          checked={video.comingSoon}
                          onChange={(e) =>
                            onUpdate((prev) => ({
                              ...prev,
                              videos: prev.videos.map((v) =>
                                v.id === video.id ? { ...v, comingSoon: e.target.checked } : v
                              ),
                            }))
                          }
                        />
                        Coming soon
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate((prev) => ({
                            ...prev,
                            videos: prev.videos.filter((v) => v.id !== video.id),
                          }))
                        }
                        aria-label="Delete video"
                        className="text-xs text-[#64736B] hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      className={INPUT_CLASS}
                      value={video.title}
                      placeholder="Video title"
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          videos: prev.videos.map((v) =>
                            v.id === video.id ? { ...v, title: e.target.value } : v
                          ),
                        }))
                      }
                    />
                    <input
                      type="url"
                      className={INPUT_CLASS}
                      value={video.videoUrl}
                      placeholder="YouTube or Vimeo URL"
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          videos: prev.videos.map((v) =>
                            v.id === video.id ? { ...v, videoUrl: e.target.value } : v
                          ),
                        }))
                      }
                    />
                    <input
                      className={INPUT_CLASS}
                      value={video.duration}
                      placeholder="e.g. 2 min walkthrough"
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          videos: prev.videos.map((v) =>
                            v.id === video.id ? { ...v, duration: e.target.value } : v
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="border-t border-[#DDE2DC] pt-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#17211C]">FAQ items</h3>
                <button
                  type="button"
                  onClick={addFaq}
                  className="inline-flex items-center gap-1 rounded-md border border-[#D4DAD2] bg-white px-2.5 py-1 text-xs font-medium text-[#1B4332] hover:bg-[#EDF1EC]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add FAQ
                </button>
              </div>
              <div className="mt-3 space-y-3">
                {config.faqs.map((faq) => (
                  <div key={faq.id} className="space-y-2 rounded-xl border border-[#DDE2DC] bg-white p-3.5">
                    <div className="flex items-center gap-2">
                      <input
                        className={INPUT_CLASS}
                        value={faq.category}
                        placeholder="Category"
                        onChange={(e) =>
                          onUpdate((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f) =>
                              f.id === faq.id ? { ...f, category: e.target.value } : f
                            ),
                          }))
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate((prev) => ({
                            ...prev,
                            faqs: prev.faqs.filter((f) => f.id !== faq.id),
                          }))
                        }
                        aria-label="Remove FAQ"
                        className="rounded-md p-2 text-[#64736B] hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      className={INPUT_CLASS}
                      value={faq.question}
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          faqs: prev.faqs.map((f) =>
                            f.id === faq.id ? { ...f, question: e.target.value } : f
                          ),
                        }))
                      }
                    />
                    <textarea
                      rows={3}
                      className={INPUT_CLASS}
                      value={faq.answer}
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          faqs: prev.faqs.map((f) =>
                            f.id === faq.id ? { ...f, answer: e.target.value } : f
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'design' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#17211C]">Website color palette</h3>
              <p className="mt-0.5 text-xs text-[#526059]">
                Applies immediately to the live preview and exported Google Sites HTML.
              </p>
              <div className="mt-3 grid gap-2.5">
                {(Object.keys(THEME_PALETTES) as ThemeId[]).map((id) => {
                  const p = THEME_PALETTES[id];
                  const selected = config.themeId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onUpdate((prev) => ({ ...prev, themeId: id }))}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                        selected
                          ? 'border-[#1B4332] bg-white ring-1 ring-[#1B4332]'
                          : 'border-[#DDE2DC] bg-white hover:border-[#AAB5AD]'
                      }`}
                    >
                      <span
                        className="h-8 w-8 shrink-0 rounded-md border border-black/10"
                        style={{ backgroundColor: p.accent }}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-sm font-medium text-[#17211C]">{p.name}</div>
                        <div className="text-xs text-[#526059]">{p.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#DDE2DC] pt-5">
              <h3 className="text-sm font-semibold text-[#17211C]">Visible sections</h3>
              <p className="mt-0.5 text-xs text-[#526059]">
                Hide sections you are not ready to publish yet.
              </p>
              <div className="mt-3 space-y-2.5 rounded-xl border border-[#DDE2DC] bg-white p-4">
                {(
                  [
                    ['showPrinciples', 'Core principles'],
                    ['showApps', 'Apps showcase'],
                    ['showTransitionNote', 'Feature phone transition note'],
                    ['showPrivacySummary', 'Privacy policies on main page'],
                    ['showQrCodes', 'Setup QR codes'],
                    ['showVideos', 'Setup & usage videos'],
                    ['showFaq', 'Frequently asked questions'],
                  ] as [keyof SectionVisibility, string][]
                ).map(([key, label]) => (
                  <label key={key} className="flex items-center justify-between gap-3 text-sm text-[#17211C]">
                    <span>{label}</span>
                    <input
                      type="checkbox"
                      checked={config.visibility[key]}
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          visibility: {
                            ...prev.visibility,
                            [key]: e.target.checked,
                          },
                        }))
                      }
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-[#DDE2DC] pt-5">
              <h3 className="text-sm font-semibold text-[#17211C]">Reset content</h3>
              <p className="mt-0.5 text-xs text-[#526059]">
                Restore the original LivingLifeHereNow copy, apps, and policies.
              </p>
              <button
                type="button"
                onClick={onResetDefaults}
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#D4DAD2] bg-white px-4 py-2 text-xs font-medium text-[#17211C] hover:bg-[#EDF1EC]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset to default site
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
