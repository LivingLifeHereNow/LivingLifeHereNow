import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { QrItem, ThemePalette } from '../types/site';
import { generateQrDataUrl, generateQrSvg } from '../utils/qr';

interface QrCodeBlockProps {
  item: QrItem;
  palette: ThemePalette;
  showDownload?: boolean;
}

export function QrCodeBlock({ item, palette, showDownload = true }: QrCodeBlockProps) {
  const [pngUrl, setPngUrl] = useState<string>('');
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    generateQrDataUrl(item.targetUrl, palette.ink, '#FFFFFF', 480)
      .then((url) => {
        if (active) setPngUrl(url);
      })
      .catch(() => {
        if (active) setPngUrl('');
      });
    generateQrSvg(item.targetUrl, palette.ink, '#FFFFFF', 220)
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });
    return () => {
      active = false;
    };
  }, [item.targetUrl, palette.ink]);

  const handleDownloadPng = () => {
    if (!pngUrl) return;
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `${item.appId || 'livinglifeherenow'}-setup-qr.png`;
    link.click();
  };

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${item.appId || 'livinglifeherenow'}-setup-qr.svg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div
      className="flex flex-col rounded-xl border p-6"
      style={{ backgroundColor: palette.surface, borderColor: palette.border }}
    >
      <div
        className="relative mb-4 flex aspect-square items-center justify-center rounded-lg border bg-white p-4"
        style={{ borderColor: palette.border }}
      >
        {pngUrl ? (
          <img
            src={pngUrl}
            alt={`Setup QR code for ${item.label}`}
            className={`h-full w-full max-w-[180px] object-contain transition-opacity ${
              item.comingSoon ? 'opacity-20 grayscale' : 'opacity-100'
            }`}
          />
        ) : (
          <div className="text-xs" style={{ color: palette.muted }}>
            Generating QR code…
          </div>
        )}
        {item.comingSoon && (
          <div
            className="absolute inset-x-4 rounded-md border bg-white/95 px-3 py-1.5 text-center text-xs font-medium"
            style={{ borderColor: palette.border, color: palette.ink }}
          >
            Coming soon
          </div>
        )}
      </div>

      <h4 className="text-base font-semibold" style={{ color: palette.ink }}>
        {item.label}
      </h4>
      <p className="mt-1 text-sm" style={{ color: palette.muted }}>
        {item.subtitle}
      </p>

      {showDownload && !item.comingSoon && (
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors hover:bg-black/5"
            style={{ borderColor: palette.border, color: palette.ink }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            PNG
          </button>
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors hover:bg-black/5"
            style={{ borderColor: palette.border, color: palette.ink }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            SVG
          </button>
        </div>
      )}
    </div>
  );
}
