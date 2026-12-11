import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WeddingConfig } from '../types/wedding';

interface HeroSectionProps {
  couple: WeddingConfig['couple'];
  dateMarathi: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ couple, dateMarathi }) => {
  const shouldReduceMotion = useReducedMotion();
  const mandapRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (shouldReduceMotion || !mandapRef.current) return;

    const handleScroll = () => {
      if (!mandapRef.current) return;
      const offset = Math.min(window.scrollY * 0.08, 28);
      gsap.set(mandapRef.current, { y: offset });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [shouldReduceMotion]);

  const itemMotion = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[#251008] text-[#FAF5EC] border-b-2 border-[#C49A51]/70"
    >
      {/* Full-Screen Portrait Mandap Background preserving cream/gold drapes, marigolds, pillars & brass urli */}
      <img
        ref={mandapRef}
        src={couple.mandapHeroImage}
        alt={couple.mandapHeroAlt}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        loading="eager"
      />

      {/* Focused Center Dark Vignette Only (keeps drapes, floral pillars & foreground brass urli crisp) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 72% 48% at 50% 48%, rgba(20,8,3,0.74) 0%, rgba(24,10,4,0.44) 60%, rgba(18,7,3,0.14) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top Paithani Silk Strip */}
      <div className="paithani-border-strip w-full relative z-20 shrink-0" aria-hidden="true" />

      {/* Centered Marathi Wedding Invitation Typography Directly Over Background (No Cards or Blocks) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-10 py-10 text-center">
        <motion.p
          {...itemMotion(0.08)}
          className="font-heading text-[15px] sm:text-base font-bold text-[#FCE5A8] tracking-wide"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.88)' }}
        >
          {couple.blessingInvocation}
        </motion.p>

        <motion.p
          {...itemMotion(0.18)}
          className="mt-3.5 font-heading text-xl sm:text-2xl font-bold text-[#F5D68E] tracking-wider"
          style={{ textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}
        >
          {couple.invitationHeader}
        </motion.p>

        <motion.div {...itemMotion(0.24)} className="my-2.5 flex justify-center">
          <img
            src="/images/wedding/layers/11_divider_clean.png"
            alt=""
            aria-hidden="true"
            className="w-48 h-auto opacity-95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
          />
        </motion.div>

        {/* Primary Visual Focus: भावना & मयुरेश */}
        <motion.h1
          {...itemMotion(0.32)}
          className="mt-1 font-heading text-[40px] sm:text-[46px] font-bold leading-tight text-[#FFF8E6]"
          style={{
            textShadow: '0 4px 20px rgba(0,0,0,0.92), 0 1px 4px rgba(0,0,0,0.8)',
          }}
        >
          <span>{couple.brideFirstName}</span>
          <span className="mx-2 text-[#E8C472] font-normal">&amp;</span>
          <span>{couple.groomFirstName}</span>
        </motion.h1>

        <motion.p
          {...itemMotion(0.42)}
          className="mt-3 font-heading text-[15px] sm:text-base text-[#FAF0DD] font-medium leading-relaxed max-w-[235px]"
          style={{ textShadow: '0 2px 12px rgba(0,0,0,0.92)' }}
        >
          {couple.tagline}
        </motion.p>

        {/* Prominent Auspicious Wedding Date Overlaid Cleanly With Ornamental Rules */}
        <motion.div
          {...itemMotion(0.5)}
          className="mt-4 flex items-center justify-center gap-2.5"
        >
          <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#F5D68E]/80" />
          <p
            className="font-heading text-lg sm:text-xl font-bold text-[#FFE39A] tracking-wide"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.95)' }}
          >
            {dateMarathi}
          </p>
          <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#F5D68E]/80" />
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator Above Foreground Brass Urli */}
      <motion.div
        {...itemMotion(0.58)}
        className="relative z-10 pb-20 sm:pb-24 flex justify-center pointer-events-none"
      >
        <a
          href="#nimantrak"
          className="pointer-events-auto inline-flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#FCE5A8]/90 hover:text-[#FFF8E6] transition"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
          aria-label="निमंत्रक विभागाकडे जा"
        >
          <span>खाली पहा</span>
          <ChevronDown className="w-4 h-4 text-[#F5D68E]" />
        </a>
      </motion.div>
    </section>
  );
};
