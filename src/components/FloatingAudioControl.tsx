import React from 'react';
import { Pause, Play, VolumeX } from 'lucide-react';

interface FloatingAudioControlProps {
  musicEnabled: boolean;
  hasSuppliedTrack: boolean;
  trackTitleMarathi: string;
  onToggleMusic: () => void;
}

/**
 * Floating mobile music controller anchored within the centered phone canvas.
 * Clearly distinguishes active playing vs paused states using Marathi labels.
 */
export const FloatingAudioControl: React.FC<FloatingAudioControlProps> = ({
  musicEnabled,
  hasSuppliedTrack,
  trackTitleMarathi,
  onToggleMusic,
}) => {
  const isPlaying = musicEnabled && hasSuppliedTrack;

  return (
    <div className="fixed bottom-4 inset-x-0 mx-auto w-full max-w-[480px] px-4 pointer-events-none z-40 flex justify-end">
      <button
        type="button"
        data-music-toggle="true"
        onClick={onToggleMusic}
        aria-pressed={isPlaying}
        aria-label={
          !hasSuppliedTrack
            ? 'पार्श्वसंगीत ऑडिओ फाइल प्रतीक्षेत आहे'
            : isPlaying
              ? 'पार्श्वसंगीत थांबवा'
              : 'पार्श्वसंगीत सुरू करा'
        }
        title={
          hasSuppliedTrack
            ? trackTitleMarathi
            : 'वापरकर्त्याने दिलेली संगीत फाइल जोडल्यावर येथे प्ले होईल'
        }
        className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-3.5 py-2 min-h-[44px] border shadow-[0_6px_20px_rgba(30,14,8,0.45)] backdrop-blur-sm transition active:scale-95 ${
          isPlaying
            ? 'bg-[#6F281F]/95 border-[#E2C58A] text-[#FAF5EC]'
            : 'bg-[#2E170F]/92 border-[#C49A51]/65 text-[#E9DAC4]'
        }`}
      >
        {isPlaying ? (
          <>
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              <span className="w-[2.5px] h-2 bg-[#FFE28A] rounded-full animate-pulse" />
              <span className="w-[2.5px] h-3.5 bg-[#FFE28A] rounded-full animate-bounce" />
              <span className="w-[2.5px] h-2.5 bg-[#FFE28A] rounded-full animate-pulse" />
            </span>
            <Pause className="w-3.5 h-3.5 text-[#E2C58A]" />
            <span className="text-xs font-semibold">संगीत सुरू</span>
          </>
        ) : hasSuppliedTrack ? (
          <>
            <Play className="w-3.5 h-3.5 text-[#E2C58A]/90 fill-current" />
            <span className="text-xs font-semibold">संगीत थांबले</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#E2C58A]/75" />
            <span className="text-xs font-semibold">संगीत प्रतीक्षेत</span>
          </>
        )}
      </button>
    </div>
  );
};
