import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, PanInfo, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, X } from 'lucide-react';
import { GalleryPhotoConfig, WeddingConfig } from '../types/wedding';
import { toDevanagariDigits } from '../utils/marathi';
import { MangalKalashIcon } from './MarathiOrnaments';
import { SectionReveal } from './SectionFrame';
import { SuppliedCorner, SuppliedDivider } from './SuppliedOrnaments';

interface GallerySectionProps {
  gallerySection: WeddingConfig['gallerySection'];
}

interface RoyalGalleryCardProps {
  photo: GalleryPhotoConfig;
  index: number;
  onOpen: (index: number) => void;
}

const RoyalGalleryCard: React.FC<RoyalGalleryCardProps> = ({ photo, index, onOpen }) => {
  const shouldReduceMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  const aspectStyle: React.CSSProperties | undefined =
    photo.width && photo.height ? { aspectRatio: `${photo.width} / ${photo.height}` } : undefined;

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[348px] mx-auto"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`${photo.tag} — ${photo.caption} (मोठे छायाचित्र पहा)`}
        className="group relative block w-full text-left rounded-2xl bg-gradient-to-b from-[#FAF3E6] via-[#F4EBDD] to-[#EAD7BA] p-3 sm:p-3.5 border-[1.5px] border-[#C49A51]/80 shadow-[0_14px_34px_rgba(84,47,32,0.18)] hover:shadow-[0_18px_38px_rgba(84,47,32,0.24)] active:scale-[0.99] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94D29]"
      >
        {/* Inner Traditional Matte Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] rounded-[13px] border border-[#6F281F]/20"
        />

        {/* Subtle Floral Corner Flourishes */}
        <SuppliedCorner position="tl" className="!w-7 sm:!w-8 !top-1 !left-1 opacity-55" />
        <SuppliedCorner position="tr" className="!w-7 sm:!w-8 !top-1 !right-1 opacity-55" />
        <SuppliedCorner position="bl" className="!w-7 sm:!w-8 !bottom-1 !left-1 opacity-55" />
        <SuppliedCorner position="br" className="!w-7 sm:!w-8 !bottom-1 !right-1 opacity-55" />

        {/* Frame Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between px-1 pb-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#6F281F] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#FAF5EC] border border-[#C49A51]/55 shadow-sm">
            <Sparkles className="w-3 h-3 text-[#E8C472]" aria-hidden="true" />
            <span>{photo.tag}</span>
          </span>

          <span
            className="inline-flex items-center gap-1 rounded-full bg-[#FAF5EC]/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#6F281F] border border-[#C49A51]/55 shadow-sm transition"
            aria-hidden="true"
          >
            <Maximize2 className="w-3 h-3" />
            <span>पहा</span>
          </span>
        </div>

        {/* Uncropped Natural Aspect-Ratio Photograph Frame */}
        <div className="relative z-10 w-full overflow-hidden rounded-xl border border-[#C49A51]/65 bg-[#E9DAC4]/50 shadow-[inset_0_1px_4px_rgba(84,47,32,0.16)]">
          {hasError ? (
            <div
              className="flex flex-col items-center justify-center py-12 px-4 text-center text-[#6F281F]/80"
              style={aspectStyle}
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
              style={aspectStyle}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setHasError(true)}
              className="block w-full h-auto rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          )}
        </div>

        {/* Caption Plate Below Photograph */}
        <div className="relative z-10 pt-2.5 pb-0.5 px-1 text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-1.5 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#C49A51]/80 to-transparent"
          />
          <p className="font-heading text-[14.5px] sm:text-[15px] font-semibold text-[#542F20] leading-snug">
            {photo.caption}
          </p>
        </div>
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
      className="bg-gradient-to-b from-[#EBD6B9] via-[#EFE0CA] to-[#3A1C10]/15 pt-10 pb-24"
    >
      <div className="text-center">
        <p className="text-xs font-semibold text-[#A94D29]">शाही स्मृती संग्रह</p>
        <h2 className="mt-1 font-heading text-2xl sm:text-[28px] font-bold text-[#6F281F]">
          {gallerySection.heading}
        </h2>
        <p className="mt-1.5 text-sm text-[#542F20]/90">{gallerySection.subtitle}</p>
        <SuppliedDivider />
      </div>

      {/* Single-Column Vertical Stack of All 5 Original Photographs */}
      <div className="mt-6 flex flex-col items-center gap-6 sm:gap-7">
        {photos.map((photo, index) => (
          <RoyalGalleryCard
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
                className="relative flex items-center justify-center rounded-2xl overflow-hidden border-2 border-[#C49A51]/75 bg-[#24120B] shadow-2xl cursor-grab active:cursor-grabbing max-w-full max-h-[70dvh]"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  loading="eager"
                  className="block max-w-full max-h-[70dvh] w-auto h-auto object-contain mx-auto pointer-events-none"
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
