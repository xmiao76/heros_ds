/** Types for the generated animation manifest and the pure animation selector. */
import type { DuelSimulation } from '../sim/DuelSimulation';
import type { AppMode } from '../app';
import raw from '../generated/animations.json';

export interface AnimFrameMeta {
  key: string;
  tick: number;
  ticks: number;
}

export interface AnimEventMeta {
  name: string;
  tick: number;
  frame: number;
  ms: number;
}

export interface AnimMeta {
  loop: boolean;
  totalTicks: number;
  source: string;
  frames: AnimFrameMeta[];
  events: AnimEventMeta[];
}

export interface AtlasMeta {
  key: string;
  image: string;
  json: string;
}

export interface FighterAnimData {
  slug: string;
  frame: [number, number];
  anchor: [number, number];
  atlases: AtlasMeta[];
  frameAtlas: Record<string, string>;
  animations: Record<string, AnimMeta>;
}

export const ANIM_DATA = raw as unknown as Record<'guanYu' | 'luBu', FighterAnimData>;

export interface AnimSelection {
  anim: string;
  /** local tick inside the animation (fractional ticks are floored by the caller) */
  tick: number;
}

function gySelection(sim: DuelSimulation, mode: AppMode, clockTicks: number): AnimSelection {
  const g = sim.gy;
  if (mode === 'ready') return { anim: 'idle', tick: clockTicks };
  switch (g.state) {
    case 'idle': return { anim: 'idle', tick: clockTicks };
    case 'walk': return { anim: 'walk', tick: g.walkTicks };
    case 'dash': return { anim: 'dash', tick: g.ticks };
    case 'rush': return { anim: 'rush', tick: g.ticks };
    case 'attack': return { anim: `attack${g.attackStep || 1}`, tick: g.ticks };
    case 'jump': return { anim: 'jump', tick: g.ticks };
    case 'jumpKick': return { anim: 'jump_kick', tick: g.kickTicks };
    case 'land': return { anim: 'land', tick: g.ticks };
    case 'burst': return { anim: 'dragon_burst', tick: g.ticks };
    case 'hit': return { anim: 'hit', tick: g.ticks };
    case 'launched': return { anim: 'knockdown', tick: g.ticks };
    case 'down': return { anim: 'knockdown', tick: 12 + g.ticks };
    case 'getup': return { anim: 'getup', tick: g.ticks };
    case 'grabbed': return { anim: 'grabbed', tick: g.ticks };
    case 'thrown': return { anim: 'thrown', tick: g.ticks };
    case 'victory': return { anim: 'victory', tick: clockTicks };
    case 'defeat': return { anim: 'defeat', tick: clockTicks };
    default: return { anim: 'idle', tick: clockTicks };
  }
}

function lbSelection(sim: DuelSimulation, mode: AppMode, clockTicks: number): AnimSelection {
  const b = sim.lb;
  if (mode === 'ready') return { anim: 'idle', tick: clockTicks };
  switch (b.state) {
    case 'idle': return { anim: 'idle', tick: clockTicks };
    case 'walk': return { anim: 'walk', tick: b.walkTicks };
    case 'guard': return { anim: 'guard', tick: b.ticks };
    case 'hit': return { anim: 'hit', tick: b.ticks };
    case 'launched': return { anim: 'knockdown', tick: b.ticks };
    case 'down': return { anim: 'knockdown', tick: 13 + b.ticks };
    case 'getup': return { anim: 'getup', tick: b.ticks };
    case 'phaseShift': return { anim: 'phase_shift', tick: b.ticks };
    case 'victory': return { anim: 'victory', tick: clockTicks };
    case 'defeat': return { anim: 'defeat', tick: clockTicks };
    case 'attack': {
      const t = b.moveTicks;
      switch (b.move) {
        case 'broadSwing':
          return { anim: 'broad_swing', tick: t };
        case 'rollingRush': {
          if (t < 40) return { anim: 'rush_windup', tick: t };
          if (b.rushRecoverStart === 0 || t < b.rushRecoverStart) return { anim: 'rush_move', tick: t - 40 };
          return { anim: 'rush_recover', tick: t - b.rushRecoverStart };
        }
        case 'grab': {
          if (t < 36) return { anim: 'grab_windup', tick: t };
          if (b.grabConnected) {
            if (t < 60) return { anim: 'grab_hold', tick: t - 36 };
            return { anim: 'throw_recover', tick: t - 60 };
          }
          return { anim: 'grab_recover', tick: t - 36 };
        }
        case 'spinningBreakaway': {
          if (t < 34) return { anim: 'spin_windup', tick: t };
          if (t < 54) return { anim: 'spin_active', tick: t - 34 };
          return { anim: 'spin_recover', tick: t - 54 };
        }
        default:
          return { anim: 'idle', tick: clockTicks };
      }
    }
    default:
      return { anim: 'idle', tick: clockTicks };
  }
}

export function selectAnim(who: 'guanYu' | 'luBu', sim: DuelSimulation, mode: AppMode, clockTicks: number): AnimSelection {
  return who === 'guanYu' ? gySelection(sim, mode, clockTicks) : lbSelection(sim, mode, clockTicks);
}

export interface FrameLookup {
  frameIndex: number;
  frameKey: string;
  tickInAnim: number;
}

/** Resolve a local animation tick to a concrete frame (looping or clamped). */
export function lookupFrame(meta: AnimMeta, rawTick: number): FrameLookup {
  const total = Math.max(1, meta.totalTicks);
  let tick = Math.floor(rawTick);
  if (meta.loop) {
    tick = ((tick % total) + total) % total;
  } else {
    tick = Math.max(0, Math.min(total - 1, tick));
  }
  let fi = 0;
  for (let i = 0; i < meta.frames.length; i++) {
    if (meta.frames[i].tick <= tick) fi = i;
    else break;
  }
  return { frameIndex: fi, frameKey: meta.frames[fi].key, tickInAnim: tick };
}
