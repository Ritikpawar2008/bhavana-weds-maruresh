import React from 'react';
import { WeddingConfig } from '../types/wedding';
import { SectionReveal } from './SectionFrame';
import { SuppliedCorner, SuppliedDivider } from './SuppliedOrnaments';

interface NimantrakSectionProps {
  nimantrak: WeddingConfig['nimantrakSection'];
}

/**
 * Traditional Maharashtrian invitation card style निमंत्रक section.
 * Displays ONLY the exact supplied heading, three contact persons with numbers,
 * and closing attribution on warm ivory parchment with antique gold borders.
 */
export const NimantrakSection: React.FC<NimantrakSectionProps> = ({ nimantrak }) => {
  return (
    <SectionReveal
      id="nimantrak"
      className="bg-gradient-to-b from-[#E5CAA6] via-[#F2E2CC] to-[#EBD4B7] border-b border-[#C49A51]/45 py-10"
    >
      <div className="text-center">
        <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          {nimantrak.heading}
        </h2>
        <SuppliedDivider />
      </div>

      {/* Warm Ivory Traditional Parchment Card With Ornate Gold Frame */}
      <div className="relative mt-4 w-full max-w-[440px] mx-auto drop-shadow-[0_14px_30px_rgba(84,47,32,0.18)]">
        <img
          src="/images/wedding/layers/05_parchment_top.png"
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
          loading="lazy"
        />

        <div
          className="relative px-7 sm:px-9 py-2 text-center -my-[1px]"
          style={{
            backgroundImage: 'url("/images/wedding/layers/05_parchment_mid.png")',
            backgroundSize: '100% auto',
            backgroundRepeat: 'repeat-y',
          }}
        >
          <SuppliedCorner position="tl" className="opacity-35 w-8 left-4 top-0" />
          <SuppliedCorner position="tr" className="opacity-35 w-8 right-4 top-0" />
          <SuppliedCorner position="bl" className="opacity-35 w-8 left-4 bottom-0" />
          <SuppliedCorner position="br" className="opacity-35 w-8 right-4 bottom-0" />

          {/* Inner Double Gold Invitation Card Border */}
          <div className="relative z-10 rounded-xl border border-[#C49A51]/80 bg-[#FAF5EC]/92 p-1 shadow-inner">
            <div className="rounded-lg border border-dashed border-[#A94D29]/45 px-3.5 sm:px-5 py-5 flex flex-col items-center">
              <ul className="w-full divide-y divide-dashed divide-[#C49A51]/55">
                {nimantrak.contacts.map((contact) => (
                  <li key={contact.id} className="py-2.5 first:pt-1 last:pb-1 text-center">
                    <div className="font-heading text-[14.5px] sm:text-[15.5px] font-bold text-[#4E2414] leading-relaxed flex flex-wrap items-center justify-center gap-x-1">
                      <span>{contact.nameMarathi} :</span>
                      <a
                        href={`tel:${contact.phone}`}
                        className="inline-flex items-center px-2 py-1 min-h-[36px] rounded-md text-[#6F281F] hover:text-[#A94D29] hover:bg-[#F4EBDD] active:scale-95 transition whitespace-nowrap underline decoration-[#C49A51]/70 underline-offset-4"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              <SuppliedDivider className="my-3.5" />

              <p className="font-heading text-[17px] sm:text-[19px] font-bold text-[#6F281F] tracking-wide leading-snug">
                {nimantrak.closingFamilyLine}
              </p>
            </div>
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
    </SectionReveal>
  );
};
