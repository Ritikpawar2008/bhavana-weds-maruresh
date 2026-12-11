import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, PanInfo, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhotoConfig, WeddingConfig } from '../types/wedding';
import { toDevanagariDigits } from '../utils/marathi';
import { MangalKalashIcon } from './MarathiOrnaments';
import { SectionReveal } from './SectionFrame';
import { SuppliedDivider } from './SuppliedOrnaments';

interface GallerySectionProps {
  gallerySection: WeddingConfig['gallerySection'];
}

interface JharokhaFrameCardProps {
  photo: GalleryPhotoConfig;
  index: number;
  onOpen: (index: number) => void;
}

const FRAME_CONFIG = {
  portrait: {
    src: '/images/wedding/layers/09_jharokha_portrait_frame.png',
    aspectClass: 'aspect-[780/1231]',
    photoStyle: {
      left: '8.46%',
      width: '83.08%',
      top: '8.04%',
      height: '78.72%',
    },
  },
  landscape: {
    src: '/images/wedding/layers/09_jharokha_landscape_frame.png',
    aspectClass: 'aspect-[780/696]',
    photoStyle: {
      left: '8.46%',
      width: '83.08%',
      top: '14.22%',
      height: '62.36%',
    },
  },
} as const;

const JharokhaFrameCard: React.FC<JharokhaFrameCardProps> = ({ photo, index, onOpen }) => {
  const shouldReduceMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  const isLandscape = Boolean(photo.width && photo.height && photo.width > photo.height);
  const frameSpec = isLandscape ? FRAME_CONFIG.landscape : FRAME_CONFIG.portrait;

  return (
    <motion.article
      data-gallery-card={index + 1}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[374px] mx-auto"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={photo.alt}
        className={`group relative block w-full ${frameSpec.aspectClass} overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94D29] active:scale-[0.99] transition-transform duration-200 drop-shadow-[0_14px_28px_rgba(84,47,32,0.22)]`}
      >
        {/* Couple photograph seated inside the carved Jharokha window opening */}
        <div
          style={frameSpec.photoStyle}
          className="absolute z-10 overflow-hidden bg-[#2E160B]"
        >
          {hasError ? (
            <div
              className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#FAF5EC]/85"
              role="img"
              aria-label={photo.alt}
            >
              <MangalKalashIcon className="w-9 h-9 mb-2 opacity-80" />
              <span className="text-xs font-medium">{photo.alt}</span>
            </div>
          ) : (
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover object-center block"
            />
          )}
        </div>

        {/* Royal Carved Golden Sandstone Jharokha Frame (Pillars, Cusped Arch & Marigold Garland) */}
        <img
          src={frameSpec.src}
          alt=""
          aria-hidden="true"
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 z-20 w-full h-full object-fill pointer-events-none select-none block"
        />
      </button>
    </motion.article>
  );
};

export const GallerySection: React.FC<GallerySectionProps> = ({ gallerySection }) => {
  const photos = gallerySection.photos;
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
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
      className="bg-gradient-to-b from-[#EBD6B9] via-[#EFE0CA] to-[#3A1C10]/15 !px-2 sm:!px-4 pt-10 pb-24"
    >
      <div className="text-center px-2">
        <p className="text-xs font-semibold text-[#A94D29]">शाही झरोखा संग्रह</p>
        <h2 className="mt-1 font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          {gallerySection.heading}
        </h2>
        <p className="mt-1.5 text-sm text-[#542F20]/90">{gallerySection.subtitle}</p>
        <SuppliedDivider />
      </div>

      {/* Single-Column Vertical Stack of 5 Carved Golden Jharokha Window Frames */}
      <div className="mt-6 flex flex-col items-center gap-6 sm:gap-7">
        {photos.map((photo, index) => (
          <JharokhaFrameCard
            key={photo.id}
            photo={photo}
            index={index}
            onOpen={(idx) => setActiveIndex(idx)}
          />
        ))}
      </div>

      {/* Fullscreen Swipeable Image Viewer */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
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
                className="inline-flex items-center gap-1 rounded-full bg-[#341A10] border border-[#C49A51]/65 px-3.5 py-1.5 min-h-[40px] text-xs font-semibold text-[#FAF5EC] hover:bg-[#542F20] active:scale-95 transition"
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
                transition={{ duration: 0.22 }}
                className="relative flex items-center justify-center rounded-2xl overflow-hidden border-2 border-[#C49A51]/75 bg-[#24120B] shadow-2xl cursor-grab active:cursor-grabbing max-w-full max-h-[76dvh]"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  loading="eager"
                  className="block max-w-full max-h-[76dvh] w-auto h-auto object-contain mx-auto pointer-events-none"
                />
              </motion.div>

              <button
                type="button"
                onClick={showPrev}
                aria-label="मागील छायाचित्र"
                className="absolute left-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24120B]/88 border border-[#C49A51]/65 text-[#FAF5EC] flex items-center justify-center shadow-lg active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="पुढील छायाचित्र"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24120B]/88 border border-[#C49A51]/65 text-[#FAF5EC] flex items-center justify-center shadow-lg active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="relative z-10 text-center pb-2">
              <p className="text-[11px] text-[#E9DAC4]/75">
                दुसरे छायाचित्र पाहण्यासाठी डावीकडे किंवा उजवीकडे स्वाइप करा
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionReveal>
  );
};
