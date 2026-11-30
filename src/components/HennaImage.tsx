import {useState} from 'react';

interface HennaImageProps {
  src: string;
  alt: string;
  className?: string;
  title?: string;
}

export function HennaImage({src, alt, className = '', title}: HennaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#07261E] via-[#041B15] to-[#0A3328] border border-[#D8B25E]/25 p-6 text-center ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#D8B25E]/80"
        >
          <path
            d="M24 4C27 12 34 15 44 24C34 33 27 36 24 44C21 36 14 33 4 24C14 15 21 12 24 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <p className="font-display text-lg italic text-[#E8CA82]">
          {title ?? 'Preet Mehndi Design'}
        </p>
        <p className="mt-1 text-xs text-[#BEB59D]">Handcrafted Organic Henna</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
