import { Image as ImageIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sanitizeUrl } from '../utils/media';

interface EditorialImageProps {
  src: string;
  alt: string;
  title: string;
  accentColor: string;
  softBg: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  title,
  accentColor,
  softBg,
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const safeSrc = sanitizeUrl(src, true);

  useEffect(() => {
    setFailed(false);
  }, [safeSrc]);

  if (!safeSrc || failed) {
    return (
      <div
        className={`flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
        style={{ backgroundColor: softBg, color: accentColor }}
      >
        <ImageIcon className="h-7 w-7 opacity-75" strokeWidth={1.5} aria-hidden="true" />
        <span className="max-w-[22ch] text-sm font-medium opacity-90">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
