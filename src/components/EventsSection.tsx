import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import eventSakharpudaImg from '../assets/event-sakharpuda.jpg';
import eventVivahImg from '../assets/event-vivah.jpg';
import { EventCardVariant, WeddingConfig, WeddingEventConfig } from '../types/wedding';
import { SectionReveal } from './SectionFrame';
import { SuppliedDivider } from './SuppliedOrnaments';

interface HangingBoardProps {
  event: WeddingEventConfig;
  index: number;
}

const BOARD_SKIN: Record<
  EventCardVariant,
  {
    top: string;
    mid: string;
    bottom: string;
    medallionSrc?: string;
    medallionImgClass?: string;
    medallionAlt?: string;
  }
> = {
  telvan: {
    top: '/images/wedding/layers/event_blank_top.png',
    mid: '/images/wedding/layers/05_parchment_mid.png',
    bottom: '/images/wedding/layers/05_parchment_bottom.png',
    medallionSrc: eventSakharpudaImg,
    medallionImgClass: 'w-full h-full object-cover object-[50%_58%] scale-[1.5]',
    medallionAlt: 'पारंपरिक मराठी पूजा थाळी',
  },
  haldi: {
    top: '/images/wedding/layers/06_haldi_top.png',
    mid: '/images/wedding/layers/06_haldi_mid.png',
    bottom: '/images/wedding/layers/06_haldi_bottom.png',
  },
  wedding: {
    top: '/images/wedding/layers/event_blank_top.png',
    mid: '/images/wedding/layers/05_parchment_mid.png',
    bottom: '/images/wedding/layers/05_parchment_bottom.png',
    medallionSrc: eventVivahImg,
    medallionImgClass: 'w-full h-full object-cover object-[50%_40%] scale-[1.4]',
    medallionAlt: 'पारंपरिक मराठी विवाह मंडप सजावट',
  },
};

const MANGO_LEAF_X = [24, 52, 80, 108, 136, 164, 226, 254, 282, 310, 338, 366];
const MARIGOLD_NODES = [36, 94, 150, 195, 240, 296, 354];

/**
 * Physically suspended hanging wooden/parchment event board attached to the continuous central rope.
 * Shows strictly event name, date, time (when applicable) and concise location lines.
 */
const HangingEventBoard: React.FC<HangingBoardProps> = ({ event, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const swingRef = useRef<HTMLDivElement | null>(null);
  const skin = BOARD_SKIN[event.cardVariant];

  useEffect(() => {
    if (shouldReduceMotion || !swingRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        swingRef.current,
        { rotation: index % 2 === 0 ? -1.05 : 1.05 },
        {
          rotation: index % 2 === 0 ? 1.05 : -1.05,
          duration: 3.1 + index * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 0px',
        }
      );
    }, swingRef);
    return () => ctx.revert();
  }, [index, shouldReduceMotion]);

  const hasMedallion = Boolean(skin.medallionSrc);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-[348px] mx-auto pt-1"
    >
      <div ref={swingRef} className="relative flex flex-col items-center">
        {/* Brass Clasp + V-Harness Suspension Cords Attaching Rope Physically to Board Shoulders */}
        <div
          className={`relative w-full ${
            hasMedallion ? 'h-24 -mb-[54px]' : 'h-12 -mb-1'
          } flex items-start justify-center pointer-events-none select-none z-10`}
        >
          <span className="relative z-30 -mt-1 w-5 h-5 rounded-full bg-gradient-to-br from-[#F7E09E] via-[#C49A51] to-[#6B4A16] border-2 border-[#4B2312] shadow-md flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6F281F]" />
          </span>

          <svg
            viewBox={hasMedallion ? '0 0 300 96' : '0 0 300 48'}
            className="absolute inset-0 w-full h-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="150"
              y1="8"
              x2="74"
              y2={hasMedallion ? 95 : 47}
              stroke="#8B5E22"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="150"
              y1="8"
              x2="74"
              y2={hasMedallion ? 95 : 47}
              stroke="#E2C58A"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
            <line
              x1="150"
              y1="8"
              x2="226"
              y2={hasMedallion ? 95 : 47}
              stroke="#8B5E22"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="150"
              y1="8"
              x2="226"
              y2={hasMedallion ? 95 : 47}
              stroke="#E2C58A"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Hanging Scalloped Board */}
        <article className="relative w-full z-20 drop-shadow-[0_14px_24px_rgba(62,30,14,0.22)]">
          {/* Twin Brass Eyelets */}
          <span
            aria-hidden="true"
            style={{ left: '24.6%', top: hasMedallion ? '64px' : '13px' }}
            className="absolute -translate-x-1/2 z-30 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FCE5A6] via-[#C49A51] to-[#6B4A16] border border-[#3E1B0C] shadow"
          />
          <span
            aria-hidden="true"
            style={{ left: '75.4%', top: hasMedallion ? '64px' : '13px' }}
            className="absolute -translate-x-1/2 z-30 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FCE5A6] via-[#C49A51] to-[#6B4A16] border border-[#3E1B0C] shadow"
          />

          {/* Medallion Artwork for तेलवण (पूजा थाळी) & विवाह (मराठी विवाह मंडप) */}
          {skin.medallionSrc && (
            <div className="relative z-20 -mb-11 flex justify-center">
              <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-[#F5DA95] via-[#C49A51] to-[#7B5218] shadow-[0_6px_18px_rgba(62,30,14,0.32)] border border-[#542F20]/40">
                <div className="w-full h-full rounded-full overflow-hidden border border-[#FAF5EC]/80 bg-[#FAF5EC]">
                  <img
                    src={skin.medallionSrc}
                    alt={skin.medallionAlt ?? event.title}
                    className={skin.medallionImgClass}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Top Scalloped Cap (includes traditional turmeric bowl + green leaves for मांडव आणि हळद) */}
          <img
            src={skin.top}
            alt=""
            aria-hidden="true"
            className="w-full h-auto block select-none pointer-events-none"
            loading="lazy"
          />

          {/* Board Content: Name, Date, Time (if applicable), Concise Location(s) */}
          <div
            className="relative px-8 py-1.5 -my-[1px] text-center"
            style={{
              backgroundImage: `url("${skin.mid}")`,
              backgroundSize: '100% auto',
              backgroundRepeat: 'repeat-y',
            }}
          >
            <div className={skin.medallionSrc ? 'pt-6' : ''}>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#6F281F] text-[#FAF5EC] text-[10px] font-semibold tracking-wider">
                सोहळा {event.orderMarathi}
              </span>

              <h3 className="mt-1.5 font-heading text-[24px] sm:text-[26px] font-bold text-[#6F281F] leading-tight">
                {event.title}
              </h3>

              <SuppliedDivider className="my-2" />

              <div className="inline-flex flex-col items-center gap-1.5 rounded-xl bg-[#FAF5EC]/82 border border-[#C49A51]/55 px-3.5 py-2.5 shadow-inner w-full max-w-[272px]">
                <div className="flex items-center justify-center gap-2 text-[#4E2414]">
                  <CalendarDays className="w-4 h-4 text-[#A94D29] shrink-0" />
                  <span className="font-heading text-[14.5px] font-bold">{event.dateMarathi}</span>
                </div>

                {event.timeMarathi && (
                  <div className="flex items-center justify-center gap-1.5 text-[#6F281F]">
                    <Clock className="w-3.5 h-3.5 text-[#A94D29] shrink-0" />
                    <span className="font-heading text-xs font-bold">{event.timeMarathi}</span>
                  </div>
                )}

                {event.locationLines.length > 0 && (
                  <div className="w-full pt-1.5 border-t border-[#C49A51]/40 flex flex-col items-center gap-1 text-[#542F20]">
                    {event.locationLines.map((locLine) => (
                      <div key={locLine} className="inline-flex items-start justify-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#A94D29] shrink-0 mt-0.5" />
                        <span className="text-xs font-semibold leading-snug text-center">
                          {locLine}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <img
            src={skin.bottom}
            alt=""
            aria-hidden="true"
            className="w-full h-auto block select-none pointer-events-none"
            loading="lazy"
          />
        </article>
      </div>
    </motion.div>
  );
};

interface EventsSectionProps {
  eventsSection: WeddingConfig['eventsSection'];
}

export const EventsSection: React.FC<EventsSectionProps> = ({ eventsSection }) => {
  return (
    <SectionReveal
      id="events"
      className="bg-gradient-to-b from-[#F4EBDD] via-[#EFE0CA] to-[#EBD6B9] border-b border-[#C49A51]/45 px-3 sm:px-4"
    >
      <div className="text-center mb-5">
        <p className="text-xs font-semibold text-[#A94D29]">विवाह सोहळ्याचे टप्पे</p>
        <h2 className="mt-1 font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          {eventsSection.heading}
        </h2>
        <SuppliedDivider />
      </div>

      {/* Top Decorative Rope With Marigold Flowers and Mango Leaves */}
      <div className="relative max-w-[400px] mx-auto">
        <svg
          viewBox="0 0 390 48"
          className="w-full h-12 block relative z-20"
          fill="none"
          aria-hidden="true"
        >
          {/* Mango Leaves Draped Along the Decorative Rope */}
          {MANGO_LEAF_X.map((lx) => {
            const norm = (lx - 195) / 189;
            const ropeY = 18 - 6 * norm * norm;
            return (
              <g key={lx} transform={`translate(${lx}, ${ropeY})`}>
                <path
                  d="M0 0 C-5 7 -5 16 0 21 C5 16 5 7 0 0 Z"
                  fill="#4C7A2B"
                  stroke="#2E4F16"
                  strokeWidth="0.9"
                />
                <path d="M0 2 L0 19" stroke="#99C25C" strokeWidth="0.8" />
              </g>
            );
          })}

          {/* Braided Decorative Rope */}
          <path
            d="M6 12 Q195 26 384 12"
            stroke="#6F3E18"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M6 12 Q195 26 384 12"
            stroke="#D9AC5B"
            strokeWidth="3"
            strokeDasharray="7 4"
            strokeLinecap="round"
          />

          {/* Orange & Yellow Marigold Flowers Along the Rope */}
          {MARIGOLD_NODES.map((cx, i) => {
            const norm = (cx - 195) / 189;
            const cy = 19 - 7 * norm * norm;
            const isCenter = cx === 195;
            return (
              <g key={cx} transform={`translate(${cx}, ${cy})`}>
                <circle
                  r={isCenter ? 10 : 7.5}
                  fill={i % 2 === 0 ? '#E86A17' : '#F39A1A'}
                  stroke="#6F281F"
                  strokeWidth="1"
                />
                <circle r={isCenter ? 6 : 4.2} fill="#F8C63D" />
                <circle r="2" fill="#8E320F" />
              </g>
            );
          })}
        </svg>

        {/* Continuous Vertical Central Braided Rope Connecting All 3 Hanging Boards */}
        <div className="relative pt-1 pb-10">
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-4 bottom-3 w-3 pointer-events-none z-0 flex flex-col items-center"
            aria-hidden="true"
          >
            <div
              className="w-[6px] flex-1 rounded-full shadow-sm"
              style={{
                background:
                  'repeating-linear-gradient(135deg, #8B5B20 0px, #8B5B20 5px, #E2BE74 5px, #E2BE74 10px, #6E4114 10px, #6E4114 14px)',
              }}
            />
            <div className="flex flex-col items-center -mt-1">
              <span className="w-4 h-4 rounded-full bg-[#E07C18] border border-[#6F281F] shadow" />
              <span className="w-2.5 h-6 bg-gradient-to-b from-[#C49A51] to-[#6F281F] rounded-b-full -mt-0.5" />
            </div>
          </div>

          <div className="space-y-6">
            {eventsSection.events.map((event, index) => (
              <HangingEventBoard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
};
