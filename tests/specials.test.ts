import { describe, expect, it } from 'vitest';
import { LUBU_MAX_HP,
  BURST_COST, BURST_DAMAGE, BURST_HIT_TICK, BURST_TOTAL, DASH_TICKS, JUMP_KICK_DAMAGE,
  RUSH_ACTIVE_END, RUSH_DAMAGE, RUSH_TOTAL,
} from '../src/game/constants';
import { Harness } from './helpers';

describe('Dash and Shoulder Rush', () => {
  it('double-tap dash moves quickly in the tapped direction, sets facing and ends after DASH_TICKS', () => {
    const h = new Harness(201);
    h.place(400, 560, 1000, 505);
    const x0 = h.gy.x;
    h.step({ dash: 1 });
    expect(h.gy.state).toBe('dash');
    expect(h.gy.facing).toBe(1);
    let ticks = 1;
    while (h.gy.state === 'dash' && ticks < 40) { h.step(); ticks++; }
    expect(ticks).toBe(DASH_TICKS + 1);
    expect(h.gy.x - x0).toBeCloseTo(640 * DASH_TICKS / 60, 3);
    expect(h.gy.state).toBe('idle');
    // left dash flips facing and travels left
    const x1 = h.gy.x;
    h.step({ dash: -1 });
    h.stepN(DASH_TICKS);
    expect(h.gy.facing).toBe(-1);
    expect(x1 - h.gy.x).toBeCloseTo(640 * DASH_TICKS / 60, 3);
  });

  it('J during a dash performs a Shoulder Rush that hits once for 8 damage and recovers', () => {
    const h = new Harness(202);
    h.place(430, 560, 540, 560); // 110px gap
    h.step({ dash: 1 });
    h.step({ attack: true });
    expect(h.gy.state).toBe('rush');
    let hitStep = 0;
    const hits: number[] = [];
    let prevHp = h.lb.hp;
    for (let step = 2; step <= 40; step++) {
      const ev = h.step({});
      if (h.lb.hp < prevHp) { hits.push(step); prevHp = h.lb.hp; hitStep = step; }
      if (ev.some((e) => e.type === 'block')) throw new Error('unexpected block');
    }
    expect(hits).toHaveLength(1);
    expect(hitStep).toBeGreaterThan(3);
    expect(LUBU_MAX_HP - h.lb.hp).toBe(RUSH_DAMAGE);
    expect(h.sim.combo).toBe(1);
    expect(h.gy.state).toBe('idle');
    expect(h.gy.rushResolved).toBe(true);
    // stopped moving after connecting
    expect(h.gy.x).toBeLessThan(700);
  });

  it('Shoulder Rush whiffs when Lü Bu sidesteps in depth; the miss breaks the combo and the rush recovers', () => {
    const h = new Harness(203);
    h.place(430, 560, 560, 560);
    // establish a combo first by hitting once? Simpler: check the miss resets any combo.
    h.sim.combo = 3; h.sim.bestCombo = 3;
    h.lb.y = 620; // 60px deeper than Guan Yu (> 42 depth reach)
    h.pinLuBu(560, 620);
    h.step({ dash: 1 });
    h.step({ attack: true });
    const events = h.stepN(RUSH_TOTAL - 2);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.sim.combo).toBe(0);
    expect(events.some((e) => e.type === 'miss' && e.move === 'shoulderRush')).toBe(true);
    h.stepN(12);
    expect(h.gy.state).toBe('idle');
  });

  it('a blocked Shoulder Rush deals no damage and breaks the chain/combo', () => {
    const h = new Harness(204);
    h.place(430, 560, 560, 560);
    const lb = h.lb;
    lb.state = 'guard'; lb.move = 'guard'; lb.ticks = 10; lb.facing = -1; lb.idleTicks = 1_000_000;
    h.pinLuBu(560, 560);
    h.sim.combo = 2;
    h.step({ dash: 1 });
    h.step({ attack: true });
    const events = h.stepN(12);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(events.some((e) => e.type === 'block' && e.move === 'shoulderRush')).toBe(true);
    expect(h.sim.combo).toBe(0);
    expect(h.gy.state).toBe('rush'); // recovery continues
  });

  it('rush active window ends by tick ' + RUSH_ACTIVE_END + ' and total rush state is ' + RUSH_TOTAL + ' ticks', () => {
    const h = new Harness(205);
    h.place(430, 560, 1000, 600);
    h.pinLuBu(1000, 600);
    h.step({ dash: 1 });
    h.step({ attack: true }); // rush starts here (state ticks 0)
    const xStart = h.gy.x;
    let ticks = 0;
    while (h.gy.state === 'rush' && ticks < 60) { h.step(); ticks++; }
    expect(ticks).toBe(RUSH_TOTAL);
    // 15 active ticks at 520 px/s
    expect(h.gy.x - xStart).toBeCloseTo(520 * (RUSH_ACTIVE_END - 3) / 60, 3);
  });
});

describe('Jump and Jump Kick', () => {
  it('K jumps in place with a ~0.66s air time, lands into a short landing state, then returns to idle', () => {
    const h = new Harness(211);
    h.place(400, 560, 1000, 505);
    const y0 = h.gy.y;
    h.step({ jump: true });
    expect(h.gy.state).toBe('jump');
    let maxZ = 0;
    let airTicks = 0;
    while (h.gy.state === 'jump' && airTicks < 80) { h.step(); maxZ = Math.max(maxZ, h.gy.z); airTicks++; }
    expect(maxZ).toBeGreaterThan(90);
    expect(maxZ).toBeLessThan(100);
    expect(airTicks).toBeGreaterThan(36);
    expect(airTicks).toBeLessThan(44);
    expect(h.gy.state).toBe('land');
    expect(h.gy.y).toBe(y0);
    expect(h.log.filter((e) => e.type === 'jump')).toHaveLength(1);
    expect(h.log.filter((e) => e.type === 'land')).toHaveLength(1);
    h.stepN(7);
    expect(h.gy.state).toBe('idle');
  });

  it('J while airborne performs a stationary jump kick that hits once for 9 damage', () => {
    const h = new Harness(212);
    h.place(560, 560, 670, 560); // 110px gap, within 112 reach
    h.step({ jump: true });
    h.stepN(3);
    h.step({ attack: true });
    expect(h.gy.state).toBe('jumpKick');
    const xAtKick = h.gy.x;
    let hits = 0;
    let prevHp = h.lb.hp;
    for (let i = 0; i < 60 && h.gy.state !== 'idle'; i++) {
      h.step({});
      if (h.lb.hp < prevHp) { hits++; prevHp = h.lb.hp; }
    }
    expect(hits).toBe(1);
    expect(LUBU_MAX_HP - h.lb.hp).toBe(JUMP_KICK_DAMAGE);
    expect(h.gy.x).toBe(xAtKick); // stationary kick
    expect(h.gy.state).toBe('idle');
    expect(h.sim.combo).toBe(1);
  });

  it('a moving jump kick carries momentum and can connect from beyond stationary reach', () => {
    const h = new Harness(213);
    h.place(520, 560, 660, 560); // 140px: out of stationary kick reach at kick start, close enough with momentum
    h.step({ jump: true, moveX: 1 });
    h.step({ moveX: 1 });
    h.step({ moveX: 1 });
    h.step({ attack: true, moveX: 1 });
    expect(h.gy.state).toBe('jumpKick');
    const xAtKick = h.gy.x;
    for (let i = 0; i < 40 && h.gy.state !== 'idle'; i++) h.step({ moveX: 1 });
    expect(h.gy.x).toBeGreaterThan(xAtKick + 15);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - JUMP_KICK_DAMAGE);
  });

  it('a whiffed jump kick breaks the combo and does no damage', () => {
    const h = new Harness(214);
    h.place(400, 560, 900, 560);
    h.sim.combo = 2; h.sim.bestCombo = 2; h.sim.comboTimerUntil = 9999;
    h.step({ jump: true });
    h.stepN(3);
    h.step({ attack: true });
    for (let i = 0; i < 60 && h.gy.state !== 'idle'; i++) h.step({});
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.sim.combo).toBe(0);
    expect(h.log.some((e) => e.type === 'miss' && e.move === 'jumpKick')).toBe(true);
  });

  it('a blocked jump kick deals no damage and ends the attack', () => {
    const h = new Harness(215);
    h.place(560, 560, 670, 560);
    const lb = h.lb;
    lb.state = 'guard'; lb.move = 'guard'; lb.ticks = 5; lb.facing = -1; lb.idleTicks = 1_000_000;
    h.pinLuBu(670, 560);
    h.step({ jump: true });
    h.stepN(3);
    h.step({ attack: true });
    const events: string[] = [];
    for (let i = 0; i < 45 && h.gy.state !== 'idle'; i++) events.push(...h.step({}).map((e) => e.type + ':' + (e.move ?? '')));
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(events).toContain('block:jumpKick');
  });

  it('jump height clears Lü Bu ground attacks: Broad Swing misses an airborne Guan Yu', () => {
    const h = new Harness(216);
    h.place(560, 560, 700, 560, false);
    h.pinLuBu(700, 560);
    h.sim.debugStartLuBuMove('broadSwing');
    // Broad Swing connects at move tick 42 -> step 43. Jump on step 34 so Guan Yu is
    // 9 physics ticks into the jump (z ~= 64.3 > 62) when the swing lands.
    for (let step = 1; step <= 33; step++) h.step({});
    h.step({ jump: true });
    let hit = false;
    for (let step = 35; step <= 46; step++) {
      const ev = h.step({});
      if (ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) hit = true;
    }
    expect(hit).toBe(false);
    expect(h.gy.hp).toBe(100);
    expect(h.log.some((e) => e.type === 'miss' && e.fighter === 'luBu' && e.move === 'broadSwing')).toBe(true);
  });
});

describe('Dragon Burst (J + K)', () => {
  it('is a protected spinning strike: hits once for 16, costs 5 HP once and knocks Lü Bu down', () => {
    const h = new Harness(221);
    h.place(580, 560, 700, 560);
    h.step({ burst: true });
    expect(h.gy.state).toBe('burst');
    expect(h.log.filter((e) => e.type === 'burst')).toHaveLength(1);
    let gyDrops = 0;
    let lbDrops = 0;
    let prevGy = h.gy.hp, prevLb = h.lb.hp;
    let hitStep = 0, costStep = 0;
    for (let step = 2; step <= 1 + BURST_TOTAL + 4; step++) {
      h.step({});
      if (h.gy.hp < prevGy) { gyDrops++; costStep = step; expect(prevGy - h.gy.hp).toBe(BURST_COST); prevGy = h.gy.hp; }
      if (h.lb.hp < prevLb) { lbDrops++; hitStep = step; expect(prevLb - h.lb.hp).toBe(BURST_DAMAGE); prevLb = h.lb.hp; }
    }
    expect(lbDrops).toBe(1);
    expect(gyDrops).toBe(1);
    // burst starts on step 1 (tick 0), hit tick 18 is processed on step 20
    expect(hitStep).toBe(1 + BURST_HIT_TICK + 1);
    expect(costStep).toBe(hitStep);
    expect(h.gy.hp).toBe(100 - BURST_COST);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - BURST_DAMAGE);
    expect(h.sim.combo).toBe(1);
    expect(h.log.some((e) => e.type === 'knockdown' && e.fighter === 'luBu')).toBe(true);
    expect(h.gy.state).toBe('idle');
  });

  it('never drops Guan Yu below 1 HP when the burst hits', () => {
    for (const hp of [5, 4, 3, 2, 1]) {
      const h = new Harness(222);
      h.place(580, 560, 700, 560);
      h.gy.hp = hp;
      h.step({ burst: true });
      h.stepN(BURST_HIT_TICK + 1);
      expect(h.lb.hp).toBe(LUBU_MAX_HP - BURST_DAMAGE);
      expect(h.gy.hp).toBe(Math.max(1, hp - BURST_COST));
      expect(h.gy.hp).toBeGreaterThanOrEqual(1);
    }
  });

  it('costs nothing on a miss (and breaks the combo)', () => {
    const h = new Harness(223);
    h.place(300, 560, 900, 560);
    h.sim.combo = 3; h.sim.comboTimerUntil = 9999;
    h.step({ burst: true });
    const events = h.stepN(BURST_TOTAL);
    expect(h.gy.hp).toBe(100);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.sim.combo).toBe(0);
    expect(events.some((e) => e.type === 'miss' && e.move === 'dragonBurst')).toBe(true);
    expect(events.some((e) => e.type === 'burstCost')).toBe(false);
  });

  it('costs nothing when blocked, deals no damage, and breaks the combo', () => {
    const h = new Harness(224);
    h.place(580, 560, 700, 560);
    const lb = h.lb;
    lb.state = 'guard'; lb.move = 'guard'; lb.ticks = 10; lb.facing = -1; lb.idleTicks = 1_000_000;
    h.pinLuBu(700, 560);
    h.sim.combo = 2; h.sim.comboTimerUntil = 9999;
    h.step({ burst: true });
    const events = h.stepN(30);
    expect(h.gy.hp).toBe(100);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.sim.combo).toBe(0);
    expect(events.some((e) => e.type === 'block' && e.move === 'dragonBurst')).toBe(true);
    expect(events.some((e) => e.type === 'burstCost')).toBe(false);
    expect(h.gy.state).toBe('burst'); // still recovering at tick 30
  });

  it('grants brief protection: a Broad Swing landing during the Burst misses and does no damage', () => {
    const h = new Harness(225);
    h.place(580, 560, 700, 560, false);
    h.sim.debugStartLuBuMove('broadSwing'); // hit at step 43 (now = 42)
    // Burst starts at step 24: protection runs until tick 23 + 28 = 51 > 42; Burst hits on step 43.
    h.stepN(23);
    h.step({ burst: true });
    let burstHit = false;
    let swingHit = false;
    for (let step = 25; step <= 45; step++) {
      const ev = h.step({});
      if (ev.some((e) => e.type === 'hit' && e.fighter === 'guanYu')) burstHit = true;
      if (ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) swingHit = true;
    }
    expect(burstHit).toBe(true);
    expect(swingHit).toBe(false);
    expect(h.gy.hp).toBe(100 - BURST_COST); // only the landed Dragon Burst cost applies
    expect(h.lb.hp).toBe(LUBU_MAX_HP - BURST_DAMAGE);
    expect(h.log.some((e) => e.type === 'miss' && e.fighter === 'luBu' && e.move === 'broadSwing')).toBe(true);
  });

  it('protection expires before the burst recovery ends, so a late Rolling Rush still lands', () => {
    const h = new Harness(226);
    h.place(580, 560, 960, 560, false);
    // Rolling Rush from x=960 toward Guan Yu (380px gap): contact when within 64px, at
    // move tick 73 (step 74). The whiffed Burst (out of range) is unprotected by then.
    h.sim.debugStartLuBuMove('rollingRush');
    h.step({ burst: true }); // protection until tick 0 + 28 = 28; Burst misses at tick 19 (LB is far away)
    let gyFirstHitAt = -1;
    let lbHpAtHit = -1;
    for (let step = 2; step <= 85; step++) {
      const ev = h.step({});
      if (gyFirstHitAt < 0 && ev.some((e) => e.type === 'hit' && e.fighter === 'luBu')) {
        gyFirstHitAt = step;
        lbHpAtHit = h.lb.hp;
      }
    }
    expect(lbHpAtHit).toBe(LUBU_MAX_HP); // burst never touched Lü Bu
    expect(gyFirstHitAt).toBeGreaterThan(28); // well after the protection window ended
    expect(h.gy.hp).toBe(100 - 13);
    expect(h.gy.state).toBe('hit');
  });
});
