import { describe, expect, it } from 'vitest';
import { LUBU_MAX_HP, CHAIN_GRACE_TICKS, WAKEUP_TICKS } from '../src/game/constants';
import { GUANYU_ATTACKS } from '../src/game/sim/moves';
import { Harness } from './helpers';

/** Press J once per listed step (1-based) while counting ticks. */
function chainRun(h: Harness, pressSteps: number[], totalSteps: number) {
  const hits: { step: number; damage: number; move: string }[] = [];
  let prevHp = h.lb.hp;
  for (let step = 1; step <= totalSteps; step++) {
    const ev = h.step({ attack: pressSteps.includes(step) });
    if (h.lb.hp < prevHp) {
      const hitEv = ev.find((e) => e.type === 'hit');
      hits.push({ step, damage: prevHp - h.lb.hp, move: hitEv?.move ?? '?' });
      prevHp = h.lb.hp;
    }
  }
  return hits;
}

describe('Guan Yu four-hit chain', () => {
  it('lands exactly four confirmed hits at the configured hit ticks, ending in a knockdown', () => {
    const h = new Harness(101);
    h.place(580, 560, 700, 560);
    // Press at step 1, then queue follow-ups during each attack.
    const hits = chainRun(h, [1, 5, 25, 49], 90);
    expect(hits.map((x) => x.damage)).toEqual([5, 5, 6, 10]);
    expect(hits.map((x) => x.move)).toEqual(['attack1', 'attack2', 'attack3', 'attack4']);
    // attack1 starts on step 1, hit tick 6 -> step 8; then durations 22, 24, 28 accumulate
    const t1 = 8;
    const t2 = t1 + GUANYU_ATTACKS[1].ticks - GUANYU_ATTACKS[1].hitTick + GUANYU_ATTACKS[2].hitTick;
    const t3 = t2 + GUANYU_ATTACKS[2].ticks - GUANYU_ATTACKS[2].hitTick + GUANYU_ATTACKS[3].hitTick;
    const t4 = t3 + GUANYU_ATTACKS[3].ticks - GUANYU_ATTACKS[3].hitTick + GUANYU_ATTACKS[4].hitTick;
    expect(hits.map((x) => x.step)).toEqual([t1, t2, t3, t4]);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 26);
    expect(h.sim.combo).toBe(4);
    expect(h.sim.bestCombo).toBe(4);
    // The fourth hit launches Lü Bu into a knockdown
    expect(h.lb.state).toBe('launched');
    expect(h.log.some((e) => e.type === 'knockdown' && e.fighter === 'luBu')).toBe(true);
    // chain resets after the finisher
    expect(h.gy.chainStep).toBe(0);
  });

  it('deals damage once per attack window even when J is mashed', () => {
    const h = new Harness(102);
    h.place(580, 560, 700, 560);
    let prevHp = h.lb.hp;
    const damageSteps: number[] = [];
    for (let step = 1; step <= 140; step++) {
      h.step({ attack: step % 3 === 1 });
      if (h.lb.hp < prevHp) {
        damageSteps.push(step);
        prevHp = h.lb.hp;
      }
    }
    // mashing queues only one follow-up per attack and stops after the 4th hit
    expect(damageSteps.slice(0, 4)).toHaveLength(4);
    expect(new Set(damageSteps.slice(0, 4)).size).toBe(4);
    // after the knockdown the mashed presses whiff on the invulnerable body
    const hitsAfterDown = h.log.filter((e) => e.type === 'hit' && e.fighter === 'guanYu');
    expect(hitsAfterDown.length).toBe(4);
  });

  it('breaks the chain on a miss and restarts from the first attack', () => {
    const h = new Harness(103);
    // Lü Bu far out of reach
    h.place(300, 560, 900, 560);
    h.step({ attack: true });
    h.stepN(8);
    expect(h.gy.attackResolved).toBe(true);
    expect(h.gy.attackStep).toBe(1);
    expect(h.gy.chainStep).toBe(0);
    expect(h.gy.chainGrace).toBe(0);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.log.some((e) => e.type === 'miss' && e.fighter === 'guanYu')).toBe(true);
    // wait for recovery, then attack again from close range: must start at attack 1
    h.stepN(20);
    expect(h.gy.state).toBe('idle');
    h.place(580, 560, 700, 560);
    h.step({ attack: true });
    expect(h.gy.state).toBe('attack');
    expect(h.gy.attackStep).toBe(1);
    h.stepN(8);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 5);
  });

  it('breaks the chain when a follow-up press comes too late (after the grace window)', () => {
    const h = new Harness(104);
    h.place(580, 560, 700, 560);
    h.step({ attack: true });
    h.stepN(30); // attack1 (22 ticks) finished, hit confirmed -> grace window running
    expect(h.gy.state).toBe('idle');
    expect(h.gy.chainStep).toBe(1);
    expect(h.gy.chainGrace).toBeLessThanOrEqual(CHAIN_GRACE_TICKS);
    expect(h.gy.chainGrace).toBeGreaterThan(0);
    // press inside the grace window continues with attack 2
    h.step({ attack: true });
    expect(h.gy.state).toBe('attack');
    expect(h.gy.attackStep).toBe(2);
    // now let attack2 finish without queueing: grace expires, chain resets
    h.stepN(24 + CHAIN_GRACE_TICKS + 3);
    expect(h.gy.state).toBe('idle');
    expect(h.gy.chainStep).toBe(0);
    h.step({ attack: true });
    expect(h.gy.attackStep).toBe(1);
  });

  it('breaks the chain when Lü Bu blocks, and the blocked hit deals no damage', () => {
    const h = new Harness(105);
    h.place(580, 560, 700, 560);
    // Put Lü Bu into an active guard facing Guan Yu.
    h.unpinLuBu();
    const lb = h.lb;
    lb.x = 700; lb.y = 560; lb.facing = -1; lb.state = 'guard'; lb.move = 'guard'; lb.ticks = 10;
    lb.guardActive = false; lb.idleTicks = 1_000_000;
    h.pinLuBu(700, 560);
    h.step({ attack: true });
    h.step({ attack: true }); // try to queue a follow-up
    h.stepN(10);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.log.some((e) => e.type === 'block' && e.move === 'attack1')).toBe(true);
    expect(h.gy.attackHit).toBe(false);
    expect(h.gy.queuedChain).toBe(false);
    expect(h.sim.combo).toBe(0);
    // after the attack recovery, pressing J again starts from attack 1
    h.stepN(30);
    h.step({ attack: true });
    expect(h.gy.attackStep).toBe(1);
  });

  it('lets a full chain build a combo, then a guard breaks it and the next chain starts from hit 1', () => {
    const h = new Harness(106);
    h.place(580, 560, 700, 560);
    h.step({ attack: true }); // step 1: start attack1
    h.step({ attack: true }); // step 2: queue attack2
    h.stepN(28); // through step 30: attack1 hit at step 8, attack2 hit at step 31 -> next
    h.step({ attack: true }); // step 31: attack2 lands, queue attack3
    h.stepN(28); // through step 59: attack3 hit at step 57
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 5 - 5 - 6);
    expect(h.sim.combo).toBe(3);
    // Lü Bu blocks the 4th hit (guard lasts 62 ticks from now; the hit lands 29 ticks later)
    h.lb.state = 'guard'; h.lb.move = 'guard'; h.lb.ticks = 10; h.lb.facing = -1; h.lb.guardActive = false; h.lb.idleTicks = 1_000_000;
    h.step({ attack: true }); // step 60: queue attack4 during attack3
    h.stepN(40); // through step 100: attack3 ends at 75, attack4 hit at 89 is blocked
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 16);
    expect(h.log.some((e) => e.type === 'block' && e.move === 'attack4')).toBe(true);
    expect(h.sim.combo).toBe(0);
    expect(h.gy.chainStep).toBe(0);
  });

  it('blocks frontal hits during the active guard window but not from behind', () => {
    const h = new Harness(107);
    h.place(580, 560, 700, 560);
    const lb = h.lb;
    lb.state = 'guard'; lb.move = 'guard'; lb.ticks = 10; lb.facing = -1; lb.idleTicks = 1_000_000;
    h.pinLuBu(700, 560);
    h.step({ attack: true });
    h.stepN(9);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.log.some((e) => e.type === 'block')).toBe(true);

    // Behind Lü Bu: Guan Yu at x=820 facing left, Lü Bu at 700 still facing left (away).
    const h2 = new Harness(108);
    h2.place(820, 560, 700, 560);
    h2.gy.facing = -1;
    const lb2 = h2.lb;
    lb2.state = 'guard'; lb2.move = 'guard'; lb2.ticks = 10; lb2.facing = -1; lb2.idleTicks = 1_000_000;
    h2.pinLuBu(700, 560);
    h2.step({ attack: true });
    h2.stepN(9);
    expect(h2.lb.hp).toBe(LUBU_MAX_HP - 5);
    expect(h2.log.some((e) => e.type === 'block')).toBe(false);
    expect(h2.lb.state).toBe('hit');
  });

  it('respects depth: an attack with insufficient ground-depth overlap misses', () => {
    const h = new Harness(109);
    h.place(580, 560, 700, 560 + GUANYU_ATTACKS[1].depth + 6);
    h.step({ attack: true });
    h.stepN(9);
    expect(h.lb.hp).toBe(LUBU_MAX_HP);
    expect(h.log.some((e) => e.type === 'miss')).toBe(true);
    // within depth tolerance the same attack connects
    const h2 = new Harness(109);
    h2.place(580, 560, 700, 560 + GUANYU_ATTACKS[1].depth - 6);
    h2.step({ attack: true });
    h2.stepN(9);
    expect(h2.lb.hp).toBe(LUBU_MAX_HP - 5);
  });

  it('gives Lü Bu wake-up protection after the knockdown: no damage while down, rising or protected', () => {
    const h = new Harness(110);
    h.place(580, 560, 700, 560);
    h.step({ attack: true });
    h.step({ attack: true });
    h.stepN(28);
    h.step({ attack: true });
    h.stepN(24);
    h.step({ attack: true });
    // wait until the 4th hit lands
    h.stepUntil(() => h.lb.state === 'launched', 60);
    expect(h.lb.hp).toBe(LUBU_MAX_HP - 26);
    const hpAfterKnockdown = h.lb.hp;
    // attack again while Lü Bu is down / rising: must whiff
    h.step({ attack: true });
    h.stepN(14);
    expect(['launched', 'down', 'getup']).toContain(h.lb.state);
    expect(h.lb.hp).toBe(hpAfterKnockdown);
    // wait until Lü Bu is back on his feet
    h.stepUntil(() => h.lb.state === 'idle', 200);
    const wakeupUntil = h.lb.wakeupUntil;
    expect(wakeupUntil).toBeGreaterThan(h.sim.now);
    expect(h.lb.idleTicks).toBe(WAKEUP_TICKS);
    // immediately attacking during protection whiffs
    h.step({ attack: true });
    h.stepN(9);
    expect(h.lb.hp).toBe(hpAfterKnockdown);
    // wait out the protection, then a fresh chain lands its first hit
    h.stepUntil(() => h.sim.now >= wakeupUntil, 60);
    h.step({ attack: true });
    h.stepN(9);
    expect(h.lb.hp).toBe(hpAfterKnockdown - 5);
  });

  it('grants light-hit super armor during Lü Bu attacks, but the 4th hit knocks him out of the move', () => {
    const h = new Harness(111);
    h.place(580, 560, 700, 560);
    // Build the chain to attack 3; attack 1 hits step 8, attack 2 hits step 31, attack 3 hits step 57,
    // attack 4 hits step 89.
    h.step({ attack: true });
    h.step({ attack: true });
    h.stepN(24); // total 26
    h.step({ attack: true });
    // let Lü Bu get hit by attack 2 and finish that stagger; attack 3 begins on the next step
    h.stepUntil(() => h.lb.state === 'hit', 30);
    h.stepUntil(() => h.lb.state === 'idle', 40);
    expect(h.gy.state).toBe('attack');
    expect(h.gy.attackStep).toBe(3);
    // Freeze AI so we can start the move at a precise moment
    h.lb.idleTicks = 1_000_000;
    expect(h.sim.debugStartLuBuMove('broadSwing')).toBe(true);
    h.step({ attack: true }); // first tick of attack 3; queue attack 4
    const hpBefore = h.lb.hp;
    expect(hpBefore).toBe(LUBU_MAX_HP - 10); // attack1 (5) + attack2 (5) confirmed
    let sawAttack3Armor = false;
    for (let i = 0; i < 70 && h.lb.state !== 'launched'; i++) {
      h.step({});
      if (h.lb.state === 'attack' && h.lb.move === 'broadSwing' && h.lb.hp === hpBefore - 6) sawAttack3Armor = true;
    }
    expect(sawAttack3Armor).toBe(true);
    expect(h.lb.state).toBe('launched');
    expect(h.lb.move).toBeNull();
    const sawAttack4Knockdown = h.log.some((e) => e.type === 'hit' && e.move === 'attack4');
    expect(sawAttack4Knockdown).toBe(true);
    expect(h.lb.hp).toBe(hpBefore - 16);
  });
});
