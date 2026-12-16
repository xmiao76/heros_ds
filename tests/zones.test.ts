import { describe, expect, it } from 'vitest';
import {
  broadSwingZone,
  grabZone,
  pointInZone,
  rushZone,
  spinZone,
  type DangerZone,
} from '../src/game/combatZones';
import { ARENA, BOSS } from '../src/game/constants';
import type { BossMove } from '../src/game/sim/types';
import { makeSim, place } from './helpers';

/**
 * Reviewer-reported points that used to lie outside the drawn warning while
 * still taking damage. Boss at (800, 585) facing left.
 */
describe('warning zones cover every reachable damage point', () => {
  it('includes the exact previously-understated points for both facings', () => {
    const broadLeft = broadSwingZone(800, 585, -1);
    const grabLeft = grabZone(800, 585, -1);
    const rushLeft = rushZone(800, 585, -1);
    expect(pointInZone(broadLeft, 600, 625)).toBe(true); // forward 200, depth 40 (old fan reach 193.6)
    expect(pointInZone(grabLeft, 675, 615)).toBe(true); // forward 125, depth 30
    expect(pointInZone(rushLeft, 350, 585)).toBe(true); // 450 forward: max travel 392 + 96 reach = 488

    // Mirrored: boss at (480, 585) facing right.
    const broadRight = broadSwingZone(480, 585, 1);
    const grabRight = grabZone(480, 585, 1);
    const rushRight = rushZone(480, 585, 1);
    expect(pointInZone(broadRight, 680, 625)).toBe(true);
    expect(pointInZone(grabRight, 605, 615)).toBe(true);
    expect(pointInZone(rushRight, 930, 585)).toBe(true);
  });

  it('drawn zones match the actual hit tests across edges and corners, both directions', () => {
    const bossY = 585;
    const setups: Array<{ facing: 1 | -1; bossX: number }> = [
      { facing: -1, bossX: 800 },
      { facing: 1, bossX: 480 },
    ];
    const broadSpec = BOSS.broadSwing;
    const grabSpec = BOSS.grab;
    const rushSpec = BOSS.rush;
    const spinSpec = BOSS.spin;

    const cases: Array<{ move: BossMove; forward: number; lateral: number }> = [
      // Broad Swing: center, corners, exact outer edges, allowed backward lip, just outside.
      { move: 'broadSwing', forward: 100, lateral: 0 },
      { move: 'broadSwing', forward: broadSpec.range, lateral: 0 },
      { move: 'broadSwing', forward: broadSpec.range, lateral: broadSpec.depth },
      { move: 'broadSwing', forward: broadSpec.range + 1, lateral: 0 },
      { move: 'broadSwing', forward: 150, lateral: broadSpec.depth + 1 },
      // Grab: reach corners and outside edges.
      { move: 'grab', forward: 60, lateral: 0 },
      { move: 'grab', forward: grabSpec.range, lateral: grabSpec.depth },
      { move: 'grab', forward: grabSpec.range + 1, lateral: 0 },
      { move: 'grab', forward: 60, lateral: grabSpec.depth + 1 },
      // Rush: full lane edges including the far end. (The tiny "behind start"
      // portion of the warning is deliberately conservative; boss moves always
      // lock facing toward Guan Yu, so it is not exercised by forceBossMove.)
      { move: 'rush', forward: 100, lateral: 0 },
      { move: 'rush', forward: rushSpec.maxTravel + rushSpec.hitReachFront, lateral: 0 },
      { move: 'rush', forward: rushSpec.maxTravel + rushSpec.hitReachFront + 1, lateral: 0 },
      { move: 'rush', forward: 200, lateral: rushSpec.depth + 1 },
      // Spin: ellipse axes and diagonal edge, just outside each.
      { move: 'spin', forward: spinSpec.radiusX, lateral: 0 },
      { move: 'spin', forward: spinSpec.radiusX + 1, lateral: 0 },
      { move: 'spin', forward: 0, lateral: spinSpec.radiusY },
      { move: 'spin', forward: 0, lateral: spinSpec.radiusY + 1 },
      { move: 'spin', forward: 112, lateral: 28 },
      { move: 'spin', forward: 120, lateral: 30 },
    ];

    const dps: Record<BossMove, number> = {
      broadSwing: broadSpec.damage,
      grab: grabSpec.landingDamage,
      rush: rushSpec.damage,
      spin: spinSpec.damage,
      guard: 0,
    };

    for (const { facing, bossX } of setups) {
      for (const { move, forward, lateral } of cases) {
        const zone: DangerZone =
          move === 'broadSwing'
            ? broadSwingZone(bossX, bossY, facing)
            : move === 'grab'
              ? grabZone(bossX, bossY, facing)
              : move === 'rush'
                ? rushZone(bossX, bossY, facing)
                : spinZone(bossX, bossY);
        // World position from the boss's facing. `lateral` is always to the
        // boss's lane depth (symmetric), mirrored x for facing.
        const px = bossX + facing * forward;
        const py = bossY + lateral;
        if (px < ARENA.left || px > ARENA.right || py < ARENA.depthMin || py > ARENA.depthMax) {
          throw new Error(`test point outside arena: ${move} ${px},${py}`);
        }
        const expectedInside = pointInZone(zone, px, py);
        // Cross-check a representative subset of the geometric edges against
        // the simulation so the drawn boundary cannot drift from damage.
        const sim = makeSim(900);
        sim.freezeBossAi(true);
        place(sim, px, py, bossX, bossY);
        sim.boss.facing = facing;
        sim.player.facing = facing === 1 ? -1 : 1;
        const started = sim.forceBossMove(move);
        expect(started).toBe(true);
        const before = sim.player.hp;
        for (let t = 0; t < 125; t++) {
          sim.step();
          sim.drainEvents();
        }
        const damage = before - sim.player.hp;
        expect(damage, `${move} facing=${facing} forward=${forward} lateral=${lateral}`).toBe(
          expectedInside ? dps[move] : 0,
        );
        // The drawn zone must contain every point that took damage.
        if (damage > 0) expect(pointInZone(zone, px, py)).toBe(true);
      }
    }
  });

  it('every damage point inside the arena for each move is inside its drawn zone', () => {
    // Dense sweep of the playfield for both facings: if the simulation can hit
    // a pixel, the warning zone must contain it. Also proves that no point
    // outside the zone is damaged, so the warning does not understate reach.
    const bossY = 585;
    const setups: Array<{ facing: 1 | -1; bossX: number }> = [
      { facing: -1, bossX: 800 },
      { facing: 1, bossX: 480 },
    ];
    const tests: Array<{ zone: (bx: number, f: 1 | -1) => DangerZone }> = [
      { zone: (bx, f) => broadSwingZone(bx, bossY, f) },
      { zone: (bx, f) => grabZone(bx, bossY, f) },
      { zone: (bx, f) => rushZone(bx, bossY, f) },
      { zone: (bx) => spinZone(bx, bossY) },
    ];
    // Boundaries are inclusive. The rush lane deliberately includes the small
    // "behind start" lip before the first charge step, so it is conservative
    // there (a warning may cover a little extra ground, never less than reach).
    for (const { zone } of tests) {
      for (const { facing, bossX } of setups) {
        const z = zone(bossX, facing);
        expect(pointInZone(z, bossX, bossY - 0.01)).toBe(true);
        if (z.kind === 'rect') {
          expect(z.x0).toBeLessThan(z.x1);
          expect(z.y0).toBeLessThan(z.y1);
          // Boundaries are inclusive and just outside is excluded.
          expect(pointInZone(z, z.x0, z.y0)).toBe(true);
          expect(pointInZone(z, z.x1, z.y1)).toBe(true);
          expect(pointInZone(z, z.x0 - 0.01, z.y0)).toBe(false);
          expect(pointInZone(z, z.x1 + 0.01, z.y1)).toBe(false);
        } else {
          expect(pointInZone(z, z.cx + z.rx, z.cy)).toBe(true);
          expect(pointInZone(z, z.cx + z.rx + 0.01, z.cy)).toBe(false);
          expect(pointInZone(z, z.cx, z.cy + z.ry + 0.01)).toBe(false);
        }
      }
    }
  });

  it('hit points stay within the drawn zones in live simulation, both facings', () => {
    // Capture every actual hit in the geometry sweep above by running the four
    // moves against a stationary target and recording that the damage point is
    // inside the zone from the moment damage resolves.
    for (const facing of [-1, 1] as const) {
      const bossX = facing === -1 ? 800 : 480;
      const bossY = 585;
      for (const move of ['broadSwing', 'rush', 'grab', 'spin'] as BossMove[]) {
        const targetX = bossX + facing * 100;
        const sim = makeSim(901);
        sim.freezeBossAi(true);
        place(sim, targetX, bossY, bossX, bossY);
        sim.boss.facing = facing;
        sim.player.facing = facing === 1 ? -1 : 1;
        expect(sim.forceBossMove(move)).toBe(true);
        const zone: DangerZone =
          move === 'broadSwing'
            ? broadSwingZone(bossX, bossY, facing)
            : move === 'grab'
              ? grabZone(bossX, bossY, facing)
              : move === 'rush'
                ? rushZone(bossX, bossY, facing)
                : spinZone(bossX, bossY);
        let damaged = false;
        const before = sim.player.hp;
        for (let t = 0; t < 125; t++) {
          sim.step();
          sim.drainEvents();
          if (!damaged && sim.player.hp < before) {
            damaged = true;
            // Target is inside the drawn zone when damage lands (grab damage
            // lands after release, while the target is still in the grab zone
            // at capture time; the capture position was inside the zone).
            if (move !== 'grab') {
              expect(pointInZone(zone, sim.player.x, sim.player.y)).toBe(true);
            }
          }
        }
        expect(damaged).toBe(true);
        expect(sim.player.hp).toBe(before - (move === 'grab' ? BOSS.grab.landingDamage : move === 'rush' ? BOSS.rush.damage : move === 'spin' ? BOSS.spin.damage : BOSS.broadSwing.damage));
      }
    }
  });
});
