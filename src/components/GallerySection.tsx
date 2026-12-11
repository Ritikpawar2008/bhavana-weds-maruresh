import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, PanInfo, useInView, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, DoorOpen, Expand, X } from 'lucide-react';
import { GalleryPhotoConfig, WeddingConfig } from '../types/wedding';
import { toDevanagariDigits } from '../utils/marathi';
import { SafeImage } from './SafeImage';
import { SectionReveal } from './SectionFrame';
import { SuppliedDivider } from './SuppliedOrnaments';

interface JharokhaWindowCardProps {
  photo: GalleryPhotoConfig;
  index: number;
  isOpen: boolean;
  onTapWindow: (index: number) => void;
}

const JharokhaWindowCard: React.FC<JharokhaWindowCardProps> = ({
  photo,
  index,
  isOpen,
  onTapWindow,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const handleClick = () => {
    onTapWindow(index);
  };

  return (
    <motion.div
      data-gallery-card={index + 1}
      data-jharokha-open={isOpen ? 'true' : 'false'}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.32) }}
      className="flex flex-col w-full max-w-[272px] mx-auto"
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={
          isOpen
            ? `${photo.caption} — मोठे छायाचित्र पहा`
            : `${photo.caption} — बंद झरोखा उघडा`
        }
        className="group relative w-full aspect-[191/288] overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94D29] text-left shadow-[0_12px_26px_rgba(84,47,32,0.22)] bg-[#C99B62]/20"
      >
        {/* Photograph remains completely hidden until its own Jharokha doors swing open */}
        <div
          style={{ left: '21%', width: '60%', top: '18%', height: '57%' }}
          className="absolute z-10 overflow-hidden bg-[#2E160B]"
        >
          <motion.div
            data-jharokha-photo={index + 1}
            initial={false}
            animate={{
              opacity: isOpen ? 1 : 0,
              scale: isOpen ? 1 : 0.96,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.25 : 0.55,
              delay: isOpen && !shouldReduceMotion ? 0.14 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full h-full"
          >
            <SafeImage
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="w-full h-full"
              imgClassName="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          {/* Two-Panel Carved Wooden Lattice Shutters */}
          <div
            style={{ perspective: '900px' }}
            className={`absolute inset-0 z-20 flex ${isOpen ? 'pointer-events-none' : ''}`}
          >
            <motion.img
              src="/images/wedding/layers/10_shutter_left.png"
              alt=""
              aria-hidden="true"
              initial={false}
              animate={{
                rotateY: isOpen ? -108 : 0,
                opacity: isOpen ? 0 : 1,
              }}
              transition={{
                rotateY: {
                  duration: shouldReduceMotion ? 0.2 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: isOpen
                  ? {
                      duration: shouldReduceMotion ? 0.2 : 0.26,
                      delay: shouldReduceMotion ? 0 : 0.58,
                    }
                  : { duration: 0.25 },
              }}
              style={{ transformOrigin: 'left center' }}
              className="w-1/2 h-full -mr-[0.5px] object-fill block"
            />
            <motion.img
              src="/images/wedding/layers/10_shutter_right.png"
              alt=""
              aria-hidden="true"
              initial={false}
              animate={{
                rotateY: isOpen ? 108 : 0,
                opacity: isOpen ? 0 : 1,
              }}
              transition={{
                rotateY: {
                  duration: shouldReduceMotion ? 0.2 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: isOpen
                  ? {
                      duration: shouldReduceMotion ? 0.2 : 0.26,
                      delay: shouldReduceMotion ? 0 : 0.58,
                    }
                  : { duration: 0.25 },
              }}
              style={{ transformOrigin: 'right center' }}
              className="w-1/2 h-full -ml-[0.5px] object-fill block"
            />
          </div>
        </div>

        {/* Identical Carved Golden Sandstone Jharokha Frame & Marigold Decoration */}
        <img
          src="/images/wedding/layers/09_jharokha_open_frame.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-fill z-20 pointer-events-none select-none"
        />

        {/* Delicate Hanging Brass Arch Embellishments */}
        <svg
          viewBox="0 0 191 288"
          className="absolute inset-0 w-full h-full z-25 pointer-events-none select-none"
          fill="none"
          aria-hidden="true"
        >
          <line x1="95.5" y1="41" x2="95.5" y2="50" stroke="#A67628" strokeWidth="1.2" />
          <circle cx="95.5" cy="50" r="2.1" fill="#FFE28A" stroke="#6F281F" strokeWidth="0.6" />
          <path d="M93.3 52.5 Q95.5 58.5 97.7 52.5 Z" fill="#C49A51" stroke="#542F20" strokeWidth="0.6" />
          <line x1="63" y1="48" x2="63" y2="57" stroke="#A67628" strokeWidth="1.1" />
          <circle cx="63" cy="56.5" r="1.7" fill="#FAF5EC" stroke="#A67628" strokeWidth="0.6" />
          <path d="M60.3 58.2 L65.7 58.2 L64.3 63 L61.7 63 Z" fill="#D9A84E" stroke="#542F20" strokeWidth="0.5" />
          <line x1="128" y1="48" x2="128" y2="57" stroke="#A67628" strokeWidth="1.1" />
          <circle cx="128" cy="56.5" r="1.7" fill="#FAF5EC" stroke="#A67628" strokeWidth="0.6" />
          <path d="M125.3 58.2 L130.7 58.2 L129.3 63 L126.7 63 Z" fill="#D9A84E" stroke="#542F20" strokeWidth="0.5" />
        </svg>

        <span className="absolute top-2 right-2 z-30 w-6 h-6 rounded-full bg-[#2B150C]/75 border border-[#E2C58A]/70 flex items-center justify-center text-[#FAF5EC] shadow">
          {isOpen ? (
            <Expand className="w-3 h-3" />
          ) : (
            <DoorOpen className="w-3 h-3 text-[#E2C58A]" />
          )}
        </span>
      </button>

      {/* Identical Height Placeholder Label Beneath Every Jharokha Frame */}
      <div className="mt-2 min-h-[50px] rounded-xl border border-[#C49A51]/55 bg-[#FAF5EC]/92 px-2.5 py-2 flex flex-col items-center justify-center text-center shadow-sm">
        <span className="inline-block text-[10px] font-bold text-[#A94D29]">{photo.tag}</span>
        <p className="text-xs font-semibold text-[#542F20] leading-snug line-clamp-1">
          {photo.caption}
        </p>
      </div>
    </motion.div>
  );
};

interface GallerySectionProps {
  gallerySection: WeddingConfig['gallerySection'];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ gallerySection }) => {
  const photos = gallerySection.photos;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [openedStates, setOpenedStates] = useState<boolean[]>(() => photos.map(() => false));
  const shouldReduceMotion = useReducedMotion();
  const stackRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const isGalleryInView = useInView(stackRef, { once: true, amount: 0.08 });

  const clearScheduledOpens = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Trigger staggered door-opening sequence ONLY once Gallery enters viewport
  useEffect(() => {
    if (!isGalleryInView) return;

    clearScheduledOpens();
    const stepDelayMs = shouldReduceMotion ? 180 : 480;
    const initialDelayMs = shouldReduceMotion ? 100 : 260;

    photos.forEach((_, idx) => {
      const timerId = window.setTimeout(() => {
        setOpenedStates((prev) => {
          if (prev[idx]) return prev;
          const next = [...prev];
          next[idx] = true;
          return next;
        });
      }, initialDelayMs + idx * stepDelayMs);
      timersRef.current.push(timerId);
    });

    return () => {
      clearScheduledOpens();
    };
  }, [isGalleryInView, photos.length, shouldReduceMotion]);

  const allOpen = openedStates.every(Boolean);

  const handleToggleAll = () => {
    clearScheduledOpens();
    if (allOpen) {
      setOpenedStates(photos.map(() => false));
    } else {
      setOpenedStates(photos.map(() => true));
    }
  };

  const handleTapWindow = (index: number) => {
    if (!openedStates[index]) {
      setOpenedStates((prev) => {
        const next = [...prev];
        next[index] = true;
        return next;
      });
      return;
    }
    setActiveIndex(index);
  };

  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, photos.length]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45) {
      showNext();
    } else if (info.offset.x > 45) {
      showPrev();
    }
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <SectionReveal
      id="gallery"
      className="bg-gradient-to-b from-[#EBD6B9] via-[#EFE0CA] to-[#3A1C10]/15 pt-10 pb-24"
    >
      <div className="text-center">
        <p className="text-xs font-semibold text-[#A94D29]">शाही झरोखा संग्रह</p>
        <h2 className="mt-1 font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          {gallerySection.heading}
        </h2>
        <p className="mt-1.5 text-sm text-[#542F20]/90">{gallerySection.subtitle}</p>
        <SuppliedDivider />

        <div className="mt-2 flex justify-center">
          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#6F281F]/35 bg-[#FAF5EC] hover:bg-[#E9DAC4] active:scale-95 px-4 py-1.5 min-h-[38px] text-xs font-semibold text-[#6F281F] shadow-sm transition"
          >
            <DoorOpen className="w-3.5 h-3.5 text-[#A94D29]" />
            <span>{allOpen ? 'सर्व झरोखे बंद करून पहा' : 'सर्व झरोखे उघडा'}</span>
          </button>
        </div>
      </div>

      {/* Vertical Single-Column Centered Stack of 5 Identical Closed-to-Open Jharokha Frames */}
      <div ref={stackRef} className="mt-6 flex flex-col items-center gap-6 sm:gap-7">
        {photos.map((photo, index) => (
          <JharokhaWindowCard
            key={photo.id}
            photo={photo}
            index={index}
            isOpen={Boolean(openedStates[index])}
            onTapWindow={handleTapWindow}
          />
        ))}
      </div>

      {/* Fullscreen Swipeable Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-y-0 inset-x-0 mx-auto w-full max-w-[480px] z-50 bg-[#1B0E09]/96 backdrop-blur-sm flex flex-col justify-between p-4 select-none"
            role="dialog"
            aria-modal="true"
            aria-label="छायाचित्र प्रदर्शन"
          >
            <div className="relative z-10 flex items-center justify-between text-[#F4EBDD]">
              <span className="text-xs font-semibold text-[#E2C58A]">
                छायाचित्र {toDevanagariDigits(activeIndex + 1)} / {toDevanagariDigits(photos.length)}
              </span>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="छायाचित्र बंद करा"
                className="inline-flex items-center gap-1 rounded-full bg-[#341A10] border border-[#C49A51]/60 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-[#FAF5EC] hover:bg-[#542F20] transition"
              >
                <X className="w-4 h-4" />
                <span>बंद करा</span>
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-3 overflow-hidden">
              <motion.div
                key={activePhoto.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.28}
                onDragEnd={handleDragEnd}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.5, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="w-full max-h-[65dvh] rounded-2xl overflow-hidden border-2 border-[#C49A51]/70 bg-[#2C170F] shadow-2xl cursor-grab active:cursor-grabbing"
              >
                <SafeImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  loading="eager"
                  className="w-full h-full max-h-[65dvh]"
                  imgClassName="w-full h-full max-h-[65dvh] object-contain mx-auto"
                />
              </motion.div>

              <button
                type="button"
                onClick={showPrev}
                aria-label="मागील छायाचित्र"
                className="absolute left-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24120B]/85 border border-[#C49A51]/60 text-[#FAF5EC] flex items-center justify-center shadow active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="पुढील छायाचित्र"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24120B]/85 border border-[#C49A51]/60 text-[#FAF5EC] flex items-center justify-center shadow active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="relative z-10 text-center pb-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#A94D29]/25 border border-[#C49A51]/45 text-[11px] font-semibold text-[#E2C58A]">
                {activePhoto.tag}
              </span>
              <p className="mt-1.5 font-heading text-base font-semibold text-[#FAF5EC]">
                {activePhoto.caption}
              </p>
              <p className="mt-1 text-[11px] text-[#E9DAC4]/75">
                दुसरे छायाचित्र पाहण्यासाठी डावीकडे किंवा उजवीकडे स्वाइप करा
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionReveal>
  );
};
