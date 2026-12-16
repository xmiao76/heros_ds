import type { DuelEvent } from './sim/types';

export type SfxName =
  | 'uiConfirm'
  | 'uiMove'
  | 'step'
  | 'bossStep'
  | 'dash'
  | 'rushStart'
  | 'jump'
  | 'land'
  | 'swingLight'
  | 'swingHeavy'
  | 'swingBoss'
  | 'hitLight'
  | 'hitHeavy'
  | 'hitPlayerLight'
  | 'hitPlayerHeavy'
  | 'block'
  | 'burstStart'
  | 'burstHit'
  | 'burstCost'
  | 'grabConnect'
  | 'grabMiss'
  | 'grabRelease'
  | 'throwLand'
  | 'guardRaise'
  | 'guardLower'
  | 'warnBroad'
  | 'warnRush'
  | 'warnGrab'
  | 'warnSpin'
  | 'spinActive'
  | 'phaseGong'
  | 'victorySting'
  | 'defeatSting'
  | 'drawGong';

interface ToneOptions {
  freq: number;
  endFreq?: number;
  type?: OscillatorType;
  duration: number;
  gain?: number;
  attack?: number;
  delay?: number;
  filter?: { type: BiquadFilterType; frequency: number; endFrequency?: number; q?: number };
  pan?: number;
}

interface NoiseOptions {
  duration: number;
  gain?: number;
  attack?: number;
  delay?: number;
  filter: { type: BiquadFilterType; frequency: number; endFrequency?: number; q?: number };
  pan?: number;
}

const LOOKAHEAD_S = 0.24;
const SCHEDULER_MS = 70;

/**
 * Procedural audio: every footstep, clang, warning horn and music layer is
 * synthesised at runtime with the Web Audio API. No audio files are shipped
 * and no network requests are made. If Web Audio is unavailable every method
 * degrades to a silent no-op.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private comp: DynamicsCompressorNode | null = null;
  private sfxBus: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private _muted = false;
  private _unlocked = false;
  private _paused = false;
  private phase: 1 | 2 | 3 = 1;
  private musicTimer: number | null = null;
  private nextStepTime = 0;
  private drumStep = 0;
  private melodyStep = 0;
  private lastStepAlt = 0;
  private readonly musicLevel = 0.2;
  readonly playedCues: string[] = [];
  private readonly logCue = (name: string): void => {
    this.playedCues.push(name);
    if (this.playedCues.length > 80) this.playedCues.shift();
  };

  constructor(muted = false) {
    this._muted = muted;
  }

  get muted(): boolean {
    return this._muted;
  }

  get unlocked(): boolean {
    return this._unlocked;
  }

  get musicPhase(): number {
    return this.phase;
  }

  /** Debug/status snapshot for browser verification. */
  status(): Record<string, unknown> {
    return {
      available: this.ctx !== null,
      unlocked: this._unlocked,
      contextState: this.ctx?.state ?? 'none',
      muted: this._muted,
      paused: this._paused,
      musicPhase: this.phase,
      playedCues: this.playedCues.slice(-20),
    };
  }

  /**
   * Verification/recording tap of the final mixed game output: the compressor
   * feeds both the speakers and this MediaStream. Returns null before the
   * audio context exists (i.e. before the first user gesture).
   */
  createCaptureStream(): MediaStream | null {
    if (!this.ctx || !this.comp || typeof MediaStream === 'undefined') return null;
    try {
      const dest = this.ctx.createMediaStreamDestination();
      this.comp.connect(dest);
      return dest.stream;
    } catch {
      return null;
    }
  }

  /** Must be called from a user gesture. Creates/resumes the AudioContext. */
  unlock(): boolean {
    if (this._unlocked && this.ctx && this.ctx.state === 'running') return true;
    try {
      if (!this.ctx) {
        const Ctor: typeof AudioContext | undefined =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return false;
        const ctx = new Ctor();
        this.ctx = ctx;
        const master = ctx.createGain();
        master.gain.value = this._muted ? 0 : 1;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 4;
        comp.attack.value = 0.004;
        comp.release.value = 0.18;
        master.connect(comp).connect(ctx.destination);
        this.master = master;
        this.comp = comp;
        const sfx = ctx.createGain();
        sfx.gain.value = 0.64;
        sfx.connect(master);
        this.sfxBus = sfx;
        const music = ctx.createGain();
        music.gain.value = this.musicLevel;
        music.connect(master);
        this.musicBus = music;
        this.noiseBuffer = this.makeNoise(ctx);
      }
      void this.ctx.resume();
      this._unlocked = true;
      if (this.musicTimer === null) {
        this.nextStepTime = this.ctx.currentTime + 0.15;
        this.musicTimer = window.setInterval(() => this.scheduleMusic(), SCHEDULER_MS);
      }
      return true;
    } catch {
      this.ctx = null;
      return false;
    }
  }

  setMuted(muted: boolean): void {
    this._muted = muted;
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(muted ? 0 : 1, now, 0.025);
    }
  }

  setPaused(paused: boolean): void {
    this._paused = paused;
    if (this.ctx && this.musicBus) {
      const now = this.ctx.currentTime;
      this.musicBus.gain.cancelScheduledValues(now);
      this.musicBus.gain.setTargetAtTime(paused ? this.musicLevel * 0.15 : this.musicLevel, now, 0.08);
      if (!paused) this.nextStepTime = Math.max(this.nextStepTime, now + 0.12);
    }
  }

  /** Change the music intensity layer at a phase threshold. */
  setPhase(phase: 1 | 2 | 3): void {
    if (phase === this.phase) return;
    this.phase = phase;
    if (this.ctx) {
      this.nextStepTime = Math.max(this.nextStepTime, this.ctx.currentTime + 0.05);
    }
  }

  /** Restart the score for a fresh duel (phase 1, bar counters reset). */
  resetMusic(): void {
    this.phase = 1;
    this.drumStep = 0;
    this.melodyStep = 0;
    if (this.ctx) this.nextStepTime = this.ctx.currentTime + 0.12;
  }

  /** Translate a simulation event into its sound cue. */
  handleEvent(e: DuelEvent): void {
    switch (e.type) {
      case 'attackStart': {
        const heavy = e.move === 'attack4';
        this.play(heavy ? 'swingHeavy' : 'swingLight', { variant: e.move ?? '' });
        break;
      }
      case 'burstStart':
        this.play('burstStart');
        break;
      case 'burstHit':
        this.play('burstHit');
        break;
      case 'burstCost':
        this.play('burstCost');
        break;
      case 'attackSwing':
        this.play('swingBoss');
        break;
      case 'hit': {
        if (e.who === 'boss') {
          if (e.move === 'burst') this.play('burstHit');
          else this.play(e.heavy || (e.damage ?? 0) >= 14 ? 'hitHeavy' : 'hitLight');
        } else if (e.who === 'player') {
          this.play(e.heavy ? 'hitPlayerHeavy' : 'hitPlayerLight');
        }
        break;
      }
      case 'attackBlocked':
        this.play('block');
        break;
      case 'knockdown':
        if (e.who === 'player') this.play('hitPlayerHeavy');
        break;
      case 'land':
        this.play('land');
        break;
      case 'jumpStart':
        this.play('jump');
        break;
      case 'dashStart':
        this.play('dash');
        break;
      case 'rushStart':
        this.play('rushStart');
        break;
      case 'step':
        this.play('step');
        break;
      case 'bossStep':
        this.play('bossStep');
        break;
      case 'guardStart':
        this.play('guardRaise');
        break;
      case 'guardEnd':
        this.play('guardLower');
        break;
      case 'broadSwingWindup':
        this.play('warnBroad');
        break;
      case 'rushWindup':
        this.play('warnRush');
        break;
      case 'grabWindup':
        this.play('warnGrab');
        break;
      case 'spinWindup':
        this.play('warnSpin');
        break;
      case 'spinActive':
        this.play('spinActive');
        break;
      case 'grabConnect':
        this.play('grabConnect');
        break;
      case 'grabMiss':
        this.play('grabMiss');
        break;
      case 'grabRelease':
        this.play('grabRelease');
        break;
      case 'throwLand':
        this.play('throwLand');
        break;
      case 'phaseChange':
        this.setPhase((e.phase as 1 | 2 | 3) ?? this.phase);
        this.play('phaseGong');
        break;
      case 'result':
        if (e.detail === 'victory') this.play('victorySting');
        else if (e.detail === 'defeat') this.play('defeatSting');
        else this.play('drawGong');
        break;
      default:
        break;
    }
  }

  play(name: SfxName, opts: { variant?: string } = {}): void {
    this.logCue(name);
    const ctx = this.ctx;
    if (!ctx || !this.sfxBus || ctx.state !== 'running' || this._paused) return;
    try {
      this.synth(name, opts.variant ?? '');
    } catch {
      // Audio is never allowed to break gameplay.
    }
  }

  // ── Synthesis primitives ─────────────────────────────────────────────

  private makeNoise(ctx: AudioContext): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * 1.2);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = 0.86 * last + 0.14 * white;
      data[i] = white * 0.65 + last * 0.6;
    }
    return buffer;
  }

  private tone(o: ToneOptions, bus: AudioNode | null = this.sfxBus): void {
    const ctx = this.ctx;
    if (!ctx || !bus) return;
    const t0 = ctx.currentTime + (o.delay ?? 0);
    const osc = ctx.createOscillator();
    osc.type = o.type ?? 'sine';
    osc.frequency.setValueAtTime(Math.max(20, o.freq), t0);
    if (o.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.endFreq), t0 + o.duration);
    }
    const gain = ctx.createGain();
    const peak = o.gain ?? 0.2;
    const attack = Math.max(0.002, o.attack ?? 0.006);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + o.duration);
    osc.connect(gain);
    let tail: AudioNode = gain;
    if (o.filter) {
      const filter = ctx.createBiquadFilter();
      filter.type = o.filter.type;
      filter.Q.value = o.filter.q ?? 0.8;
      filter.frequency.setValueAtTime(o.filter.frequency, t0);
      if (o.filter.endFrequency !== undefined) {
        filter.frequency.exponentialRampToValueAtTime(Math.max(30, o.filter.endFrequency), t0 + o.duration);
      }
      gain.connect(filter);
      tail = filter;
    }
    if (o.pan !== undefined) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = o.pan;
      tail.connect(panner);
      tail = panner;
    }
    tail.connect(bus);
    osc.start(t0);
    osc.stop(t0 + o.duration + 0.03);
  }

  private noise(o: NoiseOptions, bus: AudioNode | null = this.sfxBus): void {
    const ctx = this.ctx;
    if (!ctx || !bus || !this.noiseBuffer) return;
    const t0 = ctx.currentTime + (o.delay ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = o.filter.type;
    filter.Q.value = o.filter.q ?? 0.9;
    filter.frequency.setValueAtTime(o.filter.frequency, t0);
    if (o.filter.endFrequency !== undefined) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(30, o.filter.endFrequency), t0 + o.duration);
    }
    const gain = ctx.createGain();
    const peak = o.gain ?? 0.2;
    const attack = Math.max(0.002, o.attack ?? 0.006);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + o.duration);
    src.connect(filter).connect(gain);
    let tail: AudioNode = gain;
    if (o.pan !== undefined) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = o.pan;
      tail.connect(panner);
      tail = panner;
    }
    tail.connect(bus);
    src.start(t0, Math.random() * 0.5);
    src.stop(t0 + o.duration + 0.03);
  }

  private metal(freqs: number[], duration: number, gain = 0.14, delay = 0): void {
    freqs.forEach((f, i) => {
      this.tone(
        {
          freq: f,
          type: i % 2 === 0 ? 'triangle' : 'sine',
          duration: duration * (1 - i * 0.12),
          gain: gain / (1 + i * 0.45),
          attack: 0.003,
          delay,
        },
        this.sfxBus,
      );
    });
  }

  private synth(name: SfxName, variant: string): void {
    switch (name) {
      case 'uiConfirm':
        this.tone({ freq: 440, endFreq: 660, type: 'triangle', duration: 0.12, gain: 0.14 });
        this.tone({ freq: 880, type: 'sine', duration: 0.16, gain: 0.08, delay: 0.04 });
        break;
      case 'uiMove':
        this.tone({ freq: 320, endFreq: 280, type: 'triangle', duration: 0.06, gain: 0.08 });
        break;
      case 'step':
        this.lastStepAlt ^= 1;
        this.noise({
          duration: 0.075,
          gain: 0.1,
          filter: { type: 'lowpass', frequency: this.lastStepAlt ? 420 : 360, endFrequency: 150 },
        });
        this.tone({ freq: this.lastStepAlt ? 78 : 68, endFreq: 44, duration: 0.08, gain: 0.12 });
        break;
      case 'bossStep':
        this.noise({ duration: 0.13, gain: 0.16, filter: { type: 'lowpass', frequency: 260, endFrequency: 90 } });
        this.tone({ freq: 54, endFreq: 34, duration: 0.16, gain: 0.26 });
        this.metal([310, 460], 0.12, 0.03);
        break;
      case 'dash':
        this.noise({
          duration: 0.2,
          gain: 0.2,
          filter: { type: 'bandpass', frequency: 480, endFrequency: 1900, q: 1.1 },
        });
        break;
      case 'rushStart':
        this.noise({
          duration: 0.25,
          gain: 0.22,
          filter: { type: 'bandpass', frequency: 320, endFrequency: 120, q: 0.8 },
        });
        this.tone({ freq: 150, endFreq: 70, type: 'sawtooth', duration: 0.2, gain: 0.08 });
        break;
      case 'jump':
        this.noise({ duration: 0.22, gain: 0.12, filter: { type: 'bandpass', frequency: 320, endFrequency: 1100, q: 1.2 } });
        this.tone({ freq: 190, endFreq: 430, type: 'sine', duration: 0.24, gain: 0.08 });
        break;
      case 'land':
        this.noise({ duration: 0.14, gain: 0.18, filter: { type: 'lowpass', frequency: 320, endFrequency: 90 } });
        this.tone({ freq: 92, endFreq: 42, duration: 0.15, gain: 0.24 });
        break;
      case 'swingLight':
        this.noise({
          duration: variant === 'attack2' ? 0.16 : 0.19,
          gain: 0.18,
          filter: { type: 'bandpass', frequency: variant === 'attack2' ? 2400 : 1700, endFrequency: 420, q: 1.1 },
        });
        if (variant === 'attack3') {
          this.tone({ freq: 620, endFreq: 180, type: 'triangle', duration: 0.2, gain: 0.06 });
        }
        break;
      case 'swingHeavy':
        this.noise({ duration: 0.3, gain: 0.24, filter: { type: 'bandpass', frequency: 1050, endFrequency: 180, q: 0.9 } });
        this.tone({ freq: 150, endFreq: 62, type: 'sawtooth', duration: 0.3, gain: 0.12 });
        break;
      case 'swingBoss':
        this.noise({ duration: 0.3, gain: 0.26, filter: { type: 'bandpass', frequency: 640, endFrequency: 150, q: 0.8 } });
        this.tone({ freq: 110, endFreq: 52, type: 'sawtooth', duration: 0.3, gain: 0.14 });
        break;
      case 'hitLight':
        this.noise({ duration: 0.09, gain: 0.22, filter: { type: 'bandpass', frequency: 1300, q: 0.7 } });
        this.tone({ freq: 175, endFreq: 85, duration: 0.11, gain: 0.28 });
        this.metal([1320, 1980], 0.12, 0.08);
        break;
      case 'hitHeavy':
        this.noise({ duration: 0.2, gain: 0.3, filter: { type: 'lowpass', frequency: 1900, endFrequency: 240 } });
        this.tone({ freq: 82, endFreq: 36, duration: 0.32, gain: 0.42 });
        this.metal([410, 690, 1120], 0.36, 0.13);
        break;
      case 'hitPlayerLight':
        this.noise({ duration: 0.12, gain: 0.24, filter: { type: 'lowpass', frequency: 620, endFrequency: 180 } });
        this.tone({ freq: 95, endFreq: 48, duration: 0.2, gain: 0.34 });
        this.metal([270, 420], 0.16, 0.06);
        break;
      case 'hitPlayerHeavy':
        this.noise({ duration: 0.28, gain: 0.3, filter: { type: 'lowpass', frequency: 820, endFrequency: 110 } });
        this.tone({ freq: 74, endFreq: 32, duration: 0.4, gain: 0.48 });
        this.metal([220, 340, 560], 0.34, 0.08);
        break;
      case 'block':
        this.noise({ duration: 0.06, gain: 0.2, filter: { type: 'highpass', frequency: 1400 } });
        this.metal([1480, 2240, 3010], 0.34, 0.18);
        break;
      case 'burstStart':
        this.noise({ duration: 0.42, gain: 0.22, filter: { type: 'bandpass', frequency: 280, endFrequency: 2600, q: 1.6 } });
        this.tone({ freq: 220, endFreq: 880, type: 'sawtooth', duration: 0.38, gain: 0.09, filter: { type: 'lowpass', frequency: 2400 } });
        this.tone({ freq: 330, endFreq: 1320, type: 'triangle', duration: 0.4, gain: 0.07 });
        break;
      case 'burstHit':
        this.tone({ freq: 70, endFreq: 30, duration: 0.5, gain: 0.46 });
        this.noise({ duration: 0.32, gain: 0.28, filter: { type: 'bandpass', frequency: 1500, endFrequency: 250, q: 0.8 } });
        this.metal([520, 880, 1430, 2110], 0.55, 0.18);
        break;
      case 'burstCost':
        this.noise({ duration: 0.16, gain: 0.12, filter: { type: 'lowpass', frequency: 500, endFrequency: 140 } });
        this.tone({ freq: 132, endFreq: 92, type: 'triangle', duration: 0.22, gain: 0.1 });
        break;
      case 'grabConnect':
        this.noise({ duration: 0.1, gain: 0.2, filter: { type: 'lowpass', frequency: 600, endFrequency: 160 } });
        this.tone({ freq: 118, endFreq: 64, duration: 0.16, gain: 0.28 });
        this.metal([360, 520], 0.18, 0.08);
        break;
      case 'grabMiss':
        this.noise({ duration: 0.16, gain: 0.1, filter: { type: 'bandpass', frequency: 700, endFrequency: 260, q: 1.2 } });
        break;
      case 'grabRelease':
        this.noise({ duration: 0.3, gain: 0.18, filter: { type: 'bandpass', frequency: 850, endFrequency: 190, q: 1.0 } });
        this.tone({ freq: 190, endFreq: 65, type: 'sawtooth', duration: 0.26, gain: 0.1 });
        break;
      case 'throwLand':
        this.noise({ duration: 0.3, gain: 0.32, filter: { type: 'lowpass', frequency: 540, endFrequency: 80 } });
        this.tone({ freq: 68, endFreq: 28, duration: 0.42, gain: 0.5 });
        this.metal([210, 320, 510, 760], 0.4, 0.1);
        this.noise({ duration: 0.12, gain: 0.14, delay: 0.09, filter: { type: 'highpass', frequency: 1200 } });
        break;
      case 'guardRaise':
        this.metal([760, 1140, 1710], 0.22, 0.11);
        this.noise({ duration: 0.1, gain: 0.1, filter: { type: 'bandpass', frequency: 1200, endFrequency: 500 } });
        break;
      case 'guardLower':
        this.tone({ freq: 150, endFreq: 88, duration: 0.16, gain: 0.14 });
        this.metal([420], 0.13, 0.05);
        break;
      case 'warnBroad':
        // Low war horn: unmistakable sustained brass-like swell.
        this.tone({ freq: 98, type: 'sawtooth', duration: 0.58, gain: 0.18, attack: 0.05, filter: { type: 'lowpass', frequency: 700, endFrequency: 420 } });
        this.tone({ freq: 147, type: 'sawtooth', duration: 0.52, gain: 0.1, attack: 0.06, filter: { type: 'lowpass', frequency: 900 } });
        this.tone({ freq: 62, endFreq: 40, duration: 0.22, gain: 0.34 });
        break;
      case 'warnRush':
        // Quickening hoof-like drum pattern ending in a low growl.
        for (let i = 0; i < 4; i++) {
          this.tone({ freq: 92 - i * 6, endFreq: 48, duration: 0.09, gain: 0.22 + i * 0.04, delay: i * 0.095 });
          this.noise({ duration: 0.05, gain: 0.12, delay: i * 0.095, filter: { type: 'lowpass', frequency: 380 } });
        }
        this.tone({ freq: 72, endFreq: 54, type: 'sawtooth', duration: 0.38, gain: 0.12, delay: 0.34, filter: { type: 'lowpass', frequency: 360 } });
        break;
      case 'warnGrab':
        // Two dry descending plucks, like a snare being drawn tight.
        this.tone({ freq: 520, endFreq: 390, type: 'triangle', duration: 0.1, gain: 0.16 });
        this.tone({ freq: 390, endFreq: 260, type: 'triangle', duration: 0.12, gain: 0.16, delay: 0.13 });
        this.noise({ duration: 0.08, gain: 0.1, delay: 0.13, filter: { type: 'bandpass', frequency: 1900, q: 2 } });
        break;
      case 'warnSpin':
        // Rising whirr with tremolo.
        for (let i = 0; i < 6; i++) {
          this.tone({
            freq: 220 + i * 55,
            endFreq: 330 + i * 55,
            type: 'sawtooth',
            duration: 0.13,
            gain: 0.055,
            delay: i * 0.065,
            filter: { type: 'bandpass', frequency: 700 + i * 180, q: 2.5 },
          });
        }
        break;
      case 'spinActive':
        this.noise({ duration: 0.42, gain: 0.24, filter: { type: 'bandpass', frequency: 380, endFrequency: 1900, q: 1.8 } });
        this.tone({ freq: 190, endFreq: 360, type: 'sawtooth', duration: 0.4, gain: 0.1, filter: { type: 'lowpass', frequency: 1600 } });
        break;
      case 'phaseGong':
        this.metal([164, 233, 311, 466, 634], 1.8, 0.14);
        this.tone({ freq: 73, endFreq: 62, type: 'sawtooth', duration: 0.75, gain: 0.17, attack: 0.05, filter: { type: 'lowpass', frequency: 500 } });
        this.noise({ duration: 0.7, gain: 0.1, filter: { type: 'highpass', frequency: 2400 } });
        break;
      case 'victorySting': {
        // Heroic pentatonic plucks (D F G A C) with a low drum underneath.
        const notes = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33];
        notes.forEach((f, i) => {
          this.tone({ freq: f, type: 'triangle', duration: 0.55, gain: 0.12, delay: i * 0.11, filter: { type: 'lowpass', frequency: 2600, endFrequency: 700 } });
          this.tone({ freq: f * 2, type: 'sine', duration: 0.32, gain: 0.04, delay: i * 0.11 });
        });
        this.tone({ freq: 72, endFreq: 48, duration: 0.45, gain: 0.26 });
        this.tone({ freq: 110, type: 'sawtooth', duration: 0.9, gain: 0.06, delay: 0.22, filter: { type: 'lowpass', frequency: 600 } });
        break;
      }
      case 'defeatSting': {
        const notes = [293.66, 261.63, 233.08, 196.0, 146.83];
        notes.forEach((f, i) => {
          this.tone({ freq: f, endFreq: f * 0.97, type: 'triangle', duration: 0.5, gain: 0.11, delay: i * 0.16, filter: { type: 'lowpass', frequency: 1500, endFrequency: 500 } });
        });
        this.tone({ freq: 66, endFreq: 36, duration: 0.7, gain: 0.36, delay: 0.45 });
        break;
      }
      case 'drawGong':
        this.metal([196, 277, 415, 588], 1.6, 0.13);
        this.tone({ freq: 68, endFreq: 54, duration: 0.6, gain: 0.2 });
        break;
    }
  }

  // ── Layered procedural score ─────────────────────────────────────────

  private scheduleMusic(): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicBus || ctx.state !== 'running' || this._paused || this._muted) return;
    if (this.nextStepTime < ctx.currentTime - 0.5) this.nextStepTime = ctx.currentTime + 0.1;
    const stepDur = 0.25; // sixteenth-ish grid at 60 BPM quarter = 0.5s; tempo scales with phase
    const tempo = this.phase === 1 ? 1.0 : this.phase === 2 ? 1.08 : 1.2;
    const step = stepDur / tempo;
    while (this.nextStepTime < ctx.currentTime + LOOKAHEAD_S) {
      this.scheduleMusicStep(this.nextStepTime, this.drumStep, step);
      this.nextStepTime += step;
      this.drumStep++;
    }
  }

  private scheduleMusicStep(t: number, step: number, stepDur: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicBus) return;
    const bus = this.musicBus;
    const barStep = step % 16;
    const phase = this.phase;
    const when = t - ctx.currentTime;

    // Low drone (all phases): two detuned saws through a slow low-pass.
    if (barStep === 0) {
      const root = phase === 3 ? 73.42 : 65.41; // D2 / C#2-ish tension shift
      this.musicTone(root, 'sawtooth', stepDur * 15.8, 0.085, when, 260, bus);
      this.musicTone(root * 1.5, 'triangle', stepDur * 15.8, 0.045, when, 480, bus);
      if (phase >= 2) this.musicTone(root * 2, 'sawtooth', stepDur * 15.5, 0.022, when + 0.04, 620, bus);
    }

    // War drums.
    const boom = barStep === 0 || barStep === 8 || (phase >= 2 && barStep === 11) || (phase === 3 && barStep === 14);
    if (boom) {
      this.musicTone(64, 'sine', 0.34, barStep === 0 ? 0.36 : 0.26, when, 80, bus, 64 * 0.55);
      this.musicNoise(0.09, 0.1, when, 170, 70, bus);
    }
    const tomPositions: number[] =
      phase === 1
        ? [6, 14]
        : phase === 2
          ? [4, 6, 10, 12, 14]
          : [2, 4, 6, 7, 10, 12, 13, 14, 15];
    if (tomPositions.includes(barStep)) {
      this.musicTone(phase === 3 ? 92 : 84, 'sine', 0.16, phase === 3 ? 0.15 : 0.11, when, 140, bus, 55);
      this.musicNoise(0.045, 0.045, when, 330, 150, bus);
    }
    if (phase >= 2 && barStep % 4 === 2) {
      this.musicNoise(0.03, 0.035, when, 3200, 2400, bus, 'highpass');
    }
    if (phase === 3 && barStep % 4 === 0) {
      this.musicNoise(0.5, 0.022, when, 5200, 3400, bus, 'highpass');
    }

    // Plucked pentatonic motif (D F G A C), denser with each phase.
    const melodySteps = phase === 1 ? [0, 8] : phase === 2 ? [0, 4, 8, 12] : [0, 2, 4, 6, 8, 10, 12, 14];
    if (melodySteps.includes(barStep)) {
      const motif = phase === 1 ? [293.66, 220.0] : phase === 2 ? [293.66, 349.23, 440.0, 392.0] : [587.33, 523.25, 440.0, 349.23, 392.0, 440.0, 523.25, 587.33];
      const note = motif[this.melodyStep % motif.length];
      this.melodyStep++;
      this.musicPluck(note, when, bus, phase === 3 ? 0.085 : 0.075);
      if (phase >= 2) this.musicPluck(note * 0.5, when + 0.012, bus, 0.035);
    }
    void stepDur;
  }

  private musicTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    gainValue: number,
    delay: number,
    lowpass: number,
    bus: AudioNode,
    endFreq?: number,
  ): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + Math.max(0, delay);
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration * 0.7);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(lowpass, t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, lowpass * 0.45), t0 + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), t0 + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(filter).connect(g).connect(bus);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  }

  private musicNoise(
    duration: number,
    gainValue: number,
    delay: number,
    freq: number,
    endFreq: number,
    bus: AudioNode,
    type: BiquadFilterType = 'lowpass',
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuffer) return;
    const t0 = ctx.currentTime + Math.max(0, delay);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(freq, t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    src.connect(filter).connect(g).connect(bus);
    src.start(t0, Math.random() * 0.5);
    src.stop(t0 + duration + 0.04);
  }

  private musicPluck(freq: number, delay: number, bus: AudioNode, gainValue: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + Math.max(0, delay);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, t0);
    filter.frequency.exponentialRampToValueAtTime(700, t0 + 0.45);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainValue, t0 + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.6);
    osc.connect(filter).connect(g).connect(bus);
    osc.start(t0);
    osc.stop(t0 + 0.65);
  }

  /** Stop scheduling (used by tests / teardown). */
  dispose(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    try {
      void this.ctx?.close();
    } catch {
      // ignore
    }
    this.ctx = null;
    this._unlocked = false;
  }
}
