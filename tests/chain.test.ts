import { describe, expect, it } from 'vitest';
import { BOSS, MAX_HP, PLAYER } from '../src/game/constants';
import { cmd, makeSim, ofType, place, playerHits, run, runWith, startBossMove } from './helpers';
import type { DuelEvent } from '../src/game/sim/types';

describe('four-hit chain', () => {
  it('chains four confirmed hits with exact damage, combo and a knockdown finisher', () => {
    const sim = makeSim(31);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    const events: DuelEvent[] = [];
    // Press J at tick 0 and regularly afterwards to queue each follow-up,
    // then stop pressing once the fourth hit has been launched.
    for (let t = 0; t < 210; t++) {
      const command = cmd({ attack: t % 4 === 0 && t <= 120 });
      sim.step(command);
      events.push(...sim.drainEvents());
    }
    const starts = ofType(events, 'attackStart');
    expect(starts.map((e) => e.move)).toEqual(['attack1', 'attack2', 'attack3', 'attack4']);
    const hits = playerHits(events);
    expect(hits.map((h) => h.damage)).toEqual([6, 6, 8, 14]);
    expect(hits.map((h) => h.amount)).toEqual([1, 2, 3, 4]);
    expect(hits.map((h) => h.move)).toEqual(['attack1', 'attack2', 'attack3', 'attack4']);
    expect(hits.map((h) => h.heavy)).toEqual([false, false, false, true]);
    expect(sim.bestCombo).toBe(4);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 34);
    // Each contact lands on the attack's declared hitTick.
    for (let i = 0; i < 4; i++) {
      const spec = PLAYER.attacks[i];
      const hit = hits.find((h) => h.move === spec.id)!;
      expect(hit.tick - starts[i].tick).toBe(spec.hitTick);
    }
    const knockdowns = ofType(events, 'knockdown').filter((e) => e.who === 'boss');
    expect(knockdowns).toHaveLength(1);
    expect(knockdowns[0].tick).toBeGreaterThanOrEqual(hits[3].tick);
    // Strictly increasing hit times: each window hits once.
    for (let i = 1; i < hits.length; i++) {
      expect(hits[i].tick).toBeGreaterThan(hits[i - 1].tick);
    }
  });

  it('does not register more than one hit per attack, even when held for the whole window', () => {
    const sim = makeSim(32);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    const events = runWith(sim, 60, (t) => ({ attack: t === 0 }));
    const hits = playerHits(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(6);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 6);
  });

  it('a miss breaks the chain and resets the combo', () => {
    const sim = makeSim(33);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    const events: DuelEvent[] = [];
    for (let t = 0; t < 120; t++) {
      // Start attack 1, queue once, then stay silent. After attack 2 begins,
      // move Lü Bu out of reach so attack 2 whiffs.
      if (t === 36) sim.boss.x = 980;
      const command = cmd({ attack: t === 0 || t === 2 || t === 40 });
      sim.step(command);
      events.push(...sim.drainEvents());
    }
    const starts = ofType(events, 'attackStart');
    expect(starts.map((e) => e.move)).toEqual(['attack1', 'attack2']);
    const hits = playerHits(events);
    expect(hits.map((h) => h.move)).toEqual(['attack1']);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 6);
    expect(sim.combo).toBe(0);
    expect(sim.bestCombo).toBe(1);
    const misses = ofType(events, 'attackMiss').filter((e) => e.who === 'player');
    expect(misses.map((e) => e.move)).toEqual(['attack2']);
    expect(ofType(events, 'comboBreak').length).toBeGreaterThanOrEqual(1);
    // No attack 3 was started from the stale queue.
    expect(starts.some((s) => s.move === 'attack3')).toBe(false);
  });

  it('a late J during the short confirmation grace continues the chain', () => {
    const sim = makeSim(34);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    // Attack 1 starts at tick 0, hits at 20, finishes at 50. Press J at tick 54 (grace).
    const events = runWith(sim, 90, (t) => ({ attack: t === 0 || t === 54 || t === 58 }));
    const starts = ofType(events, 'attackStart');
    expect(starts.length).toBeGreaterThanOrEqual(2);
    expect(starts[0].move).toBe('attack1');
    expect(starts[1].move).toBe('attack2');
    expect(starts[1].tick - starts[0].tick).toBeGreaterThan(PLAYER.attacks[0].total);
    expect(playerHits(events).length).toBeGreaterThanOrEqual(2);
  });

  it('a miss on the first hit never allows a second attack from a queued input', () => {
    const sim = makeSim(35);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 800, 590); // 300 px: out of range
    const events = runWith(sim, 110, (t) => ({ attack: t === 0 || t === 2 }));
    const starts = ofType(events, 'attackStart');
    expect(starts.map((s) => s.move)).toEqual(['attack1']);
    expect(playerHits(events)).toHaveLength(0);
    expect(ofType(events, 'attackMiss').filter((e) => e.who === 'player')).toHaveLength(1);
    expect(sim.combo).toBe(0);
  });
});

describe('guard interaction', () => {
  it('a frontal guard blocks the attack, deals no damage and breaks the chain', () => {
    const sim = makeSim(41);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'guard');
    let events = run(sim, 8); // guard raise = 7 ticks; active now
    expect(sim.boss.guardActive).toBe(true);
    events = events.concat(
      runWith(sim, 80, (t) => ({ attack: t === 0 || t === 2 || t === 14 || t === 66 })),
    );
    const blocked = ofType(events, 'attackBlocked');
    expect(blocked.length).toBeGreaterThanOrEqual(1);
    expect(playerHits(events)).toHaveLength(0);
    expect(sim.boss.hp).toBe(MAX_HP.boss);
    expect(sim.bestCombo).toBe(0);
    const starts = ofType(events, 'attackStart');
    // The second attack, pressed after the guard lowers, must restart at hit 1.
    expect(starts[0].move).toBe('attack1');
    const hitStart = starts[starts.length - 1];
    expect(hitStart.move).toBe('attack1');
  });

  it('attacking the guard from behind bypasses the block', () => {
    const sim = makeSim(42);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'guard');
    let events = run(sim, 8);
    expect(sim.boss.guardActive).toBe(true);
    expect(sim.boss.facing).toBe(-1);
    // Slip around to Lü Bu's unguarded side and face back toward him.
    sim.player.x = 810;
    sim.player.facing = -1;
    events = events.concat(run(sim, 30, { attack: true }));
    expect(ofType(events, 'attackBlocked')).toHaveLength(0);
    const hits = playerHits(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(6);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 6);
    expect(sim.boss.state).toBe('guard'); // guard armour: light hits do not stagger
    expect(sim.boss.guardActive).toBe(true);
    expect(sim.combo).toBe(1);
  });
});

describe('knockdown and wake-up protection', () => {
  it('a knocked-down Lü Bu is invulnerable through get-up and for a brief window after', () => {
    const sim = makeSim(51);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    // Dragon Burst knocks Lü Bu down at burst stateTick 18.
    let events = run(sim, 1, { burst: true });
    events = events.concat(run(sim, 19));
    expect(sim.boss.state).toBe('knockdown');
    const protection = BOSS.knockdownTicks + BOSS.getupTicks + BOSS.wakeExtraTicks;
    expect(sim.boss.invulnTicks).toBe(protection - 1); // one tick elapsed since the hit

    // Wait out burst recovery, then attack while protection is still active.
    events = events.concat(run(sim, 34)); // now ~54 ticks after the knockdown hit
    expect(sim.boss.invulnTicks).toBeGreaterThan(10);
    events = events.concat(run(sim, 1, { attack: true }));
    const protectedAttack = run(sim, 23); // contact at stateTick 20
    events = events.concat(protectedAttack);
    expect(playerHits(protectedAttack)).toHaveLength(0);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 20); // only the burst landed
    expect(ofType(protectedAttack, 'attackMiss').filter((e) => e.who === 'player')).toHaveLength(1);

    // Wait until protection has fully expired, then attack again.
    run(sim, 40);
    expect(sim.boss.invulnTicks).toBe(0);
    const after = runWith(sim, 50, (t) => ({ attack: t === 0 || t === 2 }));
    expect(playerHits(after)).toHaveLength(1);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 20 - 6);
  });

  it('Guan Yu receives wake-up protection after a throw knockdown and cannot be hit during it', () => {
    const sim = makeSim(52);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 600, 590); // 100 px in front of Lü Bu
    startBossMove(sim, 'grab');
    // Grab: windup 30 + hold 26 + release at throw tick 12 + flight 24 = landing.
    let events = run(sim, 30 + 26 + 12 + 24 + 1);
    const land = ofType(events, 'throwLand');
    expect(land).toHaveLength(1);
    expect(sim.player.hp).toBe(MAX_HP.player - 15);
    expect(sim.player.state).toBe('knockdown');
    expect(sim.player.invulnTicks).toBeGreaterThan(50);
    const hpNow = sim.player.hp;
    // The throw carries Guan Yu well clear of Lü Bu's normal reach; near a
    // wall the landing is clamped to the 232 px screen-safe margin, still
    // clear of the boss.
    expect(Math.abs(sim.player.x - sim.boss.x)).toBeGreaterThan(340);
    expect(sim.player.x).toBeGreaterThanOrEqual(232);

    // Let Lü Bu finish his throw recovery. For this protection check, stage
    // him already in range (as if he had walked in while Guan Yu was down) and
    // start a Broad Swing that reaches contact during wake-up protection.
    events = run(sim, 9);
    expect(sim.boss.state).toBe('idle');
    sim.player.x = sim.boss.x - 130;
    sim.player.y = sim.boss.y;
    expect(sim.player.invulnTicks).toBeGreaterThan(35);
    startBossMove(sim, 'broadSwing');
    events = events.concat(run(sim, 42));
    const playerHitsTaken = events.filter((e) => e.type === 'hit' && e.who === 'player');
    expect(playerHitsTaken).toHaveLength(0);
    expect(sim.player.hp).toBe(hpNow);

    // Once protection has fully expired, the same move lands normally.
    events = run(sim, 60);
    expect(sim.player.invulnTicks).toBe(0);
    expect(sim.player.state).toBe('idle');
    sim.player.x = sim.boss.x - 130;
    sim.player.y = sim.boss.y;
    startBossMove(sim, 'broadSwing');
    events = events.concat(run(sim, 42));
    const taken = events.filter((e) => e.type === 'hit' && e.who === 'player');
    expect(taken).toHaveLength(1);
    expect(sim.player.hp).toBe(hpNow - 14);
  });
});
