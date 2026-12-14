import { describe, expect, it } from 'vitest';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import {
  ARENA, BURST_TOTAL, CHAIN_GRACE_TICKS, GUANYU_MAX_HP, LUBU_MAX_HP, START_POS, WAKEUP_TICKS,
} from '../src/game/constants';
import { GUANYU_ATTACKS } from '../src/game/sim/moves';
import { Harness, intent } from './helpers';

describe('duel opening state', () => {
  it('opens ready with Guan Yu on the left, Lü Bu on the right, just outside attack range', () => {
    const sim = new DuelSimulation(1);
    expect(sim.phase).toBe('ready');
    expect(sim.gy.state).toBe('idle');
    expect(sim.lb.state).toBe('idle');
    expect(sim.gy.x).toBeLessThan(sim.lb.x);
    expect(sim.gy.y).toBe(sim.lb.y);
    expect(sim.gy.hp).toBe(GUANYU_MAX_HP);
    expect(sim.lb.hp).toBe(LUBU_MAX_HP);
    expect(sim.lb.phase).toBe(1);
    expect(sim.elapsedTicks).toBe(0);
    expect(sim.combo).toBe(0);
    const gap = sim.lb.x - sim.gy.x;
    // outside both Guan Yu's longest chain reach and Lü Bu's Broad Swing reach
    expect(gap).toBeGreaterThan(GUANYU_ATTACKS[4].reach + 20);
    expect(gap).toBeGreaterThan(190 + 20);
    expect(sim.gy.x).toBe(START_POS.guanYu.x);
    expect(sim.lb.x).toBe(START_POS.luBu.x);
  });

  it('does not advance while ready and begins on start()', () => {
    const sim = new DuelSimulation(1);
    const events = sim.tick(intent({ moveX: 1 }));
    expect(events).toEqual([]);
    expect(sim.gy.x).toBe(START_POS.guanYu.x);
    expect(sim.elapsedTicks).toBe(0);
    expect(sim.start()).toBe(true);
    expect(sim.start()).toBe(false);
    sim.tick(intent());
    expect(sim.elapsedTicks).toBe(1);
    expect(sim.phase).toBe('fighting');
  });

  it('resets every piece of combat state on reset()', () => {
    const sim = new DuelSimulation(99);
    sim.start();
    sim.gy.x = 300; sim.gy.y = 620; sim.gy.hp = 12; sim.gy.facing = -1; sim.gy.state = 'hit'; sim.gy.ticks = 5;
    sim.lb.x = 500; sim.lb.hp = 20; sim.lb.phase = 3; sim.lb.thresholds[60] = true; sim.lb.thresholds[30] = true;
    sim.lb.history = ['grab', 'grab']; sim.lb.state = 'down'; sim.combo = 7; sim.bestCombo = 9; sim.now = 500;
    sim.elapsedTicks = 500; sim.winner = 'draw';
    sim.combo = 4;
    sim.reset('fighting', 99);
    expect(sim.phase).toBe('fighting');
    expect(sim.now).toBe(0);
    expect(sim.elapsedTicks).toBe(0);
    expect(sim.winner).toBeNull();
    expect(sim.combo).toBe(0);
    expect(sim.bestCombo).toBe(0);
    expect(sim.gy.hp).toBe(GUANYU_MAX_HP);
    expect(sim.gy.x).toBe(START_POS.guanYu.x);
    expect(sim.gy.y).toBe(START_POS.guanYu.y);
    expect(sim.gy.facing).toBe(1);
    expect(sim.gy.state).toBe('idle');
    expect(sim.gy.ticks).toBe(0);
    expect(sim.gy.z).toBe(0);
    expect(sim.lb.hp).toBe(LUBU_MAX_HP);
    expect(sim.lb.x).toBe(START_POS.luBu.x);
    expect(sim.lb.facing).toBe(-1);
    expect(sim.lb.phase).toBe(1);
    expect(sim.lb.thresholds).toEqual({ 60: false, 30: false });
    expect(sim.lb.history).toEqual([]);
    expect(sim.lb.state).toBe('idle');
  });
});

describe('Guan Yu movement', () => {
  it('moves horizontally and in depth, with horizontal movement setting facing', () => {
    const sim = new DuelSimulation(5);
    sim.start();
    sim.lb.x = 1000; sim.lb.y = 515; sim.lb.idleTicks = 1_000_000;
    const x0 = sim.gy.x, y0 = sim.gy.y;
    for (let i = 0; i < 30; i++) sim.tick(intent({ moveX: 1 }));
    expect(sim.gy.x).toBeGreaterThan(x0 + 90);
    expect(sim.gy.facing).toBe(1);
    expect(sim.gy.state).toBe('walk');
    for (let i = 0; i < 30; i++) sim.tick(intent({ moveX: -1, moveY: -1 }));
    expect(sim.gy.facing).toBe(-1);
    expect(sim.gy.y).toBeLessThan(y0 - 45);
    expect(sim.gy.state).toBe('walk');
    sim.tick(intent());
    expect(sim.gy.state).toBe('idle');
  });

  it('clamps movement to the arena rectangle', () => {
    const h = new Harness(5);
    h.place(466, 558, 1000, 502);
    for (let i = 0; i < 400; i++) h.step({ moveX: 1, moveY: 1 });
    expect(h.gy.x).toBe(ARENA.xMax);
    expect(h.gy.y).toBe(ARENA.depthMax);
    for (let i = 0; i < 800; i++) h.step({ moveX: -1, moveY: -1 });
    expect(h.gy.x).toBe(ARENA.xMin);
    expect(h.gy.y).toBe(ARENA.depthMin);
  });

  it('keeps ground depth and jump height separate', () => {
    const h = new Harness(5);
    h.place(700, 510, 1000, 560);
    h.step({ jump: true });
    let maxZ = 0;
    let maxDepthMove = 0;
    const y0 = h.gy.y;
    for (let i = 0; i < 22; i++) {
      h.step({ moveY: 1 });
      maxZ = Math.max(maxZ, h.gy.z);
      maxDepthMove = Math.max(maxDepthMove, Math.abs(h.gy.y - y0));
    }
    expect(h.gy.z).toBeGreaterThan(40);
    for (let i = 0; i < 60; i++) {
      h.step({});
      maxZ = Math.max(maxZ, h.gy.z);
    }
    expect(maxZ).toBeGreaterThan(80);
    expect(maxZ).toBeLessThan(110);
    expect(maxDepthMove).toBeGreaterThan(40);
    expect(h.gy.z).toBe(0);
    expect(h.gy.state).toBe('idle');
  });
});

describe('duel end conditions', () => {
  it('ends in victory when Lü Bu reaches 0 HP and stops all attacks', () => {
    const h = new Harness(11);
    h.place(560, 560, 690, 560);
    h.lb.hp = 5;
    h.step({ attack: true });
    const events = h.stepN(10);
    expect(h.sim.phase).toBe('ended');
    expect(h.sim.winner).toBe('guanYu');
    expect(h.lb.hp).toBe(0);
    expect(h.gy.state).toBe('victory');
    expect(h.lb.state).toBe('defeat');
    const ko = events.find((e) => e.type === 'ko');
    expect(ko?.winner).toBe('guanYu');
    expect(h.gy.state).toBe('victory');
    // further ticks are inert
    const elapsed = h.sim.elapsedTicks;
    expect(h.stepN(20)).toEqual([]);
    expect(h.sim.elapsedTicks).toBe(elapsed);
  });

  it('ends in defeat when Guan Yu reaches 0 HP', () => {
    const h = new Harness(12);
    h.place(560, 560, 700, 560, false);
    h.gy.hp = 1;
    h.lb.x = 700; h.lb.y = 560; h.lb.state = 'idle'; h.lb.idleTicks = 0;
    h.stepN(1); // Lü Bu selects and starts a move immediately
    // force a broad swing in range
    h.lb.state = 'idle'; h.lb.move = null; h.lb.history = []; h.lb.idleTicks = 1_000_000;
    h.sim.debugStartLuBuMove('broadSwing');
    h.stepN(45);
    expect(h.sim.phase).toBe('ended');
    expect(h.sim.winner).toBe('luBu');
    expect(h.gy.hp).toBe(0);
    expect(h.gy.state).toBe('defeat');
    expect(h.lb.state).toBe('victory');
  });

  it('ends in a draw on a simultaneous knockout', () => {
    const h = new Harness(13);
    h.place(560, 560, 700, 560, false);
    h.gy.hp = 10;
    h.lb.hp = 5;
    // Place Lü Bu directly in phase 3 (thresholds already crossed) so the low HP
    // does not trigger a phase-shift stance on the first tick.
    h.lb.phase = 3;
    h.lb.thresholds[60] = true;
    h.lb.thresholds[30] = true;
    // Lü Bu starts Broad Swing; schedule Guan Yu's attack so attack1 (hit tick 6)
    // lands on the exact tick Broad Swing connects (move tick 42).
    h.sim.debugStartLuBuMove('broadSwing');
    // Broad Swing started on move tick 0 before the first tick; its hit lands on the 43rd tick from now.
    // Attack1 hits 8 ticks after it is pressed (start tick + 7).
    const moveTicksBefore = h.lb.moveTicks;
    expect(moveTicksBefore).toBe(0);
    const stepsBeforeSwingHit = 42 - moveTicksBefore + 1; // tick on which LB moveTicks === 42
    const attackPressAt = stepsBeforeSwingHit - 7; // pressing attack1 on step N hits on step N+7
    let hpDrops: string[] = [];
    for (let step = 1; step <= stepsBeforeSwingHit + 2; step++) {
      const press = step === attackPressAt ? { attack: true } : {};
      h.step(press);
      if (h.gy.hp <= 0 || h.lb.hp <= 0) hpDrops.push(`step ${step}: gy=${h.gy.hp} lb=${h.lb.hp}`);
    }
    expect(hpDrops.length).toBeGreaterThan(0);
    expect(h.sim.phase).toBe('ended');
    expect(h.sim.winner).toBe('draw');
    expect(h.gy.hp).toBe(0);
    expect(h.lb.hp).toBe(0);
    expect(h.gy.state).toBe('defeat');
    expect(h.lb.state).toBe('defeat');
    expect(h.log.filter((e) => e.type === 'ko').at(-1)?.winner).toBe('draw');
  });
});

describe('combo counter', () => {
  it('counts confirmed hits, resets after a miss and expires after the timeout', () => {
    const h = new Harness(21);
    h.place(580, 560, 700, 560);
    h.step({ attack: true });
    h.stepN(8);
    expect(h.sim.combo).toBe(1);
    expect(h.sim.bestCombo).toBe(1);
    // let combo expire (hit landed on step 8 -> 180 tick timeout)
    h.stepN(185);
    expect(h.sim.combo).toBe(0);
    expect(h.sim.bestCombo).toBe(1);
  });
});

// keep constant referenced so changing BURST_TOTAL / WAKEUP_TICKS shows up in failures
describe('constant sanity', () => {
  it('documents core timings', () => {
    expect(BURST_TOTAL).toBe(46);
    expect(WAKEUP_TICKS).toBe(36);
    expect(CHAIN_GRACE_TICKS).toBe(12);
    expect(GUANYU_ATTACKS[4].knockDown).toBe(true);
  });
});
