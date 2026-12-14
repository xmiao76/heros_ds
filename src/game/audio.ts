/**
 * Procedural Web Audio engine for "Duel on Huarong Road".
 *
 * Everything is synthesised locally (no audio files, no network): distinct
 * footstep / swing / hit / block / landing sounds, a unique warning for each of
 * Lü Bu's moves, and a three-layer war-drum / plucked-string score whose
 * intensity follows Lü Bu's phase.  The engine degrades silently when Web Audio
 * is unavailable or still locked by autoplay policy.
 */
import type { SimEvent } from './sim/types';

type Ctx = AudioContext;

const PENTATONIC = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 783.99]; // D minor pentatonic, D4..G5
const BASS = [73.42, 73.42, 98.0, 110.0]; // D2, D2, G2, A2

export class AudioEngine {
  supported = true;
  private ctx: Ctx | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private ambientBus: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private muted = false;

  private musicOn = false;
  private musicLevel = 1;
  private musicStep = 0;
  private nextStepTime = 0;
  private scheduler: number | null = null;
  private ambientStarted = false;

  constructor(muted = false) {
    this.muted = muted;
  }

  /** Create/resume the AudioContext.  Must be called from a user gesture at least once. */
  unlock(): void {
    if (!this.supported) return;
    if (!this.ctx) this.create();
    const ctx = this.ctx;
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }
    if (!this.ambientStarted) this.startAmbient();
    if (this.musicOn && this.scheduler === null) this.startScheduler();
  }

  get contextState(): string {
    return this.ctx ? this.ctx.state : 'unavailable';
  }

  get isMuted(): boolean {
    return this.muted;
  }

  get phaseLevel(): number {
    return this.musicLevel;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    const ctx = this.ctx;
    if (ctx && this.master) {
      const t = ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(muted ? 0 : 0.9, t, 0.025);
    }
  }

  private create(): void {
    try {
      const w = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
      const AC = w.AudioContext ?? w.webkitAudioContext;
      if (!AC) { this.supported = false; return; }
      const ctx = new AC();
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;
      this.master.connect(ctx.destination);
      this.sfxBus = ctx.createGain();
      this.sfxBus.gain.value = 0.85;
      this.sfxBus.connect(this.master);
      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = 0;
      this.musicBus.connect(this.master);
      this.ambientBus = ctx.createGain();
      this.ambientBus.gain.value = 0;
      this.ambientBus.connect(this.master);
      // one second of white noise, reused by every noise-based sound
      const len = Math.floor(ctx.sampleRate * 1.0);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    } catch {
      this.supported = false;
      this.ctx = null;
    }
  }

  // -------------------------------------------------------------------------
  // Low-level synthesis helpers
  // -------------------------------------------------------------------------

  private tone(type: OscillatorType, f0: number, f1: number, dur: number, gain: number,
    when: number, bus: GainNode | null = this.sfxBus, attack = 0.006): void {
    const ctx = this.ctx;
    if (!ctx || !bus) return;
    const t = Math.max(when, ctx.currentTime);
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f0), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + Math.min(attack, dur * 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(bus);
    osc.start(t);
    osc.stop(t + dur + 0.04);
  }

  private noise(dur: number, gain: number, filter: BiquadFilterType, f0: number, f1: number, q: number,
    when: number, bus: GainNode | null = this.sfxBus, attack = 0.005): void {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuf || !bus) return;
    const t = Math.max(when, ctx.currentTime);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const flt = ctx.createBiquadFilter();
    flt.type = filter;
    flt.Q.value = q;
    flt.frequency.setValueAtTime(Math.max(30, f0), t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + Math.min(attack, dur * 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(bus);
    src.start(t);
    src.stop(t + dur + 0.03);
  }

  private metal(base: number, dur: number, gain: number, when: number): void {
    const partials: [number, number][] = [[1, 1], [1.52, 0.55], [2.31, 0.4], [3.18, 0.25]];
    for (const [ratio, amp] of partials) {
      this.tone('triangle', base * ratio, base * ratio * 0.985, dur, gain * amp, when);
    }
    this.noise(dur * 0.4, gain * 0.7, 'highpass', 2200, 3600, 0.8, when);
  }

  // -------------------------------------------------------------------------
  // Sound effects (public so tests / debug can trigger them directly)
  // -------------------------------------------------------------------------

  play(name: string, pitch = 1): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + 0.004;
    switch (name) {
      case 'step':
        this.noise(0.07, 0.09, 'lowpass', 520, 200, 0.7, now);
        this.tone('sine', 92 * pitch, 55, 0.06, 0.09, now);
        break;
      case 'stepHeavy':
        this.noise(0.09, 0.16, 'lowpass', 380, 140, 0.7, now);
        this.tone('sine', 72 * pitch, 40, 0.09, 0.16, now);
        break;
      case 'dash':
        this.noise(0.22, 0.14, 'bandpass', 500, 1900, 1.1, now);
        break;
      case 'jump':
        this.tone('sine', 240 * pitch, 390, 0.13, 0.05, now);
        this.noise(0.12, 0.05, 'bandpass', 700, 1600, 1.2, now);
        break;
      case 'land':
        this.tone('sine', 112 * pitch, 52, 0.1, 0.16, now);
        this.noise(0.1, 0.14, 'lowpass', 420, 150, 0.7, now);
        break;
      case 'landHeavy':
        this.tone('sine', 82 * pitch, 36, 0.2, 0.3, now);
        this.noise(0.2, 0.24, 'lowpass', 300, 90, 0.7, now);
        break;
      case 'whoosh':
        this.noise(0.17, 0.11, 'bandpass', 750, 2500, 0.9, now);
        break;
      case 'whooshHeavy':
        this.noise(0.26, 0.17, 'bandpass', 320, 1500, 0.8, now);
        break;
      case 'hitLight':
        this.tone('sine', 185 * pitch, 68, 0.09, 0.28, now);
        this.noise(0.06, 0.16, 'bandpass', 1700, 900, 0.8, now);
        this.metal(620 * pitch, 0.07, 0.045, now);
        break;
      case 'hitHeavy':
        this.tone('sine', 134 * pitch, 42, 0.17, 0.42, now);
        this.noise(0.1, 0.22, 'lowpass', 1300, 300, 0.7, now);
        this.metal(420 * pitch, 0.16, 0.07, now);
        break;
      case 'block':
        this.metal(540 * pitch, 0.22, 0.12, now);
        this.tone('sine', 120, 70, 0.07, 0.14, now);
        break;
      case 'guardStart':
        this.metal(980, 0.12, 0.05, now);
        break;
      case 'guardEnd':
        this.tone('triangle', 300, 220, 0.08, 0.05, now);
        break;
      case 'grab':
        this.tone('square', 330, 300, 0.09, 0.09, now);
        this.tone('square', 260, 230, 0.11, 0.09, now + 0.12);
        this.noise(0.08, 0.1, 'bandpass', 500, 300, 1.0, now + 0.22);
        break;
      case 'grabMiss':
        this.noise(0.16, 0.07, 'bandpass', 600, 300, 1.0, now);
        break;
      case 'telegraphBroad':
        // low war-horn swell
        this.tone('sawtooth', 86, 112, 0.5, 0.1, now, undefined, 0.12);
        this.tone('sawtooth', 129, 168, 0.5, 0.045, now, undefined, 0.12);
        this.noise(0.45, 0.08, 'bandpass', 300, 1100, 1.0, now, undefined, 0.15);
        break;
      case 'telegraphRush':
        // quick war-drum roll building up
        for (let i = 0; i < 6; i++) {
          const t = now + i * 0.07;
          this.tone('sine', 96 - i * 3, 50, 0.08, 0.12 + i * 0.02, t);
          this.noise(0.05, 0.06, 'lowpass', 420, 200, 0.7, t);
        }
        this.noise(0.42, 0.09, 'bandpass', 260, 1300, 1.0, now, undefined, 0.2);
        break;
      case 'telegraphGrab':
        // two-tone descending alert
        this.tone('square', 392, 370, 0.11, 0.075, now);
        this.tone('square', 311, 294, 0.13, 0.075, now + 0.15);
        break;
      case 'telegraphSpin':
        // rising metallic shimmer + gong swell
        for (let i = 0; i < 4; i++) {
          this.tone('sine', 620 + i * 110, 900 + i * 160, 0.42, 0.035, now + i * 0.05, undefined, 0.08);
        }
        this.tone('triangle', 155, 144, 0.55, 0.08, now, undefined, 0.2);
        this.noise(0.45, 0.08, 'highpass', 1200, 2600, 0.8, now, undefined, 0.2);
        break;
      case 'phaseShift':
        // gong + horn + deep drum
        this.tone('sine', 110, 108, 1.0, 0.1, now);
        this.tone('sine', 165, 163, 0.9, 0.055, now);
        this.tone('sine', 222, 219, 0.8, 0.04, now);
        this.tone('sine', 301, 297, 0.7, 0.03, now);
        this.tone('sawtooth', 73, 98, 0.75, 0.11, now, undefined, 0.18);
        this.tone('sine', 92, 38, 0.35, 0.32, now);
        this.noise(0.5, 0.12, 'bandpass', 400, 1500, 0.9, now, undefined, 0.15);
        break;
      case 'burst':
        this.noise(0.38, 0.13, 'bandpass', 420, 2300, 1.0, now, undefined, 0.06);
        this.tone('sine', 300, 640, 0.22, 0.045, now);
        this.tone('sine', 640, 300, 0.25, 0.035, now + 0.18);
        break;
      case 'burstCost':
        this.tone('sine', 140, 58, 0.26, 0.22, now);
        this.noise(0.22, 0.1, 'lowpass', 240, 110, 0.8, now);
        break;
      case 'getup':
        this.noise(0.16, 0.06, 'bandpass', 500, 900, 1.0, now);
        break;
      case 'ko':
        this.tone('sine', 110, 40, 0.5, 0.32, now);
        this.noise(0.5, 0.2, 'lowpass', 500, 100, 0.7, now);
        break;
      case 'victory':
        // bright plucked phrase rising through the pentatonic scale + gong
        [293.66, 349.23, 392.0, 440.0, 523.25, 698.46].forEach((f, i) => {
          this.pluck(f, now + 0.12 + i * 0.11, 0.5, 0.12, this.sfxBus);
          this.pluck(f * 2, now + 0.12 + i * 0.11, 0.35, 0.035, this.sfxBus);
        });
        this.tone('sine', 146.83, 146.0, 1.1, 0.08, now);
        break;
      case 'defeat':
        // low descending horn phrase
        [220.0, 174.61, 146.83, 110.0].forEach((f, i) => {
          this.tone('sawtooth', f, f * 0.97, 0.42, 0.085, now + 0.1 + i * 0.28, undefined, 0.05);
        });
        this.tone('sine', 70, 40, 0.8, 0.2, now + 0.2);
        break;
      case 'draw':
        this.tone('sawtooth', 146.83, 146.0, 0.6, 0.09, now, undefined, 0.06);
        this.tone('sawtooth', 174.61, 174.0, 0.6, 0.07, now + 0.25, undefined, 0.06);
        break;
      default:
        break;
    }
  }

  /** Map simulation events to sounds. */
  handleEvents(events: readonly SimEvent[]): void {
    if (!this.ctx) return;
    for (const ev of events) {
      switch (ev.type) {
        case 'step': this.play(ev.fighter === 'luBu' ? 'stepHeavy' : 'step'); break;
        case 'dash': this.play('dash'); break;
        case 'jump': this.play('jump'); break;
        case 'land': this.play(ev.heavy ? 'landHeavy' : 'land', ev.fighter === 'luBu' ? 0.8 : 1); break;
        case 'burst': this.play('burst'); break;
        case 'telegraph':
          if (ev.move === 'broadSwing') this.play('telegraphBroad');
          else if (ev.move === 'rollingRush') this.play('telegraphRush');
          else if (ev.move === 'grab') this.play('telegraphGrab');
          else if (ev.move === 'spinningBreakaway') this.play('telegraphSpin');
          break;
        case 'guardStart': this.play('guardStart'); break;
        case 'guardEnd': this.play('guardEnd'); break;
        case 'hit':
          this.play(ev.heavy ? 'hitHeavy' : 'hitLight', ev.fighter === 'luBu' ? 0.9 : 1.05);
          break;
        case 'block': this.play('block'); break;
        case 'miss':
          if (ev.fighter === 'luBu') this.play('whooshHeavy');
          break;
        case 'knockdown': this.play('whooshHeavy'); break;
        case 'grabConnect': this.play('grab'); break;
        case 'grabMiss': this.play('grabMiss'); break;
        case 'throwRelease': this.play('whooshHeavy'); break;
        case 'throwLand': this.play('hitHeavy', 0.85); break;
        case 'burstCost': this.play('burstCost'); break;
        case 'getup': this.play('getup'); break;
        case 'phase':
          this.setMusicLevel((ev.phase as number) ?? this.musicLevel);
          this.play('phaseShift');
          break;
        case 'ko': this.play('ko'); break;
        default: break;
      }
    }
  }

  // -------------------------------------------------------------------------
  // Ambient wind + layered score
  // -------------------------------------------------------------------------

  private startAmbient(): void {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuf || !this.ambientBus) return;
    this.ambientStarted = true;
    const t = ctx.currentTime;
    this.ambientBus.gain.setTargetAtTime(0.9, t, 0.6);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 520;
    bp.Q.value = 0.6;
    const g = ctx.createGain();
    g.gain.value = 0.055;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.13;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.02;
    lfo.connect(lfoGain);
    lfoGain.connect(g.gain);
    const lfo2 = ctx.createOscillator();
    lfo2.frequency.value = 0.07;
    const lfo2Gain = ctx.createGain();
    lfo2Gain.gain.value = 110;
    lfo2.connect(lfo2Gain);
    lfo2Gain.connect(bp.frequency);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.ambientBus);
    src.start(t);
    lfo.start(t);
    lfo2.start(t);
  }

  startFight(phase = 1): void {
    this.musicLevel = Math.max(1, Math.min(3, phase));
    this.musicStep = 0;
    this.musicOn = true;
    const ctx = this.ctx;
    if (!ctx || !this.musicBus) return;
    this.musicBus.gain.cancelScheduledValues(ctx.currentTime);
    this.musicBus.gain.setTargetAtTime(0.62, ctx.currentTime, 0.25);
    this.nextStepTime = ctx.currentTime + 0.08;
    this.startScheduler();
  }

  setMusicLevel(phase: number): void {
    this.musicLevel = Math.max(1, Math.min(3, Math.round(phase)));
  }

  pauseFight(): void {
    const ctx = this.ctx;
    this.musicOn = false;
    this.stopScheduler();
    if (ctx && this.musicBus) {
      this.musicBus.gain.cancelScheduledValues(ctx.currentTime);
      this.musicBus.gain.setTargetAtTime(0.0, ctx.currentTime, 0.08);
    }
  }

  resumeFight(): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicBus) return;
    this.musicOn = true;
    this.musicBus.gain.cancelScheduledValues(ctx.currentTime);
    this.musicBus.gain.setTargetAtTime(0.62, ctx.currentTime, 0.2);
    this.nextStepTime = ctx.currentTime + 0.08;
    this.startScheduler();
  }

  stopFight(): void {
    const ctx = this.ctx;
    this.musicOn = false;
    this.stopScheduler();
    if (ctx && this.musicBus) {
      this.musicBus.gain.cancelScheduledValues(ctx.currentTime);
      this.musicBus.gain.setTargetAtTime(0.0, ctx.currentTime, 0.35);
    }
  }

  /** Called with 'victory' | 'defeat' | 'draw' when the duel ends. */
  playResult(result: 'victory' | 'defeat' | 'draw'): void {
    this.stopFight();
    this.play(result);
  }

  private startScheduler(): void {
    if (this.scheduler !== null || !this.musicOn || !this.ctx) return;
    this.scheduler = window.setInterval(() => this.schedule(), 30);
    this.schedule();
  }

  private stopScheduler(): void {
    if (this.scheduler !== null) {
      window.clearInterval(this.scheduler);
      this.scheduler = null;
    }
  }

  private get stepDur(): number {
    const bpm = this.musicLevel === 1 ? 88 : this.musicLevel === 2 ? 100 : 116;
    return 60 / bpm / 2; // eighth notes
  }

  private schedule(): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicOn) return;
    while (this.nextStepTime < ctx.currentTime + 0.16) {
      this.scheduleStep(this.musicStep, this.nextStepTime);
      this.nextStepTime += this.stepDur;
      this.musicStep++;
    }
  }

  private pluck(freq: number, when: number, dur: number, gain: number, bus: GainNode | null = this.musicBus): void {
    const ctx = this.ctx;
    if (!ctx || !bus) return;
    const t = Math.max(when, ctx.currentTime);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = freq * 2.003;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;
    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(bus);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + dur + 0.05);
    osc2.stop(t + dur + 0.05);
  }

  private scheduleStep(step: number, time: number): void {
    const ctx = this.ctx;
    const level = this.musicLevel;
    const s = step % 16; // two bars of eighth notes
    const bar = s % 8;
    const chordIdx = Math.floor(s / 8) % 2; // alternate D / G-A-ish colour
    // --- drone at loop start ---
    if (s === 0) {
      const root = BASS[chordIdx * 2 % 4] / 2; // low octave
      this.tone('sawtooth', root, root, 8 * this.stepDur, 0.032, time, this.musicBus, 0.6);
      this.tone('sine', root * 2, root * 2, 8 * this.stepDur, 0.04, time, this.musicBus, 0.5);
      this.tone('sine', root * 2.997, root * 2.997, 8 * this.stepDur, 0.012, time, this.musicBus, 0.6);
    }
    // --- bass pulse (phase 2+) ---
    if (level >= 2 && bar % 2 === 0) {
      const root = BASS[chordIdx * 2 % 4];
      this.tone('sawtooth', root, root * 0.99, this.stepDur * 1.7, 0.055, time, this.musicBus, 0.02);
    }
    // --- plucked melody ---
    const melodyA = [0, -1, 2, -1, 4, 3, 2, -1];
    const melodyB = [4, -1, 5, 4, 3, 2, 0, -1];
    const melody = chordIdx === 0 ? melodyA : melodyB;
    const noteIdx = melody[bar];
    if (noteIdx >= 0) {
      const f = PENTATONIC[noteIdx % PENTATONIC.length];
      this.pluck(f, time, 0.42, 0.065);
      if (level >= 3) this.pluck(f * 2, time + this.stepDur / 2, 0.25, 0.028);
    }
    if (level >= 2 && bar % 2 === 1) {
      // answering sixteenth-note figure
      this.pluck(PENTATONIC[(4 + ((s * 3) % 4)) % PENTATONIC.length] * 2, time + this.stepDur / 2, 0.2, 0.03);
    }
    // --- war drums ---
    const drum = (gain: number): void => {
      this.tone('sine', 104, 44, 0.2, gain, time, this.musicBus, 0.004);
      this.noise(0.09, gain * 0.45, 'lowpass', 480, 130, 0.7, time, this.musicBus);
    };
    if (level === 1) {
      if (bar === 0 || bar === 4) drum(0.24);
      if (bar === 5) drum(0.12);
    } else if (level === 2) {
      if (bar === 0 || bar === 4) drum(0.28);
      else if (bar === 3 || bar === 7) drum(0.17);
      else if (bar === 6) drum(0.1);
    } else {
      drum(bar % 2 === 0 ? 0.3 : 0.12);
      if (bar === 2 || bar === 6) drum(0.24);
    }
    // --- phase 3 accents: high cymbal-like wash ---
    if (level >= 3 && (s === 0 || s === 8)) {
      this.noise(0.5, 0.05, 'highpass', 3200, 5200, 0.8, time, this.musicBus, 0.02);
    }
    void ctx;
  }
}
