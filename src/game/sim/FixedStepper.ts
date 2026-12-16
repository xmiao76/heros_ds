import { TICK_HZ } from '../constants';

/**
 * 60 Hz fixed-step accumulator, independent of display refresh rate.
 *
 * `advance(deltaMs, step)` invokes `step` once per whole 1/60 s tick and keeps
 * the remainder for the next call. Large frame gaps are clamped so that a
 * backgrounded tab (which is also auto-paused by the app) cannot fast-forward
 * hundreds of combat ticks on return.
 */
export class FixedStepper {
  private accumulatorMs = 0;
  private readonly stepMs: number;
  private readonly maxFrameMs: number;
  private readonly maxTicksPerFrame: number;

  constructor(stepMs = 1000 / TICK_HZ, maxFrameMs = 80, maxTicksPerFrame = 5) {
    this.stepMs = stepMs;
    this.maxFrameMs = maxFrameMs;
    this.maxTicksPerFrame = maxTicksPerFrame;
  }

  reset(): void {
    this.accumulatorMs = 0;
  }

  advance(deltaMs: number, step: () => void): number {
    if (!(deltaMs > 0)) return 0;
    this.accumulatorMs += Math.min(deltaMs, this.maxFrameMs);
    let ticks = 0;
    while (this.accumulatorMs >= this.stepMs && ticks < this.maxTicksPerFrame) {
      this.accumulatorMs -= this.stepMs;
      ticks++;
      step();
    }
    if (ticks === this.maxTicksPerFrame) {
      // Drop leftover debt rather than compounding a spiral of death.
      this.accumulatorMs = Math.min(this.accumulatorMs, this.stepMs - 0.001);
    }
    return ticks;
  }

  get pendingMs(): number {
    return this.accumulatorMs;
  }
}
