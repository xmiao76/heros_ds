import { describe, expect, it } from 'vitest';
import {
  ARENA,
  BOSS,
  MAX_HP,
  PLAYER,
  START_POS,
  TICK_MS,
} from '../src/game/constants';
import { cmd, makeSim, ofType, place, playerHits, run, startBossMove } from './helpers';

describe('opening state and reset', () => {
  it('opens with Guan Yu left, Lü Bu right, just outside attack range, at full health', () => {
    const sim = makeSim(11);
    expect(sim.player.x).toBe(START_POS.player.x);
    expect(sim.boss.x).toBe(START_POS.boss.x);
    expect(sim.player.x).toBeLessThan(sim.boss.x);
    expect(sim.player.facing).toBe(1);
    expect(sim.boss.facing).toBe(-1);
    const gap = sim.boss.x - sim.player.x;
    expect(gap).toBeGreaterThan(PLAYER.attacks[3].range);
    expect(gap).toBeGreaterThan(BOSS.broadSwing.range);
    expect(sim.player.hp).toBe(MAX_HP.player);
    expect(sim.boss.hp).toBe(MAX_HP.boss);
    expect(sim.result).toBeNull();
    expect(sim.tickCount).toBe(0);
    expect(sim.elapsedMs).toBe(0);
    expect(sim.phase).toBe(1);
    const view = sim.view();
    expect(view.player.state).toBe('idle');
    expect(view.boss.state).toBe('idle');
    expect(view.combo).toBe(0);
    expect(view.bestCombo).toBe(0);
  });

  it('reset() restores a completely fresh duel', () => {
    const sim = makeSim(11);
    sim.freezeBossAi(true);
    place(sim, 500, 600, 660, 600);
    sim.boss.hp = 50;
    sim.combo = 7;
    sim.bestCombo = 7;
    run(sim, 120, { attack: true });
    sim.reset(99);
    expect(sim.tickCount).toBe(0);
    expect(sim.elapsedMs).toBe(0);
    expect(sim.player.hp).toBe(MAX_HP.player);
    expect(sim.boss.hp).toBe(MAX_HP.boss);
    expect(sim.player.x).toBe(START_POS.player.x);
    expect(sim.boss.x).toBe(START_POS.boss.x);
    expect(sim.player.state).toBe('idle');
    expect(sim.boss.state).toBe('idle');
    expect(sim.combo).toBe(0);
    expect(sim.bestCombo).toBe(0);
    expect(sim.phase).toBe(1);
    expect(sim.thresholdsHit).toEqual([false, false]);
    expect(sim.result).toBeNull();
    expect(sim.drainEvents()).toEqual([]);
  });

  it('elapsed time advances at exactly 60 Hz', () => {
    const sim = makeSim(2);
    sim.freezeBossAi(true);
    run(sim, 60);
    expect(sim.tickCount).toBe(60);
    expect(sim.elapsedMs).toBeCloseTo(1000, 5);
    expect(60 * TICK_MS).toBeCloseTo(1000, 5);
  });
});

describe('movement, facing and ground depth', () => {
  it('moves horizontally and in depth while both fighters keep facing each other', () => {
    const sim = makeSim(3);
    sim.freezeBossAi(true);
    place(sim, 400, 590, 1000, 590);
    run(sim, 30, { moveX: 1 });
    expect(sim.player.x).toBeCloseTo(400 + (PLAYER.walkSpeedX * 30) / 60, 5);
    expect(sim.player.facing).toBe(1); // toward Lü Bu, who is to the right
    expect(sim.boss.facing).toBe(-1);
    expect(sim.player.state).toBe('walk');

    const xBefore = sim.player.x;
    run(sim, 20, { moveX: -1 });
    expect(sim.player.x).toBeCloseTo(xBefore - (PLAYER.walkSpeedX * 20) / 60, 5);
    // Walking away does not turn Guan Yu's back to his opponent.
    expect(sim.player.facing).toBe(1);
    expect(sim.boss.facing).toBe(-1);

    const yBefore = sim.player.y;
    run(sim, 20, { moveY: -1 });
    expect(sim.player.y).toBeCloseTo(yBefore - (PLAYER.walkSpeedY * 20) / 60, 5);
    expect(sim.player.facing).toBe(1); // depth movement keeps mutual facing
    expect(sim.boss.facing).toBe(-1);
    run(sim, 20, { moveY: 1 });
    expect(sim.player.y).toBeCloseTo(yBefore, 5);
  });

  it('clamps both fighters inside the arena bounds', () => {
    const sim = makeSim(4);
    sim.freezeBossAi(true);
    place(sim, 200, 560, 1000, 600);
    run(sim, 200, { moveX: -1, moveY: -1 });
    expect(sim.player.x).toBe(ARENA.left);
    expect(sim.player.y).toBe(ARENA.depthMin);
    run(sim, 400, { moveX: 1 });
    run(sim, 200, { moveY: 1 });
    expect(sim.player.x).toBe(ARENA.right);
    expect(sim.player.y).toBe(ARENA.depthMax);
  });

  it('checks ground depth separately from horizontal range', () => {
    const sim = makeSim(5);
    sim.freezeBossAi(true);
    // 160 px horizontally (inside attack 1 reach) but 70 px apart in depth.
    place(sim, 400, 540, 560, 610);
    let events = run(sim, 26, { attack: true });
    expect(playerHits(events)).toHaveLength(0);
    expect(sim.boss.hp).toBe(MAX_HP.boss);

    sim.reset(5);
    sim.freezeBossAi(true);
    place(sim, 400, 560, 560, 600);
    events = run(sim, 26, { attack: true });
    expect(playerHits(events)).toHaveLength(1);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 6);
  });

  it('checks jump height separately from horizontal range', () => {
    const sim = makeSim(6);
    sim.freezeBossAi(true);
    place(sim, 400, 590, 620, 590); // 220 px away: out of reach even at ground level
    run(sim, 2, { jump: true });
    // Move right in the air toward Lü Bu while jumping; attack reach is 184 max on attack 1.
    let events: ReturnType<typeof run> = [];
    for (let i = 0; i < 12; i++) {
      events = events.concat(run(sim, 1, { moveX: 1 }));
    }
    expect(sim.player.z).toBeGreaterThan(40);
    const zBeforeAttack = sim.player.z;
    events = events.concat(run(sim, 30, { attack: true }));
    expect(zBeforeAttack).toBeGreaterThan(40);
    // No ground attack should have been started while airborne: J triggers a jump kick only.
    expect(ofType(events, 'attackStart')).toHaveLength(0);
    expect(ofType(events, 'jumpKickStart')).toHaveLength(1);
  });
});

describe('duel end states', () => {
  it('ends in victory when Lü Bu reaches 0 HP and ignores further attacks', () => {
    const sim = makeSim(7);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    sim.boss.hp = 6;
    const events = run(sim, 26, { attack: true });
    const hit = playerHits(events)[0];
    expect(hit).toBeDefined();
    expect(hit.tick).toBe(20);
    expect(hit.damage).toBe(6);
    expect(sim.boss.hp).toBe(0);
    expect(sim.result).toBe('victory');
    expect(sim.winner).toBe('player');
    expect(sim.boss.state).toBe('defeat');
    expect(sim.tickCount).toBe(21); // the KO tick is counted, then time freezes
    const elapsedAtEnd = sim.elapsedMs;

    const after = run(sim, 120, { attack: true, burst: true, moveX: 1 });
    expect(sim.elapsedMs).toBe(elapsedAtEnd);
    expect(sim.tickCount).toBe(21);
    expect(sim.result).toBe('victory');
    expect(playerHits(after)).toHaveLength(0);
    expect(events.concat(after).some((e) => e.type === 'result' && e.detail === 'victory')).toBe(true);
    expect(after.concat(events).filter((e) => e.type === 'victoryPose')).toHaveLength(1);
    expect(sim.player.state).toBe('victory');
    expect(sim.player.hp).toBe(MAX_HP.player);
  });

  it('ends in defeat when Guan Yu reaches 0 HP; Lü Bu stops attacking', () => {
    const sim = makeSim(8);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 640, 590);
    sim.player.hp = 10;
    startBossMove(sim, 'broadSwing');
    const events = run(sim, 50);
    const hits = events.filter((e) => e.type === 'hit' && e.who === 'player');
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(10);
    expect(hits[0].tick).toBe(39); // 40th step after the warning began
    expect(sim.player.hp).toBe(0);
    expect(sim.result).toBe('defeat');
    expect(sim.winner).toBe('boss');
    expect(sim.player.state).toBe('defeat');
    const after = run(sim, 90);
    expect(playerHits(after)).toHaveLength(0);
    expect(sim.boss.state).toBe('victory');
    expect(sim.player.state).toBe('defeat');
  });

  it('a same-tick double knockout is a draw', () => {
    const sim = makeSim(9);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590); // 150 px apart, inside both reach windows
    sim.boss.hp = 6;
    sim.player.hp = 5;
    startBossMove(sim, 'broadSwing');
    // Broad Swing contact is boss stateTick 40. Attack 1 contact is stateTick 20.
    run(sim, 19);
    expect(sim.boss.state).toBe('broadSwing');
    expect(sim.boss.stateTick).toBe(19);
    let events = run(sim, 1, { attack: true });
    expect(sim.player.state).toBe('attack');
    expect(sim.player.stateTick).toBe(0);
    events = events.concat(run(sim, 20));
    const hits = events.filter((e) => e.type === 'hit');
    expect(hits.some((h) => h.who === 'boss')).toBe(true);
    expect(hits.some((h) => h.who === 'player')).toBe(true);
    expect(hits.find((h) => h.who === 'boss')!.tick).toBe(hits.find((h) => h.who === 'player')!.tick);
    expect(sim.player.hp).toBe(0);
    expect(sim.boss.hp).toBe(0);
    expect(sim.result).toBe('draw');
    expect(sim.winner).toBeNull();
    expect(sim.player.state).toBe('defeat');
    expect(sim.boss.state).toBe('defeat');
    const after = run(sim, 60);
    expect(after.filter((e) => e.type === 'victoryPose')).toHaveLength(0);
    expect(sim.player.state).toBe('defeat');
    expect(sim.boss.state).toBe('defeat');
  });

  it('combo expires after three seconds without a hit', () => {
    const sim = makeSim(10);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 660, 590);
    // One J press only (no queued follow-up).
    let events = run(sim, 1, { attack: true });
    events = events.concat(run(sim, 21));
    expect(playerHits(events)).toHaveLength(1);
    expect(sim.combo).toBe(1);
    expect(sim.bestCombo).toBe(1);
    events = run(sim, PLAYER.comboIdleTicks + 5);
    expect(sim.combo).toBe(0);
    expect(sim.bestCombo).toBe(1);
    expect(ofType(events, 'comboExpire').length).toBeGreaterThanOrEqual(1);
  });
});

// Keep helper imports referenced for future additions.
void cmd;
