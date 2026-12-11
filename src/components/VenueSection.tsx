import React from 'react';
import { Home, MapPin, Navigation } from 'lucide-react';
import { LocationCardConfig, WeddingConfig } from '../types/wedding';
import { SectionReveal } from './SectionFrame';
import { SuppliedCorner, SuppliedDivider } from './SuppliedOrnaments';

interface VenueSectionProps {
  venue: WeddingConfig['venueSection'];
}

interface LocationCardProps {
  location: LocationCardConfig;
  directionsLabel: string;
  mapTitle: string;
  icon: 'home' | 'venue';
}

const LocationParchmentCard: React.FC<LocationCardProps> = ({
  location,
  directionsLabel,
  mapTitle,
  icon,
}) => {
  const IconComp = icon === 'home' ? Home : MapPin;

  return (
    <div className="relative w-full max-w-[440px] mx-auto drop-shadow-[0_12px_28px_rgba(84,47,32,0.16)]">
      <img
        src="/images/wedding/layers/05_parchment_top.png"
        alt=""
        aria-hidden="true"
        className="w-full h-auto block select-none pointer-events-none"
        loading="lazy"
      />

      <div
        className="relative px-8 sm:px-10 py-2 text-center -my-[1px]"
        style={{
          backgroundImage: 'url("/images/wedding/layers/05_parchment_mid.png")',
          backgroundSize: '100% auto',
          backgroundRepeat: 'repeat-y',
        }}
      >
        <SuppliedCorner position="bl" className="opacity-35 w-8 left-4 bottom-0" />
        <SuppliedCorner position="br" className="opacity-35 w-8 right-4 bottom-0" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6F281F] text-[#FAF5EC] text-[11px] font-semibold tracking-wide shadow-sm">
            <IconComp className="w-3.5 h-3.5 text-[#E8C472]" />
            <span>{location.badge}</span>
          </div>

          <h3 className="mt-2.5 font-heading text-xl sm:text-2xl font-bold text-[#6F281F] leading-snug">
            {location.title}
          </h3>

          <SuppliedDivider className="my-2" />

          <address className="not-italic font-heading text-[15px] font-semibold text-[#4E2414] leading-relaxed space-y-0.5">
            {location.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>

          {/* Associated Events at This Location */}
          <div className="mt-3.5 w-full rounded-xl border border-[#C49A51]/55 bg-[#FAF5EC]/85 px-3 py-2.5 shadow-inner">
            <p className="text-[11px] font-bold text-[#A94D29] mb-1.5">येथील मंगल सोहळे</p>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {location.associatedEvents.map((evName) => (
                <span
                  key={evName}
                  className="inline-block px-2.5 py-0.5 rounded-full border border-[#C49A51]/60 bg-[#F4EBDD] text-[11px] font-semibold text-[#542F20]"
                >
                  {evName}
                </span>
              ))}
            </div>
          </div>

          {/* Embedded Google Map & Clickable दिशा पहा Button for विवाहस्थळ */}
          {location.mapEmbedUrl && (
            <div className="mt-4 w-full overflow-hidden rounded-2xl border-2 border-[#C49A51]/80 bg-[#3B1E10]/10 shadow-md">
              <iframe
                title={mapTitle}
                src={location.mapEmbedUrl}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-52 border-0 block"
                allowFullScreen
              />
            </div>
          )}

          {location.mapShortUrl && (
            <a
              href={location.mapShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6F281F] via-[#8F3722] to-[#A94D29] text-[#FAF5EC] border border-[#E2C58A]/70 px-6 py-2.5 min-h-[44px] font-heading text-sm font-bold shadow-[0_6px_16px_rgba(111,40,31,0.3)] hover:brightness-110 active:scale-[0.98] transition"
            >
              <Navigation className="w-4 h-4 text-[#FFE39A]" />
              <span>{directionsLabel}</span>
            </a>
          )}
        </div>
      </div>

      <img
        src="/images/wedding/layers/05_parchment_bottom.png"
        alt=""
        aria-hidden="true"
        className="w-full h-auto block select-none pointer-events-none"
        loading="lazy"
      />
    </div>
  );
};

export const VenueSection: React.FC<VenueSectionProps> = ({ venue }) => {
  return (
    <SectionReveal
      id="venue"
      className="bg-gradient-to-b from-[#EBD6B9] via-[#F2E3CE] to-[#EBD6B9] border-b border-[#C49A51]/45 py-10"
    >
      <div className="text-center mb-5">
        <p className="text-xs font-semibold text-[#A94D29]">{venue.subtitle}</p>
        <h2 className="mt-1 font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          {venue.heading}
        </h2>
        <SuppliedDivider />
      </div>

      <div className="space-y-6">
        <LocationParchmentCard
          location={venue.residence}
          directionsLabel={venue.directionsLabel}
          mapTitle={venue.mapTitle}
          icon="home"
        />

        <LocationParchmentCard
          location={venue.weddingVenue}
          directionsLabel={venue.directionsLabel}
          mapTitle={venue.mapTitle}
          icon="venue"
        />
      </div>
    </SectionReveal>
  );
};
