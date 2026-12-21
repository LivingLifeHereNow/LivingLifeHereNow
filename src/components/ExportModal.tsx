import { Check, Copy, Download, FileJson, Upload, X } from 'lucide-react';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { SiteConfig } from '../types/site';
import {
  ExportScope,
  generateGoogleSitesHtml,
  getExportFilename,
} from '../utils/exportGoogleSites';

interface ExportModalProps {
  isOpen: boolean;
  config: SiteConfig;
  initialScope?: ExportScope;
  onClose: () => void;
  onImportConfig: (nextConfig: SiteConfig) => void;
}

export function ExportModal({
  isOpen,
  config,
  initialScope,
  onClose,
  onImportConfig,
}: ExportModalProps) {
  const [scopeKey, setScopeKey] = useState<string>('full');
  const [embedPhotos, setEmbedPhotos] = useState<boolean>(true);
  const [htmlOutput, setHtmlOutput] = useState<string>('');
  const [generating, setGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [importError, setImportError] = useState<string>('');
  const [importSuccess, setImportSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (initialScope?.type === 'privacy') {
      setScopeKey(`privacy:${initialScope.appId}`);
    } else if (initialScope) {
      setScopeKey(initialScope.type);
    }
  }, [isOpen, initialScope]);

  const currentScope: ExportScope = scopeKey.startsWith('privacy:')
    ? { type: 'privacy', appId: scopeKey.replace('privacy:', '') }
    : (scopeKey as 'full' | 'home' | 'apps' | 'setup') === 'home'
    ? { type: 'home' }
    : scopeKey === 'apps'
    ? { type: 'apps' }
    : scopeKey === 'setup'
    ? { type: 'setup' }
    : { type: 'full' };

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setGenerating(true);
    generateGoogleSitesHtml(config, currentScope, { embedPhotos })
      .then((html) => {
        if (active) {
          setHtmlOutput(html);
          setGenerating(false);
        }
      })
      .catch(() => {
        if (active) {
          setHtmlOutput('');
          setGenerating(false);
        }
      });
    return () => {
      active = false;
    };
  }, [isOpen, scopeKey, embedPhotos, config]);

  if (!isOpen) return null;

  const sizeKb = Math.round((new Blob([htmlOutput]).size / 1024) * 10) / 10;

  const handleCopy = async () => {
    if (!htmlOutput) return;
    try {
      await navigator.clipboard.writeText(htmlOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback via hidden textarea
      const area = document.createElement('textarea');
      area.value = htmlOutput;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadHtml = () => {
    if (!htmlOutput) return;
    const blob = new Blob([htmlOutput], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = getExportFilename(currentScope, config);
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'livinglifeherenow-backup.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    setImportError('');
    setImportSuccess(false);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed.brandName || !Array.isArray(parsed.apps)) {
          setImportError('That file does not look like a LivingLifeHereNow backup.');
          return;
        }
        onImportConfig(parsed as SiteConfig);
        setImportSuccess(true);
        setTimeout(() => setImportSuccess(false), 2500);
      } catch {
        setImportError('Could not read JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17211C]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl border border-[#DDE2DC] bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DDE2DC] px-6 py-4">
          <div>
            <h2 id="export-modal-title" className="font-display text-xl font-medium text-[#17211C]">
              Publish to Google Sites
            </h2>
            <p className="mt-0.5 text-xs text-[#526059]">
              Copy self-contained HTML straight into Google Sites Embed Code or download each page.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="rounded-lg p-2 text-[#526059] transition-colors hover:bg-[#F2F5F1] hover:text-[#17211C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 gap-6 overflow-y-auto p-6 md:grid-cols-[260px_1fr]">
          {/* Left column: Scope selector + backup */}
          <div className="space-y-5">
            <div>
              <div className="mb-2 text-xs font-semibold text-[#17211C]">Choose what to export</div>
              <div className="space-y-1">
                {[
                  { key: 'full', label: 'Full website (all tabs)' },
                  { key: 'home', label: 'Home & company message' },
                  { key: 'apps', label: 'Apps showcase' },
                  { key: 'setup', label: 'Setup QR, videos & FAQ' },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setScopeKey(opt.key)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      scopeKey === opt.key
                        ? 'bg-[#1B4332] text-white'
                        : 'text-[#44524B] hover:bg-[#F2F5F1]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="mb-2 mt-4 text-xs font-semibold text-[#17211C]">
                Individual privacy policy pages
              </div>
              <div className="space-y-1">
                {config.privacyPolicies.map((pol) => {
                  const k = `privacy:${pol.appId}`;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setScopeKey(k)}
                      className={`w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                        scopeKey === k
                          ? 'bg-[#1B4332] text-white'
                          : 'text-[#44524B] hover:bg-[#F2F5F1]'
                      }`}
                    >
                      {pol.appName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#DDE2DC] pt-4">
              <label className="flex items-start gap-2.5 text-xs text-[#44524B]">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={embedPhotos}
                  onChange={(e) => setEmbedPhotos(e.target.checked)}
                />
                <span>
                  <strong className="font-semibold text-[#17211C]">Embed photos inside HTML</strong>
                  <br />
                  Shows built-in photography inside Google Sites without separate image hosting.
                </span>
              </label>
            </div>

            <div className="border-t border-[#DDE2DC] pt-4">
              <div className="mb-2 text-xs font-semibold text-[#17211C]">Backup your edits</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DAD2] bg-white px-3 py-1.5 text-xs font-medium text-[#17211C] hover:bg-[#F2F5F1]"
                >
                  <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
                  Save JSON
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DAD2] bg-white px-3 py-1.5 text-xs font-medium text-[#17211C] hover:bg-[#F2F5F1]"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  Load JSON
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  className="hidden"
                />
              </div>
              {importError && <p className="mt-2 text-xs text-red-700">{importError}</p>}
              {importSuccess && (
                <p className="mt-2 text-xs text-[#1B4332]">Backup loaded into editor.</p>
              )}
            </div>
          </div>

          {/* Right column: Code output & Google Sites checklist */}
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-[#526059]">
                <span className="font-mono-code font-medium text-[#17211C]">
                  {getExportFilename(currentScope, config)}
                </span>
                {' · '}
                <span className="tabular-nums">{generating ? 'Building…' : `${sizeKb} KB`}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={generating || !htmlOutput}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B4332] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#143326] disabled:opacity-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied HTML
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy embed code
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  disabled={generating || !htmlOutput}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DAD2] bg-white px-4 py-2 text-xs font-medium text-[#17211C] whitespace-nowrap hover:bg-[#F2F5F1] disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download .html
                </button>
              </div>
            </div>

            <textarea
              readOnly
              value={generating ? 'Preparing self-contained HTML for Google Sites…' : htmlOutput}
              aria-label="Generated Google Sites HTML embed code"
              className="font-mono-code h-60 w-full resize-none rounded-xl border border-[#DDE2DC] bg-[#F8F9F7] p-3.5 text-[11px] leading-relaxed text-[#25312B] focus:outline-none"
            />

            <div className="rounded-xl bg-[#EEF2ED] p-4">
              <div className="text-xs font-semibold text-[#17211C]">
                How to host this on Google Sites
              </div>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#3E4C45]">
                <li>
                  Open <strong>sites.google.com</strong> and create a blank site named{' '}
                  <strong>{config.brandName}</strong>.
                </li>
                <li>
                  On a page, select <strong>Insert → Embed → Embed code</strong>, paste the copied
                  HTML, click <strong>Next → Insert</strong>, and drag the frame wider and taller.
                </li>
                <li>
                  For Google Play Console, create separate pages (for example{' '}
                  <span className="font-mono-code">/privacy-livelifelock</span>,{' '}
                  <span className="font-mono-code">/privacy-minimalist-browser</span>, and{' '}
                  <span className="font-mono-code">/privacy-contacts-manager</span>) and embed each
                  app’s individual privacy policy above.
                </li>
                <li>
                  Click <strong>Publish</strong> in Google Sites. Your site and policy URLs are now
                  live on Google hosting with free HTTPS and optional custom domain support.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
