import { Monitor, Smartphone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BuilderEditor } from './components/BuilderEditor';
import { ExportModal } from './components/ExportModal';
import { SitePreview } from './components/SitePreview';
import { DEFAULT_SITE_CONFIG } from './data/defaultSiteConfig';
import { BuilderTab, EditorSection, SiteConfig } from './types/site';
import { ExportScope } from './utils/exportGoogleSites';

const STORAGE_KEY = 'livinglifeherenow_site_config_v1';

function loadInitialConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    if (!parsed.brandName || !Array.isArray(parsed.apps)) {
      return DEFAULT_SITE_CONFIG;
    }
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      visibility: {
        ...DEFAULT_SITE_CONFIG.visibility,
        ...(parsed.visibility || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(loadInitialConfig);
  const [activeTab, setActiveTab] = useState<BuilderTab>('preview');
  const [editorSection, setEditorSection] = useState<EditorSection>('company');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [exportOpen, setExportOpen] = useState(false);
  const [exportScope, setExportScope] = useState<ExportScope>({ type: 'full' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Storage quota errors ignored gracefully
    }
  }, [config]);

  const handleUpdate = (updater: (prev: SiteConfig) => SiteConfig) => {
    setConfig((prev) => updater(prev));
  };

  const handleOpenEditor = (section: EditorSection) => {
    setEditorSection(section);
    setActiveTab('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportPolicy = (appId: string) => {
    setExportScope({ type: 'privacy', appId });
    setExportOpen(true);
  };

  const handleOpenFullExport = () => {
    setExportScope({ type: 'full' });
    setExportOpen(true);
  };

  const handleResetDefaults = () => {
    setConfig(DEFAULT_SITE_CONFIG);
  };

  const navItems: { id: BuilderTab; label: string }[] = [
    { id: 'preview', label: 'Site Preview' },
    { id: 'editor', label: 'Edit Content' },
    { id: 'privacy', label: 'Privacy Policies' },
    { id: 'setup', label: 'Setup & Help' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9F7] text-[#17211C]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#DDE2DC] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-element Brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className="font-display text-lg font-semibold tracking-tight text-[#17211C] whitespace-nowrap shrink-0"
          >
            {config.brandName}
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Workspace navigation">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0 });
                  }}
                  className={`border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'border-[#1B4332] text-[#17211C]'
                      : 'border-transparent text-[#526059] hover:text-[#17211C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleOpenFullExport}
              className="rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#143326]"
            >
              Export for Google Sites
            </button>
          </div>
        </div>

        {/* Mobile compact nav row (total sticky header stays <= 15% viewport height) */}
        <nav
          className="flex items-center gap-4 overflow-x-auto border-t border-[#EDF1EC] px-4 py-2 md:hidden"
          aria-label="Mobile workspace navigation"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0 });
                }}
                className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                  active ? 'text-[#1B4332] underline underline-offset-4' : 'text-[#526059]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      {activeTab === 'editor' ? (
        <main className="grid flex-1 grid-cols-1 lg:grid-cols-[400px_1fr] lg:h-[calc(100vh-4rem)] lg:overflow-hidden">
          <div className="h-auto lg:h-full lg:overflow-hidden">
            <BuilderEditor
              config={config}
              activeSection={editorSection}
              onChangeSection={setEditorSection}
              onUpdate={handleUpdate}
              onResetDefaults={handleResetDefaults}
            />
          </div>

          <div className="flex flex-col bg-[#E8ECE7] lg:h-full lg:overflow-hidden">
            {/* Compact Preview Toolbar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#DDE2DC] bg-[#F4F6F3] px-5 py-2.5">
              <div className="text-xs text-[#526059]">
                Live preview · Changes saved automatically in browser
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-[#D4DAD2] bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  aria-label="Desktop preview"
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    previewDevice === 'desktop'
                      ? 'bg-[#1B4332] text-white'
                      : 'text-[#526059] hover:text-[#17211C]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  aria-label="Mobile preview"
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    previewDevice === 'mobile'
                      ? 'bg-[#1B4332] text-white'
                      : 'text-[#526059] hover:text-[#17211C]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  Mobile
                </button>
              </div>
            </div>

            {/* Preview Frame */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6">
              <div
                className={`mx-auto overflow-hidden rounded-xl border border-[#D4DAD2] bg-white shadow-sm transition-all duration-200 ${
                  previewDevice === 'mobile' ? 'max-w-[390px]' : 'max-w-[1180px]'
                }`}
              >
                <SitePreview
                  config={config}
                  compact={previewDevice === 'mobile'}
                  onExportPolicy={handleExportPolicy}
                  onOpenEditor={handleOpenEditor}
                />
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main className="flex-1">
          <SitePreview
            config={config}
            focus={
              activeTab === 'privacy' ? 'privacy' : activeTab === 'setup' ? 'setup' : 'all'
            }
            onExportPolicy={handleExportPolicy}
            onOpenEditor={handleOpenEditor}
          />
        </main>
      )}

      {/* Google Sites Export & Publishing Modal */}
      <ExportModal
        isOpen={exportOpen}
        config={config}
        initialScope={exportScope}
        onClose={() => setExportOpen(false)}
        onImportConfig={(next) => setConfig(next)}
      />
    </div>
  );
}
