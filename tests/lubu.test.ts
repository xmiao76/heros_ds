import { describe, expect, it } from 'vitest';
import { ARENA, BOSS, MAX_HP, PHASE_THRESHOLDS } from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import type { BossMove, DuelEvent } from '../src/game/sim/types';
import { cmd, makeSim, ofType, place, playerHits, run, runWith, startBossMove } from './helpers';

function bossHitsTaken(events: DuelEvent[]): DuelEvent[] {
  return events.filter((e) => e.type === 'hit' && e.who === 'player');
}

describe('phase thresholds and transitions', () => {
  it('thresholds are 60% and 30% of the single health bar', () => {
    expect(PHASE_THRESHOLDS).toEqual([0.6, 0.3]);
    expect(MAX_HP.boss * PHASE_THRESHOLDS[0]).toBe(360);
    expect(MAX_HP.boss * PHASE_THRESHOLDS[1]).toBe(180);
  });

  it('triggers phase II exactly at 60% remaining HP once, with stance queued after hit-stun', () => {
    const sim = makeSim(201);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    sim.boss.hp = 366; // 61%
    let events = run(sim, 1, { attack: true });
    events = events.concat(run(sim, 21));
    expect(sim.boss.hp).toBe(360); // exactly 60%
    expect(sim.phase).toBe(2);
    expect(sim.thresholdsHit).toEqual([true, false]);
    expect(sim.boss.pendingPhaseShifts).toBe(1);
    expect(ofType(events, 'phaseChange').filter((e) => e.phase === 2)).toHaveLength(1);
    expect(sim.boss.state).toBe('hit'); // hit-stun first; stance is queued, not forced mid-stun
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(0);

    events = events.concat(run(sim, 40));
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(1);
    expect(sim.boss.pendingPhaseShifts).toBe(0);
    // Stance lasts 34 ticks, then events signal the end.
    events = events.concat(run(sim, 40));
    expect(ofType(events, 'phaseShiftEnd')).toHaveLength(1);
    expect(sim.boss.state).not.toBe('phaseShift');

    // Further damage in phase II never re-triggers the 60% threshold.
    sim.boss.hp = 300;
    events = run(sim, 26, { attack: true });
    expect(sim.phase).toBe(2);
    expect(ofType(events, 'phaseChange')).toHaveLength(0);
    expect(sim.boss.pendingPhaseShifts).toBe(0);
  });

  it('triggers phase III exactly at 30% remaining HP once', () => {
    const sim = makeSim(202);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    sim.forceBossHp(186); // 31%
    expect(sim.phase).toBe(2);
    let events = run(sim, 1, { attack: true });
    events = events.concat(run(sim, 21));
    expect(sim.boss.hp).toBe(180); // exactly 30%
    expect(sim.phase).toBe(3);
    expect(sim.thresholdsHit).toEqual([true, true]);
    expect(sim.boss.pendingPhaseShifts).toBe(1);
    expect(ofType(events, 'phaseChange').map((e) => e.phase)).toEqual([3]);

    events = events.concat(run(sim, 90));
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(1);
    expect(sim.boss.pendingPhaseShifts).toBe(0);

    sim.boss.hp = 120;
    events = run(sim, 26, { attack: true });
    expect(sim.phase).toBe(3);
    expect(ofType(events, 'phaseChange')).toHaveLength(0);
  });

  it('does not trigger phases or stances on a lethal blow', () => {
    const sim = makeSim(203);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    sim.boss.hp = 5;
    let events = run(sim, 24, { attack: true });
    expect(sim.boss.hp).toBe(0);
    expect(sim.result).toBe('victory');
    expect(sim.phase).toBe(1);
    expect(sim.thresholdsHit).toEqual([false, false]);
    expect(sim.boss.pendingPhaseShifts).toBe(0);
    expect(ofType(events, 'phaseChange')).toHaveLength(0);
    events = events.concat(run(sim, 90));
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(0);
  });

  it('queues the stance behind a move in progress without interrupting the duel', () => {
    const sim = makeSim(204);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    sim.boss.hp = 366; // 61%
    startBossMove(sim, 'broadSwing');
    sim.drainEvents();
    // Attack 1 starts together with the swing; its tick-20 hit crosses 60%.
    let events = run(sim, 1, { attack: true });
    events = events.concat(run(sim, 45));
    expect(sim.phase).toBe(2);
    expect(ofType(events, 'phaseChange')).toHaveLength(1);
    // Lü Bu kept swinging; his stance comes only after the swing completes (96 ticks from start).
    expect(sim.boss.pendingPhaseShifts).toBe(1);
    expect(events.some((e) => e.type === 'phaseShiftStart')).toBe(false);
    events = events.concat(run(sim, 90));
    const shiftStart = ofType(events, 'phaseShiftStart');
    expect(shiftStart).toHaveLength(1);
    expect(shiftStart[0].tick).toBeGreaterThanOrEqual(95);
  });

  it('queues the stance behind a knockdown and plays it after wake-up', () => {
    const sim = makeSim(205);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    sim.boss.hp = 365; // 60.8%: Dragon Burst (20) crosses 60% and knocks down
    let events = run(sim, 20, { burst: true }); // hits at burst stateTick 18
    expect(sim.boss.pendingPhaseShifts).toBe(1);
    expect(sim.boss.state).toBe('knockdown');
    events = events.concat(run(sim, 55)); // still knocked down / getting up
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(0);
    events = events.concat(run(sim, 10));
    expect(sim.boss.state).toBe('getup');
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(0);
    events = events.concat(run(sim, 50));
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(1);
  });

  it('phase shifts do not pause the simulation or freeze the player', () => {
    const sim = makeSim(206);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    sim.phase = 2;
    sim.boss.state = 'idle';
    sim.boss.stateTick = 0;
    sim.boss.pendingPhaseShifts = 1;
    let events = run(sim, 2); // phaseShift starts in neutral
    expect(sim.boss.state).toBe('phaseShift');
    const x0 = sim.player.x;
    const y0 = sim.player.y;
    events = events.concat(run(sim, 20, { moveX: 1, moveY: 1 }));
    expect(sim.player.x).toBeGreaterThan(x0 + 50);
    expect(sim.player.y).toBeGreaterThan(y0 + 30);
    expect(sim.tickCount).toBe(22);
    events = events.concat(run(sim, 20));
    expect(ofType(events, 'phaseShiftStart')).toHaveLength(1);
    expect(ofType(events, 'phaseShiftEnd')).toHaveLength(1);
    expect(sim.boss.state).not.toBe('phaseShift');
  });
});

describe('phase move pools', () => {
  function setup(phase: 1 | 2 | 3): DuelSimulation {
    const sim = makeSim(300 + phase);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    if (phase === 1) sim.forceBossHp(480); // 80%
    if (phase === 2) sim.forceBossHp(300); // 50%
    if (phase === 3) sim.forceBossHp(120); // 20%
    return sim;
  }

  it('phase I offers Broad Swing, Guard and Rolling Rush but never Grab or Spin', () => {
    const sim = setup(1);
    sim.boss.pressureTicks = 200;
    expect(new Set(sim.debugBossCandidates(120, 0))).toEqual(new Set(['broadSwing', 'guard']));
    const mid = sim.debugBossCandidates(250, 0);
    expect(mid).toContain('rush');
    expect(mid).toContain('guard');
    expect(mid).not.toContain('grab');
    expect(mid).not.toContain('spin');
    const near = sim.debugBossCandidates(120, 0);
    expect(near).not.toContain('grab');
    expect(near).not.toContain('spin');
  });

  it('phase II adds Grab at close range against a grounded, vulnerable Guan Yu', () => {
    const sim = setup(2);
    expect(sim.debugBossCandidates(120, 0)).toContain('grab');
    expect(sim.debugBossCandidates(120, 0)).toContain('broadSwing'); // earlier moves retained
    // Out of grab range / depth lane.
    expect(sim.debugBossCandidates(160, 0)).not.toContain('grab');
    expect(sim.debugBossCandidates(100, 60)).not.toContain('grab');
    // Jumping target.
    sim.player.z = 40;
    expect(sim.debugBossCandidates(100, 0)).not.toContain('grab');
    sim.player.z = 0;
    // Invulnerable (Dragon Burst protection or wake-up protection).
    sim.player.invulnTicks = 10;
    expect(sim.debugBossCandidates(100, 0)).not.toContain('grab');
    sim.player.invulnTicks = 0;
    // Knocked down target.
    sim.player.state = 'knockdown';
    expect(sim.debugBossCandidates(100, 0)).not.toContain('grab');
    sim.player.state = 'idle';
    expect(sim.debugBossCandidates(100, 0)).toContain('grab');
    // Grab cooldown suppresses it; phase II still never offers Spin.
    sim.boss.pressureTicks = 200;
    sim.boss.grabCooldown = 50;
    const withoutGrab = sim.debugBossCandidates(120, 0);
    expect(withoutGrab).not.toContain('grab');
    expect(withoutGrab).not.toContain('spin');
  });

  it('phase III adds Spinning Breakaway only under pressure, with a cooldown, keeping earlier moves', () => {
    const sim = setup(3);
    sim.boss.pressureTicks = 0;
    expect(sim.debugBossCandidates(120, 0)).not.toContain('spin');
    sim.boss.pressureTicks = 80;
    const underPressure = sim.debugBossCandidates(120, 0);
    expect(underPressure).toContain('spin');
    expect(underPressure).toContain('broadSwing');
    expect(underPressure).toContain('guard');
    expect(underPressure).toContain('grab');
    // Out of range.
    expect(sim.debugBossCandidates(220, 0)).not.toContain('spin');
    // Cooldown suppresses it.
    sim.boss.spinCooldown = 30;
    expect(sim.debugBossCandidates(120, 0)).not.toContain('spin');
    sim.boss.spinCooldown = 0;
    // At mid range Rolling Rush is still retained.
    expect(sim.debugBossCandidates(300, 0)).toContain('rush');
  });

  it('phase III idle gaps are shorter than phase II and phase I', () => {
    const avg = (r: readonly [number, number]) => (r[0] + r[1]) / 2;
    expect(avg(BOSS.idleGapTicks[3])).toBeLessThan(avg(BOSS.idleGapTicks[2]));
    expect(avg(BOSS.idleGapTicks[2])).toBeLessThan(avg(BOSS.idleGapTicks[1]));
    expect(BOSS.idleGapTicks[3][1]).toBeLessThan(BOSS.idleGapTicks[1][0]);
  });

  it('never selects the same move three times in a row (many seeds, all phases)', () => {
    type Internal = { chooseBossMove(dist: number, dy: number): BossMove | null };
    for (let seed = 1; seed <= 40; seed++) {
      const sim = new DuelSimulation(seed);
      sim.freezeBossAi(true);
      place(sim, 500, 590, 650, 590);
      sim.forceBossHp(60); // phase III: all five moves available at this range
      const internal = sim as unknown as Internal;
      let previous: BossMove | null = null;
      let runLength = 0;
      const seen = new Set<BossMove>();
      for (let i = 0; i < 250; i++) {
        sim.boss.pressureTicks = 100;
        sim.boss.guardCooldown = 0;
        sim.boss.grabCooldown = 0;
        sim.boss.spinCooldown = 0;
        sim.boss.rushCooldown = 0;
        sim.boss.decisionTimer = 0;
        const move = internal.chooseBossMove(120, 0);
        expect(move).not.toBeNull();
        seen.add(move as BossMove);
        if (move === previous) runLength++;
        else {
          previous = move;
          runLength = 1;
        }
        expect(runLength).toBeLessThan(3);
      }
      expect(seen.size).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('Broad Swing', () => {
  it('warns for 40 ticks with a distinct telegraph, hits once for 14 at contact', () => {
    const sim = makeSim(401);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'broadSwing');
    const viewAtStart = sim.view();
    expect(viewAtStart.boss.telegraph?.kind).toBe('broadSwing');
    expect(viewAtStart.boss.telegraph?.total).toBe(BOSS.broadSwing.windup);
    expect(viewAtStart.boss.telegraph?.ticksLeft).toBe(40);
    expect(viewAtStart.boss.telegraph?.range).toBe(BOSS.broadSwing.range);
    expect(viewAtStart.boss.telegraph?.depth).toBe(BOSS.broadSwing.depth);
    const events = run(sim, 60);
    expect(ofType(events, 'broadSwingWindup')).toHaveLength(1);
    const hits = bossHitsTaken(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].tick).toBe(39); // 40th step after the warning started
    expect(hits[0].damage).toBe(14);
    expect(hits[0].move).toBe('broadSwing');
    expect(sim.player.hp).toBe(MAX_HP.player - 14);
    const view = sim.view();
    expect(view.boss.telegraph).toBeNull();
    expect(view.boss.state).toBe('broadSwing');
  });

  it('can be escaped by stepping out in depth, stepping behind, or leaving range', () => {
    // Depth escape.
    let sim = makeSim(402);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'broadSwing');
    let events = run(sim, 44, { moveY: 1 });
    expect(bossHitsTaken(events)).toHaveLength(0);
    expect(Math.abs(sim.player.y - sim.boss.y)).toBeGreaterThan(BOSS.broadSwing.depth);
    // Behind escape (slip past from point-blank range before contact).
    sim = makeSim(402);
    sim.freezeBossAi(true);
    place(sim, 560, 590, 620, 590);
    startBossMove(sim, 'broadSwing');
    events = run(sim, 44, { moveX: 1 });
    expect(bossHitsTaken(events)).toHaveLength(0);
    expect(sim.player.x).toBeGreaterThan(sim.boss.x);
    // Out of range.
    sim = makeSim(402);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 760, 590); // 260 px away when the swing begins
    sim.forceBossMove('broadSwing');
    events = run(sim, 44);
    expect(bossHitsTaken(events)).toHaveLength(0);
  });
});

describe('Rolling Rush', () => {
  it('locks direction at warning start, travels straight, and misses a target who crosses behind', () => {
    const sim = makeSim(501);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 640, 590); // 140 px apart, boss facing left
    startBossMove(sim, 'rush');
    const tv = sim.view().boss.telegraph;
    expect(tv?.kind).toBe('rush');
    expect(tv?.facing).toBe(-1);
    expect(tv?.rushTravel).toBe(BOSS.rush.maxTravel);
    const lane = sim.boss.y;
    const startX = sim.boss.x;
    run(sim, 10);
    // Step around behind Lü Bu during the warning.
    sim.player.x = 790;
    const events = run(sim, 115);
    expect(sim.boss.rushDir).toBe(-1);
    expect(sim.boss.y).toBe(lane);
    expect(sim.boss.x).toBeCloseTo(startX - BOSS.rush.maxTravel, 0);
    expect(bossHitsTaken(events)).toHaveLength(0);
    expect(sim.player.hp).toBe(MAX_HP.player);
    // Clear recovery begins after the full straight charge.
    expect(ofType(events, 'rushCharge')).toHaveLength(1);
    expect(ofType(events, 'rushRecover')).toHaveLength(1);
    expect(sim.boss.state).toBe('idle');
  });

  it('hits a target in the locked lane once for 13, stops shortly after, then recovers', () => {
    const sim = makeSim(502);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 720, 590);
    const startX = sim.boss.x;
    startBossMove(sim, 'rush');
    const events = run(sim, 130);
    const hits = bossHitsTaken(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(13);
    expect(hits[0].move).toBe('rush');
    expect(sim.player.hp).toBe(MAX_HP.player - 13);
    const charge = ofType(events, 'rushCharge');
    const recover = ofType(events, 'rushRecover');
    expect(charge).toHaveLength(1);
    expect(recover).toHaveLength(1);
    const travelled = startX - sim.boss.x;
    expect(travelled).toBeGreaterThan(90);
    expect(travelled).toBeLessThan(BOSS.rush.maxTravel);
    // Contact happens during charge, before recovery.
    expect(hits[0].tick).toBeGreaterThan(charge[0].tick);
    expect(hits[0].tick).toBeLessThan(recover[0].tick);
    // 44-tick recovery after the charge ends.
    expect(recover[0].tick - charge[0].tick).toBeLessThan(60);
    expect(sim.boss.state).toBe('idle');
  });

  it('is escaped by stepping out of the lane and by jumping', () => {
    let sim = makeSim(503);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 720, 590);
    startBossMove(sim, 'rush');
    let events = run(sim, 85, { moveY: 1 });
    expect(bossHitsTaken(events)).toHaveLength(0);
    expect(sim.player.hp).toBe(MAX_HP.player);
    // Jump escape timed so Guan Yu is above the height limit when the rush arrives.
    sim = makeSim(503);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 640, 590);
    startBossMove(sim, 'rush');
    run(sim, 18);
    events = run(sim, 1, { jump: true });
    events = events.concat(run(sim, 55));
    expect(bossHitsTaken(events)).toHaveLength(0);
  });

  it('stops at the arena wall, emits a wall event once, and misses a target outside the lane', () => {
    const sim = makeSim(504);
    sim.freezeBossAi(true);
    place(sim, 100, 640, 210, 590); // boss at x=210 facing left, Guan Yu out of lane on the left
    startBossMove(sim, 'rush');
    const events = run(sim, 110);
    expect(sim.boss.x).toBe(ARENA.left);
    expect(ofType(events, 'rushWall')).toHaveLength(1);
    expect(bossHitsTaken(events)).toHaveLength(0);
    expect(sim.boss.state).toBe('idle');
  });

  it('has a reachable escape at the arena corner', () => {
    const sim = makeSim(505);
    sim.freezeBossAi(true);
    place(sim, 150, ARENA.depthMin, 270, ARENA.depthMin);
    startBossMove(sim, 'rush');
    const events = run(sim, 110, { moveY: 1 });
    expect(bossHitsTaken(events)).toHaveLength(0);
  });
});

describe('Grab and Throw', () => {
  it('connects at the end of the warning, holds, releases, and applies 15 damage only on landing', () => {
    const sim = makeSim(601);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 610, 590); // 110 px
    startBossMove(sim, 'grab');
    let events: DuelEvent[] = [];
    let throwLandTick = -1;
    let damageBeforeLanding = false;
    let releaseTick = -1;
    let connectTick = -1;
    for (let t = 0; t < 130; t++) {
      sim.step(cmd());
      const batch = sim.drainEvents();
      for (const e of batch) {
        if (e.type === 'grabConnect') connectTick = e.tick;
        if (e.type === 'grabRelease') releaseTick = e.tick;
        if (e.type === 'throwLand') {
          throwLandTick = e.tick;
          expect(sim.player.hp).toBe(MAX_HP.player - 15);
          expect(e.damage).toBe(15);
        }
        if (e.type === 'throwLand' && throwLandTick < 0) damageBeforeLanding = true;
        if ((e.type === 'hit' || e.type === 'burstCost') && e.who === 'player' && throwLandTick < 0 && releaseTick >= 0) {
          damageBeforeLanding = true;
        }
      }
      events = events.concat(batch);
      if (throwLandTick >= 0 && sim.player.hp < MAX_HP.player) {
        // only the landing damage, once
        expect(sim.player.hp).toBe(MAX_HP.player - 15);
      }
    }
    expect(connectTick).toBeGreaterThanOrEqual(0);
    expect(releaseTick).toBeGreaterThan(connectTick);
    expect(throwLandTick).toBeGreaterThan(releaseTick);
    expect(throwLandTick - releaseTick).toBe(BOSS.grab.flightTicks);
    expect(ofType(events, 'throwLand')).toHaveLength(1);
    expect(bossHitsTaken(events)).toHaveLength(0); // no hit-window damage on grab/throw
    expect(damageBeforeLanding).toBe(false);
    expect(sim.player.hp).toBe(MAX_HP.player - 15);
    // Throw: contact (grabConnect) at 30-step windup, hold 26, release 12 into throw.
    expect(connectTick).toBe(29);
    expect(releaseTick).toBe(connectTick + BOSS.grab.hold + BOSS.grab.releaseTick);
    expect(sim.player.state).toBe('getup');
    expect(sim.boss.state).toBe('idle');
  });

  it('locks Guan Yu while held and returns control after landing', () => {
    const sim = makeSim(602);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 610, 590);
    startBossMove(sim, 'grab');
    run(sim, 31);
    expect(sim.boss.state).toBe('grabHold');
    expect(sim.player.state).toBe('grabbed');
    const held = sim.boss.x - BOSS.grab.holdOffset;
    expect(sim.player.x).toBe(held);
    // Inputs during the hold do nothing.
    let events = run(sim, 10, { moveX: -1, attack: true, jump: true });
    expect(sim.player.state).toBe('grabbed');
    expect(sim.player.x).toBe(held);
    expect(playerHits(events)).toHaveLength(0);
    // Finish hold + throw + landing + get-up; player ends free and idle.
    events = run(sim, 130);
    expect(sim.player.hp).toBe(MAX_HP.player - 15);
    expect(sim.player.invulnTicks).toBe(0);
    expect(sim.player.state).toBe('idle');
    const xBefore = sim.player.x;
    run(sim, 20, { moveX: -1 });
    expect(sim.player.x).toBeLessThan(xBefore);
  });

  it('the phase-II AI itself chooses and completes a natural Grab/Throw at close range', () => {
    // Passive, grounded Guan Yu standing 100 px from Lü Bu in phase II. No
    // forced move: search seeds until the ordinary AI candidate pool picks grab,
    // then require the natural capture → hold → throw → landing damage chain.
    let found: { seed: number; events: DuelEvent[] } | null = null;
    for (let seed = 1; seed <= 120 && !found; seed++) {
      const sim = makeSim(seed);
      place(sim, 500, 590, 600, 590);
      sim.phase = 2;
      sim.boss.hp = 330;
      sim.thresholdsHit = [true, false];
      const events = run(sim, 420);
      if (events.some((e) => e.type === 'grabConnect')) found = { seed, events };
    }
    expect(found, 'ordinary phase-II AI never selected grab across 120 seeds').not.toBeNull();
    const events = found!.events;
    const connectAt = events.findIndex((e) => e.type === 'grabConnect');
    expect(connectAt).toBeGreaterThanOrEqual(0);
    const after = events.slice(connectAt);
    const releaseAt = after.findIndex((e) => e.type === 'grabRelease');
    expect(releaseAt, `seed ${found!.seed}: natural grab never released`).toBeGreaterThanOrEqual(0);
    const land = after.slice(releaseAt).find((e) => e.type === 'throwLand');
    expect(land, `seed ${found!.seed}: natural grab did not reach landing`).toBeDefined();
    expect(land!.damage).toBe(BOSS.grab.landingDamage);
    // Natural capture → hold → release → landing timing comes from the same
    // rules as a forced grab (hold 26 + release tick 12; flight 24).
    const releaseEv = after[releaseAt];
    expect(releaseEv.tick - after[0].tick).toBe(BOSS.grab.hold + BOSS.grab.releaseTick);
    expect(land!.tick - releaseEv.tick).toBe(BOSS.grab.flightTicks);
  });

  it('a missed grab leaves Guan Yu completely free to move and counter during Lü Bu recovery', () => {
    const sim = makeSim(603);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 610, 590);
    startBossMove(sim, 'grab');
    run(sim, 4);
    // Step out of reach during the 30-tick warning.
    let events = run(sim, 28, { moveX: -1 });
    expect(sim.player.state).toBe('walk');
    expect(sim.boss.state).toBe('grabRecover');
    expect(ofType(events, 'grabMiss')).toHaveLength(1);
    expect(ofType(events, 'grabConnect')).toHaveLength(0);
    // Free during recovery: keep moving, then counter-attack.
    const xWhileRecovering = sim.player.x;
    events = run(sim, 5, { moveX: -1 });
    expect(sim.player.x).toBeLessThan(xWhileRecovering);
    expect(sim.player.state).toBe('walk');
    // Face back toward Lü Bu and punish the whiff recovery.
    sim.player.facing = 1;
    sim.player.x = sim.boss.x - 150;
    const before = sim.boss.hp;
    events = run(sim, 22, { attack: true });
    expect(sim.boss.state).toBe('grabRecover');
    expect(playerHits(events)).toHaveLength(1);
    expect(sim.boss.hp).toBe(before - 6);
  });

  it('is escapable by stepping in depth, by jumping, or by being protected/invulnerable', () => {
    // Depth.
    let sim = makeSim(604);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 600, 590);
    startBossMove(sim, 'grab');
    let events = run(sim, 32, { moveY: 1 });
    expect(ofType(events, 'grabMiss')).toHaveLength(1);
    expect(sim.player.state).toBe('walk');
    // Jump.
    sim = makeSim(604);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 600, 590);
    startBossMove(sim, 'grab');
    events = run(sim, 8, { jump: true });
    events = events.concat(run(sim, 24));
    expect(ofType(events, 'grabMiss')).toHaveLength(1);
    expect(ofType(events, 'grabConnect')).toHaveLength(0);
    expect(sim.player.z).toBeGreaterThan(0);
    // Dragon Burst protection.
    sim = makeSim(604);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 600, 590);
    startBossMove(sim, 'grab');
    run(sim, 20); // grab contact at grab stateTick 30 = 10 steps away
    events = run(sim, 1, { burst: true });
    events = events.concat(run(sim, 12));
    expect(ofType(events, 'grabMiss')).toHaveLength(1);
    expect(ofType(events, 'grabConnect')).toHaveLength(0);
    expect(sim.player.state).toBe('burst');
  });
});

describe('Spinning Breakaway', () => {
  it('warns, hits once for 14 with a knockdown, then has a long recovery', () => {
    const sim = makeSim(701);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 630, 590);
    sim.forceBossHp(60);
    startBossMove(sim, 'spin');
    const tv = sim.view().boss.telegraph;
    expect(tv?.kind).toBe('spin');
    expect(tv?.radiusX).toBe(BOSS.spin.radiusX);
    expect(tv?.radiusY).toBe(BOSS.spin.radiusY);
    expect(tv?.total).toBe(BOSS.spin.windup);
    let events = run(sim, 40);
    const hits = bossHitsTaken(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(14);
    expect(hits[0].move).toBe('spin');
    expect(sim.player.hp).toBe(MAX_HP.player - 14);
    expect(ofType(events, 'knockdown').some((e) => e.who === 'player')).toBe(true);
    expect(sim.player.state).toBe('knockdown');
    expect(sim.boss.state).toBe('spin');
    // Active window closed; recovery runs until tick 84 of spin, then 100-tick cooldown.
    events = events.concat(run(sim, 84));
    expect(bossHitsTaken(events)).toHaveLength(1);
    expect(sim.boss.state).toBe('idle');
    expect(sim.boss.spinCooldown).toBeGreaterThan(50);
  });

  it('can be escaped by clearing its ellipse in depth or by jumping', () => {
    // Depth escape.
    let sim = makeSim(702);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 610, 590);
    sim.forceBossHp(60);
    startBossMove(sim, 'spin');
    let events = run(sim, 38, { moveY: 1 });
    expect(bossHitsTaken(events)).toHaveLength(0);
    expect(Math.abs(sim.player.y - sim.boss.y)).toBeGreaterThan(BOSS.spin.radiusY);
    // Jump escape: jump 15 ticks before contact (contact = 34 + 2 steps after start).
    sim = makeSim(702);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 610, 590);
    sim.forceBossHp(60);
    startBossMove(sim, 'spin');
    run(sim, 16);
    events = run(sim, 1, { jump: true });
    events = events.concat(run(sim, 25));
    expect(bossHitsTaken(events)).toHaveLength(0);
    expect(sim.player.hp).toBe(MAX_HP.player);
  });

  it('a long recovery follows the spin, letting Guan Yu land a combo before Lü Bu acts', () => {
    const sim = makeSim(703);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 610, 590);
    sim.forceBossHp(60);
    startBossMove(sim, 'spin');
    // Escape by depth, wait until recovery starts, then step back in and attack.
    run(sim, 40, { moveY: 1 });
    run(sim, 5);
    expect(sim.boss.state).toBe('spin');
    sim.player.x = sim.boss.x - 150;
    sim.player.y = sim.boss.y;
    sim.player.facing = 1;
    const events = run(sim, 30, { attack: true });
    expect(sim.boss.state).toBe('spin');
    expect(playerHits(events).length).toBeGreaterThanOrEqual(1);
    expect(sim.boss.hp).toBeLessThan(60);
  });
});

describe('Guard', () => {
  it('raises for 7 ticks, blocks only while active, lowers at tick 46, and sets a cooldown', () => {
    const sim = makeSim(801);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'guard');
    let events = run(sim, 6);
    expect(sim.boss.guardActive).toBe(false);
    events = events.concat(run(sim, 1));
    expect(sim.boss.guardActive).toBe(true);
    // Start an attack first so its contact arrives 3 ticks after Guard begins,
    // before guard_active (tick 7): the hit must land, not be blocked.
    sim.reset(801);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    run(sim, 1, { attack: true });
    run(sim, 17);
    startBossMove(sim, 'guard');
    events = run(sim, 4);
    expect(sim.boss.state).toBe('guard');
    expect(sim.boss.guardActive).toBe(false);
    expect(ofType(events, 'attackBlocked')).toHaveLength(0);
    expect(playerHits(events)).toHaveLength(1);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 6);
    // Guard cooldown is set from the start and lasts beyond the 58-tick stance.
    sim.reset(801);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'guard');
    run(sim, 58);
    expect(sim.boss.state).toBe('idle');
    expect(sim.boss.guardActive).toBe(false);
    expect(sim.boss.guardCooldown).toBeGreaterThan(90);
  });
});

describe('Lü Bu movement and armor', () => {
  it('approaches when out of range and faces Guan Yu while neutral', () => {
    const sim = makeSim(901);
    place(sim, 500, 590, 1000, 590);
    // Approach occurs even while the initial decision timer is counting down.
    run(sim, 40);
    expect(sim.boss.x).toBeLessThan(1000 - 80);
    expect(sim.boss.facing).toBe(-1);
    // Crossing to the other side turns him around when neutral.
    sim.player.x = 1150;
    sim.player.y = 640;
    sim.boss.decisionTimer = 40;
    run(sim, 20);
    expect(sim.boss.facing).toBe(1);
  });

  it('light hits do not interrupt an armored attack; the swing still lands', () => {
    const sim = makeSim(902);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'broadSwing');
    sim.drainEvents();
    let events = run(sim, 1, { attack: true });
    events = events.concat(run(sim, 44));
    expect(ofType(events, 'hit').some((e) => e.who === 'boss')).toBe(true);
    expect(ofType(events, 'hit').some((e) => e.who === 'player')).toBe(true);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 6);
    expect(sim.player.hp).toBe(MAX_HP.player - 14);
  });

  it('a whiffed Broad Swing leaves a recovery window and never hits twice', () => {
    const sim = makeSim(903);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'broadSwing');
    // Sidestep in depth, then return before the recovery window ends.
    run(sim, 44, { moveY: 1 });
    run(sim, 40, { moveY: -1 });
    expect(sim.boss.state).toBe('broadSwing');
    expect(sim.boss.stateTick).toBeGreaterThan(80);
    expect(bossHitsTaken(run(sim, 3)).length).toBe(0);
  });

  it('does not start attacks while knocked down or getting up', () => {
    const sim = makeSim(904);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    sim.boss.hp = 30;
    run(sim, 1, { burst: true });
    const events = run(sim, 55); // burst hit at tick 18; knockdown lasts 40 ticks
    expect(sim.boss.hp).toBe(10);
    expect(['knockdown', 'getup']).toContain(sim.boss.state);
    expect(events.some((e) => e.type === 'aiMove' || e.type === 'broadSwingWindup')).toBe(false);
  });
});

void runWith;
