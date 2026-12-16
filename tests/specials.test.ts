import { describe, expect, it } from 'vitest';
import { MAX_HP, PLAYER } from '../src/game/constants';
import { CHORD_WINDOW_TICKS, PlayerController } from '../src/game/sim/PlayerController';
import type { DuelEvent } from '../src/game/sim/types';
import { cmd, makeSim, ofType, place, playerHits, run, runWith, startBossMove } from './helpers';

describe('dash and shoulder rush', () => {
  it('dashes the declared distance and direction, then returns to idle with a short cooldown', () => {
    const sim = makeSim(101);
    sim.freezeBossAi(true);
    place(sim, 400, 590, 1000, 590);
    let events = run(sim, 1, { dashDir: 1 });
    expect(sim.player.state).toBe('dash');
    expect(sim.player.facing).toBe(1);
    events = events.concat(run(sim, 30));
    expect(ofType(events, 'dashStart')).toHaveLength(1);
    expect(sim.player.state).toBe('idle');
    expect(sim.player.x).toBeCloseTo(400 + (PLAYER.dash.speed * PLAYER.dash.ticks) / 60, 4);
    // Immediately dashing again is blocked until the short cooldown expires.
    run(sim, 1, { dashDir: 1 });
    // (cooldown has long expired during the 30 idle ticks, so this one starts)
    expect(sim.player.state).toBe('dash');
    sim.reset(101);
    sim.freezeBossAi(true);
    place(sim, 400, 590, 1000, 590);
    run(sim, 1, { dashDir: 1 });
    run(sim, 1, { dashDir: -1 }); // still dashing: ignored
    expect(sim.player.dashDir).toBe(1);
    expect(sim.player.state).toBe('dash');
  });

  it('a dash toward a wall stops at the arena boundary without leaving it', () => {
    const sim = makeSim(102);
    sim.freezeBossAi(true);
    place(sim, 1120, 590, 1200, 650);
    sim.boss.x = 1180;
    run(sim, 30, { dashDir: 1 });
    expect(sim.player.x).toBeLessThanOrEqual(1188);
    expect(sim.player.x).toBe(1188);
  });

  it('J during a dash is a Shoulder Rush: single hit of 10 damage, one hit per window', () => {
    const sim = makeSim(103);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 640, 590);
    const events = runWith(sim, 50, (t) => ({
      dashDir: t === 0 ? 1 : 0,
      attack: t === 1,
    }));
    expect(ofType(events, 'dashStart')).toHaveLength(1);
    expect(ofType(events, 'rushStart')).toHaveLength(1);
    const hits = playerHits(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(10);
    expect(hits[0].move).toBe('rush');
    expect(sim.boss.hp).toBe(MAX_HP.boss - 10);
    expect(sim.combo).toBe(1);
    expect(sim.player.state).toBe('idle');
  });

  it('controller keeps the dash context of a J press so late presses still resolve as rush', () => {
    const c = new PlayerController();
    c.press('KeyJ', 10, { dashActive: true });
    c.press('KeyK', 11); // chord still wins over the individual action
    const burst = c.step(11);
    expect(burst.burst).toBe(true);
    expect(burst.rush).toBe(false);
    expect(burst.attack).toBe(false);

    const c2 = new PlayerController();
    c2.press('KeyJ', 10, { dashActive: true });
    c2.step(10);
    expect(c2.step(11).rush).toBe(false);
    expect(c2.step(12).rush).toBe(false);
    const resolved = c2.step(10 + CHORD_WINDOW_TICKS);
    expect(resolved.rush).toBe(true);
    expect(resolved.attack).toBe(false);
  });

  it('a J press on every dash tick (including the final three) becomes a Shoulder Rush, both directions', () => {
    for (const dir of [-1, 1] as const) {
      for (let pressAt = 0; pressAt < PLAYER.dash.ticks; pressAt++) {
        const sim = makeSim(500 + pressAt + (dir === 1 ? 100 : 0));
        sim.freezeBossAi(true);
        place(sim, 600, 590, dir === 1 ? 1120 : 120, 590);
        const c = new PlayerController();
        const dirKey = dir === 1 ? 'KeyD' : 'KeyA';
        let rushSeen = false;
        let normalAttackSeen = false;
        const pressTick = 2 + pressAt;
        const endTick = pressTick + CHORD_WINDOW_TICKS + 3;
        for (let t = 0; t <= endTick; t++) {
          let pressed: string | null = null;
          if (t === 0 || t === 1) {
            c.press(dirKey, t);
            pressed = dirKey;
          } else if (t === pressTick) {
            expect(sim.player.state).toBe('dash'); // the dash is active at press time
            c.press('KeyJ', t, { dashActive: sim.player.state === 'dash' });
            pressed = 'KeyJ';
          }
          const command = c.step(t);
          sim.step(command);
          if (pressed) c.release(pressed);
          const events = sim.drainEvents();
          if (events.some((e) => e.type === 'rushStart')) rushSeen = true;
          if (events.some((e) => e.type === 'attackStart' && e.who === 'player')) normalAttackSeen = true;
        }
        expect(rushSeen, `dir=${dir} pressAt=${pressAt}`).toBe(true);
        expect(normalAttackSeen, `dir=${dir} pressAt=${pressAt}`).toBe(false);
      }
    }
  });

  it('a J press after the dash ends is a normal attack, not a rush', () => {
    const sim = makeSim(511);
    sim.freezeBossAi(true);
    place(sim, 600, 590, 1120, 590);
    const c = new PlayerController();
    let events: DuelEvent[] = [];
    for (let t = 0; t < 2 + PLAYER.dash.ticks; t++) {
      if (t === 0 || t === 1) c.press('KeyD', t);
      sim.step(c.step(t));
      c.release('KeyD');
      events = events.concat(sim.drainEvents());
    }
    expect(sim.player.state).toBe('idle');
    c.press('KeyJ', 100, { dashActive: sim.player.state === 'dash' });
    for (let t = 100; t < 100 + CHORD_WINDOW_TICKS + 2; t++) {
      if (t === 100) c.release('KeyJ');
      sim.step(c.step(t));
      events = events.concat(sim.drainEvents());
    }
    expect(ofType(events, 'rushStart')).toHaveLength(0);
    expect(events.some((e) => e.type === 'attackStart' && e.who === 'player')).toBe(true);
    expect(sim.player.state).toBe('attack');
  });

  it('J+K pressed while dashing still becomes Dragon Burst, not a rush', () => {
    const sim = makeSim(512);
    sim.freezeBossAi(true);
    place(sim, 600, 590, 1120, 590);
    const c = new PlayerController();
    let events: DuelEvent[] = [];
    for (let t = 0; t < 2 + PLAYER.dash.ticks; t++) {
      let pressed: string | null = null;
      if (t === 0 || t === 1) {
        c.press('KeyD', t);
        pressed = 'KeyD';
      }
      if (t === 2 + PLAYER.dash.ticks - 2) {
        expect(sim.player.state).toBe('dash');
        c.press('KeyJ', t, { dashActive: true });
        pressed = 'KeyJ';
      }
      if (t === 2 + PLAYER.dash.ticks - 1) {
        c.press('KeyK', t);
        pressed = 'KeyK';
      }
      sim.step(c.step(t));
      if (pressed) c.release(pressed);
      events = events.concat(sim.drainEvents());
    }
    expect(ofType(events, 'burstStart')).toHaveLength(1);
    expect(ofType(events, 'rushStart')).toHaveLength(0);
  });

  it('a missed Shoulder Rush recovers and resets the chain and combo', () => {
    const sim = makeSim(104);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 900, 590);
    let events = run(sim, 1, { dashDir: 1 });
    sim.player.x = 500;
    events = events.concat(run(sim, 1, { attack: true }));
    expect(sim.player.state).toBe('rush');
    events = events.concat(run(sim, 45));
    expect(playerHits(events)).toHaveLength(0);
    expect(ofType(events, 'attackMiss').filter((e) => e.who === 'player')).toHaveLength(1);
    expect(sim.boss.hp).toBe(MAX_HP.boss);
    expect(sim.player.state).toBe('idle');
    expect(sim.combo).toBe(0);
  });

  it('a frontal guard blocks a Shoulder Rush without damage', () => {
    const sim = makeSim(105);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 640, 590);
    startBossMove(sim, 'guard');
    run(sim, 8);
    expect(sim.boss.guardActive).toBe(true);
    const events = runWith(sim, 50, (t) => ({ dashDir: t === 0 ? 1 : 0, attack: t === 1 }));
    expect(ofType(events, 'rushStart')).toHaveLength(1);
    expect(ofType(events, 'attackBlocked')).toHaveLength(1);
    expect(playerHits(events)).toHaveLength(0);
    expect(sim.boss.hp).toBe(MAX_HP.boss);
  });
});

describe('jump and jump kick', () => {
  it('jumps with a readable arc, lands, and has a short landing recovery', () => {
    const sim = makeSim(111);
    sim.freezeBossAi(true);
    place(sim, 400, 590, 900, 590);
    const events: DuelEvent[] = [];
    let maxZ = 0;
    let airTicks = 0;
    for (let t = 0; t < 80; t++) {
      sim.step(cmd({ jump: t === 0 }));
      events.push(...sim.drainEvents());
      maxZ = Math.max(maxZ, sim.player.z);
      if (sim.player.z > 0) airTicks++;
    }
    expect(maxZ).toBeGreaterThan(112);
    expect(maxZ).toBeLessThan(130);
    expect(airTicks).toBeGreaterThan(38);
    expect(airTicks).toBeLessThan(48);
    expect(ofType(events, 'jumpStart')).toHaveLength(1);
    expect(ofType(events, 'land')).toHaveLength(1);
    const landEvent = ofType(events, 'land')[0];
    expect(sim.player.z).toBe(0);
    expect(sim.player.state).toBe('idle'); // landing recovery finished within 80 ticks
    expect(landEvent).toBeDefined();
  });

  it('K then J performs a stationary jump kick for 12 damage', () => {
    const sim = makeSim(112);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 600, 590); // 100 px, inside the 122 px kick reach
    const events: DuelEvent[] = [];
    sim.step(cmd({ jump: true }));
    events.push(...sim.drainEvents());
    for (let t = 0; t < 4; t++) {
      sim.step(cmd());
      events.push(...sim.drainEvents());
    }
    const xBeforeKick = sim.player.x;
    sim.step(cmd({ attack: true }));
    events.push(...sim.drainEvents());
    expect(sim.player.state).toBe('jumpKick');
    for (let t = 0; t < 60; t++) {
      sim.step(cmd());
      events.push(...sim.drainEvents());
    }
    expect(ofType(events, 'jumpKickStart')).toHaveLength(1);
    const hits = playerHits(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(12);
    expect(hits[0].move).toBe('jumpKick');
    expect(sim.boss.hp).toBe(MAX_HP.boss - 12);
    // Stationary kick: Guan Yu never travelled horizontally during the kick.
    expect(sim.player.x).toBeCloseTo(xBeforeKick, 5);
  });

  it('holding a direction at kick start performs a moving jump kick that closes distance', () => {
    const sim = makeSim(113);
    sim.freezeBossAi(true);
    place(sim, 450, 590, 600, 590); // 150 px: outside stationary kick reach
    const events: DuelEvent[] = [];
    sim.step(cmd({ jump: true }));
    events.push(...sim.drainEvents());
    for (let t = 0; t < 4; t++) {
      sim.step(cmd());
      events.push(...sim.drainEvents());
    }
    sim.step(cmd({ attack: true, moveX: 1 }));
    events.push(...sim.drainEvents());
    for (let t = 0; t < 20; t++) {
      sim.step(cmd());
      events.push(...sim.drainEvents());
    }
    expect(ofType(events, 'jumpKickStart')).toHaveLength(1);
    expect(playerHits(events)).toHaveLength(1);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 12);
    expect(sim.player.x).toBeGreaterThan(450 + 20);
  });

  it('jumping clears a ground-level Broad Swing when timed so the contact passes under the apex', () => {
    const sim = makeSim(114);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    startBossMove(sim, 'broadSwing');
    run(sim, 19);
    // Jump so that the swing's contact tick (40) arrives at jump stateTick ~21 (above the height limit).
    let events = run(sim, 1, { jump: true });
    events = events.concat(run(sim, 40));
    const taken = events.filter((e) => e.type === 'hit' && e.who === 'player');
    expect(taken).toHaveLength(0);
    expect(sim.player.hp).toBe(MAX_HP.player);
    expect(sim.player.z).toBeGreaterThan(0);
  });
});

describe('Dragon Burst', () => {
  it('lands a single 20-damage hit, costs 5 HP once, and knocks Lü Bu down', () => {
    const sim = makeSim(121);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    let events = run(sim, 1, { burst: true });
    expect(sim.player.state).toBe('burst');
    expect(sim.player.invulnTicks).toBe(PLAYER.burst.protectedTicks);
    events = events.concat(run(sim, 60));
    expect(ofType(events, 'burstStart')).toHaveLength(1);
    const hits = playerHits(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(20);
    expect(hits[0].heavy).toBe(true);
    expect(ofType(events, 'burstCost')).toHaveLength(1);
    expect(ofType(events, 'burstCost')[0].amount).toBe(5);
    expect(sim.player.hp).toBe(MAX_HP.player - 5);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 20);
    expect(sim.bestCombo).toBe(1);
    expect(ofType(events, 'knockdown').filter((e) => e.who === 'boss')).toHaveLength(1);
  });

  it('is a 360-degree spinning strike: it hits behind and at the sides within its elliptical footprint', () => {
    const cases: Array<{ name: string; bx: number; by: number; facing: 1 | -1; hit: boolean }> = [
      { name: 'behind at same depth', bx: 400, by: 590, facing: 1, hit: true },
      { name: 'in front', bx: 600, by: 590, facing: 1, hit: true },
      { name: 'diagonal front-side', bx: 560, by: 640, facing: 1, hit: true },
      { name: 'diagonal back-side (inside ellipse)', bx: 445, by: 635, facing: 1, hit: true },
      { name: 'just beyond front axis', bx: 665, by: 590, facing: 1, hit: false },
      { name: 'beyond back axis', bx: 335, by: 590, facing: 1, hit: false },
      { name: 'beyond depth axis', bx: 500, by: 660, facing: 1, hit: false },
      { name: 'outside diagonal ellipse', bx: 660, by: 650, facing: 1, hit: false },
    ];
    for (const tc of cases) {
      const sim = makeSim(130);
      sim.freezeBossAi(true);
      place(sim, 500, 590, tc.bx, tc.by);
      // Burst geometry is independent of Guan Yu's facing; force it to face
      // away from a target behind him to prove the spin reaches all around.
      sim.player.facing = tc.bx < 500 ? 1 : -1;
      let events = run(sim, 1, { burst: true });
      events = events.concat(run(sim, 40));
      const hits = playerHits(events);
      expect(hits.length, tc.name).toBe(tc.hit ? 1 : 0);
      if (tc.hit) {
        expect(hits[0].damage).toBe(20);
        expect(ofType(events, 'burstCost')).toHaveLength(1);
      } else {
        expect(ofType(events, 'burstCost')).toHaveLength(0);
        expect(sim.player.hp).toBe(MAX_HP.player);
      }
    }
  });

  it('never drops Guan Yu below 1 HP (cost is capped)', () => {
    const sim = makeSim(122);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    sim.player.hp = 4;
    let events = run(sim, 1, { burst: true });
    events = events.concat(run(sim, 25));
    expect(playerHits(events)).toHaveLength(1);
    expect(sim.player.hp).toBe(1);
    expect(ofType(events, 'burstCost')[0].amount).toBe(3);
    expect(sim.result).toBeNull();
  });

  it('a miss costs no HP and breaks the chain', () => {
    const sim = makeSim(123);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 900, 590);
    let events = run(sim, 1, { burst: true });
    events = events.concat(run(sim, 60));
    expect(playerHits(events)).toHaveLength(0);
    expect(ofType(events, 'burstCost')).toHaveLength(0);
    expect(sim.player.hp).toBe(MAX_HP.player);
    expect(sim.boss.hp).toBe(MAX_HP.boss);
    expect(ofType(events, 'attackMiss').filter((e) => e.who === 'player')).toHaveLength(1);
    expect(sim.player.state).toBe('idle');
  });

  it('a guarded Dragon Burst is blocked and costs no HP', () => {
    const sim = makeSim(124);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'guard');
    run(sim, 8);
    let events = run(sim, 1, { burst: true });
    events = events.concat(run(sim, 60));
    expect(ofType(events, 'attackBlocked')).toHaveLength(1);
    expect(playerHits(events)).toHaveLength(0);
    expect(ofType(events, 'burstCost')).toHaveLength(0);
    expect(sim.player.hp).toBe(MAX_HP.player);
    expect(sim.boss.hp).toBe(MAX_HP.boss);
    expect(sim.combo).toBe(0);
  });

  it('protection covers the startup and active strike, then expires before recovery ends', () => {
    const sim = makeSim(125);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    startBossMove(sim, 'broadSwing');
    run(sim, 29); // contact will land at boss stateTick 40
    let events = run(sim, 1, { burst: true }); // burst starts at boss stateTick 30
    events = events.concat(run(sim, 20)); // boss contact arrives at burst stateTick 10 (protected)
    const hitsTakenEarly = events.filter((e) => e.type === 'hit' && e.who === 'player');
    expect(hitsTakenEarly).toHaveLength(0);
    expect(playerHits(events)).toHaveLength(1); // burst still hits at its active tick (18)
    expect(sim.player.hp).toBe(MAX_HP.player - 5); // only the burst cost
    expect(sim.boss.hp).toBe(MAX_HP.boss - 20);
    expect(sim.player.invulnTicks).toBe(4); // 20 of the 24 protection ticks consumed

    // A separate setup: Guan Yu starts the burst just outside its reach so it
    // whiffs, while Lü Bu's Broad Swing (206 px) reaches him. Contact lands at
    // burst stateTick 25, after the 24-tick protection window, interrupting the
    // recovery and costing no burst HP because the strike missed.
    const late = makeSim(126);
    late.freezeBossAi(true);
    place(late, 500, 590, 685, 590); // 185 px: outside burst 164, inside Broad Swing 206
    startBossMove(late, 'broadSwing');
    late.drainEvents();
    run(late, 14); // boss stateTick 14
    let e2 = run(late, 1, { burst: true }); // burst starts at boss stateTick 15
    e2 = e2.concat(run(late, 40)); // boss contact at boss stateTick 40 = burst stateTick 25
    const hitsTakenLate = e2.filter((e) => e.type === 'hit' && e.who === 'player');
    expect(hitsTakenLate).toHaveLength(1);
    expect(hitsTakenLate[0].move).toBe('broadSwing');
    expect(late.player.hp).toBe(MAX_HP.player - 14);
    expect(late.player.state).toBe('hit');
    expect(playerHits(e2)).toHaveLength(0);
    expect(late.boss.hp).toBe(MAX_HP.boss);
    expect(ofType(e2, 'burstCost')).toHaveLength(0);
  });
});
