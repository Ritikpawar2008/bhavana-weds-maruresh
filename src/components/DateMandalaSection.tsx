import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WeddingConfig } from '../types/wedding';
import { SectionReveal } from './SectionFrame';
import { SuppliedDivider } from './SuppliedOrnaments';

interface DateMandalaSectionProps {
  muhurta: WeddingConfig['muhurta'];
}

export const DateMandalaSection: React.FC<DateMandalaSectionProps> = ({ muhurta }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionReveal
      id="wedding-date"
      className="bg-gradient-to-b from-[#EBD4B7] via-[#F2E2CC] to-[#EAD0B0] border-b border-[#C49A51]/45 py-10"
    >
      <div className="text-center mb-4">
        <p className="text-xs font-semibold text-[#A94D29] tracking-wide">मंगल दिनदर्शिका</p>
        <h2 className="mt-1 font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          शुभ दिनांक व मुहूर्त
        </h2>
        <SuppliedDivider />
      </div>

      {/* Circular Floral Mandala Artwork (03_date_mandala.png) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[389px] mx-auto aspect-[389/406] rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(84,47,32,0.18)] border border-[#C49A51]/60"
      >
        <img
          src="/images/wedding/03_date_mandala.png"
          alt="पारंपरिक रांगोळी व फुलांची शुभ दिनांक मंडला"
          className="w-full h-full object-cover block"
          loading="lazy"
        />

        {/* Diya Flame Glow Accents */}
        <span
          aria-hidden="true"
          style={{ left: '12%', top: '83%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFCA5C]/30 blur-md pointer-events-none animate-pulse"
        />
        <span
          aria-hidden="true"
          style={{ left: '88%', top: '83%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFCA5C]/30 blur-md pointer-events-none animate-pulse"
        />

        {/* Measured Geometric Center of Inner Gold Medallion: left 49.62%, top 48.10%, diameter 36.2% */}
        <div
          style={{ left: '49.62%', top: '48.10%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[36.2%] aspect-square rounded-full flex flex-col items-center justify-center text-center px-1"
        >
          <div className="flex flex-col items-center justify-center leading-tight">
            <span className="font-heading text-[18px] sm:text-[20px] font-bold text-[#3A1106] leading-none">
              {muhurta.dateDayMonthMarathi}
            </span>
            <span className="font-heading text-[15px] sm:text-[17px] font-bold text-[#5C1E0E] leading-tight mt-0.5">
              {muhurta.dateYearMarathi}
            </span>
          </div>

          <div className="my-1 w-9 h-[1px] bg-[#6F281F]/45" />

          <p className="font-heading text-[12.5px] sm:text-[13.5px] font-bold text-[#6F281F] leading-tight">
            {muhurta.dayMarathi}
          </p>
          <p className="mt-0.5 font-heading text-[10.5px] sm:text-[11.5px] font-semibold text-[#4A2010] leading-tight">
            {muhurta.timeMarathi}
          </p>
        </div>
      </motion.div>
    </SectionReveal>
  );
};
