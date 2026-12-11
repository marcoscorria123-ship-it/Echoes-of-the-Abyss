export type MusicMode = 'menu' | 'exploration' | 'sanctuary' | 'boss';

export type BiomeAudioKey =
  | 'menu'
  | 'sanctuary'
  | 'vale'
  | 'floresta'
  | 'catedral'
  | 'cidade_afundada'
  | 'esporos'
  | 'minas'
  | 'torre'
  | 'abismo';

export type CombatIntensity =
  | 'calm'
  | 'tension'
  | 'combat'
  | 'boss'
  | 'three_sisters'
  | 'leviathan'
  | 'victory';

interface BiomeSoundProfile {
  chords: number[][];
  melody: Array<number | null>;
  leadWave: OscillatorType;
  padWave: OscillatorType;
  bassRoot: number;
  baseTempoMs: number;
  cutoff: number;
  reverbMix: number;
}

const BIOME_PROFILES: Record<BiomeAudioKey, BiomeSoundProfile> = {
  menu: {
    chords: [
      [146.83, 220.0, 261.63, 349.23],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 246.94, 329.63],
      [110.0, 164.81, 220.0, 277.18],
    ],
    melody: [
      587.33, null, 659.25, 698.46, 587.33, null, 523.25, 440.0,
      466.16, null, 587.33, null, 523.25, 440.0, 392.0, null,
      587.33, 698.46, 880.0, null, 783.99, 698.46, 659.25, null,
      523.25, 440.0, 466.16, 440.0, 349.23, null, 440.0, null,
    ],
    leadWave: 'sine',
    padWave: 'triangle',
    bassRoot: 73.42,
    baseTempoMs: 560,
    cutoff: 640,
    reverbMix: 0.36,
  },
  sanctuary: {
    chords: [
      [146.83, 220.0, 261.63],
      [130.81, 196.0, 246.94],
      [116.54, 174.61, 220.0],
      [110.0, 164.81, 220.0],
    ],
    melody: [
      440.0, 523.25, 659.25, null, 587.33, 523.25, 440.0, null,
      392.0, 493.88, 587.33, null, 659.25, null, 523.25, null,
    ],
    leadWave: 'sine',
    padWave: 'sine',
    bassRoot: 73.42,
    baseTempoMs: 580,
    cutoff: 540,
    reverbMix: 0.42,
  },
  vale: {
    chords: [
      [146.83, 220.0, 261.63, 349.23],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 261.63, 329.63],
      [110.0, 164.81, 220.0, 261.63],
    ],
    melody: [
      587.33, null, 523.25, 440.0, 392.0, null, 440.0, null,
      587.33, 659.25, 698.46, null, 523.25, 440.0, 349.23, null,
    ],
    leadWave: 'sine',
    padWave: 'triangle',
    bassRoot: 73.42,
    baseTempoMs: 540,
    cutoff: 580,
    reverbMix: 0.38,
  },
  floresta: {
    // Organic flute-like triangle + pentatonic woodland chimes (F Lydian / D natural minor)
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [146.83, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
      [164.81, 220.0, 261.63, 329.63],
    ],
    melody: [
      698.46, 783.99, 880.0, null, 783.99, 698.46, 659.25, null,
      523.25, 659.25, 698.46, null, 880.0, null, 698.46, null,
    ],
    leadWave: 'triangle',
    padWave: 'sine',
    bassRoot: 87.31,
    baseTempoMs: 490,
    cutoff: 820,
    reverbMix: 0.34,
  },
  catedral: {
    // Organ + solemn choral minor chords (C minor)
    chords: [
      [130.81, 155.56, 196.0, 261.63],
      [103.83, 155.56, 196.0, 246.94],
      [116.54, 146.83, 174.61, 233.08],
      [98.0, 146.83, 196.0, 246.94],
    ],
    melody: [
      523.25, null, 622.25, 587.33, 523.25, null, 493.88, null,
      392.0, null, 466.16, 523.25, 587.33, null, 523.25, null,
    ],
    leadWave: 'sawtooth',
    padWave: 'sawtooth',
    bassRoot: 65.41,
    baseTempoMs: 600,
    cutoff: 480,
    reverbMix: 0.48,
  },
  cidade_afundada: {
    // Deep aquatic chimes + translucent E-minor tides
    chords: [
      [164.81, 196.0, 246.94, 329.63],
      [130.81, 196.0, 246.94, 293.66],
      [146.83, 220.0, 293.66, 369.99],
      [123.47, 185.0, 246.94, 293.66],
    ],
    melody: [
      659.25, null, 739.99, 783.99, null, 659.25, 587.33, null,
      493.88, 587.33, 659.25, null, 783.99, 659.25, 493.88, null,
    ],
    leadWave: 'sine',
    padWave: 'sine',
    bassRoot: 82.41,
    baseTempoMs: 530,
    cutoff: 520,
    reverbMix: 0.52,
  },
  esporos: {
    // Bioluminescent mystical plucked synths (G Phrygian / minor)
    chords: [
      [196.0, 233.08, 293.66, 349.23],
      [155.56, 207.65, 293.66, 349.23],
      [174.61, 207.65, 261.63, 349.23],
      [146.83, 196.0, 233.08, 293.66],
    ],
    melody: [
      783.99, 698.46, 622.25, null, 587.33, 622.25, 698.46, null,
      783.99, null, 932.33, 830.61, 783.99, null, 587.33, null,
    ],
    leadWave: 'triangle',
    padWave: 'sine',
    bassRoot: 98.0,
    baseTempoMs: 470,
    cutoff: 760,
    reverbMix: 0.38,
  },
  minas: {
    // Cavernous echoes & metallic intervals (B minor)
    chords: [
      [123.47, 185.0, 246.94, 293.66],
      [110.0, 164.81, 220.0, 261.63],
      [98.0, 146.83, 196.0, 246.94],
      [92.5, 138.59, 185.0, 246.94],
    ],
    melody: [
      493.88, null, null, 587.33, 554.37, null, 493.88, null,
      369.99, null, 440.0, null, 493.88, null, 369.99, null,
    ],
    leadWave: 'square',
    padWave: 'triangle',
    bassRoot: 61.74,
    baseTempoMs: 570,
    cutoff: 450,
    reverbMix: 0.5,
  },
  torre: {
    // Epic royal strings & brassy high-altitude fanfares (A minor)
    chords: [
      [110.0, 164.81, 220.0, 261.63],
      [146.83, 220.0, 261.63, 329.63],
      [130.81, 196.0, 261.63, 329.63],
      [123.47, 164.81, 246.94, 329.63],
    ],
    melody: [
      440.0, 523.25, 659.25, null, 880.0, 783.99, 659.25, null,
      587.33, 659.25, 698.46, null, 659.25, 587.33, 493.88, null,
    ],
    leadWave: 'sawtooth',
    padWave: 'sawtooth',
    bassRoot: 55.0,
    baseTempoMs: 460,
    cutoff: 720,
    reverbMix: 0.36,
  },
  abismo: {
    // Deep minimalist sub-bass drones & sparse haunted whispers (C# Phrygian/diminished)
    chords: [
      [138.59, 207.65, 261.63, 311.13],
      [116.54, 174.61, 207.65, 277.18],
      [123.47, 185.0, 246.94, 293.66],
      [103.83, 155.56, 207.65, 261.63],
    ],
    melody: [
      554.37, null, null, 587.33, null, null, 415.3, null,
      466.16, null, null, 440.0, null, 392.0, null, null,
    ],
    leadWave: 'sine',
    padWave: 'triangle',
    bassRoot: 51.91,
    baseTempoMs: 630,
    cutoff: 360,
    reverbMix: 0.56,
  },
};

export function mapRegionToBiomeKey(regionOrTheme: string): BiomeAudioKey {
  const s = regionOrTheme.toLowerCase();
  if (s.includes('cidade') || s.includes('sunken') || s.includes('submers') || s.includes('leviatã') || s.includes('irmãs') || s.includes('aqueduto')) {
    return 'cidade_afundada';
  }
  if (s.includes('esporo') || s.includes('spore') || s.includes('subterr') || s.includes('under_roots')) return 'esporos';
  if (s.includes('mina') || s.includes('forja') || s.includes('silence_mines') || s.includes('ancient_passage_p1') || s.includes('caminho antigo')) return 'minas';
  if (s.includes('torre') || s.includes('royal_tower') || s.includes('pináculo') || s.includes('cartographer_tower')) return 'torre';
  if (s.includes('catedral') || s.includes('trono') || s.includes('cathedral') || s.includes('biblioteca') || s.includes('forgotten_library') || s.includes('santuário das memórias') || s.includes('memory_sanctuary')) return 'catedral';
  if (s.includes('floresta') || s.includes('bosque') || s.includes('lago') || s.includes('mariposa') || s.includes('vila') || s.includes('árvore') || s.includes('raízes') || s.includes('guardião') || s.includes('guardian_chamber') || s.includes('memory_lake')) {
    return 'floresta';
  }
  if (s.includes('abismo') || s.includes('fenda') || s.includes('deep_abyss')) return 'abismo';
  if (s.includes('ruínas silenciosas') || s.includes('silent_ruins') || s.includes('vilarejo') || s.includes('abandoned_village')) return 'sanctuary';
  return 'vale';
}

class AbyssAudioEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private masterVol: number = 0.9;
  private musicVol: number = 0.8;
  private sfxVol: number = 0.9;
  private ambientVol: number = 0.8;
  private musicMaster: GainNode | null = null;
  private ambientMaster: GainNode | null = null;
  private sfxMaster: GainNode | null = null;
  private musicFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private bedOsc1: OscillatorNode | null = null;
  private bedOsc2: OscillatorNode | null = null;
  private musicStarted: boolean = false;

  private mode: MusicMode = 'menu';
  private biome: BiomeAudioKey = 'menu';
  private intensity: CombatIntensity = 'calm';
  private submerged: boolean = false;
  private schedulerId: number | null = null;
  private stepIndex: number = 0;

  private readonly bossBass: number[] = [73.42, 73.42, 77.78, 73.42, 87.31, 82.41, 73.42, 65.41];
  private readonly bossLead: Array<number | null> = [
    293.66, null, 311.13, 293.66, 349.23, null, 329.63, 261.63,
    440.0, null, 466.16, 440.0, 349.23, 329.63, 293.66, null,
  ];
  private readonly sistersLead: Array<number | null> = [
    659.25, 783.99, 987.77, null, 880.0, 783.99, 739.99, 659.25,
    587.33, 659.25, 783.99, 880.0, 987.77, null, 783.99, null,
  ];

  private ensureContext(allowWhenMuted = false): AudioContext | null {
    if (this.muted && !allowWhenMuted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.musicMaster) {
      this.setupBuses(this.ctx);
    }
    return this.ctx;
  }

  private setupBuses(ctx: AudioContext): void {
    const musicMaster = ctx.createGain();
    musicMaster.gain.value = this.muted ? 0 : 0.3 * this.masterVol * this.musicVol;

    const ambientMaster = ctx.createGain();
    ambientMaster.gain.value = this.muted ? 0 : 0.34 * this.masterVol * this.ambientVol;

    const musicFilter = ctx.createBiquadFilter();
    musicFilter.type = 'lowpass';
    musicFilter.frequency.value = this.submerged ? 520 : 9200;
    musicFilter.Q.value = this.submerged ? 1.8 : 0.7;

    musicMaster.connect(musicFilter);
    ambientMaster.connect(musicFilter);
    musicFilter.connect(ctx.destination);
    this.musicMaster = musicMaster;
    this.ambientMaster = ambientMaster;
    this.musicFilter = musicFilter;

    const sfxMaster = ctx.createGain();
    sfxMaster.gain.value = this.muted ? 0 : 1.0 * this.masterVol * this.sfxVol;
    sfxMaster.connect(ctx.destination);
    this.sfxMaster = sfxMaster;

    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.36;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.value = 1400;

    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(musicMaster);
    this.delayNode = delay;
    this.delayFeedback = feedback;
  }

  private updateBusGains(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.musicMaster) {
      const target = this.muted ? 0 : 0.3 * this.masterVol * this.musicVol;
      this.musicMaster.gain.setTargetAtTime(target, now, 0.08);
    }
    if (this.ambientMaster) {
      const target = this.muted ? 0 : 0.34 * this.masterVol * this.ambientVol;
      this.ambientMaster.gain.setTargetAtTime(target, now, 0.08);
    }
    if (this.sfxMaster) {
      const target = this.muted ? 0 : 1.0 * this.masterVol * this.sfxVol;
      this.sfxMaster.gain.setTargetAtTime(target, now, 0.06);
    }
  }

  public applyAudioOptions(opts: {
    muted: boolean;
    masterVolume: number;
    musicVolume: number;
    sfxVolume: number;
    ambientVolume: number;
  }): void {
    this.muted = opts.muted;
    this.masterVol = Math.max(0, Math.min(1, opts.masterVolume / 10));
    this.musicVol = Math.max(0, Math.min(1, opts.musicVolume / 10));
    this.sfxVol = Math.max(0, Math.min(1, opts.sfxVolume / 10));
    this.ambientVol = Math.max(0, Math.min(1, opts.ambientVolume / 10));
    this.updateBusGains();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.updateBusGains();
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMusicMode(mode: MusicMode): void {
    if (this.mode !== mode) {
      this.mode = mode;
      if (mode === 'menu') {
        this.biome = 'menu';
        this.intensity = 'calm';
      } else if (mode === 'sanctuary') {
        this.biome = 'sanctuary';
        this.intensity = 'calm';
      } else if (mode === 'boss') {
        this.intensity = 'boss';
      } else if (this.intensity === 'boss') {
        this.intensity = 'calm';
      }
      this.stepIndex = 0;
    }
  }

  public setBiome(biome: BiomeAudioKey): void {
    if (this.biome !== biome) {
      this.biome = biome;
      const profile = BIOME_PROFILES[biome];
      if (this.ctx) {
        const now = this.ctx.currentTime;
        if (this.bedOsc1) this.bedOsc1.frequency.setTargetAtTime(profile.bassRoot, now, 0.45);
        if (this.bedOsc2) this.bedOsc2.frequency.setTargetAtTime(profile.bassRoot * 1.5, now, 0.45);
        if (this.delayFeedback) this.delayFeedback.gain.setTargetAtTime(profile.reverbMix, now, 0.4);
      }
    }
  }

  public setCombatIntensity(intensity: CombatIntensity): void {
    if (this.intensity !== intensity) {
      this.intensity = intensity;
      if (intensity === 'boss' || intensity === 'three_sisters' || intensity === 'leviathan') {
        this.mode = 'boss';
      } else if (this.mode === 'boss' && intensity !== 'victory') {
        this.mode = 'exploration';
      }
    }
  }

  public setSubmerged(submerged: boolean): void {
    if (this.submerged === submerged) return;
    this.submerged = submerged;
    if (this.ctx && this.musicFilter) {
      const now = this.ctx.currentTime;
      this.musicFilter.frequency.setTargetAtTime(submerged ? 540 : 9200, now, 0.25);
      this.musicFilter.Q.setTargetAtTime(submerged ? 1.7 : 0.7, now, 0.25);
    }
  }

  public startAmbient(): void {
    const ctx = this.ensureContext(true);
    if (!ctx || this.musicStarted) return;
    this.musicStarted = true;

    const bedFreqs = [73.42, 110.0];
    bedFreqs.forEach((f, idx) => {
      const bus = this.ambientMaster ?? this.musicMaster;
      if (!bus) return;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      filter.type = 'lowpass';
      filter.frequency.value = 240;
      gain.gain.value = idx === 0 ? 0.16 : 0.09;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(bus);
      osc.start();
      if (idx === 0) this.bedOsc1 = osc;
      else this.bedOsc2 = osc;
    });

    this.scheduleNextBeat();
  }

  private scheduleNextBeat(): void {
    if (this.schedulerId !== null) window.clearTimeout(this.schedulerId);

    const profile = BIOME_PROFILES[this.biome] ?? BIOME_PROFILES.vale;
    let stepMs = profile.baseTempoMs;

    if (this.intensity === 'boss' || this.intensity === 'three_sisters' || this.intensity === 'leviathan') {
      stepMs = this.intensity === 'three_sisters' ? 275 : 310;
    } else if (this.intensity === 'combat') {
      stepMs = Math.max(300, Math.round(profile.baseTempoMs * 0.66));
    } else if (this.intensity === 'tension') {
      stepMs = Math.max(360, Math.round(profile.baseTempoMs * 0.84));
    } else if (this.intensity === 'victory') {
      stepMs = 420;
    }

    this.playMusicStep();

    this.schedulerId = window.setTimeout(() => {
      this.scheduleNextBeat();
    }, stepMs);
  }

  private playMusicStep(): void {
    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.musicMaster) return;

    const step = this.stepIndex++;
    const profile = BIOME_PROFILES[this.biome] ?? BIOME_PROFILES.vale;

    if (this.intensity === 'victory') {
      const victoryNotes = [523.25, 659.25, 783.99, 1046.5, null, 783.99, 880.0, 1046.5];
      const n = victoryNotes[step % victoryNotes.length];
      if (step % 8 === 0) {
        [130.81, 196.0, 261.63, 329.63].forEach((f) => this.triggerPadNote(f, 3.2, 'sine', 0.08, 1200, true));
      }
      if (n) this.triggerPluckNote(n, 1.3, 0.12, 'sine');
      return;
    }

    if (this.intensity === 'three_sisters') {
      const bass = [82.41, 82.41, 98.0, 82.41, 110.0, 98.0, 87.31, 73.42][step % 8];
      this.triggerPadNote(bass, 0.25, 'sawtooth', 0.16, 480, false);
      const lead = this.sistersLead[step % this.sistersLead.length];
      if (lead) {
        this.triggerPluckNote(lead, 0.45, 0.13, 'triangle');
        if (step % 4 === 0) this.triggerPluckNote(lead * 0.75, 0.55, 0.07, 'sine');
      }
      if (step % 2 === 0) this.triggerPercussionTick(step % 4 === 0 ? 115 : 320, 0.045);
      return;
    }

    if (this.intensity === 'leviathan') {
      const bass = [55.0, 55.0, 61.74, 55.0, 65.41, 58.27, 55.0, 49.0][step % 8];
      this.triggerPadNote(bass, 0.34, 'sawtooth', 0.2, 340, false);
      if (step % 4 === 0) this.triggerPercussionTick(78, 0.09);
      const lead = this.bossLead[step % this.bossLead.length];
      if (lead) this.triggerPluckNote(lead * 0.75, 0.52, 0.12, 'triangle');
      return;
    }

    if (this.mode === 'boss' || this.intensity === 'boss') {
      const bassFreq = this.bossBass[step % this.bossBass.length];
      this.triggerPadNote(bassFreq, 0.28, 'sawtooth', 0.18, 420, false);

      const leadFreq = this.bossLead[step % this.bossLead.length];
      if (leadFreq) {
        this.triggerPluckNote(leadFreq, 0.48, 0.14, 'triangle');
      }
      if (step % 8 === 0) {
        this.triggerPadNote(bassFreq * 2, 1.4, 'triangle', 0.12, 680, true);
      }
      if (step % 2 === 0) this.triggerPercussionTick(step % 4 === 0 ? 95 : 220, 0.04);
      return;
    }

    // Exploration / Calm / Tension / Combat dynamic layers per biome
    if (step % 8 === 0) {
      const chordIdx = Math.floor(step / 8) % profile.chords.length;
      const chord = profile.chords[chordIdx];
      chord.forEach((f, idx) => {
        const vol = idx === 0 ? 0.09 : 0.06;
        this.triggerPadNote(f, 3.8, idx === 0 ? profile.padWave : 'sine', vol, profile.cutoff, true);
      });
    }

    if (this.intensity === 'combat') {
      // Urgent rhythmic bass pulse + percussion + crisp lead
      const chordIdx = Math.floor(step / 8) % profile.chords.length;
      const root = profile.chords[chordIdx][0] * 0.5;
      this.triggerPadNote(root, 0.24, 'sawtooth', 0.12, 420, false);
      if (step % 2 === 0) {
        this.triggerPercussionTick(step % 4 === 0 ? 110 : 280, step % 4 === 0 ? 0.055 : 0.03);
      }
    } else if (this.intensity === 'tension') {
      if (step % 4 === 0) {
        this.triggerPadNote(profile.bassRoot, 0.45, 'triangle', 0.1, 300, false);
      }
      if (step % 4 === 2) {
        this.triggerPercussionTick(180, 0.02);
      }
    }

    // Subtle underwater bubble sparkle in Cidade Afundada or submerged state
    if ((this.submerged || this.biome === 'cidade_afundada') && step % 6 === 3) {
      this.triggerPluckNote(987.77 + (step % 3) * 140, 0.35, 0.025, 'sine');
    }

    const melodyFreq = profile.melody[step % profile.melody.length];
    if (melodyFreq) {
      const vol = this.mode === 'menu' ? 0.11 : this.intensity === 'combat' ? 0.115 : 0.09;
      this.triggerPluckNote(melodyFreq, this.intensity === 'combat' ? 0.75 : 1.5, vol, profile.leadWave);
    } else if (step % 4 === 2) {
      this.triggerPluckNote(profile.bassRoot * 4, 1.05, 0.03, 'triangle');
    }
  }

  private triggerPercussionTick(freq: number, volume: number): void {
    if (!this.ctx || !this.musicMaster) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(32, freq * 0.35), now + 0.09);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.095);
    osc.connect(gain);
    gain.connect(this.musicMaster);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  private triggerPadNote(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    cutoff: number,
    toDelay: boolean
  ): void {
    if (!this.ctx || !this.musicMaster) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.8, duration * 0.3));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicMaster);
    if (toDelay && this.delayNode) {
      gain.connect(this.delayNode);
    }

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private triggerPluckNote(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType
  ): void {
    if (!this.ctx || !this.musicMaster) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(type === 'square' || type === 'sawtooth' ? 1400 : 4200, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);

    gain.connect(this.musicMaster);
    if (this.delayNode) {
      gain.connect(this.delayNode);
    }

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.12,
    bus: 'sfx' | 'ambient' = 'sfx'
  ): void {
    const ctx = this.ensureContext();
    const targetBus = bus === 'ambient' ? this.ambientMaster ?? this.sfxMaster : this.sfxMaster;
    if (!ctx || !targetBus) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(targetBus);
    osc.start(now);
    osc.stop(now + duration);
  }

  public playMenuMove(): void {
    this.playTone(440, 520, 0.06, 'sine', 0.04);
  }

  public playMenuConfirm(): void {
    this.playTone(523.25, 659.25, 0.14, 'sine', 0.07);
    setTimeout(() => this.playTone(659.25, 880, 0.16, 'sine', 0.05), 45);
  }

  public playJump(): void {
    this.playTone(190, 390, 0.13, 'triangle', 0.09);
  }

  public playDoubleJump(): void {
    this.playTone(320, 660, 0.16, 'sine', 0.11);
    setTimeout(() => this.playTone(480, 820, 0.13, 'sine', 0.075), 35);
  }

  public playDash(): void {
    this.playTone(260, 95, 0.16, 'sawtooth', 0.06);
  }

  public playSwing(charged = false): void {
    this.playComboSwing(1, 'right', charged);
  }

  public playComboSwing(
    step: number,
    dir: 'left' | 'right' | 'up' | 'down' = 'right',
    charged = false
  ): void {
    if (charged) {
      this.playTone(460, 140, 0.24, 'sawtooth', 0.1);
      this.playTone(690, 290, 0.24, 'sine', 0.08);
      return;
    }
    const pitchOffset = step === 3 ? 115 : step === 2 ? 55 : 0;
    const dirOffset = dir === 'up' ? 75 : dir === 'down' ? -45 : 0;
    const fStart = Math.max(180, 330 + pitchOffset + dirOffset);
    const fEnd = Math.max(85, 125 + pitchOffset * 0.4 + dirOffset * 0.3);
    this.playTone(fStart, fEnd, step === 3 ? 0.15 : 0.1, step === 3 ? 'sawtooth' : 'triangle', step === 3 ? 0.095 : 0.08);
  }

  public playParry(): void {
    this.playTone(980, 1480, 0.11, 'triangle', 0.12);
    setTimeout(() => this.playTone(1320, 820, 0.18, 'sine', 0.08), 25);
  }

  public playSwimStroke(): void {
    this.playTone(210, 340, 0.14, 'sine', 0.05);
  }

  public playSplash(entering: boolean): void {
    if (entering) {
      this.playTone(290, 95, 0.22, 'sine', 0.09);
      setTimeout(() => this.playTone(480, 220, 0.15, 'triangle', 0.05), 40);
    } else {
      this.playTone(150, 410, 0.18, 'sine', 0.07);
    }
  }

  public playSonicSong(): void {
    this.playTone(587.33, 880, 0.48, 'sine', 0.095);
    setTimeout(() => this.playTone(739.99, 987.77, 0.42, 'sine', 0.075), 55);
  }

  public playWhirlpool(): void {
    this.playTone(140, 280, 0.35, 'triangle', 0.08);
    setTimeout(() => this.playTone(240, 110, 0.32, 'sine', 0.07), 85);
  }

  public playWaterChain(): void {
    this.playTone(520, 220, 0.18, 'sine', 0.09);
    setTimeout(() => this.playTone(880, 620, 0.14, 'triangle', 0.06), 35);
  }

  public playHit(heavy = false): void {
    this.playTone(heavy ? 150 : 210, 52, heavy ? 0.18 : 0.11, 'square', heavy ? 0.12 : 0.08);
  }

  public playHurt(): void {
    this.playTone(165, 55, 0.25, 'sawtooth', 0.14);
  }

  public playCrystalCollect(): void {
    this.playTone(660, 990, 0.11, 'sine', 0.08);
    setTimeout(() => this.playTone(880, 1320, 0.12, 'sine', 0.06), 45);
  }

  public playHeal(): void {
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      setTimeout(() => this.playTone(f, f * 1.04, 0.28, 'sine', 0.07), i * 65);
    });
  }

  public playSave(): void {
    [330, 440, 523.25, 659.25].forEach((f, i) => {
      setTimeout(() => this.playTone(f, f, 0.35, 'triangle', 0.08), i * 80);
    });
  }

  public playUnlock(): void {
    [293.66, 349.23, 440, 587.33, 698.46].forEach((f, i) => {
      setTimeout(() => this.playTone(f, f * 1.02, 0.4, 'sine', 0.09), i * 95);
    });
  }

  public playBossRoar(): void {
    this.playTone(110, 42, 0.65, 'sawtooth', 0.14);
    this.playTone(164, 58, 0.65, 'triangle', 0.1);
  }

  public playChime(freq: number): void {
    this.playTone(freq, freq * 1.005, 0.62, 'sine', 0.12);
    setTimeout(() => this.playTone(freq * 2, freq * 2.01, 0.42, 'triangle', 0.05), 30);
  }

  public playPuzzleSolved(): void {
    [440, 659.25, 523.25, 880, 1046.5].forEach((f, i) => {
      setTimeout(() => this.playTone(f, f * 1.01, 0.55, 'sine', 0.1), i * 110);
    });
  }

  public playWhisper(): void {
    this.playTone(310, 240, 0.45, 'sine', 0.055, 'ambient');
    setTimeout(() => this.playTone(466, 392, 0.5, 'sine', 0.04, 'ambient'), 90);
  }
}

export const audioEngine = new AbyssAudioEngine();
