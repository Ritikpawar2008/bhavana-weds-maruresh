import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { CountdownBellsSection } from './components/CountdownBellsSection';
import { DateMandalaSection } from './components/DateMandalaSection';
import { DoorEntrance } from './components/DoorEntrance';
import { EventsSection } from './components/EventsSection';
import { FloatingAudioControl } from './components/FloatingAudioControl';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { NimantrakSection } from './components/NimantrakSection';
import { VenueSection } from './components/VenueSection';
import { weddingConfig } from './data/weddingConfig';
import { soundEngine } from './utils/soundEngine';

const SESSION_MUSIC_KEY = 'shubhavivaha_music_pref_v1';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [hasSuppliedTrack, setHasSuppliedTrack] = useState(false);
  const userPausedRef = useRef<boolean>((() => {
    try {
      return window.sessionStorage.getItem(SESSION_MUSIC_KEY) === 'off';
    } catch {
      return false;
    }
  })());

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    soundEngine.configureCustomTrack(weddingConfig.audio.audioUrl);
    const supplied = soundEngine.hasSuppliedTrack();
    setHasSuppliedTrack(supplied);

    if (!supplied || userPausedRef.current) {
      return () => {
        soundEngine.stopAmbientMusic();
      };
    }

    let cleanedUp = false;

    let unlockInFlight = false;

    const unlockOnFirstInteraction = async (event: Event) => {
      if (cleanedUp || unlockInFlight || userPausedRef.current) return;
      if (
        event.target instanceof Element &&
        event.target.closest('[data-music-toggle="true"]')
      ) {
        return;
      }
      unlockInFlight = true;
      const started = await soundEngine.startAmbientMusic({ fadeInMs: 1600 });
      unlockInFlight = false;
      if (!cleanedUp && started) {
        setMusicEnabled(true);
        removeListeners();
      }
    };

    const removeListeners = () => {
      window.removeEventListener('click', unlockOnFirstInteraction, true);
      window.removeEventListener('touchend', unlockOnFirstInteraction, true);
      window.removeEventListener('keydown', unlockOnFirstInteraction, true);
    };

    // Respect browser autoplay policies: try subtly without stalling entrance, fall back to trusted activation events
    void soundEngine.startAmbientMusic().then((started) => {
      if (cleanedUp) return;
      if (started) {
        setMusicEnabled(true);
      } else {
        window.addEventListener('click', unlockOnFirstInteraction, { capture: true, passive: true });
        window.addEventListener('touchend', unlockOnFirstInteraction, { capture: true, passive: true });
        window.addEventListener('keydown', unlockOnFirstInteraction, { capture: true, passive: true });
      }
    });

    return () => {
      cleanedUp = true;
      removeListeners();
      soundEngine.stopAmbientMusic();
    };
  }, []);

  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasEntered]);

  const handleToggleMusic = () => {
    if (!soundEngine.hasSuppliedTrack()) {
      return;
    }

    if (musicEnabled) {
      userPausedRef.current = true;
      soundEngine.stopAmbientMusic();
      setMusicEnabled(false);
      try {
        window.sessionStorage.setItem(SESSION_MUSIC_KEY, 'off');
      } catch {
        // Ignore session storage errors
      }
    } else {
      userPausedRef.current = false;
      void soundEngine.startAmbientMusic().then((started) => {
        setMusicEnabled(started);
      });
      try {
        window.sessionStorage.setItem(SESSION_MUSIC_KEY, 'on');
      } catch {
        // Ignore session storage errors
      }
    }
  };

  const handleEnterInvitation = () => {
    setHasEntered(true);
    if (soundEngine.hasSuppliedTrack() && !userPausedRef.current && !musicEnabled) {
      void soundEngine.startAmbientMusic().then((started) => {
        if (started) setMusicEnabled(true);
      });
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#201009] flex justify-center">
      {/* Strictly Mobile-First & Mobile-Only Centered Canvas (390px target, max 480px) */}
      <div className="relative w-full max-w-[480px] min-h-[100dvh] bg-[#F4EBDD] shadow-[0_0_64px_rgba(0,0,0,0.78)] border-x border-[#C49A51]/25 overflow-x-clip">
        {hasEntered && !shouldReduceMotion && (
          <motion.div
            style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
            className="fixed top-0 inset-x-0 mx-auto w-full max-w-[480px] h-[3px] bg-gradient-to-r from-[#A94D29] via-[#C49A51] to-[#6F281F] z-40 pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* 1. Single-Tap Wooden Double Doors -> Traditional Wedding Curtain -> Hero */}
        {!hasEntered && (
          <DoorEntrance
            tapHint={weddingConfig.openingDoor.tapHint}
            doorAriaLabel={weddingConfig.openingDoor.doorAriaLabel}
            heroPreviewImage={weddingConfig.couple.mandapHeroImage}
            soundEffectsEnabled={true}
            musicEnabled={musicEnabled}
            onToggleMusic={handleToggleMusic}
            onEnter={handleEnterInvitation}
          />
        )}

        <main aria-hidden={!hasEntered}>
          {/* 2. Full-Screen Wedding Hero with भावना & मयुरेश + २७ डिसेंबर २०२६ */}
          <HeroSection
            couple={weddingConfig.couple}
            dateMarathi={weddingConfig.muhurta.dateMarathi}
          />

          {/* 3. Dedicated निमंत्रक Section */}
          <NimantrakSection nimantrak={weddingConfig.nimantrakSection} />

          {/* 4. Wedding Date Mandala */}
          <DateMandalaSection muhurta={weddingConfig.muhurta} />

          {/* 5. Live Wedding Countdown (27 Dec 2026, 12:45 PM IST) */}
          <CountdownBellsSection muhurta={weddingConfig.muhurta} />

          {/* 6. Hanging Wedding Events — तेलवण, मांडव आणि हळद, विवाह */}
          <EventsSection eventsSection={weddingConfig.eventsSection} />

          {/* 7. Locations (निवासस्थान व विवाहस्थळ) & Google Map */}
          <VenueSection venue={weddingConfig.venueSection} />

          {/* 8. गॅलरी — Five Equal-Sized Staggered Carved Jharokha Frames */}
          <GallerySection gallerySection={weddingConfig.gallerySection} />
        </main>

        {/* Floating Music Toggle Button */}
        {hasEntered && (
          <FloatingAudioControl
            musicEnabled={musicEnabled}
            hasSuppliedTrack={hasSuppliedTrack}
            trackTitleMarathi={weddingConfig.audio.trackTitleMarathi}
            onToggleMusic={handleToggleMusic}
          />
        )}
      </div>
    </div>
  );
}

export default App;
