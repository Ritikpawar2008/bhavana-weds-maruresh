import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * Supplied antique-gold horizontal divider cutout (11_decorative_divider.png)
 */
export const SuppliedDivider: React.FC<OrnamentProps> = ({ className = '' }) => (
  <div className={`flex justify-center my-3 ${className}`} aria-hidden="true">
    <img
      src="/images/wedding/layers/11_divider_clean.png"
      alt=""
      className="w-56 max-w-[78%] h-auto block select-none pointer-events-none"
      loading="lazy"
    />
  </div>
);

/**
 * Supplied antique-gold floral corner scroll flourish (12_floral_corner.png)
 * Reusable across all four corners via orientation.
 */
export const SuppliedCorner: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const posClasses: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: 'top-2 left-2 -scale-x-100 -scale-y-100',
    tr: 'top-2 right-2 -scale-y-100',
    bl: 'bottom-2 left-2 -scale-x-100',
    br: 'bottom-2 right-2',
  };

  return (
    <img
      src="/images/wedding/layers/12_floral_corner_clean.png"
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`absolute w-10 sm:w-12 h-auto pointer-events-none select-none opacity-75 ${posClasses[position]} ${className}`}
    />
  );
};
