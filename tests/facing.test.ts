import { describe, expect, it } from 'vitest';
import { ARENA, MAX_HP, PLAYER } from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import { PlayerController } from '../src/game/sim/PlayerController';
import type { DuelEvent } from '../src/game/sim/types';
import { cmd, makeSim, ofType, place, run, startBossMove } from './helpers';

/**
 * Owner rule: while the two characters are fighting they must always face each
 * other. `facing` is therefore re-derived from their relative positions at the
 * end of every simulation step; locked attack/rush directions are separate
 * fields so warnings, zones, guard sides and the locked Rush direction do not
 * turn with the sprite.
 */
function expectMutualFacing(sim: DuelSimulation, label = ''): void {
  const p = sim.player;
  const b = sim.boss;
  if (p.x < b.x) {
    expect(p.facing, `${label}: Guan Yu should face right toward Lü Bu`).toBe(1);
    expect(b.facing, `${label}: Lü Bu should face left toward Guan Yu`).toBe(-1);
  } else if (p.x > b.x) {
    expect(p.facing, `${label}: Guan Yu should face left toward Lü Bu`).toBe(-1);
    expect(b.facing, `${label}: Lü Bu should face right toward Guan Yu`).toBe(1);
  } else {
    // Overlapping exactly: facings must at least stay opposite.
    expect(p.facing, `${label}: overlapping facings must be opposite`).toBe(-b.facing);
  }
}

function stepAndCheck(sim: DuelSimulation): void {
  sim.step(cmd());
  sim.drainEvents();
  expectMutualFacing(sim, `tick ${sim.tickCount}`);
}

describe('mutual facing while fighting', () => {
  it('holds every tick while Guan Yu walks toward, past and back through Lü Bu', () => {
    const sim = makeSim(71);
    sim.freezeBossAi(true);
    place(sim, 420, 590, 760, 590);
    expectMutualFacing(sim, 'opening');
    const forward = cmd({ moveX: 1 });
    for (let i = 0; i < 110; i++) {
      sim.step(forward);
      sim.drainEvents();
      expectMutualFacing(sim, `walk right ${i}`);
    }
    expect(sim.player.x).toBeGreaterThan(sim.boss.x);
    expect(sim.player.facing).toBe(-1);
    expect(sim.boss.facing).toBe(1);

    const back = cmd({ moveX: -1 });
    for (let i = 0; i < 110; i++) {
      sim.step(back);
      sim.drainEvents();
      expectMutualFacing(sim, `walk left ${i}`);
    }
    expect(sim.player.x).toBeLessThan(sim.boss.x);
    expect(sim.player.facing).toBe(1);
    expect(sim.boss.facing).toBe(-1);
  });

  it('holds while walking away horizontally and while moving only in depth', () => {
    const sim = makeSim(72);
    sim.freezeBossAi(true);
    place(sim, 600, 590, 900, 590);
    run(sim, 20, { moveX: -1 });
    expect(sim.player.facing).toBe(1);
    expect(sim.boss.facing).toBe(-1);
    run(sim, 20, { moveX: 1 });
    expectMutualFacing(sim, 'walk back toward');
    run(sim, 25, { moveY: 1 });
    expectMutualFacing(sim, 'depth down');
    run(sim, 25, { moveY: -1 });
    expectMutualFacing(sim, 'depth up');
  });

  it('holds through a jump across the opponent and back', () => {
    const sim = makeSim(73);
    sim.freezeBossAi(true);
    place(sim, 610, 590, 660, 590);
    sim.step(cmd({ jump: true }));
    sim.drainEvents();
    for (let i = 0; i < 70; i++) {
      sim.step(cmd({ moveX: 1 }));
      sim.drainEvents();
      expectMutualFacing(sim, `jump right ${i}`);
    }
    expect(sim.player.x).toBeGreaterThan(sim.boss.x);
    for (let i = 0; i < 70; i++) {
      sim.step(cmd({ moveX: -1 }));
      sim.drainEvents();
      expectMutualFacing(sim, `jump/land left ${i}`);
    }
    expect(sim.player.x).toBeLessThan(sim.boss.x);
  });

  it('holds through a dash across and a Shoulder Rush across (direction stays locked)', () => {
    const dashSim = makeSim(74);
    dashSim.freezeBossAi(true);
    place(dashSim, 600, 590, 660, 590);
    dashSim.step(cmd({ dashDir: 1 }));
    dashSim.drainEvents();
    expectMutualFacing(dashSim, 'dash start');
    for (let i = 0; i < 24; i++) stepAndCheck(dashSim);
    expect(dashSim.player.x).toBeGreaterThan(dashSim.boss.x);
    expectMutualFacing(dashSim, 'after dash');

    const rushSim = makeSim(75);
    rushSim.freezeBossAi(true);
    // 50 px apart in depth (> rush depth 48) so the rush crosses without hitting.
    place(rushSim, 560, 640, 600, 590);
    rushSim.step(cmd({ rush: true }));
    rushSim.drainEvents();
    expect(rushSim.player.state).toBe('rush');
    expect(rushSim.player.rushDir).toBe(1);
    let crossed = false;
    for (let i = 0; i < 34; i++) {
      rushSim.step(cmd());
      rushSim.drainEvents();
      expectMutualFacing(rushSim, `rush ${i}`);
      if (rushSim.player.x > rushSim.boss.x) crossed = true;
    }
    expect(crossed).toBe(true);
    expect(rushSim.player.rushDir).toBe(1); // locked, even though facing flipped
    expect(rushSim.player.facing).toBe(-1);
    expect(rushSim.boss.facing).toBe(1);
  });

  it('keeps Lü Bu facing Guan Yu during every boss move while the move direction stays locked', () => {
    for (const move of ['broadSwing', 'rush', 'grab', 'spin'] as const) {
      const sim = makeSim(76);
      sim.freezeBossAi(true);
      place(sim, 520, 590, 760, 590);
      // Let the warning/scene start and freeze the boss decision so no random
      // follow-up interferes.
      startBossMove(sim, move);
      run(sim, 3);
      expect(sim.boss.attackDir, `${move}: locked direction at start`).toBe(-1);
      // Force the player behind the boss during the move.
      sim.player.x = 920;
      sim.player.y = 590;
      sim.player.z = 0;
      sim.player.state = 'idle';
      sim.player.stateTick = 0;
      for (let i = 0; i < 6; i++) {
        sim.step(cmd());
        sim.drainEvents();
        expectMutualFacing(sim, `${move} after crossing ${i}`);
        expect(sim.player.x > sim.boss.x, `${move}: player stays behind`).toBe(true);
      }
      // The locked mechanical direction survives the visual turn.
      expect(sim.boss.attackDir, `${move}: locked direction after crossing`).toBe(-1);
    }
  });

  it('visually turns Lü Bu toward a player who escapes behind his guard, while the guard stays on its locked side', () => {
    const sim = makeSim(77);
    sim.freezeBossAi(true);
    place(sim, 520, 590, 760, 590);
    startBossMove(sim, 'guard');
    run(sim, 8);
    expect(sim.boss.guardActive).toBe(true);
    expect(sim.boss.attackDir).toBe(-1);
    expectMutualFacing(sim, 'guard start');
    // Slip behind the guard. Both sprites now face each other, but the guard's
    // locked side is still the original one, so the back attack lands.
    sim.player.x = 920;
    sim.player.y = 590;
    sim.player.state = 'idle';
    sim.player.stateTick = 0;
    sim.step(cmd());
    sim.drainEvents();
    expect(sim.player.facing).toBe(-1);
    expect(sim.boss.facing).toBe(1);
    expect(sim.boss.attackDir).toBe(-1);
    const before = sim.boss.hp;
    const events = run(sim, 24, { attack: true });
    const hits = ofType(events, 'hit').filter((e) => e.who === 'boss');
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(PLAYER.attacks[0].damage);
    expect(sim.boss.hp).toBe(before - hits[0].damage!);
    expect(sim.player.hp).toBe(MAX_HP.player);
    expect(sim.boss.state).toBe('guard');
    expectMutualFacing(sim, 'after back attack');
  });

  it('Shoulder Rush keeps the dash direction through the real controller when dashing away from Lü Bu', () => {
    for (const tc of [
      { dir: -1 as const, key: 'KeyA', px: 500, bx: 620 },
      { dir: 1 as const, key: 'KeyD', px: 780, bx: 660 },
    ]) {
      for (const jTick of [3, 19]) {
        const sim = makeSim(800 + (tc.dir === 1 ? 100 : 0) + jTick);
        sim.freezeBossAi(true);
        place(sim, tc.px, 590, tc.bx, 590);
        const c = new PlayerController();
        let rushSeen = false;
        let rushDirAtStart: number | null = null;
        let attackStarts = 0;
        let hitsOnBoss = 0;
        for (let t = 0; t < 80; t++) {
          let press: string | null = null;
          if (t === 0 || t === 2) {
            c.press(tc.key, t); // double-tap in the dash direction (away from the boss)
            press = tc.key;
          } else if (t === jTick) {
            expect(sim.player.state, `dir=${tc.dir} jTick=${jTick}: still dashing at J press`).toBe('dash');
            c.press('KeyJ', t, { dashActive: true });
            press = 'KeyJ';
          }
          const command = c.step(t);
          sim.step(command);
          if (press) c.release(press);
          const events: DuelEvent[] = sim.drainEvents();
          if (events.some((e) => e.type === 'rushStart')) {
            rushSeen = true;
            rushDirAtStart = sim.player.rushDir;
          }
          if (events.some((e) => e.type === 'attackStart' && e.who === 'player')) attackStarts++;
          hitsOnBoss += events.filter((e) => e.type === 'hit' && e.who === 'boss').length;
          expectMutualFacing(sim, `dash-away rush dir=${tc.dir} jTick=${jTick} t=${t}`);
        }
        expect(rushSeen, `dir=${tc.dir} jTick=${jTick}`).toBe(true);
        expect(attackStarts).toBe(0);
        expect(rushDirAtStart, `dir=${tc.dir} jTick=${jTick}: rush follows the dash`).toBe(tc.dir);
        // The rush carried Guan Yu further away from Lü Bu; the boss was not hit.
        expect(Math.abs(sim.player.x - tc.px)).toBeGreaterThan(20);
        expect(tc.dir === -1 ? sim.player.x < tc.px : sim.player.x > tc.px).toBe(true);
        expect(hitsOnBoss).toBe(0);
        expect(sim.boss.hp).toBe(MAX_HP.boss);
        // Facing still tracks the opponent throughout.
        expectMutualFacing(sim, `after dash-away rush dir=${tc.dir} jTick=${jTick}`);
      }
    }
  });

  it('Shoulder Rush keeps the dash direction if Guan Yu crosses Lü Bu during the chord window', () => {
    for (const tc of [
      { dir: 1 as const, key: 'KeyD', px: 500, bx: 520 },
      { dir: -1 as const, key: 'KeyA', px: 900, bx: 880 },
    ]) {
      const sim = makeSim(850 + (tc.dir === 1 ? 0 : 10));
      sim.freezeBossAi(true);
      place(sim, tc.px, 590, tc.bx, 590);
      const c = new PlayerController();
      let rushSeen = false;
      let rushDirAtStart: number | null = null;
      let crossedBeforeRush = false;
      let hitsOnBoss = 0;
      for (let t = 0; t < 70; t++) {
        let press: string | null = null;
        if (t === 0 || t === 2) {
          c.press(tc.key, t);
          press = tc.key;
        } else if (t === 3) {
          expect(sim.player.state).toBe('dash');
          c.press('KeyJ', t, { dashActive: true });
          press = 'KeyJ';
        }
        const command = c.step(t);
        sim.step(command);
        if (press) c.release(press);
        const events: DuelEvent[] = sim.drainEvents();
        if (events.some((e) => e.type === 'rushStart')) {
          rushSeen = true;
          rushDirAtStart = sim.player.rushDir;
          crossedBeforeRush = tc.dir === 1 ? sim.player.x > sim.boss.x : sim.player.x < sim.boss.x;
        }
        hitsOnBoss += events.filter((e) => e.type === 'hit' && e.who === 'boss').length;
        expectMutualFacing(sim, `chord crossing dir=${tc.dir} t=${t}`);
      }
      expect(rushSeen).toBe(true);
      expect(crossedBeforeRush, 'crossed the boss before the Rush resolved').toBe(true);
      expect(rushDirAtStart, 'rush keeps the dash direction, not the flipped facing').toBe(tc.dir);
      expect(hitsOnBoss).toBe(0);
      expect(sim.boss.hp).toBe(MAX_HP.boss);
    }
  });

  it('never lets temporary movement/dash writes leak a non-mutual facing at the end of a tick', () => {
    const sim = makeSim(78);
    sim.freezeBossAi(true);
    // Bounce between the arena edges and cross the boss; every tick must hold.
    place(sim, ARENA.left + 20, 590, 640, 590);
    for (let i = 0; i < 200; i++) {
      const dir = i < 100 ? 1 : -1;
      sim.step(cmd({ moveX: dir }));
      sim.drainEvents();
      expectMutualFacing(sim, `bounce ${i}`);
    }
  });
});
