import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import { EMPTY_KEYS, PlayerController, type KeySample } from '../src/game/sim/PlayerController';
import type { PlayerIntent, SimEvent } from '../src/game/sim/types';

export function intent(partial: Partial<PlayerIntent> = {}): PlayerIntent {
  return { moveX: 0, moveY: 0, jump: false, attack: false, burst: false, dash: 0, ...partial };
}

/**
 * Test driver around DuelSimulation.  It can pin Lü Bu in place as a passive
 * target (idle timer frozen) so exact damage ticks can be measured, or leave the
 * AI fully active.
 */
export class Harness {
  sim: DuelSimulation;
  log: SimEvent[] = [];
  private pin: { x: number; y: number } | null = null;

  constructor(seed = 12345, autoStart = true) {
    this.sim = new DuelSimulation(seed);
    if (autoStart) this.sim.start();
  }

  get gy() { return this.sim.gy; }
  get lb() { return this.sim.lb; }

  /** Teleport fighters and (by default) freeze Lü Bu as a passive target. */
  place(gyX: number, gyY: number, lbX: number, lbY: number, pinLuBu = true): void {
    this.gy.x = gyX; this.gy.y = gyY; this.gy.z = 0; this.gy.vz = 0;
    this.lb.x = lbX; this.lb.y = lbY; this.lb.z = 0;
    this.pin = pinLuBu ? { x: lbX, y: lbY } : null;
    if (pinLuBu) this.lb.idleTicks = 1_000_000;
  }

  pinLuBu(x: number, y: number): void {
    this.pin = { x, y };
  }

  unpinLuBu(): void {
    this.pin = null;
  }

  step(partial: Partial<PlayerIntent> = {}): SimEvent[] {
    if (this.pin) {
      const lb = this.lb;
      lb.x = this.pin.x;
      lb.y = this.pin.y;
      if (lb.state === 'idle' || lb.state === 'walk') lb.idleTicks = 1_000_000;
    }
    const ev = this.sim.tick(intent(partial));
    this.log.push(...ev);
    return ev;
  }

  stepN(n: number, partial: Partial<PlayerIntent> = {}): SimEvent[] {
    const out: SimEvent[] = [];
    for (let i = 0; i < n; i++) out.push(...this.step(partial));
    return out;
  }

  stepUntil(pred: () => boolean, maxTicks = 1200, partial: Partial<PlayerIntent> = {}): number {
    for (let i = 1; i <= maxTicks; i++) {
      this.step(partial);
      if (pred()) return i;
    }
    throw new Error(`stepUntil: condition not met within ${maxTicks} ticks`);
  }

  clearLog(): void {
    this.log = [];
  }
}

/** Drives the simulation with sampled held keys through PlayerController. */
export class Pad {
  keys: KeySample = { ...EMPTY_KEYS };
  ctrl = new PlayerController();
  sim: DuelSimulation;
  log: SimEvent[] = [];

  constructor(sim: DuelSimulation) {
    this.sim = sim;
  }

  set(partial: Partial<KeySample>): SimEvent[] {
    this.keys = { ...this.keys, ...partial };
    return this.step();
  }

  clear(): void {
    this.keys = { ...EMPTY_KEYS };
  }

  step(): SimEvent[] {
    const ev = this.sim.tick(this.ctrl.tick(this.keys));
    this.log.push(...ev);
    return ev;
  }

  steps(n: number): SimEvent[] {
    const out: SimEvent[] = [];
    for (let i = 0; i < n; i++) out.push(...this.step());
    return out;
  }

  /** Press keys for `hold` ticks, then release them and idle for `gap` ticks. */
  press(partial: Partial<KeySample>, hold = 1, gap = 0): SimEvent[] {
    const out: SimEvent[] = [];
    out.push(...this.set(partial));
    out.push(...this.steps(hold - 1));
    if (gap > 0 || hold > 0) {
      const release: Partial<KeySample> = {};
      for (const k of Object.keys(partial) as (keyof KeySample)[]) release[k] = false;
      out.push(...this.set(release));
      out.push(...this.steps(Math.max(0, gap - 1)));
    }
    return out;
  }
}
