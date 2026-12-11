import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * Traditional Maharashtrian Mango-Leaf & Marigold Toran (आंब्याच्या पानांचे व झेंडूचे तोरण)
 */
export const MangoLeafToran: React.FC<OrnamentProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 390 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto block select-none pointer-events-none ${className}`}
    aria-hidden="true"
  >
    {/* Braided Gold & Maroon Thread */}
    <path
      d="M0 10 Q97.5 22 195 12 Q292.5 22 390 10"
      stroke="#C49A51"
      strokeWidth="2.5"
      fill="none"
    />
    <path
      d="M0 12 Q97.5 24 195 14 Q292.5 24 390 12"
      stroke="#6F281F"
      strokeWidth="1.2"
      strokeDasharray="4 3"
      fill="none"
    />

    {/* Repeated Mango Leaves & Marigold Rosettes */}
    {[24, 66, 108, 150, 195, 240, 282, 324, 366].map((cx, index) => {
      const dip = index === 4 ? 13 : index % 2 === 0 ? 15 : 17;
      const isCenter = index === 4;
      return (
        <g key={cx} transform={`translate(${cx}, ${dip})`}>
          {/* Mango leaf */}
          <path
            d="M0 4 C-8 14 -7 28 0 38 C7 28 8 14 0 4 Z"
            fill={index % 2 === 0 ? '#3E5F2F' : '#4C7139'}
            stroke="#2B4320"
            strokeWidth="0.9"
          />
          <path d="M0 7 L0 34" stroke="#80A45F" strokeWidth="0.8" />
          {/* Side leaves */}
          <path
            d="M-5 5 C-14 13 -14 23 -7 30 C-3 22 -2 13 -5 5 Z"
            fill="#4C7139"
            stroke="#2B4320"
            strokeWidth="0.7"
            opacity="0.92"
          />
          <path
            d="M5 5 C14 13 14 23 7 30 C3 22 2 13 5 5 Z"
            fill="#3E5F2F"
            stroke="#2B4320"
            strokeWidth="0.7"
            opacity="0.92"
          />
          {/* Marigold flower */}
          <circle
            cx="0"
            cy="2"
            r={isCenter ? 10 : 7.5}
            fill={index % 2 === 0 ? '#D97B1E' : '#E39724'}
            stroke="#8B4513"
            strokeWidth="0.8"
          />
          <circle cx="0" cy="2" r={isCenter ? 6 : 4.2} fill="#F4B43A" />
          <circle cx="0" cy="2" r={isCenter ? 2.6 : 1.8} fill="#6F281F" />
          {/* Hanging jasmine/mogra tip */}
          {isCenter && (
            <g transform="translate(0, 39)">
              <circle cx="0" cy="2" r="2.6" fill="#FAF5EC" stroke="#C49A51" strokeWidth="0.6" />
              <circle cx="0" cy="7" r="2.2" fill="#A94D29" />
            </g>
          )}
        </g>
      );
    })}
  </svg>
);

/**
 * Paithani-inspired Lotus & Gold Filigree Section Divider
 */
export const PaithaniDivider: React.FC<OrnamentProps> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C49A51] to-[#6F281F]/60" />
    <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" fill="none">
      <path
        d="M44 2 C48 8 53 11 53 15 C53 20 48 24 44 26 C40 24 35 20 35 15 C35 11 40 8 44 2 Z"
        fill="#A94D29"
        stroke="#C49A51"
        strokeWidth="1.2"
      />
      <path
        d="M44 6 C46 10 49 12 49 15 C49 18 46 21 44 22 C42 21 39 18 39 15 C39 12 42 10 44 6 Z"
        fill="#C49A51"
      />
      {/* Side Paithani motifs */}
      <path
        d="M27 14 C23 9 16 10 14 14 C16 18 23 19 27 14 Z"
        fill="#6F281F"
        stroke="#C49A51"
        strokeWidth="1"
      />
      <path
        d="M61 14 C65 9 72 10 74 14 C72 18 65 19 61 14 Z"
        fill="#6F281F"
        stroke="#C49A51"
        strokeWidth="1"
      />
      <circle cx="8" cy="14" r="2.2" fill="#C49A51" />
      <circle cx="80" cy="14" r="2.2" fill="#C49A51" />
      <circle cx="44" cy="15" r="2" fill="#6F281F" />
    </svg>
    <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C49A51] to-[#6F281F]/60" />
  </div>
);

/**
 * Subtle Maharashtrian Sanskar-Bharati Rangoli Mandala Watermark
 */
export const RangoliMandala: React.FC<OrnamentProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="100" cy="100" r="88" stroke="#C49A51" strokeWidth="1" strokeDasharray="4 4" />
    <circle cx="100" cy="100" r="72" stroke="#A94D29" strokeWidth="0.9" />
    <circle cx="100" cy="100" r="32" stroke="#C49A51" strokeWidth="1.2" />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 30} 100 100)`}>
        <path
          d="M100 16 C108 32 108 48 100 62 C92 48 92 32 100 16 Z"
          stroke="#C49A51"
          strokeWidth="0.9"
          fill="none"
        />
        <circle cx="100" cy="8" r="2.5" fill="#A94D29" />
      </g>
    ))}
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 45} 100 100)`}>
        <path
          d="M100 68 C105 78 105 88 100 94 C95 88 95 78 100 68 Z"
          fill="#C49A51"
          opacity="0.35"
        />
      </g>
    ))}
    <circle cx="100" cy="100" r="7" fill="#6F281F" opacity="0.5" />
  </svg>
);

/**
 * Maharashtrian Wada Cusped Arch Top Frame
 */
export const WadaArchHeader: React.FC<OrnamentProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto block pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M4 42 L4 26 Q32 26 48 18 Q72 8 100 16 Q135 24 180 4 Q225 24 260 16 Q288 8 312 18 Q328 26 356 26 L356 42"
      stroke="#C49A51"
      strokeWidth="1.6"
      fill="none"
    />
    <path
      d="M12 42 L12 30 Q36 30 52 22 Q74 13 102 20 Q138 28 180 10 Q222 28 258 20 Q286 13 308 22 Q324 30 348 30 L348 42"
      stroke="#6F281F"
      strokeWidth="0.9"
      strokeOpacity="0.45"
      fill="none"
    />
    <circle cx="180" cy="5" r="3" fill="#A94D29" stroke="#C49A51" strokeWidth="1" />
  </svg>
);

/**
 * Traditional Brass Mangal Kalash Icon
 */
export const MangalKalashIcon: React.FC<OrnamentProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Mango leaves */}
    <path d="M32 10 C25 14 23 22 28 26 C32 22 33 14 32 10 Z" fill="#4C7139" />
    <path d="M32 10 C39 14 41 22 36 26 C32 22 31 14 32 10 Z" fill="#3E5F2F" />
    <path d="M21 16 C16 20 17 26 24 27 C25 22 24 18 21 16 Z" fill="#4C7139" />
    <path d="M43 16 C48 20 47 26 40 27 C39 22 40 18 43 16 Z" fill="#3E5F2F" />
    {/* Coconut */}
    <circle cx="32" cy="22" r="7" fill="#6F3E21" stroke="#542F20" strokeWidth="1.2" />
    {/* Kalash pot */}
    <path
      d="M22 28 H42 L39 33 C45 36 47 45 42 52 C39 55 25 55 22 52 C17 45 19 36 25 33 L22 28 Z"
      fill="#C49A51"
      stroke="#542F20"
      strokeWidth="1.4"
    />
    {/* Decorative swastik / kumkum dot */}
    <circle cx="32" cy="43" r="3" fill="#A94D29" />
    <path d="M21 55 H43" stroke="#542F20" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Traditional Deep Samai (Brass Standing Lamp)
 */
export const DeepSamaiIcon: React.FC<OrnamentProps> = ({ className = 'w-8 h-12' }) => (
  <svg viewBox="0 0 48 72" fill="none" className={className} aria-hidden="true">
    {/* Flame */}
    <path d="M24 5 C28 11 28 17 24 20 C20 17 20 11 24 5 Z" fill="#F4B43A" />
    <path d="M24 9 C26 12 26 16 24 18 C22 16 22 12 24 9 Z" fill="#FFF3D1" />
    {/* Top bowl */}
    <path d="M13 22 H35 L31 28 H17 L13 22 Z" fill="#C49A51" stroke="#542F20" strokeWidth="1.1" />
    {/* Pillar */}
    <path d="M22 28 H26 L27 54 H21 L22 28 Z" fill="#B1843E" stroke="#542F20" strokeWidth="1" />
    <circle cx="24" cy="39" r="3.5" fill="#C49A51" stroke="#542F20" strokeWidth="1" />
    {/* Base */}
    <path d="M14 62 C16 55 32 55 34 62 H14 Z" fill="#C49A51" stroke="#542F20" strokeWidth="1.2" />
    <rect x="11" y="62" width="26" height="3.5" rx="1.5" fill="#542F20" />
  </svg>
);

/**
 * Dignified Ganesha SVG Fallback if image asset is missing
 */
export const GaneshaSvgFallback: React.FC<OrnamentProps> = ({ className = 'w-36 h-36' }) => (
  <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="श्री गणेश प्रतीक">
    <circle cx="80" cy="80" r="72" fill="#FAF5EC" stroke="#C49A51" strokeWidth="2" />
    <circle cx="80" cy="80" r="64" stroke="#A94D29" strokeWidth="0.9" strokeDasharray="3 3" />
    {/* Mukut / Crown */}
    <path d="M64 46 L80 24 L96 46 Z" fill="#C49A51" stroke="#6F281F" strokeWidth="1.4" />
    <circle cx="80" cy="21" r="3" fill="#A94D29" />
    {/* Ears */}
    <ellipse cx="48" cy="68" rx="14" ry="20" fill="#F0DFC6" stroke="#A94D29" strokeWidth="1.4" />
    <ellipse cx="112" cy="68" rx="14" ry="20" fill="#F0DFC6" stroke="#A94D29" strokeWidth="1.4" />
    {/* Head & Trunk */}
    <circle cx="80" cy="66" r="22" fill="#F6E9D7" stroke="#A94D29" strokeWidth="1.6" />
    <path
      d="M78 72 C78 88 74 96 66 96 C61 96 59 91 63 88"
      stroke="#A94D29"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
    {/* Tilak */}
    <path d="M80 51 V59" stroke="#6F281F" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="80" cy="62" r="2" fill="#A94D29" />
    {/* Eyes */}
    <circle cx="71" cy="64" r="2" fill="#542F20" />
    <circle cx="89" cy="64" r="2" fill="#542F20" />
    {/* Body / Dhoti */}
    <path
      d="M52 122 C52 96 108 96 108 122 C108 134 52 134 52 122 Z"
      fill="#A94D29"
      stroke="#C49A51"
      strokeWidth="1.6"
    />
    {/* Garland */}
    <path d="M62 94 Q80 112 98 94" stroke="#E39724" strokeWidth="4" strokeLinecap="round" fill="none" />
  </svg>
);
