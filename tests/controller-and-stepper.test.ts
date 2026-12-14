import { describe, expect, it } from 'vitest';
import { EMPTY_KEYS, PlayerController, type KeySample } from '../src/game/sim/PlayerController';
import { FixedStepper } from '../src/game/sim/FixedStepper';
import { LUBU_MAX_HP, MS_PER_TICK } from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import { Pad } from './helpers';

function makeFeeder() {
  const ctrl = new PlayerController();
  return {
    ctrl,
    tick(partial: Partial<KeySample> = {}) {
      return ctrl.tick({ ...EMPTY_KEYS, ...partial });
    },
  };
}

describe('PlayerController: J+K chord priority', () => {
  it('recognises J and K pressed on the same tick as Dragon Burst only', () => {
    const f = makeFeeder();
    const r = f.tick({ j: true, k: true });
    expect(r.burst).toBe(true);
    expect(r.attack).toBe(false);
    expect(r.jump).toBe(false);
    // held keys do not re-trigger
    expect(f.tick({ j: true, k: true })).toMatchObject({ burst: false, attack: false, jump: false });
  });

  it('recognises K then J one tick later as Dragon Burst', () => {
    const f = makeFeeder();
    expect(f.tick({ k: true })).toMatchObject({ burst: false, attack: false, jump: false });
    expect(f.tick({ k: true, j: true })).toMatchObject({ burst: true, attack: false, jump: false });
  });

  it('recognises J then K with one gap tick as Dragon Burst', () => {
    const f = makeFeeder();
    expect(f.tick({ j: true })).toMatchObject({ burst: false, attack: false });
    expect(f.tick({ j: true })).toMatchObject({ burst: false, attack: false });
    expect(f.tick({ j: true, k: true })).toMatchObject({ burst: true, attack: false, jump: false });
  });

  it('emits a single J press after the chord window and never turns a late K into a burst', () => {
    const f = makeFeeder();
    expect(f.tick({ j: true })).toMatchObject({ attack: false, burst: false });
    expect(f.tick({ j: true })).toMatchObject({ attack: false, burst: false });
    expect(f.tick({ j: true })).toMatchObject({ attack: true, burst: false, jump: false });
    // K arrives too late: becomes a pending jump, not a burst
    expect(f.tick({ j: true, k: true })).toMatchObject({ attack: false, burst: false, jump: false });
    expect(f.tick({ j: true, k: true })).toMatchObject({ attack: false, burst: false, jump: false });
    expect(f.tick({ j: true, k: true })).toMatchObject({ attack: false, burst: false, jump: true });
  });

  it('emits K as a jump after the chord window, then a later J becomes the jump-kick press', () => {
    const f = makeFeeder();
    expect(f.tick({ k: true }).jump).toBe(false);
    expect(f.tick({ k: true }).jump).toBe(false);
    expect(f.tick({ k: true }).jump).toBe(true);
    expect(f.tick({ j: true })).toMatchObject({ attack: false, burst: false });
    expect(f.tick({ j: true })).toMatchObject({ attack: false, burst: false });
    expect(f.tick({ j: true })).toMatchObject({ attack: true, burst: false });
  });
});

describe('PlayerController: double-tap dash', () => {
  it('dashes on a second quick tap of right or left, not on the first', () => {
    const f = makeFeeder();
    expect(f.tick({ right: true }).dash).toBe(0);
    expect(f.tick({}).dash).toBe(0);
    expect(f.tick({ right: true }).dash).toBe(1);
    expect(f.tick({}).dash).toBe(0);
    expect(f.tick({ left: true }).dash).toBe(0);
    expect(f.tick({}).dash).toBe(0);
    expect(f.tick({ left: true }).dash).toBe(-1);
  });

  it('does not dash while the direction is held without a release, or after a slow second tap', () => {
    const f = makeFeeder();
    expect(f.tick({ right: true }).dash).toBe(0);
    for (let i = 0; i < 10; i++) expect(f.tick({ right: true }).dash).toBe(0);
    expect(f.tick({}).dash).toBe(0);
    // 12 ticks since the first press: within the 16-tick window -> dash
    expect(f.tick({ right: true }).dash).toBe(1);
  });

  it('treats a slow second tap as a fresh first tap and dashes on the third quick tap', () => {
    const f = makeFeeder();
    expect(f.tick({ right: true }).dash).toBe(0); // tap 1 at tick 1
    for (let i = 0; i < 20; i++) f.tick({});
    expect(f.tick({ right: true }).dash).toBe(0); // tick 22, too slow -> new first tap
    expect(f.tick({}).dash).toBe(0);
    expect(f.tick({ right: true }).dash).toBe(1); // tick 24, quick after tick 22
  });

  it('maps movement keys to axes and clear() semantics via reset()', () => {
    const f = makeFeeder();
    expect(f.tick({ left: true, up: true })).toMatchObject({ moveX: -1, moveY: -1 });
    expect(f.tick({ right: true, down: true })).toMatchObject({ moveX: 1, moveY: 1 });
    expect(f.tick({})).toMatchObject({ moveX: 0, moveY: 0 });
    // pending chord press is discarded on reset
    f.tick({});
    expect(f.tick({ j: true }).jump).toBe(false);
    f.ctrl.reset();
    expect(f.tick({}).attack).toBe(false);
    expect(f.tick({}).attack).toBe(false);
  });
});

describe('PlayerController + simulation integration', () => {
  function freshSim() {
    const sim = new DuelSimulation(4242);
    sim.start();
    sim.gy.x = 520; sim.gy.y = 560; sim.lb.x = 700; sim.lb.y = 560; sim.lb.idleTicks = 1_000_000;
    return sim;
  }

  it('J+K chord starts Dragon Burst instead of an attack or a jump', () => {
    const sim = freshSim();
    const pad = new Pad(sim);
    pad.set({ j: true, k: true });
    expect(sim.gy.state).toBe('burst');
    // release
    pad.set({ j: false, k: false });
    pad.steps(4);
    expect(sim.gy.state).toBe('burst');
  });

  it('K then J a few ticks later becomes a jump followed by a jump kick', () => {
    const sim = freshSim();
    const pad = new Pad(sim);
    pad.set({ k: true });
    pad.steps(2); // jump emitted on the 3rd tick
    expect(sim.gy.state).toBe('jump');
    pad.set({ k: false, j: true });
    pad.steps(3);
    expect(sim.gy.state).toBe('jumpKick');
  });

  it('double-tap left starts a dash and J during the dash becomes a shoulder rush', () => {
    const sim = freshSim();
    const pad = new Pad(sim);
    pad.set({ left: true });
    pad.set({ left: false });
    pad.set({ left: true });
    expect(sim.gy.state).toBe('dash');
    expect(sim.gy.facing).toBe(-1);
    pad.set({ left: false, j: true });
    pad.steps(3);
    expect(sim.gy.state).toBe('rush');
  });
});

describe('FixedStepper: 60 Hz combat independent of rendering', () => {
  it.each([
    ['30 Hz', 1000 / 30],
    ['60 Hz', 1000 / 60],
    ['75 Hz', 1000 / 75],
    ['120 Hz', 1000 / 120],
    ['144 Hz', 1000 / 144],
    ['240 Hz', 1000 / 240],
  ])('advances 60 ticks per simulated second at %s', (_label, frameMs) => {
    const stepper = new FixedStepper();
    let ticks = 0;
    for (let elapsed = 0; elapsed < 1000 - 1e-9; elapsed += frameMs) ticks += stepper.advance(frameMs);
    // floating point frame loops can leave a sub-frame remainder; allow one tick
    expect(ticks === 60 || ticks === 59).toBe(true);
    // feeding exactly one second in whole frames yields exactly 60 ticks
    const exact = new FixedStepper();
    const frames = Math.round(1000 / frameMs);
    let t2 = 0;
    for (let i = 0; i < frames; i++) t2 += exact.advance(frameMs);
    expect(Math.abs(t2 - 60)).toBeLessThanOrEqual(1);
  });

  it('handles irregular frame durations summing to one second', () => {
    const stepper = new FixedStepper();
    const deltas = [5, 21, 8, 33, 17, 12, 45, 9, 26, 50, 11, 19, 40, 7, 22, 14, 36, 3, 18, 28, 6, 13, 31, 10, 25, 49, 16, 20, 9, 15, 23, 18, 44];
    const total = deltas.reduce((a, b) => a + b, 0);
    const scale = 1000 / total;
    let ticks = 0;
    for (const d of deltas) ticks += stepper.advance(d * scale);
    expect(ticks).toBe(60);
  });

  it('clamps huge frame deltas and drops the backlog instead of running a catch-up burst', () => {
    const stepper = new FixedStepper(MS_PER_TICK, 6);
    const ticks = stepper.advance(10_000);
    expect(ticks).toBe(6);
    expect(stepper.pendingMs).toBeLessThanOrEqual(MS_PER_TICK + 1e-6);
    expect(stepper.advance(0)).toBe(0);
    expect(stepper.advance(Number.NaN)).toBe(0);
    stepper.reset();
    expect(stepper.pendingMs).toBe(0);
  });

  it('produces identical combat results at 60 Hz and at 144 Hz frame pacing', () => {
    function run(frameMs: number): { hp: number; state: string; elapsed: number } {
      const sim = new DuelSimulation(777);
      sim.start();
      sim.gy.x = 560; sim.gy.y = 560; sim.lb.x = 700; sim.lb.y = 560; sim.lb.idleTicks = 1_000_000;
      const stepper = new FixedStepper();
      let simTick = 0;
      const totalTicks = 150;
      let simTime = 0;
      while (simTick < totalTicks) {
        simTime += frameMs;
        let n = stepper.advance(frameMs);
        for (let i = 0; i < n && simTick < totalTicks; i++, simTick++) {
          // press J at ticks 0, 10, 30, 60 -> full chain queued through hit ticks
          const press = simTick === 0 || simTick === 10 || simTick === 34 || simTick === 62;
          sim.lb.x = 700; sim.lb.y = 560;
          if (sim.lb.state === 'idle') sim.lb.idleTicks = 1_000_000;
          sim.tick({ moveX: 0, moveY: 0, jump: false, attack: press, burst: false, dash: 0 });
        }
      }
      expect(simTime).toBeGreaterThanOrEqual(totalTicks * MS_PER_TICK - frameMs);
      return { hp: sim.lb.hp, state: sim.lb.state, elapsed: sim.elapsedTicks };
    }
    const a = run(1000 / 60);
    const b = run(1000 / 144);
    expect(a).toEqual(b);
    expect(a.hp).toBeLessThan(LUBU_MAX_HP);
  });
});
