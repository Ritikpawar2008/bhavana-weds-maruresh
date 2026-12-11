import React, { useState } from 'react';
import { MangalKalashIcon } from './MarathiOrnaments';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackNode?: React.ReactNode;
}

/**
 * Image component that prevents layout shifts and handles missing/broken local assets gracefully.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackNode,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (!src || hasError) {
    if (fallbackNode) {
      return <div className={className}>{fallbackNode}</div>;
    }
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E9DAC4]/70 border border-[#C49A51]/40 text-[#6F281F]/80 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MangalKalashIcon className="w-9 h-9 mb-1.5 opacity-80" />
        <span className="text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9DAC4]/45 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${imgClassName} transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};
