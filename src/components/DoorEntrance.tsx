import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface DoorEntranceProps {
  tapHint: string;
  doorAriaLabel: string;
  heroPreviewImage: string;
  soundEffectsEnabled: boolean;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onEnter: () => void;
}

type DoorStage = 'closed' | 'animating' | 'opened';

export const DoorEntrance: React.FC<DoorEntranceProps> = ({
  tapHint,
  doorAriaLabel,
  heroPreviewImage,
  soundEffectsEnabled,
  musicEnabled,
  onToggleMusic,
  onEnter,
}) => {
  const [stage, setStage] = useState<DoorStage>('closed');
  const [phaseLabel, setPhaseLabel] = useState<'closed' | 'doors' | 'curtains' | 'opened'>('closed');

  const rootRef = useRef<HTMLDivElement | null>(null);
  const doorClusterRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftCurtainRef = useRef<HTMLDivElement | null>(null);
  const rightCurtainRef = useRef<HTMLDivElement | null>(null);
  const curtainShadowRef = useRef<HTMLDivElement | null>(null);
  const toranRef = useRef<HTMLImageElement | null>(null);
  const backlightRef = useRef<HTMLDivElement | null>(null);
  const tapIndicatorRef = useRef<HTMLDivElement | null>(null);
  const seamGlowRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion || !toranRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(toranRef.current, {
        rotation: 0.65,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '50% 18%',
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const triggerEntrance = () => {
    if (stage !== 'closed') return;
    setStage('animating');
    setPhaseLabel('doors');

    soundEngine.playWoodenKnock(soundEffectsEnabled);

    if (prefersReducedMotion) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
        onComplete: () => {
          soundEngine.playDoorRevealChime(soundEffectsEnabled);
          setPhaseLabel('opened');
          setStage('opened');
          onEnter();
        },
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setPhaseLabel('opened');
        setStage('opened');
        onEnter();
      },
    });

    // Stage 1: Wooden knock compression & seam glow
    tl.to([leftDoorRef.current, rightDoorRef.current], {
      scale: 0.992,
      duration: 0.08,
      ease: 'power1.out',
    })
      .to([leftDoorRef.current, rightDoorRef.current], {
        scale: 1,
        duration: 0.14,
        ease: 'power1.inOut',
      })
      .to(
        seamGlowRef.current,
        {
          opacity: 0.92,
          scaleY: 1.02,
          duration: 0.2,
        },
        0.04
      )
      .to(
        tapIndicatorRef.current,
        {
          opacity: 0,
          scale: 0.8,
          duration: 0.2,
          ease: 'power2.in',
        },
        0.05
      )
      // Stage 2: Antique carved double wooden doors swing open outward to reveal wedding curtains
      .call(
        () => {
          soundEngine.playDoorRevealChime(soundEffectsEnabled);
        },
        undefined,
        0.28
      )
      .to(
        leftDoorRef.current,
        {
          rotateY: -108,
          duration: 1.18,
          ease: 'power3.inOut',
        },
        0.26
      )
      .to(
        rightDoorRef.current,
        {
          rotateY: 108,
          duration: 1.18,
          ease: 'power3.inOut',
        },
        0.26
      )
      .to(
        seamGlowRef.current,
        {
          opacity: 0,
          duration: 0.32,
        },
        0.46
      )
      // Stage 3: Velvet & zari double curtains sit cleanly behind open doors, then part from centre towards both sides
      .call(
        () => {
          setPhaseLabel('curtains');
          soundEngine.playCurtainRevealSweep(soundEffectsEnabled);
        },
        undefined,
        1.64
      )
      .to(
        curtainShadowRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power1.out',
        },
        1.68
      )
      .to(
        leftCurtainRef.current,
        {
          xPercent: -86,
          scaleX: 0.36,
          duration: 1.08,
          ease: 'power2.inOut',
        },
        1.68
      )
      .to(
        rightCurtainRef.current,
        {
          xPercent: 86,
          scaleX: 0.36,
          duration: 1.08,
          ease: 'power2.inOut',
        },
        1.68
      )
      // Stage 4: Warm golden mandap light emerges behind parted curtains & transitions seamlessly to Hero
      .to(
        backlightRef.current,
        {
          opacity: 1,
          scale: 1.04,
          duration: 0.95,
          ease: 'power2.out',
        },
        1.78
      )
      .to(
        doorClusterRef.current,
        {
          scale: 1.08,
          duration: 0.68,
          ease: 'power2.in',
        },
        2.42
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.48,
          ease: 'power2.out',
        },
        2.64
      );
  };

  return (
    <div
      ref={rootRef}
      data-entrance-phase={phaseLabel}
      className="fixed inset-y-0 inset-x-0 mx-auto w-full max-w-[480px] z-50 overflow-hidden bg-[#22110A] flex items-center justify-center shadow-2xl select-none"
      role="dialog"
      aria-modal="true"
      aria-label={doorAriaLabel}
    >
      {/* Subtle Top-Right Audio Toggle */}
      <button
        type="button"
        data-music-toggle="true"
        onClick={(e) => {
          e.stopPropagation();
          onToggleMusic();
        }}
        aria-label={musicEnabled ? 'संगीत बंद करा' : 'संगीत सुरू करा'}
        className="absolute top-3 right-3 z-50 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1C0C07]/85 border border-[#C49A51]/55 text-[#FAF5EC] text-[11px] min-h-[32px] shadow-md active:scale-95 transition"
      >
        {musicEnabled ? (
          <Volume2 className="w-3.5 h-3.5 text-[#E2C58A]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#E2C58A]/75" />
        )}
        <span>{musicEnabled ? 'संगीत सुरू' : 'संगीत'}</span>
      </button>

      {/* Complete Unobstructed Entrance Stage (Single tap anywhere runs Door -> Curtain -> Hero sequence) */}
      <div
        ref={doorClusterRef}
        onClick={triggerEntrance}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerEntrance();
          }
        }}
        aria-label={doorAriaLabel}
        className="relative h-full max-h-[100dvh] w-full max-w-[480px] aspect-[339/647] cursor-pointer focus:outline-none overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.85)]"
      >
        {/* LAYER 1: Hero Mandap Preview Behind Curtains */}
        <div
          ref={backlightRef}
          style={{
            left: '12.09%',
            width: '76.11%',
            top: '19.01%',
            height: '61.98%',
            opacity: 0.25,
          }}
          className="absolute z-0 overflow-hidden flex flex-col items-center justify-center text-center px-4 pointer-events-none bg-[#3B1B0E]"
        >
          <img
            src={heroPreviewImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-80 scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(255,244,209,0.82) 0%, rgba(235,190,104,0.48) 44%, rgba(40,16,7,0.68) 100%)',
            }}
          />
        </div>

        {/* LAYER 1.5: Traditional Maroon & Zari Wedding Double Curtains Behind Wooden Doors */}
        <div
          style={{
            left: '12.09%',
            width: '76.11%',
            top: '19.01%',
            height: '61.98%',
          }}
          className="absolute z-[5] flex overflow-hidden pointer-events-none"
        >
          <div
            ref={leftCurtainRef}
            style={{ transformOrigin: 'left center' }}
            className="w-1/2 h-full -mr-[1px] relative overflow-hidden shadow-[4px_0_16px_rgba(0,0,0,0.65)]"
          >
            <img
              src="/images/wedding/layers/curtain-left.png"
              alt="पारंपरिक लग्नाचा डावा मखमली पडदा"
              style={{ objectPosition: '100% 0%' }}
              className="w-full h-full object-cover block"
              draggable={false}
            />
          </div>

          <div
            ref={rightCurtainRef}
            style={{ transformOrigin: 'right center' }}
            className="w-1/2 h-full -ml-[1px] relative overflow-hidden shadow-[-4px_0_16px_rgba(0,0,0,0.65)]"
          >
            <img
              src="/images/wedding/layers/curtain-right.png"
              alt="पारंपरिक लग्नाचा उजवा मखमली पडदा"
              style={{ objectPosition: '0% 0%' }}
              className="w-full h-full object-cover block"
              draggable={false}
            />
          </div>

          {/* Subtle Inner Depth Shadow Over Closed Curtains (fades as curtains open) */}
          <div
            ref={curtainShadowRef}
            className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/35 via-transparent to-black/40"
          />
        </div>

        {/* LAYER 2: Two Independent 3D Wooden Door Leaves */}
        <div
          style={{
            left: '12.09%',
            width: '76.11%',
            top: '19.01%',
            height: '61.98%',
          }}
          className="absolute z-10 wada-perspective flex"
        >
          <div
            ref={leftDoorRef}
            style={{ transformOrigin: 'left center' }}
            className="w-1/2 h-full transform-style-3d relative shadow-[3px_0_12px_rgba(0,0,0,0.55)]"
          >
            <img
              src="/images/wedding/layers/door-leaf-left.png"
              alt="डावे कोरीव लाकडी दार"
              className="w-full h-full object-fill block"
              draggable={false}
            />
            <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/35 to-transparent pointer-events-none" />
          </div>

          <div
            ref={rightDoorRef}
            style={{ transformOrigin: 'right center' }}
            className="w-1/2 h-full transform-style-3d relative shadow-[-3px_0_12px_rgba(0,0,0,0.55)]"
          >
            <img
              src="/images/wedding/layers/door-leaf-right.png"
              alt="उजवे कोरीव लाकडी दार"
              className="w-full h-full object-fill block"
              draggable={false}
            />
            <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 to-transparent pointer-events-none" />
          </div>

          {/* Center Seam Golden Spark */}
          <div
            ref={seamGlowRef}
            style={{ opacity: 0.16 }}
            className="absolute inset-y-2 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-transparent via-[#FFE59E] to-transparent blur-[1.5px] pointer-events-none"
          />
        </div>

        {/* LAYER 3: Stationary Sandstone Arch, Pillars, Floor Rangoli & Lit Diyas */}
        <img
          src="/images/wedding/layers/door-frame-mask.png"
          alt="कोरीव दगडी कमान, रांगोळी आणि पणत्या"
          className="absolute inset-0 w-full h-full object-fill z-20 pointer-events-none"
          draggable={false}
        />

        {/* Warm Diya Flame Halos */}
        <span
          aria-hidden="true"
          style={{ left: '16.5%', top: '83.5%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFBF47]/35 blur-md z-20 pointer-events-none animate-pulse"
        />
        <span
          aria-hidden="true"
          style={{ left: '84.5%', top: '83.5%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFBF47]/35 blur-md z-20 pointer-events-none animate-pulse"
        />

        {/* LAYER 4: Stationary Mango-Leaf & Marigold Toran */}
        <img
          ref={toranRef}
          src="/images/wedding/layers/door-toran-overlay.png"
          alt="आंब्याच्या पानांचे आणि झेंडूच्या फुलांचे तोरण"
          className="absolute inset-0 w-full h-full object-fill z-30 pointer-events-none"
          draggable={false}
        />

        {/* LAYER 5: Small, Subtle Glowing Touch Hint */}
        <div
          ref={tapIndicatorRef}
          style={{ left: '50%', top: '61.5%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none flex flex-col items-center gap-1.5"
        >
          <div className="relative flex items-center justify-center w-11 h-11">
            {!prefersReducedMotion && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFE29D]/55" />
            )}
            <span className="relative inline-flex rounded-full h-7 w-7 border border-[#FFE59E]/85 bg-[#2A1309]/55 backdrop-blur-[2px] shadow-[0_0_16px_rgba(255,216,130,0.6)] items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#FFE59E]" />
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#241008]/75 border border-[#E2C58A]/55 text-[10px] font-semibold text-[#FAF5EC] tracking-wide shadow">
            {tapHint}
          </span>
        </div>
      </div>
    </div>
  );
};
