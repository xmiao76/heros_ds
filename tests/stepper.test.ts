import { describe, expect, it } from 'vitest';
import { FixedStepper } from '../src/game/sim/FixedStepper';
import { cmd, makeSim, place } from './helpers';

describe('fixed 60 Hz stepper under different render rates', () => {
  it('advances the same number of simulation ticks per wall second at 144/60/30/20/12.5 fps', () => {
    for (const fps of [144, 60, 30, 20, 12.5]) {
      const st = new FixedStepper();
      let ticks = 0;
      const frames = Math.round(fps * 2);
      for (let i = 0; i < frames; i++) st.advance(1000 / fps, () => ticks++);
      // Two wall seconds are 120 ticks; floating remainders may defer one tick.
      expect(ticks, `fps=${fps}`).toBeGreaterThanOrEqual(119);
      expect(ticks, `fps=${fps}`).toBeLessThanOrEqual(120);
    }
  });

  it('clamps a backgrounded frame gap to at most five ticks instead of fast-forwarding', () => {
    let ticks = 0;
    const st = new FixedStepper();
    st.advance(60_000, () => ticks++);
    // 60 s is clamped to the 80 ms max frame -> 4 whole 60 Hz ticks.
    expect(ticks).toBe(4);
    expect(st.pendingMs).toBeLessThan(1000 / 60);
    // Normal frames after the gap continue at 60 Hz, not a burst.
    let after = 0;
    for (let i = 0; i < 60; i++) st.advance(1000 / 60, () => after++);
    expect(after).toBeGreaterThanOrEqual(59);
    expect(after).toBeLessThanOrEqual(60);
  });

  it('drives an identical simulation trace at 144, 60, 30, 20 and 12.5 fps', () => {
    const trace = (fps: number): number[] => {
      const sim = makeSim(4242);
      sim.freezeBossAi(true);
      place(sim, 400, 590, 900, 590);
      const st = new FixedStepper();
      const xs: number[] = [];
      let ticks = 0;
      while (ticks < 90) {
        st.advance(1000 / fps, () => {
          if (ticks < 90) {
            sim.step(cmd({ moveX: 1 }));
            xs.push(Math.round(sim.player.x * 1e6) / 1e6);
          }
          ticks++;
        });
      }
      return xs.slice(0, 90);
    };
    const reference = trace(60);
    expect(reference).toHaveLength(90);
    for (const fps of [144, 30, 20, 12.5]) {
      expect(trace(fps), `fps=${fps}`).toEqual(reference);
    }
  });
});
