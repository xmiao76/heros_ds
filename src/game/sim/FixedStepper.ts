import { MS_PER_TICK } from '../constants';

/**
 * Fixed-timestep accumulator.  Rendering frames of any duration (30 Hz, 60 Hz,
 * 144 Hz, irregular) advance the 60 Hz simulation by whole ticks only, so combat
 * timing is independent from rendering.  Long stalls are clamped to avoid a
 * catch-up burst.
 */
export class FixedStepper {
  private acc = 0;
  readonly stepMs: number;
  readonly maxTicksPerFrame: number;
  readonly epsilon = 1e-6;

  constructor(stepMs: number = MS_PER_TICK, maxTicksPerFrame = 6) {
    this.stepMs = stepMs;
    this.maxTicksPerFrame = maxTicksPerFrame;
  }

  /** Feed one frame's duration (ms); returns how many simulation ticks to run. */
  advance(deltaMs: number): number {
    if (!Number.isFinite(deltaMs) || deltaMs <= 0) return 0;
    const clamped = Math.min(deltaMs, 100);
    this.acc += clamped;
    let ticks = 0;
    while (this.acc + this.epsilon >= this.stepMs && ticks < this.maxTicksPerFrame) {
      this.acc -= this.stepMs;
      ticks++;
    }
    if (ticks === this.maxTicksPerFrame && this.acc > this.stepMs) {
      // Drop the backlog after a long stall; resume cleanly from the next frame.
      this.acc = 0;
    }
    if (this.acc < 0) this.acc = 0;
    return ticks;
  }

  reset(): void {
    this.acc = 0;
  }

  get pendingMs(): number {
    return this.acc;
  }
}
