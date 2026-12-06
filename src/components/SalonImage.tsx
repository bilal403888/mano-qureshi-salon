import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function SalonImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle,
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4E4DF] via-[#FBF8F5] to-[#EAD7CF] p-6 text-center ${className}`}
      >
        <Sparkles className="mb-2 h-6 w-6 text-[#B88E52]" aria-hidden="true" />
        <p className="font-serif text-lg font-medium text-[#2D1F1A]">
          {fallbackTitle || 'Mano Qureshi Salon'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
