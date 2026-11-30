import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  caption?: string;
  priority?: boolean;
  objectPositionClass?: string;
  roundedClass?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[3/4]',
  caption,
  priority = false,
  objectPositionClass = 'object-center',
  roundedClass = '',
  className = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative overflow-hidden bg-[#E8E0D5] border border-[#E8E0D5] ${roundedClass} ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-700 ease-out hover:scale-[1.015]`}
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7F5F0] to-[#E8E0D5] text-[#34483F]"
          >
            <svg
              aria-hidden="true"
              className="w-8 h-8 mb-3 opacity-60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            >
              <path d="M12 21c4.5-3 7-7 7-11.5C19 5.5 15.8 3 12 3S5 5.5 5 9.5C5 14 7.5 18 12 21Z" />
              <path d="M12 10v11" />
            </svg>
            <p className="font-serif text-lg text-[#333631]">
              Lucía Grisel Molina
            </p>
            <p className="text-xs text-[#333631]/75 mt-1 max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#333631]/70 font-sans">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
