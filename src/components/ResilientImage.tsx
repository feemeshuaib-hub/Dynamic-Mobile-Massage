import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF7F0] via-[#F3EEE2] to-[#EBD8A5]/50 px-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="h-9 w-9 text-[#A67F24] mb-3"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M24 9c3.5 5 5.2 10.5 5.2 16 0 4-1.8 7.5-5.2 10-3.4-2.5-5.2-6-5.2-10 0-5.5 1.7-11 5.2-16Z" />
          <path d="M24 35c5.2-.5 10.2-3.5 13-8.5-5-.2-9.8 1.8-13 5.5" />
          <path d="M24 35c-5.2-.5-10.2-3.5-13-8.5 5-.2 9.8 1.8 13 5.5" />
        </svg>
        <span className="font-display text-lg font-semibold text-[#1A1712]">
          {fallbackTitle || 'Dynamic Mobile Massage'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5F0E5] ${containerClassName}`}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
