import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WeddingConfig } from '../types/wedding';
import { toDevanagariDigits } from '../utils/marathi';
import { SectionReveal } from './SectionFrame';
import { SuppliedDivider } from './SuppliedOrnaments';

interface CountdownBellsSectionProps {
  muhurta: WeddingConfig['muhurta'];
}

interface TimeRemaining {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Calculates remaining time strictly against IST (27 Dec 2026, 12:45 PM IST = +05:30).
 */
function calculateRemainingIst(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      expired: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  return {
    expired: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

// Pixel-measured exact inner circular plaque centers inside 04_countdown_bells.png (594x225)
const BELL_POSITIONS = [
  { label: 'दिवस', left: '22.56%', top: '61.78%', width: '12.79%', height: '32.00%' },
  { label: 'तास', left: '41.33%', top: '62.00%', width: '12.96%', height: '32.44%' },
  { label: 'मिनिटे', left: '60.02%', top: '62.00%', width: '12.96%', height: '32.44%' },
  { label: 'सेकंद', left: '78.70%', top: '61.78%', width: '12.96%', height: '32.00%' },
] as const;

export const CountdownBellsSection: React.FC<CountdownBellsSectionProps> = ({ muhurta }) => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemainingIst(muhurta.targetIso)
  );
  const shouldReduceMotion = useReducedMotion();
  const bellsFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRemaining(calculateRemainingIst(muhurta.targetIso));
    const timer = window.setInterval(() => {
      setRemaining(calculateRemainingIst(muhurta.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [muhurta.targetIso]);

  useEffect(() => {
    if (shouldReduceMotion || !bellsFrameRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bellsFrameRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }
      );
    }, bellsFrameRef);
    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const values = [
    toDevanagariDigits(remaining.days, 2),
    toDevanagariDigits(remaining.hours, 2),
    toDevanagariDigits(remaining.minutes, 2),
    toDevanagariDigits(remaining.seconds, 2),
  ];

  return (
    <SectionReveal
      id="muhurta"
      className="bg-gradient-to-b from-[#EAD0B0] via-[#F2E2CC] to-[#F4EBDD] border-b border-[#C49A51]/45 py-9 px-3 sm:px-4"
    >
      <div className="text-center mb-3">
        <p className="text-xs font-semibold text-[#A94D29]">शुभ घटिकांची आतुरता</p>
        <h2 className="mt-1 font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          मंगल घटिका मोजणी
        </h2>
        <SuppliedDivider />
      </div>

      {remaining.expired ? (
        <div className="rounded-2xl border-2 border-[#C49A51] bg-[#FAF5EC] p-5 text-center shadow-md">
          <div className="inline-flex items-center gap-1.5 text-[#A94D29] font-heading font-bold text-base">
            <Sparkles className="w-4 h-4" />
            <span>{muhurta.expiredTitle}</span>
          </div>
          <p className="mt-1.5 text-sm text-[#542F20]/90 leading-relaxed">
            {muhurta.expiredMessage}
          </p>
        </div>
      ) : (
        <div ref={bellsFrameRef}>
          <div
            role="timer"
            aria-live="off"
            aria-label="विवाह सोहळ्याची उलट मोजणी"
            className="relative w-full max-w-[440px] mx-auto aspect-[594/225] rounded-2xl overflow-hidden border border-[#C49A51]/65 shadow-[0_12px_28px_rgba(84,47,32,0.16)] bg-[#EED8BE]"
          >
            <img
              src="/images/wedding/04_countdown_bells.png"
              alt="तोरण आणि चार पितळी घंटांवर उलट मोजणी"
              className="w-full h-full object-fill block select-none pointer-events-none"
              loading="lazy"
            />

            {BELL_POSITIONS.map((bell, idx) => {
              const displayValue = values[idx];
              return (
                <div
                  key={bell.label}
                  style={{
                    left: bell.left,
                    top: bell.top,
                    width: bell.width,
                    height: bell.height,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center text-center pointer-events-none pt-[2px]"
                >
                  <div className="h-[17px] sm:h-[21px] w-full flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={displayValue}
                        initial={shouldReduceMotion ? { opacity: 1 } : { y: 4, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { y: -4, opacity: 0 }}
                        transition={{ duration: 0.14, ease: 'easeOut' }}
                        className="devanagari-numeral text-[15.5px] sm:text-[19px] font-bold text-[#3D1408] leading-none"
                      >
                        {displayValue}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-0.5 text-[8.5px] sm:text-[10px] font-bold text-[#6F281F] leading-none">
                    {bell.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </SectionReveal>
  );
};
