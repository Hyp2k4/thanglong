import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-limestone via-[#e3e0d6] to-[#d5d0c3] text-ink-muted ${className}`}
      >
        <Landmark className="h-8 w-8 stroke-[1.25] text-celadon/70" aria-hidden="true" />
        <p className="max-w-xs px-4 text-center font-serif text-sm italic text-ink-muted">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-limestone ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
      />
    </div>
  );
}
