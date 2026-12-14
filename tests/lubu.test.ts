import { describe, expect, it } from 'vitest';
import { LUBU_MAX_HP,
  ARENA, LB_BROAD_DAMAGE, LB_BROAD_TOTAL, LB_BROAD_WINDUP, LB_GRAB_SUCCESS_TOTAL, LB_GRAB_MISS_TOTAL,
  LB_RUSH_DAMAGE, LB_RUSH_MAX_TICKS, LB_RUSH_RECOVERY, LB_RUSH_WINDUP, LB_SPIN_COOLDOWN, LB_SPIN_DAMAGE,
  LB_SPIN_TOTAL, LB_SPIN_WINDUP, LB_THROW_DAMAGE, LB_GUARD_TOTAL, WAKEUP_TICKS,
  PHASE_2_HP, PHASE_3_HP,
} from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import type { GuanYuState, LuBuMoveId } from '../src/game/sim/types';
import { Harness } from './helpers';

interface AiOpts {
  phase?: 1 | 2 | 3;
  gyX?: number;
  gyY?: number;
  lbX?: number;
  lbY?: number;
  gyState?: GuanYuState;
  closeTicks?: number;
  lastPlayerHitAt?: number;
  history?: LuBuMoveId[];
  guardReadyAt?: number;
  spinReadyAt?: number;
}

function chosenMove(sim: DuelSimulation): LuBuMoveId | null {
  const lb = sim.lb;
  return lb.state === 'guard' ? 'guard' : lb.move;
}

/** Call Lü Bu's candidate chooser directly for one decision. */
function aiChoice(seed: number, opts: AiOpts = {}): LuBuMoveId | null {
  const sim = new DuelSimulation(seed);
  sim.start();
  const lb = sim.lb;
  lb.x = opts.lbX ?? 700; lb.y = opts.lbY ?? 560; lb.facing = -1;
  lb.phase = opts.phase ?? 1;
  lb.thresholds[60] = lb.phase >= 2;
  lb.thresholds[30] = lb.phase >= 3;
  lb.history = opts.history ? [...opts.history] : [];
  lb.idleTicks = 1_000_000; lb.state = 'idle'; lb.move = null; lb.guardActive = false;
  lb.guardReadyAt = opts.guardReadyAt ?? 0;
  lb.spinReadyAt = opts.spinReadyAt ?? 0;
  lb.closeTicks = opts.closeTicks ?? 0;
  lb.lastPlayerHitAt = opts.lastPlayerHitAt ?? -999;
  sim.gy.x = opts.gyX ?? 580; sim.gy.y = opts.gyY ?? 560; sim.gy.state = opts.gyState ?? 'idle';
  const chooser = sim as unknown as { chooseLuBuAction(): boolean };
  const ok = chooser.chooseLuBuAction();
  if (!ok) return null;
  return chosenMove(sim);
}

function sampleChoices(n: number, opts: AiOpts, seedBase = 1000): LuBuMoveId[] {
  const out: LuBuMoveId[] = [];
  for (let i = 0; i < n; i++) {
    const id = aiChoice(seedBase + i, opts);
    if (id) out.push(id);
  }
  return out;
}

describe('Lü Bu move pool by phase', () => {
  it('phase 1 uses only Broad Swing, Guard and Rolling Rush', () => {
    const ids = sampleChoices(400, { phase: 1, gyX: 580, gyState: 'attack', closeTicks: 60, lastPlayerHitAt: 0 });
    expect(ids.length).toBeGreaterThan(380);
    expect(new Set(ids)).toEqual(new Set(['broadSwing', 'guard', 'rollingRush']));
    expect(ids).not.toContain('grab');
    expect(ids).not.toContain('spinningBreakaway');
  });

  it('phase 2 adds Grab at close range, but still no Spinning Breakaway', () => {
    const ids = sampleChoices(500, { phase: 2, gyX: 580, gyState: 'attack', closeTicks: 60 });
    expect(new Set(ids)).toEqual(new Set(['broadSwing', 'guard', 'rollingRush', 'grab']));
    expect(ids).not.toContain('spinningBreakaway');
    // grab requires close range: at 160px it never appears
    const far = sampleChoices(300, { phase: 2, gyX: 540, gyState: 'attack', closeTicks: 0 });
    expect(far).not.toContain('grab');
  });

  it('phase 3 adds Spinning Breakaway under pressure with a cooldown', () => {
    const pressured = sampleChoices(600, { phase: 3, gyX: 580, gyState: 'attack', closeTicks: 40 });
    expect(new Set(pressured)).toEqual(new Set(['broadSwing', 'guard', 'rollingRush', 'grab', 'spinningBreakaway']));
    // Not under pressure: Guan Yu idle and passive inside spin range -> no spin
    const calm = sampleChoices(400, { phase: 3, gyX: 580, gyState: 'idle', closeTicks: 10, lastPlayerHitAt: -999 });
    expect(calm).not.toContain('spinningBreakaway');
    expect(calm).toContain('grab');
    // On cooldown -> no spin
    const cooldown = sampleChoices(200, { phase: 3, gyX: 580, gyState: 'attack', closeTicks: 60, spinReadyAt: 500 });
    expect(cooldown).not.toContain('spinningBreakaway');
    // Out of range -> no spin even with pressure state
    const far = sampleChoices(200, { phase: 3, gyX: 450, gyState: 'attack', closeTicks: 60 });
    expect(far).not.toContain('spinningBreakaway');
  });

  it('never picks the same move three times in a row', () => {
    const sim = new DuelSimulation(31337);
    sim.start();
    const lb = sim.lb;
    lb.x = 700; lb.y = 560; lb.phase = 3; lb.thresholds[60] = true; lb.thresholds[30] = true;
    sim.gy.x = 580; sim.gy.y = 560; sim.gy.state = 'attack';
    lb.closeTicks = 50; lb.lastPlayerHitAt = 0; lb.idleTicks = 1_000_000;
    const chooser = sim as unknown as { chooseLuBuAction(): boolean };
    const seq: LuBuMoveId[] = [];
    for (let i = 0; i < 500; i++) {
      lb.state = 'idle'; lb.move = null; lb.moveTicks = 0; lb.ticks = 0; lb.guardActive = false;
      lb.guardReadyAt = 0; lb.spinReadyAt = 0; lb.rushRecoverStart = 0; lb.grabConnected = false; lb.connectedHit = false;
      lb.idleTicks = 1_000_000;
      if (!chooser.chooseLuBuAction()) break;
      const picked = chosenMove(sim);
      if (picked) seq.push(picked);
    }
    expect(seq.length).toBe(500);
    for (let i = 2; i < seq.length; i++) {
      const triple = seq[i] === seq[i - 1] && seq[i] === seq[i - 2];
      expect(triple, `triple ${seq[i]} at index ${i}`).toBe(false);
    }
    expect(new Set(seq).size).toBe(5);
  });

  it('shortens idle gaps as phases advance', () => {
    const sim = new DuelSimulation(4711);
    sim.start();
    const gapFn = sim as unknown as { lbGap(): number };
    const stats: Record<number, { min: number; max: number; avg: number }> = {};
    for (const phase of [1, 2, 3] as const) {
      sim.lb.phase = phase;
      const samples: number[] = [];
      for (let i = 0; i < 400; i++) samples.push(gapFn.lbGap());
      stats[phase] = {
        min: Math.min(...samples), max: Math.max(...samples),
        avg: samples.reduce((a, b) => a + b, 0) / samples.length,
      };
    }
    expect(stats[1].min).toBeGreaterThanOrEqual(54);
    expect(stats[1].max).toBeLessThanOrEqual(84);
    expect(stats[2].min).toBeGreaterThanOrEqual(42);
    expect(stats[2].max).toBeLessThanOrEqual(66);
    expect(stats[3].min).toBeGreaterThanOrEqual(24);
    expect(stats[3].max).toBeLessThanOrEqual(40);
    expect(stats[3].avg).toBeLessThan(stats[2].avg);
    expect(stats[2].avg).toBeLessThan(stats[1].avg);
  });
});

describe('Lü Bu Broad Swing', () => {
  it('telegraphs for 42 ticks, then hits at tick 42 for 14 damage and recovers until tick 84', () => {
    const h = new Harness(301);
    h.place(580, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    expect(h.sim.debugStartLuBuMove('broadSwing')).toBe(true);
    const tele = h.sim.events.at(-1);
    expect(tele).toMatchObject({ type: 'telegraph', fighter: 'luBu', move: 'broadSwing', ticks: LB_BROAD_WINDUP, dir: -1 });
    let hitAt = -1;
    let idleAt = -1;
    for (let step = 1; step <= 100; step++) {
      const ev = h.step({});
      if (hitAt < 0 && ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) hitAt = step;
      if (idleAt < 0 && h.lb.state === 'idle') idleAt = step;
    }
    expect(hitAt).toBe(LB_BROAD_WINDUP + 1);
    expect(idleAt).toBe(LB_BROAD_TOTAL);
    expect(h.gy.hp).toBe(100 - LB_BROAD_DAMAGE);
    expect(h.log.filter((e) => e.type === 'hit' && e.fighter === 'luBu')).toHaveLength(1);
  });

  it('misses when Guan Yu steps out of depth, moves out of reach, or stands behind Lü Bu at the warning', () => {
    // depth sidestep
    const h1 = new Harness(302);
    h1.place(580, 560 + 50, 700, 560, false);
    h1.pinLuBu(700, 560);
    h1.sim.debugStartLuBuMove('broadSwing');
    h1.stepN(LB_BROAD_WINDUP + 2);
    expect(h1.gy.hp).toBe(100);
    expect(h1.log.some((e) => e.type === 'miss' && e.fighter === 'luBu' && e.move === 'broadSwing')).toBe(true);
    // out of horizontal reach
    const h2 = new Harness(303);
    h2.place(500, 560, 700, 560, false);
    h2.pinLuBu(700, 560);
    h2.sim.debugStartLuBuMove('broadSwing');
    h2.stepN(LB_BROAD_WINDUP + 2);
    expect(h2.gy.hp).toBe(100);
    // behind Lü Bu at the hit tick
    const h3 = new Harness(304);
    h3.place(580, 560, 700, 560, false);
    h3.pinLuBu(700, 560);
    h3.sim.debugStartLuBuMove('broadSwing');
    h3.stepN(10);
    h3.gy.x = 820; h3.gy.y = 560;
    h3.stepN(LB_BROAD_WINDUP - 5);
    expect(h3.gy.hp).toBe(100);
  });
});

describe('Lü Bu Rolling Rush', () => {
  it('locks its direction when the warning begins, travels straight, hits once and recovers', () => {
    const h = new Harness(311);
    h.place(580, 560, 960, 560, false);
    h.sim.debugStartLuBuMove('rollingRush');
    expect(h.sim.events.at(-1)).toMatchObject({ type: 'telegraph', move: 'rollingRush', ticks: LB_RUSH_WINDUP, dir: -1 });
    // 380px gap -> contact when within 64px, at the 34th active tick => move tick 73 => step 74
    let hitStep = -1;
    let idleStep = -1;
    let rushStartX = 0, rushEndX = 0;
    for (let step = 1; step <= 140; step++) {
      const ev = h.step({});
      if (step === LB_RUSH_WINDUP + 1) rushStartX = h.lb.x;
      if (hitStep < 0 && ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) hitStep = step;
      if (idleStep < 0 && h.lb.state === 'idle') { idleStep = step; rushEndX = h.lb.x; }
    }
    expect(hitStep).toBe(LB_RUSH_WINDUP + 34); // step 74
    expect(h.gy.hp).toBe(100 - LB_RUSH_DAMAGE);
    expect(h.log.filter((e) => e.type === 'hit' && e.fighter === 'luBu')).toHaveLength(1);
    expect(idleStep).toBe(LB_RUSH_WINDUP + LB_RUSH_MAX_TICKS + LB_RUSH_RECOVERY); // 122
    expect(rushEndX).toBeCloseTo(960 - 336, 3);
    expect(rushEndX).toBeLessThan(rushStartX);
  });

  it('keeps rushing in the locked direction if Guan Yu crosses behind after the warning begins', () => {
    const h = new Harness(312);
    h.place(580, 560, 960, 560, false);
    h.sim.debugStartLuBuMove('rollingRush');
    expect(h.lb.moveDir).toBe(-1);
    h.stepN(5);
    // Guan Yu teleports behind Lü Bu's back mid-warning; the rush direction must stay locked to the left.
    h.gy.x = 1060; h.gy.y = 560;
    let rushEndX = 0, idleStep = -1;
    for (let step = 6; step <= 140; step++) {
      h.step({});
      if (idleStep < 0 && h.lb.state === 'idle') { idleStep = step; rushEndX = h.lb.x; }
    }
    expect(h.lb.moveDir === -1 || h.lb.move === null).toBe(true);
    expect(rushEndX).toBeCloseTo(960 - 336, 3);
    expect(h.gy.hp).toBe(100);
    expect(idleStep).toBe(122);
    expect(h.log.some((e) => e.type === 'miss' && e.fighter === 'luBu' && e.move === 'rollingRush')).toBe(true);
  });

  it('stops at the arena wall, recovers there and can be punished during the recovery', () => {
    const h = new Harness(313);
    h.place(144, 612, 236, 560, false); // Guan Yu in the left corner lane, out of depth reach (52 > 40)
    h.sim.debugStartLuBuMove('rollingRush');
    // wall 104px away -> 12 active ticks, then recovery
    let stepsToIdle = 0;
    for (let step = 1; step <= 130; step++) {
      h.step({});
      if (h.lb.state === 'idle') { stepsToIdle = step; break; }
    }
    expect(h.lb.x).toBe(ARENA.xMin);
    expect(stepsToIdle).toBe(40 + 12 + 46);
    expect(h.gy.hp).toBe(100);
    // punish during recovery: put Guan Yu in front of Lü Bu mid-recovery and hit
    const h2 = new Harness(314);
    h2.place(580, 615, 960, 560, false); // Guan Yu safely out of the rush lane
    h2.sim.debugStartLuBuMove('rollingRush');
    // wait until rush ends (step 40 + 36 = 76 moves; recovery begins at step 77)
    for (let step = 1; step <= 77; step++) h2.step({});
    expect(h2.lb.state).toBe('attack');
    expect(h2.lb.move).toBe('rollingRush');
    expect(h2.lb.x).toBeCloseTo(624, 3);
    expect(h2.gy.hp).toBe(100);
    h2.place(640, 560, 624, 560, false); // Guan Yu now in front (to the right) of Lü Bu, facing left
    h2.gy.facing = -1;
    h2.lb.facing = -1;
    h2.step({ attack: true });
    h2.stepN(9);
    expect(h2.lb.hp).toBe(LUBU_MAX_HP - 5);
    expect(h2.lb.state).toBe('attack'); // super armor: still recovering
  });
});

describe('Lü Bu Grab and Throw', () => {
  it('connects at tick 36, holds aloft, releases at tick 60 and applies 15 damage only once on landing', () => {
    const h = new Harness(321);
    h.place(600, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.sim.debugStartLuBuMove('grab');
    const events: { step: number; type: string; amount?: number }[] = [];
    let gyHpAtGrab = -1, gyHpAtRelease = -1;
    let grabStep = -1, releaseStep = -1, landStep = -1, idleStep = -1;
    let heldTicks = 0;
    for (let step = 1; step <= 110; step++) {
      const ev = h.step({});
      for (const e of ev) if (['grabConnect', 'grabMiss', 'throwRelease', 'throwLand', 'hit', 'land'].includes(e.type)) {
        events.push({ step, type: e.type, amount: e.amount });
      }
      if (grabStep < 0 && h.gy.state === 'grabbed') { grabStep = step; gyHpAtGrab = h.gy.hp; }
      if (h.gy.state === 'grabbed' && h.gy.z > 0) heldTicks++;
      if (releaseStep < 0 && h.gy.state === 'thrown') { releaseStep = step; gyHpAtRelease = h.gy.hp; }
      if (landStep < 0 && ev.some((e) => e.type === 'throwLand')) landStep = step;
      if (idleStep < 0 && h.lb.state === 'idle') idleStep = step;
    }
    expect(grabStep).toBe(37); // move tick 36 -> step 37
    expect(releaseStep).toBe(61); // move tick 60 -> step 61
    expect(gyHpAtGrab).toBe(100);
    expect(gyHpAtRelease).toBe(100); // no damage on grab or release
    expect(heldTicks).toBeGreaterThan(15);
    expect(landStep).toBeGreaterThan(releaseStep);
    expect(landStep).toBe(releaseStep + 22);
    expect(events.filter((e) => e.type === 'throwLand')).toEqual([{ step: landStep, type: 'throwLand', amount: LB_THROW_DAMAGE }]);
    expect(h.gy.hp).toBe(100 - LB_THROW_DAMAGE);
    expect(idleStep).toBe(LB_GRAB_SUCCESS_TOTAL); // step 94
    // Guan Yu is down after landing, then gets up with wake-up protection
    expect(h.gy.state).not.toBe('idle');
    h.stepUntil(() => h.gy.state === 'idle', 80);
    expect(h.gy.wakeupUntil).toBeGreaterThan(h.sim.now);
    expect(h.gy.hp).toBe(100 - LB_THROW_DAMAGE);
  });

  it('tracks Guan Yu into Lü Bu\'s hand while held and throws him in the facing direction', () => {
    const h = new Harness(322);
    h.place(600, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.sim.debugStartLuBuMove('grab');
    h.stepN(45);
    expect(h.gy.state).toBe('grabbed');
    expect(h.gy.x).toBeCloseTo(700 - 44, 3);
    expect(h.gy.y).toBe(560);
    expect(h.gy.z).toBe(46);
    h.stepN(16); // now at step 61: released
    expect(h.gy.state).toBe('thrown');
    expect(h.gy.kbVx).toBeLessThan(0); // thrown toward the left, the way Lü Bu faces
    expect(h.gy.facing).toBe(1); // Guan Yu now faces his attacker
    const xAtRelease = h.gy.x;
    h.stepN(22);
    expect(h.gy.x).toBeLessThan(xAtRelease - 80);
    expect(h.gy.state).toBe('down');
  });

  it('a missed grab (depth dodge) leaves Guan Yu free to move and attack during the whiff recovery', () => {
    const h = new Harness(323);
    h.place(600, 610, 700, 560, false); // 50px deeper than grab depth tolerance (40)
    h.pinLuBu(700, 560);
    h.sim.debugStartLuBuMove('grab');
    let ev = h.stepN(37); // steps 1..37; the grab attempt happens at move tick 36 (step 37)
    expect(ev.some((e) => e.type === 'grabMiss')).toBe(true);
    expect(h.lb.state).toBe('attack');
    expect(h.gy.state).not.toBe('grabbed');
    // Guan Yu is free: move toward Lü Bu and attack during the 34-tick whiff recovery
    for (let i = 0; i < 8; i++) h.step({ moveY: -1, moveX: 1 }); // steps 38..45
    expect(h.gy.state === 'walk' || h.gy.state === 'idle').toBe(true);
    expect(h.gy.y).toBeLessThan(610);
    h.step({ attack: true }); // step 46
    h.stepN(7); // steps 47..53: attack1 connects on step 53 while Lü Bu is still recovering
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 5);
    let idleStep = 0;
    for (let step = 54; step <= 90; step++) { h.step({}); if (h.lb.state === 'idle') { idleStep = step; break; } }
    expect(idleStep).toBe(LB_GRAB_MISS_TOTAL); // step 70
  });

  it('cannot grab an airborne Guan Yu: a missed jump-grab leaves him free and the whiff is punishable', () => {
    const h = new Harness(324);
    h.place(600, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.sim.debugStartLuBuMove('grab');
    h.step({ jump: true }); // step 1
    h.stepN(35); // step 36; airborne
    expect(h.gy.state).toBe('jump');
    const ev = h.step({}); // step 37: grab tick
    expect(ev.some((e) => e.type === 'grabMiss')).toBe(true);
    expect(h.gy.state).not.toBe('grabbed');
    // wait for landing then hit during the remaining whiff recovery
    for (let i = 0; i < 30 && !['idle', 'walk'].includes(h.gy.state); i++) h.step({});
    expect(h.gy.hp).toBe(100);
    h.step({ attack: true });
    h.stepN(8);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 5);
  });

  it('cannot grab through Dragon Burst protection: the burst then knocks Lü Bu out of the grab', () => {
    const h = new Harness(325);
    h.place(600, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.sim.debugStartLuBuMove('grab');
    // steps 1..27 idle; Burst starts on step 28 (now 27 -> protection until 55; grab tick is step 37)
    h.stepN(27);
    h.step({ burst: true });
    let grabMissAt = -1, burstHitAt = -1;
    for (let step = 29; step <= 75; step++) {
      const ev = h.step({});
      if (ev.some((e) => e.type === 'grabMiss')) grabMissAt = step;
      if (ev.some((e) => e.type === 'hit' && e.fighter === 'guanYu')) burstHitAt = step;
    }
    expect(grabMissAt).toBe(37);
    expect(burstHitAt).toBe(28 + 19); // Burst start step + hit tick 18 + 1
    expect(h.gy.hp).toBe(100 - 5);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 16);
    expect(h.gy.state).not.toBe('grabbed');
  });
});

describe('Lü Bu Spinning Breakaway', () => {
  it('winds up for 34 ticks, hits radially for 14 and knocks Guan Yu down, then recovers for a long window', () => {
    const h = new Harness(331);
    h.place(580, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.lb.phase = 3; h.lb.thresholds[60] = true; h.lb.thresholds[30] = true;
    h.sim.debugStartLuBuMove('spinningBreakaway');
    expect(h.sim.events.at(-1)).toMatchObject({ type: 'telegraph', move: 'spinningBreakaway', ticks: LB_SPIN_WINDUP });
    const events: { step: number; type: string }[] = [];
    let hitStep = -1, idleStep = -1;
    for (let step = 1; step <= 120; step++) {
      const ev = h.step({});
      for (const e of ev) if (e.type === 'hit' || e.type === 'knockdown') events.push({ step, type: e.type });
      if (hitStep < 0 && ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) hitStep = step;
      if (idleStep < 0 && h.lb.state === 'idle') idleStep = step;
    }
    expect(hitStep).toBe(LB_SPIN_WINDUP + 1); // step 35
    expect(idleStep).toBe(LB_SPIN_TOTAL); // step 110
    expect(h.log.filter((e) => e.type === 'hit' && e.fighter === 'luBu')).toHaveLength(1);
    expect(h.gy.hp).toBe(100 - LB_SPIN_DAMAGE);
    expect(h.lb.spinReadyAt).toBe((LB_SPIN_TOTAL - 1) + LB_SPIN_COOLDOWN); // started on tick 109 + 80
    expect(events.some((e) => e.type === 'knockdown')).toBe(true);
  });

  it('misses outside its radius or depth, and a jump clears the spin', () => {
    const cases: Array<{ name: string; setup: (h: Harness) => void }> = [
      { name: 'horizontal radius', setup: (h) => h.place(520, 560, 700, 560, false) }, // 180 > 150
      { name: 'depth radius', setup: (h) => h.place(580, 630, 700, 560, false) }, // 70 > 62
    ];
    for (const c of cases) {
      const h = new Harness(332);
      c.setup(h);
      h.pinLuBu(700, 560);
      h.lb.phase = 3; h.lb.thresholds[60] = true; h.lb.thresholds[30] = true;
      h.sim.debugStartLuBuMove('spinningBreakaway');
      h.stepN(LB_SPIN_WINDUP + 1);
      expect(h.gy.hp, c.name).toBe(100);
      expect(h.log.some((e) => e.type === 'miss' && e.move === 'spinningBreakaway'), c.name).toBe(true);
    }
    const hj = new Harness(333);
    hj.place(580, 560, 700, 560, false);
    hj.pinLuBu(700, 560);
    hj.lb.phase = 3; hj.lb.thresholds[60] = true; hj.lb.thresholds[30] = true;
    hj.sim.debugStartLuBuMove('spinningBreakaway');
    hj.stepN(3);
    hj.step({ jump: true }); // jump starts on step 4; spin hit lands at step 35 (31 physics ticks -> z ~= 64 > 52)
    hj.stepN(36);
    expect(hj.gy.hp).toBe(100);
    expect(hj.log.some((e) => e.type === 'miss' && e.move === 'spinningBreakaway')).toBe(true);
  });

  it('leaves a long recovery that Guan Yu can punish after getting up', () => {
    const h = new Harness(334);
    h.place(580, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.lb.phase = 3; h.lb.thresholds[60] = true; h.lb.thresholds[30] = true;
    h.sim.debugStartLuBuMove('spinningBreakaway');
    // spin hits at step 35; Guan Yu lands, lies, gets up and can act again from step 94
    let hitStep = -1, landedStep = -1, actionableStep = -1;
    for (let step = 1; step <= 130; step++) {
      h.step({});
      if (hitStep < 0 && h.gy.state === 'launched') hitStep = step;
      if (hitStep >= 0 && landedStep < 0 && h.gy.state === 'down') landedStep = step;
      if (landedStep >= 0 && (h.gy.state === 'idle' || h.gy.state === 'walk')) { actionableStep = step; break; }
    }
    expect(hitStep).toBe(35);
    expect(landedStep).toBe(48);
    expect(actionableStep).toBe(94);
    expect(h.gy.hp).toBe(100 - LB_SPIN_DAMAGE);
    // Lü Bu is still in recovery (until step 110). Attack now: hit lands 7 ticks after the press.
    h.gy.x = 580; h.gy.y = 560; h.gy.facing = 1;
    h.step({ attack: true });
    const ev = h.stepN(8);
    expect(ev.some((e) => e.type === 'hit' && e.fighter === 'guanYu')).toBe(true);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 5);
    expect(h.lb.state).toBe('attack'); // super armor, still in spin recovery
  });
});

describe('Lü Bu phase thresholds', () => {
  it('triggers phase 2 exactly once at 60% HP and phase 3 exactly once at 30% HP, with a 30-tick stance', () => {
    const P2 = PHASE_2_HP;
    const P3 = PHASE_3_HP;
    expect(P2).toBeLessThan(LUBU_MAX_HP);
    expect(P3).toBeLessThan(P2);
    const h = new Harness(341);
    h.place(580, 560, 700, 560);
    h.lb.hp = P2 + 2;
    h.step({ attack: true }); // step 1
    h.step({ attack: true }); // step 2: queue attack2
    h.stepN(6); // steps 3..8: attack1 lands on step 8
    expect(h.lb.hp).toBe(P2 - 3);
    expect(h.lb.phase).toBe(2);
    expect(h.lb.thresholds).toEqual({ 60: true, 30: false });
    // The threshold hit staggers Lü Bu first; the phase stance is queued and starts once he is neutral.
    expect(h.lb.state).toBe('hit');
    expect(h.lb.pendingPhaseShift).toBe(true);
    expect(h.log.filter((e) => e.type === 'phase')).toEqual([
      expect.objectContaining({ type: 'phase', fighter: 'luBu', phase: 2, amount: 1 }),
    ]);
    // Stagger spans steps 9..24, phase stance steps 25..54 (30 ticks), then idle.
    h.stepN(16); // step 24
    expect(h.lb.state).toBe('idle');
    h.stepN(1); // step 25
    expect(h.lb.state).toBe('phaseShift');
    expect(h.lb.pendingPhaseShift).toBe(false);
    // A queued chain follow-up lands during the stance: damage applies, super armor holds, no new phase event.
    h.stepN(6); // step 31: attack2 hits
    expect(h.lb.hp).toBe(P2 - 8);
    expect(h.lb.phase).toBe(2);
    expect(h.lb.state).toBe('phaseShift');
    h.stepN(24); // step 55: stance ended on step 54
    expect(h.lb.state).toBe('idle');
    expect(h.log.filter((e) => e.type === 'phase')).toHaveLength(1);
    // second threshold: drop Lü Bu just above the 30% threshold. J pressed on step 56 is still inside
    // the post-attack2 grace window, so it continues the chain with attack 3 (6 damage, hit tick 9 -> step 66).
    h.lb.hp = P3 + 2;
    h.step({ attack: true }); // step 56
    h.stepN(10); // steps 57..66: attack3 lands (P3+2 -> P3-4)
    expect(h.lb.hp).toBe(P3 - 4);
    expect(h.lb.phase).toBe(3);
    expect(h.lb.thresholds).toEqual({ 60: true, 30: true });
    const phases = h.log.filter((e) => e.type === 'phase');
    expect(phases).toHaveLength(2);
    expect(phases[1]).toMatchObject({ phase: 3, amount: 2 });
    expect(h.lb.state).toBe('hit');
    expect(h.lb.pendingPhaseShift).toBe(true);
    // attack3 staggers for 18 ticks (steps 67..84), phase-3 stance steps 85..114, idle from step 115
    h.stepN(19); // step 85
    expect(h.lb.state).toBe('phaseShift');
    h.stepN(30); // step 115
    expect(h.lb.state).toBe('idle');
    // additional hits never fire the phase event again
    h.lb.hp = P3 - 20;
    h.step({ attack: true }); // step 116
    h.stepN(9); // hit lands on step 123
    expect(h.lb.hp).toBe(P3 - 25);
    expect(h.log.filter((e) => e.type === 'phase')).toHaveLength(2);
    expect(h.lb.phase).toBe(3);
  });

  it('crossing both thresholds with one hit jumps straight to phase 3 and marks both thresholds', () => {
    const P3 = PHASE_3_HP;
    const h = new Harness(342);
    h.place(580, 560, 700, 560);
    h.step({ attack: true }); // step 1: attack1 starts
    h.stepN(6); // steps 2..7: attack1 runs its startup
    // Set the HP atomically just before the hit tick so the same hit crosses 60% and 30% together.
    h.lb.hp = P3 + 2;
    h.lb.phase = 1;
    h.lb.thresholds[60] = false;
    h.lb.thresholds[30] = false;
    const hitEvents = h.step({}); // step 8: attack1 lands (P3+2 -> P3-3)
    expect(hitEvents.some((e) => e.type === 'hit')).toBe(true);
    expect(h.lb.hp).toBe(P3 - 3);
    expect(h.lb.phase).toBe(3);
    expect(h.lb.thresholds).toEqual({ 60: true, 30: true });
    const phases = h.log.filter((e) => e.type === 'phase');
    expect(phases).toHaveLength(1);
    expect(phases[0]).toMatchObject({ phase: 3, amount: 1 });
    expect(h.lb.pendingPhaseShift).toBe(true); // staggered first
    h.stepN(16); // steps 9..24: stagger ends
    expect(h.lb.state).toBe('idle');
    h.stepN(1); // step 25: stance starts
    expect(h.lb.state).toBe('phaseShift');
    h.stepN(30); // steps 26..55: 30-tick stance ends on step 55? end at step 54 -> idle
    expect(h.lb.state).toBe('idle');
    expect(h.lb.phase).toBe(3);
    expect(h.lb.idleTicks).toBeGreaterThanOrEqual(24);
    expect(h.lb.idleTicks).toBeLessThanOrEqual(40);
    expect(h.log.filter((e) => e.type === 'phase')).toHaveLength(1);
  });

  it('cancels an in-progress move into the phase stance when the threshold is crossed mid-windup', () => {
    const h = new Harness(343);
    h.place(580, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.lb.hp = PHASE_2_HP + 2;
    h.sim.debugStartLuBuMove('broadSwing');
    h.step({ attack: true });
    h.stepN(8); // attack1 lands on step 8 during the Broad Swing windup
    expect(h.lb.hp).toBe(PHASE_2_HP - 3);
    expect(h.lb.phase).toBe(2);
    expect(h.lb.state).toBe('phaseShift');
    expect(h.lb.move).toBeNull();
    // the cancelled Broad Swing never hits
    h.stepN(50);
    expect(h.gy.hp).toBe(100);
  });

  it('queues the phase stance until after a knockdown + get-up when the threshold is crossed by the knockdown hit', () => {
    const h = new Harness(344);
    h.place(580, 560, 700, 560);
    // P3+19 -> +14 -> +9 -> +3 -> P3-7: the fourth (knockdown) hit crosses the 30% threshold.
    const startHp = PHASE_3_HP + 19;
    h.lb.hp = startHp;
    h.lb.phase = 2;
    h.lb.thresholds[60] = true;
    h.step({ attack: true }); // step 1
    h.step({ attack: true }); // step 2: queue attack2
    h.stepN(28); // through step 30
    h.step({ attack: true }); // step 31: attack2 lands, queue attack3
    h.stepN(28); // through step 59
    h.step({ attack: true }); // step 60: queue attack4
    let hit4Step = -1;
    let phaseEventStep = -1;
    const seen: string[] = [];
    let enteredPhaseShiftAfterGetup = false;
    let wasGetup = false;
    for (let step = 61; step <= 230; step++) {
      const ev = h.step({});
      if (hit4Step < 0 && ev.some((e) => e.type === 'hit' && e.move === 'attack4')) hit4Step = step;
      if (phaseEventStep < 0 && ev.some((e) => e.type === 'phase')) phaseEventStep = step;
      if (seen.at(-1) !== h.lb.state) seen.push(h.lb.state);
      if (h.lb.state === 'getup') wasGetup = true;
      if (wasGetup && h.lb.state === 'phaseShift') { enteredPhaseShiftAfterGetup = true; break; }
    }
    expect(hit4Step).toBe(89);
    expect(phaseEventStep).toBe(89);
    expect(h.lb.hp).toBe(startHp - 26);
    expect(h.lb.hp).toBeLessThanOrEqual(PHASE_3_HP);
    expect(h.lb.phase).toBe(3);
    expect(h.lb.thresholds).toEqual({ 60: true, 30: true });
    expect(h.log.filter((e) => e.type === 'phase')).toHaveLength(1);
    expect(seen).toEqual(expect.arrayContaining(['launched', 'down', 'getup', 'idle', 'phaseShift']));
    expect(seen.indexOf('phaseShift')).toBeGreaterThan(seen.indexOf('getup'));
    expect(enteredPhaseShiftAfterGetup).toBe(true);
    // stance then returns to idle after 30 ticks with a phase-3 idle gap queued
    h.stepN(30);
    expect(h.lb.state).toBe('idle');
    expect(h.lb.idleTicks).toBeGreaterThanOrEqual(24);
    expect(h.lb.idleTicks).toBeLessThanOrEqual(40);
  });

  it('phase-shift stance has super armor against light hits; wake-up protection covers 36 ticks after get-up', () => {
    const h = new Harness(345);
    h.place(580, 560, 700, 560);
    h.lb.hp = PHASE_2_HP + 2;
    h.step({ attack: true });
    h.stepN(8); // hit lands, staggers, queues the phase stance
    expect(h.lb.state).toBe('hit');
    h.stepN(17); // stagger ends, stance begins
    expect(h.lb.state).toBe('phaseShift');
    expect(h.lb.idleTicks).toBe(0);
    h.step({ attack: true });
    h.stepN(8);
    expect(h.lb.hp).toBe(PHASE_2_HP - 8);
    expect(h.lb.state).toBe('phaseShift'); // super armor: not staggered, stance not cancelled
    expect(WAKEUP_TICKS).toBe(36);
  });
});

describe('Lü Bu guard (state machine)', () => {
  it('raises for 6 ticks, blocks for ticks 6..47, lowers until 62, then cools down for 90 ticks', () => {
    const h = new Harness(351);
    h.place(580, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    expect(h.sim.debugStartLuBuMove('guard')).toBe(true);
    expect(h.sim.events.some((e) => e.type === 'guardStart')).toBe(true);
    expect(h.lb.state).toBe('guard');
    h.stepN(5); // ticks 0..4 processed -> now at t=5, guardActive false
    expect(h.lb.guardActive).toBe(false);
    h.step({}); // t=5 -> guardActive = (5>=6) false
    expect(h.lb.guardActive).toBe(false);
    h.step({}); // t=6 -> true
    expect(h.lb.guardActive).toBe(true);
    h.stepN(41); // t=7..47
    expect(h.lb.guardActive).toBe(true);
    h.step({}); // t=48 -> false
    expect(h.lb.guardActive).toBe(false);
    h.stepN(12); // t=49..60
    expect(h.lb.state).toBe('guard');
    h.step({}); // t=61 -> guard ends (62 ticks total)
    expect(h.lb.state).toBe('idle');
    expect(h.lb.guardReadyAt).toBeGreaterThan(h.sim.now);
    expect(h.lb.guardReadyAt - (h.sim.now - 1)).toBe(90);
    expect(h.log.filter((e) => e.type === 'guardEnd')).toHaveLength(1);
    expect(LB_GUARD_TOTAL).toBe(62);
  });
});
