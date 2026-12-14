import { describe, expect, it } from 'vitest';
import { ARENA } from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import type { LuBuMoveId } from '../src/game/sim/types';
import { Pad } from './helpers';

interface Corner {
  name: string;
  x: number;
  y: number;
  /** key that moves Guan Yu away from Lü Bu in depth (towards the opposite depth edge) */
  away: 'down' | 'up';
  /** horizontal direction from the corner towards the arena centre (= Guan Yu facing Lü Bu) */
  toward: 1 | -1;
}

const CORNERS: Corner[] = [
  { name: 'top-left', x: ARENA.xMin, y: ARENA.depthMin, away: 'down', toward: 1 },
  { name: 'bottom-left', x: ARENA.xMin, y: ARENA.depthMax, away: 'up', toward: 1 },
  { name: 'top-right', x: ARENA.xMax, y: ARENA.depthMin, away: 'down', toward: -1 },
  { name: 'bottom-right', x: ARENA.xMax, y: ARENA.depthMax, away: 'up', toward: -1 },
];

/**
 * Put Guan Yu exactly in a corner and Lü Bu right next to him (same depth, between
 * Guan Yu and the arena centre), then force the given move from its warning.
 */
function setup(move: LuBuMoveId, corner: Corner, gap: number) {
  const sim = new DuelSimulation(4242);
  sim.start();
  sim.gy.x = corner.x;
  sim.gy.y = corner.y;
  sim.gy.facing = corner.toward;
  // Lü Bu stands between Guan Yu and the arena centre, inside the arena.
  sim.lb.x = corner.x + corner.toward * gap;
  sim.lb.y = corner.y;
  sim.lb.facing = corner.toward === 1 ? -1 : 1;
  sim.lb.idleTicks = 1_000_000;
  if (move === 'spinningBreakaway') {
    sim.lb.phase = 3;
    sim.lb.thresholds[60] = true;
    sim.lb.thresholds[30] = true;
  }
  const ok = sim.debugStartLuBuMove(move);
  if (!ok) throw new Error('failed to start move ' + move);
  return { sim, pad: new Pad(sim) };
}

function heldKey(pad: Pad, corner: Corner, steps: number): void {
  pad.set({ [corner.away]: true });
  pad.steps(steps - 1);
  pad.set({ [corner.away]: false });
}

describe('Broad Swing: corner escapes', () => {
  for (const corner of CORNERS) {
    it(`${corner.name}: standing still gets hit; walking in depth escapes at the corner`, () => {
      // Control: no input -> hit for 14 on step 43
      const c = setup('broadSwing', corner, 120);
      let hitStep = -1;
      for (let step = 1; step <= 50; step++) {
        const ev = c.pad.step();
        if (hitStep < 0 && ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) hitStep = step;
      }
      expect(hitStep).toBe(43);
      expect(c.sim.gy.hp).toBe(100 - 14);

      // Escape: step in depth away from Lü Bu as soon as the warning appears
      const e = setup('broadSwing', corner, 120);
      heldKey(e.pad, corner, 44);
      e.pad.steps(6);
      expect(e.sim.gy.hp).toBe(100);
      expect(e.pad.log.some((ev) => ev.type === 'hit' && ev.fighter === 'luBu')).toBe(false);
      expect(e.pad.log.some((ev) => ev.type === 'miss' && ev.fighter === 'luBu' && ev.move === 'broadSwing')).toBe(true);
      // Guan Yu stayed inside the arena the whole time
      expect(e.sim.gy.x).toBeGreaterThanOrEqual(ARENA.xMin);
      expect(e.sim.gy.x).toBeLessThanOrEqual(ARENA.xMax);
      expect(e.sim.gy.y).toBeGreaterThanOrEqual(ARENA.depthMin);
      expect(e.sim.gy.y).toBeLessThanOrEqual(ARENA.depthMax);
    });
  }
});

describe('Rolling Rush: corner escapes', () => {
  for (const corner of CORNERS) {
    it(`${corner.name}: standing still gets hit; sidestepping in depth at the corner avoids the locked lane`, () => {
      // Control: gap 200 -> hit on step 55
      const c = setup('rollingRush', corner, 200);
      let hitStep = -1;
      for (let step = 1; step <= 70; step++) {
        const ev = c.pad.step();
        if (hitStep < 0 && ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) hitStep = step;
      }
      expect(hitStep).toBe(55);
      expect(c.sim.gy.hp).toBe(100 - 13);

      // Escape: step out of the locked depth lane during the warning
      const e = setup('rollingRush', corner, 200);
      heldKey(e.pad, corner, 60);
      e.pad.steps(30);
      expect(e.sim.gy.hp).toBe(100);
      expect(e.pad.log.some((ev) => ev.type === 'hit' && ev.fighter === 'luBu')).toBe(false);
      // Lü Bu ran past along the wall and is recovering
      expect(e.sim.lb.x).toBe(corner.x);
      expect(e.pad.log.some((ev) => ev.type === 'miss' && ev.fighter === 'luBu' && ev.move === 'rollingRush')).toBe(true);
    });
  }
});

describe('Grab and Throw: corner escapes', () => {
  for (const corner of CORNERS) {
    it(`${corner.name}: standing still is grabbed and thrown for 15; stepping in depth makes the grab whiff`, () => {
      // Control: grabbed on step 37, released on step 61, lands for 15 damage on step 83
      const c = setup('grab', corner, 100);
      let grabStep = -1, landStep = -1;
      for (let step = 1; step <= 95; step++) {
        const ev = c.pad.step();
        if (ev.some((e) => e.type === 'grabConnect')) grabStep = step;
        if (ev.some((e) => e.type === 'throwLand')) landStep = step;
      }
      expect(grabStep).toBe(37);
      expect(landStep).toBe(83);
      expect(c.sim.gy.hp).toBe(100 - 15);
      expect(c.pad.log.filter((e) => e.type === 'throwLand')).toHaveLength(1);

      // Escape: step in depth away from Lü Bu; the grab misses and Guan Yu stays free
      const e = setup('grab', corner, 100);
      heldKey(e.pad, corner, 38);
      const evAfterGrabTick = e.pad.steps(30);
      expect(e.sim.gy.hp).toBe(100);
      expect(e.pad.log.some((ev) => ev.type === 'grabMiss')).toBe(true);
      expect(e.pad.log.some((ev) => ev.type === 'grabConnect' || ev.type === 'throwLand')).toBe(false);
      // free to keep moving and even to attack during the whiff recovery
      e.pad.clear();
      const beforeX = e.sim.gy.x;
      const towardKey = corner.toward === 1 ? 'right' : 'left';
      e.pad.set({ [towardKey]: true });
      e.pad.steps(5);
      e.pad.set({ [towardKey]: false });
      expect(e.sim.gy.x).not.toBe(beforeX);
      expect(e.sim.gy.state === 'walk' || e.sim.gy.state === 'idle').toBe(true);
      expect(evAfterGrabTick.length).toBeGreaterThanOrEqual(0);
    });

    it(`${corner.name}: jumping over the grab makes it whiff and leaves Guan Yu free`, () => {
      const e = setup('grab', corner, 100);
      e.pad.set({ k: true });
      e.pad.steps(2); // jump is emitted on tick 3
      e.pad.set({ k: false });
      e.pad.steps(36); // through the grab tick (step 37)
      expect(e.sim.gy.hp).toBe(100);
      expect(e.pad.log.some((ev) => ev.type === 'grabMiss')).toBe(true);
      expect(e.pad.log.some((ev) => ev.type === 'grabConnect')).toBe(false);
      expect(e.sim.gy.state).not.toBe('grabbed');
    });
  }
});

describe('Spinning Breakaway: corner escapes', () => {
  for (const corner of CORNERS) {
    it(`${corner.name}: standing still is knocked down; stepping in depth clears the radial spin`, () => {
      // Control: hit on step 35 for 14 and knocked down
      const c = setup('spinningBreakaway', corner, 120);
      let hitStep = -1;
      for (let step = 1; step <= 45; step++) {
        const ev = c.pad.step();
        if (hitStep < 0 && ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) hitStep = step;
      }
      expect(hitStep).toBe(35);
      expect(c.sim.gy.hp).toBe(100 - 14);
      expect(c.pad.log.some((ev) => ev.type === 'knockdown' && ev.fighter === 'guanYu')).toBe(true);

      // Escape: leave the radial area in depth during the 34-tick warning
      const e = setup('spinningBreakaway', corner, 120);
      heldKey(e.pad, corner, 37);
      e.pad.steps(10);
      expect(e.sim.gy.hp).toBe(100);
      expect(e.pad.log.some((ev) => ev.type === 'hit' && ev.fighter === 'luBu')).toBe(false);
      expect(e.pad.log.some((ev) => ev.type === 'miss' && ev.move === 'spinningBreakaway')).toBe(true);
      // still standing and controllable
      expect(e.sim.gy.state === 'walk' || e.sim.gy.state === 'idle').toBe(true);
    });
  }
});
