import { describe, expect, it } from 'vitest';
import { ARENA } from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import { PlayerController } from '../src/game/sim/PlayerController';
import { NEUTRAL_COMMAND, type BossMove, type DuelEvent } from '../src/game/sim/types';
import { makeSim, ofType, place } from './helpers';

type Corner = { name: string; x: number; y: number };

const CORNERS: Corner[] = [
  { name: 'top-left', x: ARENA.left, y: ARENA.depthMin },
  { name: 'bottom-left', x: ARENA.left, y: ARENA.depthMax },
  { name: 'top-right', x: ARENA.right, y: ARENA.depthMin },
  { name: 'bottom-right', x: ARENA.right, y: ARENA.depthMax },
];

const STANDING_DAMAGE: Record<BossMove, number> = {
  broadSwing: 14,
  rush: 13,
  grab: 15,
  spin: 14,
  guard: 0,
};

function setupAtCorner(corner: Corner, move: BossMove): DuelSimulation {
  const sim = makeSim(900);
  sim.freezeBossAi(true);
  const bossX = corner.x === ARENA.left ? corner.x + 125 : corner.x - 125;
  place(sim, corner.x, corner.y, bossX, corner.y);
  sim.forceBossMove(move);
  if (sim.boss.state === 'idle' || sim.boss.state === 'walk') {
    throw new Error('boss move did not start');
  }
  return sim;
}

function runWithController(
  sim: DuelSimulation,
  controller: PlayerController,
  ticks: number,
): DuelEvent[] {
  const events: DuelEvent[] = [];
  for (let t = 0; t < ticks; t++) {
    sim.step(controller.step(t));
    events.push(...sim.drainEvents());
  }
  return events;
}

describe('corner escapes with real key samples (PlayerController)', () => {
  const moves: BossMove[] = ['broadSwing', 'rush', 'spin'];

  for (const corner of CORNERS) {
    for (const move of moves) {
      it(`${corner.name} corner: standing still takes ${STANDING_DAMAGE[move]} damage from ${move}`, () => {
        const sim = setupAtCorner(corner, move);
        const events: DuelEvent[] = [];
        for (let t = 0; t < 120; t++) {
          sim.step(NEUTRAL_COMMAND);
          events.push(...sim.drainEvents());
        }
        expect(sim.player.hp).toBe(100 - STANDING_DAMAGE[move]);
        if (move === 'grab') {
          expect(events.filter((e) => e.type === 'throwLand')).toHaveLength(1);
          expect(events.filter((e) => e.type === 'hit' && e.who === 'player')).toHaveLength(0);
        } else {
          const taken = events.filter((e) => e.type === 'hit' && e.who === 'player');
          expect(taken).toHaveLength(1);
          expect(taken[0].damage).toBe(STANDING_DAMAGE[move]);
        }
      });

      it(`${corner.name} corner: holding the depth-away key escapes ${move} completely`, () => {
        const sim = setupAtCorner(corner, move);
        const controller = new PlayerController();
        const awayKey = corner.y === ARENA.depthMin ? 'KeyS' : 'KeyW';
        const awaySign = corner.y === ARENA.depthMin ? 1 : -1;
        controller.press(awayKey, 0);
        const startY = sim.player.y;
        const events = runWithController(sim, controller, 120);
        expect(sim.player.hp).toBe(100);
        expect(events.filter((e) => e.type === 'hit' && e.who === 'player')).toHaveLength(0);
        expect(events.filter((e) => e.type === 'throwLand')).toHaveLength(0);
        expect(events.filter((e) => e.type === 'knockdown' && e.who === 'player')).toHaveLength(0);
        // The key actually moved Guan Yu toward the open side of the arena.
        expect((sim.player.y - startY) * awaySign).toBeGreaterThan(40);
        expect(sim.player.x).toBe(corner.x); // never needed to leave the corner horizontally
        if (move === 'grab') {
          expect(events.filter((e) => e.type === 'grabMiss')).toHaveLength(1);
        }
      });
    }
  }

  it('a cornered Guan Yu still escapes Rolling Rush by jumping at the right moment', () => {
    const corner = CORNERS[0];
    const sim = setupAtCorner(corner, 'rush');
    const controller = new PlayerController();
    // Rush contact arrives ~40 ticks after warning start; start jumping ~20 ticks in.
    controller.reset();
    for (let t = 0; t < 18; t++) {
      sim.step(controller.step(t));
      sim.drainEvents();
    }
    controller.press('KeyK', 18);
    const events: DuelEvent[] = [];
    for (let t = 18; t < 75; t++) {
      if (t === 19) controller.release('KeyK');
      sim.step(controller.step(t));
      events.push(...sim.drainEvents());
    }
    expect(sim.player.hp).toBe(100);
    expect(events.filter((e) => e.type === 'hit' && e.who === 'player')).toHaveLength(0);
  });
});

describe('corner grab/throw variation (no position snapping at walls)', () => {
  it('withholds Grab when the 444 px throw would land outside the screen-safe band, both sides', () => {
    // Player trapped between Lü Bu and the wall: left extreme and its mirror.
    for (const setup of [
      { px: ARENA.left, bx: ARENA.left + 120 },
      { px: ARENA.right, bx: ARENA.right - 120 },
    ]) {
      const sim = makeSim(910);
      sim.freezeBossAi(true);
      place(sim, setup.px, 590, setup.bx, 590);
      expect(sim.forceBossMove('grab')).toBe(false);
      expect(sim.boss.state).toBe('idle');
      expect(sim.boss.telegraph).toBeNull();
      const events: DuelEvent[] = [];
      for (let t = 0; t < 120; t++) {
        sim.step(NEUTRAL_COMMAND);
        events.push(...sim.drainEvents());
      }
      expect(sim.player.hp).toBe(100);
      expect(events.filter((e) => e.type === 'throwLand')).toHaveLength(0);
      expect(events.filter((e) => e.type === 'hit' && e.who === 'player')).toHaveLength(0);
      // The player's position never jumps backwards/forwards during the run.
      expect(sim.player.x).toBe(setup.px);
    }
  });

  it('allows a clean 444 px throw when the boss is at a wall but faces into the arena, both sides', () => {
    for (const setup of [
      { px: ARENA.left + 120, bx: ARENA.left, landing: ARENA.left + 204 + 240 },
      { px: ARENA.right - 120, bx: ARENA.right, landing: ARENA.right - 204 - 240 },
    ]) {
      const sim = makeSim(911);
      sim.freezeBossAi(true);
      place(sim, setup.px, 590, setup.bx, 590);
      expect(sim.forceBossMove('grab')).toBe(true);
      const events: DuelEvent[] = [];
      for (let t = 0; t < 120; t++) {
        sim.step(NEUTRAL_COMMAND);
        events.push(...sim.drainEvents());
      }
      expect(sim.player.hp).toBe(85);
      expect(events.filter((e) => e.type === 'throwLand')).toHaveLength(1);
      const land = ofType(events, 'throwLand')[0]!;
      const landX = land.x!;
      expect(landX).toBeCloseTo(setup.landing, 5);
      expect(Math.abs(landX - setup.bx)).toBeGreaterThan(420);
      expect(landX).toBeGreaterThanOrEqual(ARENA.throwLandLeft);
      expect(landX).toBeLessThanOrEqual(ARENA.throwLandRight);
    }
  });
});
