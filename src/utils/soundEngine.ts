/**
 * Traditional Maharashtrian Door SFX & Strictly User-Supplied Background Music Engine.
 * - Produces wooden knock ("दस्तक"), door reveal chime, and curtain reveal sweep via Web Audio API
 * - Plays ONLY the user-supplied background music file via HTML5 <audio> (looping, mobile-friendly)
 * - NEVER substitutes synthesized songs or external tracks when no audio file is supplied
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMusicPlaying = false;
  private htmlAudio: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;
  private volumeRampRaf: number | null = null;
  private readonly targetVolume = 0.45;

  public configureCustomTrack(audioUrl?: string): void {
    const trimmed = audioUrl && audioUrl.trim().length > 0 ? audioUrl.trim() : null;
    if (trimmed === this.customAudioUrl) {
      if (trimmed) this.ensureHtmlAudio();
      return;
    }

    this.stopAmbientMusic();
    this.htmlAudio = null;
    this.customAudioUrl = trimmed;
    if (trimmed) {
      this.ensureHtmlAudio();
    }
  }

  public hasSuppliedTrack(): boolean {
    return Boolean(this.customAudioUrl);
  }

  public getIsPlaying(): boolean {
    return this.isMusicPlaying;
  }

  /**
   * Exposes playback readiness/state metadata for verification without altering playback.
   */
  public getTrackDiagnostics(): {
    hasAudioElement: boolean;
    src: string | null;
    loop: boolean;
    paused: boolean;
    readyState: number;
    error: boolean;
  } {
    const a = this.htmlAudio;
    return {
      hasAudioElement: Boolean(a),
      src: a ? a.getAttribute('src') : null,
      loop: Boolean(a?.loop),
      paused: a ? a.paused : true,
      readyState: a ? a.readyState : 0,
      error: Boolean(a?.error),
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private ensureHtmlAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || !this.customAudioUrl) return null;
    if (!this.htmlAudio) {
      const existing = document.getElementById('shubhavivaha-bgm') as HTMLAudioElement | null;
      const audio = existing ?? document.createElement('audio');
      audio.id = 'shubhavivaha-bgm';
      audio.hidden = true;
      audio.setAttribute('aria-hidden', 'true');
      audio.src = this.customAudioUrl;
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = this.targetVolume;
      audio.setAttribute('playsinline', '');
      audio.setAttribute('webkit-playsinline', '');
      if (!existing && document.body) {
        document.body.appendChild(audio);
      }
      audio.onplay = () => {
        this.isMusicPlaying = true;
      };
      audio.onpause = () => {
        this.isMusicPlaying = false;
      };
      this.htmlAudio = audio;
    }
    return this.htmlAudio;
  }

  private cancelVolumeRamp(): void {
    if (this.volumeRampRaf !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.volumeRampRaf);
      this.volumeRampRaf = null;
    }
  }

  private rampVolume(audio: HTMLAudioElement, fromVol: number, toVol: number, durationMs: number): void {
    this.cancelVolumeRamp();
    if (typeof window === 'undefined' || durationMs <= 0) {
      audio.volume = toVol;
      return;
    }

    audio.volume = fromVol;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      audio.volume = fromVol + (toVol - fromVol) * t;
      if (t < 1 && !audio.paused) {
        this.volumeRampRaf = window.requestAnimationFrame(step);
      } else {
        this.volumeRampRaf = null;
      }
    };
    this.volumeRampRaf = window.requestAnimationFrame(step);
  }

  /**
   * Plays a realistic wooden knock ("दस्तक") resonance on antique teakwood.
   */
  public playWoodenKnock(enabled = true): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const playSingleKnock = (startOffset: number, pitchScale: number) => {
      const now = ctx.currentTime + startOffset;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165 * pitchScale, now);
      osc.frequency.exponentialRampToValueAtTime(58 * pitchScale, now + 0.09);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.45, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.16);

      const brassOsc = ctx.createOscillator();
      const brassGain = ctx.createGain();
      brassOsc.type = 'sine';
      brassOsc.frequency.setValueAtTime(980 * pitchScale, now);
      brassOsc.frequency.exponentialRampToValueAtTime(640, now + 0.06);

      brassGain.gain.setValueAtTime(0.001, now);
      brassGain.gain.linearRampToValueAtTime(0.07, now + 0.003);
      brassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      brassOsc.connect(brassGain);
      brassGain.connect(ctx.destination);
      brassOsc.start(now);
      brassOsc.stop(now + 0.09);
    };

    playSingleKnock(0, 1.0);
    playSingleKnock(0.16, 1.07);
    playSingleKnock(0.32, 0.96);
  }

  /**
   * Plays a warm welcoming chime when the carved doors open.
   */
  public playDoorRevealChime(enabled = true): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const partials = [523.25, 659.25, 783.99, 1046.5];

    partials.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
      gain.gain.linearRampToValueAtTime(0.075 / (idx + 1), now + idx * 0.09 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 1.9);
    });
  }

  /**
   * Subtle velvet/silk curtain swoosh as the wedding curtains part.
   */
  public playCurtainRevealSweep(enabled = true): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.55);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.25;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1150, now + 0.45);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.54);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.55);
  }

  /**
   * Starts ONLY the supplied audio track (no synthesized/external fallback).
   * Returns true if playback started, or false if unavailable or blocked by autoplay policy.
   */
  public async startAmbientMusic(options?: { fadeInMs?: number }): Promise<boolean> {
    if (!this.customAudioUrl) {
      this.isMusicPlaying = false;
      return false;
    }

    const audio = this.ensureHtmlAudio();
    if (!audio) return false;
    if (!audio.paused && this.isMusicPlaying) {
      return true;
    }

    const fadeMs = options?.fadeInMs ?? 0;
    if (fadeMs > 0) {
      audio.volume = 0.02;
    } else {
      audio.volume = this.targetVolume;
    }

    try {
      await audio.play();
      this.isMusicPlaying = true;
      if (fadeMs > 0) {
        this.rampVolume(audio, 0.02, this.targetVolume, fadeMs);
      }
      return true;
    } catch {
      this.cancelVolumeRamp();
      this.isMusicPlaying = false;
      return false;
    }
  }

  public stopAmbientMusic(): void {
    this.cancelVolumeRamp();
    this.isMusicPlaying = false;
    if (this.htmlAudio) {
      try {
        this.htmlAudio.pause();
      } catch {
        // Ignore pause error on detached audio element
      }
    }
  }
}

export const soundEngine = new SoundEngine();
