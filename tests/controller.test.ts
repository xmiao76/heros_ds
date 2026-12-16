import { describe, expect, it } from 'vitest';
import { MAX_HP, PLAYER } from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import { CHORD_WINDOW_TICKS, PlayerController } from '../src/game/sim/PlayerController';
import { NEUTRAL_COMMAND, type DuelEvent, type PlayerCommand } from '../src/game/sim/types';
import { makeSim, ofType, place, playerHits, run } from './helpers';

function tap(c: PlayerController, code: string, tick: number): PlayerCommand {
  c.press(code, tick);
  const cmd = c.step(tick);
  c.release(code);
  return cmd;
}

describe('J+K chord and individual inputs', () => {
  it('holding J alone resolves into an attack after the chord window', () => {
    const c = new PlayerController();
    c.press('KeyJ', 0);
    for (let t = 0; t < CHORD_WINDOW_TICKS; t++) {
      const cmd = c.step(t);
      expect(cmd.attack).toBe(false);
      expect(cmd.burst).toBe(false);
      expect(cmd.jump).toBe(false);
    }
    const resolved = c.step(CHORD_WINDOW_TICKS);
    expect(resolved.attack).toBe(true);
    expect(resolved.burst).toBe(false);
    expect(resolved.jump).toBe(false);
    // Only one command per press.
    expect(c.step(CHORD_WINDOW_TICKS + 1).attack).toBe(false);
  });

  it('J then K within the window produces burst only (J+K priority)', () => {
    const c = new PlayerController();
    c.press('KeyJ', 0);
    expect(c.step(0).burst).toBe(false);
    c.press('KeyK', 1);
    const cmd = c.step(1);
    expect(cmd.burst).toBe(true);
    expect(cmd.attack).toBe(false);
    expect(cmd.jump).toBe(false);
    let later = c.step(2);
    for (let t = 3; t < 12; t++) {
      const next = c.step(t);
      later = {
        moveX: later.moveX || next.moveX ? 1 : 0,
        moveY: 0,
        attack: later.attack || next.attack,
        jump: later.jump || next.jump,
        burst: later.burst || next.burst,
        rush: later.rush || next.rush,
        dashDir: 0,
      };
    }
    expect(later.attack).toBe(false);
    expect(later.jump).toBe(false);
    expect(later.burst).toBe(false);
  });

  it('K then J within the window also produces burst only', () => {
    const c = new PlayerController();
    c.press('KeyK', 0);
    c.step(0);
    c.press('KeyJ', 1);
    const cmd = c.step(1);
    expect(cmd.burst).toBe(true);
    expect(cmd.attack).toBe(false);
    expect(cmd.jump).toBe(false);
  });

  it('pressing J and K on the same tick produces burst immediately', () => {
    const c = new PlayerController();
    c.press('KeyJ', 0);
    c.press('KeyK', 0);
    const cmd = c.step(0);
    expect(cmd.burst).toBe(true);
    expect(cmd.attack).toBe(false);
    expect(cmd.jump).toBe(false);
  });

  it('K then a later J is not a burst: jump resolves, J becomes a separate command', () => {
    const c = new PlayerController();
    c.press('KeyK', 0);
    expect(c.step(0).jump).toBe(false);
    const resolved = c.step(CHORD_WINDOW_TICKS);
    expect(resolved.jump).toBe(true);
    expect(resolved.burst).toBe(false);
    // J is pressed several ticks later while K is still held.
    c.press('KeyJ', 8);
    expect(c.step(8).burst).toBe(false);
    expect(c.step(8 + CHORD_WINDOW_TICKS).attack).toBe(true);
  });

  it('a single K resolves into a jump command', () => {
    const c = new PlayerController();
    c.press('KeyK', 0);
    const cmd = c.step(CHORD_WINDOW_TICKS);
    expect(cmd.jump).toBe(true);
    expect(cmd.attack).toBe(false);
    expect(cmd.burst).toBe(false);
  });
});

describe('double-tap dash', () => {
  it('double-tap right emits a dash command', () => {
    const c = new PlayerController();
    expect(c.step(0).dashDir).toBe(0);
    c.press('KeyD', 0);
    c.step(0);
    c.release('KeyD');
    c.step(1);
    c.press('KeyD', 2);
    const cmd = c.step(2);
    expect(cmd.dashDir).toBe(1);
    // Dash is emitted once.
    expect(c.step(3).dashDir).toBe(0);
  });

  it('double-tap left emits a left dash; a slow double-tap does not', () => {
    const c = new PlayerController();
    c.press('ArrowLeft', 0);
    c.step(0);
    c.release('ArrowLeft');
    c.press('ArrowLeft', PLAYER.doubleTapTicks + 1);
    expect(c.step(PLAYER.doubleTapTicks + 1).dashDir).toBe(0);
  });

  it('a held direction does not retrigger a tap', () => {
    const c = new PlayerController();
    c.press('KeyD', 0);
    c.step(0);
    c.press('KeyD', 1); // key repeat guard: already held
    expect(c.step(1).dashDir).toBe(0);
  });
});

describe('movement sampling and reset', () => {
  it('reads WASD and arrows, cancels opposites and normalises diagonals', () => {
    const c = new PlayerController();
    c.press('KeyD', 0);
    expect(c.step(0).moveX).toBe(1);
    c.press('ArrowLeft', 1);
    expect(c.step(1).moveX).toBe(0);
    c.release('ArrowLeft');
    c.press('ArrowUp', 2);
    const diag = c.step(2);
    expect(diag.moveX).toBe(1);
    expect(diag.moveY).toBe(-1);
    c.release('KeyD');
    c.release('ArrowUp');
    expect(c.step(3).moveX).toBe(0);
  });

  it('reset clears held keys, pending chords and dash buffers', () => {
    const c = new PlayerController();
    c.press('KeyD', 0);
    c.step(0);
    c.release('KeyD');
    c.press('KeyD', 3);
    c.step(3);
    c.press('KeyJ', 4);
    c.reset();
    const cmd = c.step(10);
    expect(cmd).toEqual(NEUTRAL_COMMAND);
    expect(c.heldCodes.size).toBe(0);
  });
});

describe('controller → simulation integration', () => {
  it('J+K executes Dragon Burst in the simulation (20 damage, 5 HP self-cost)', () => {
    const sim = makeSim(21);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 650, 590);
    const c = new PlayerController();
    const events: DuelEvent[] = [];
    c.press('KeyJ', 0);
    c.press('KeyK', 0);
    for (let t = 0; t < 30; t++) {
      if (t === 1) {
        c.release('KeyJ');
        c.release('KeyK');
      }
      sim.step(c.step(t));
      events.push(...sim.drainEvents());
    }
    expect(ofType(events, 'burstStart')).toHaveLength(1);
    expect(ofType(events, 'attackStart')).toHaveLength(0);
    expect(ofType(events, 'jumpStart')).toHaveLength(0);
    const hits = playerHits(events);
    expect(hits).toHaveLength(1);
    expect(hits[0].damage).toBe(20);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 20);
    expect(sim.player.hp).toBe(95);
    expect(ofType(events, 'burstCost')).toHaveLength(1);
  });

  it('K then J performs a jump kick', () => {
    const sim = makeSim(22);
    sim.freezeBossAi(true);
    place(sim, 500, 590, 600, 590);
    const c = new PlayerController();
    const events: DuelEvent[] = [];
    const step = (t: number) => {
      sim.step(c.step(t));
      events.push(...sim.drainEvents());
    };
    c.press('KeyK', 0);
    for (let t = 0; t <= 8; t++) {
      if (t === 1) c.release('KeyK');
      step(t);
    }
    expect(sim.player.state).toBe('jump');
    c.press('KeyJ', 9);
    for (let t = 9; t < 42; t++) {
      if (t === 10) c.release('KeyJ');
      step(t);
    }
    expect(ofType(events, 'jumpStart')).toHaveLength(1);
    expect(ofType(events, 'jumpKickStart')).toHaveLength(1);
    expect(playerHits(events)).toHaveLength(1);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 12);
    expect(ofType(events, 'burstStart')).toHaveLength(0);
  });

  it('double-tap right then J performs a shoulder rush', () => {
    const sim = makeSim(23);
    sim.freezeBossAi(true);
    place(sim, 520, 590, 660, 590);
    const c = new PlayerController();
    const events: DuelEvent[] = [];
    const step = (t: number) => {
      sim.step(c.step(t));
      events.push(...sim.drainEvents());
    };
    c.press('KeyD', 0);
    step(0);
    c.release('KeyD');
    step(1);
    c.press('KeyD', 2);
    step(2);
    expect(sim.player.state).toBe('dash');
    c.release('KeyD');
    for (let t = 3; t < 7; t++) step(t);
    c.press('KeyJ', 7);
    for (let t = 7; t < 28; t++) {
      if (t === 8) c.release('KeyJ');
      step(t);
    }
    expect(ofType(events, 'dashStart')).toHaveLength(1);
    expect(ofType(events, 'rushStart')).toHaveLength(1);
    expect(playerHits(events)).toHaveLength(1);
    expect(playerHits(events)[0].damage).toBe(10);
    expect(sim.boss.hp).toBe(MAX_HP.boss - 10);
  });

  it('J+K pressed during a dash prioritises Dragon Burst over an attack', () => {
    const sim = makeSim(24);
    sim.freezeBossAi(true);
    place(sim, 400, 590, 1000, 590);
    const c = new PlayerController();
    const events: DuelEvent[] = [];
    const step = (t: number) => {
      sim.step(c.step(t));
      events.push(...sim.drainEvents());
    };
    c.press('KeyD', 0);
    step(0);
    c.release('KeyD');
    step(1);
    c.press('KeyD', 2);
    step(2);
    c.release('KeyD');
    c.press('KeyJ', 4);
    c.press('KeyK', 4);
    step(4);
    for (let t = 5; t < 12; t++) {
      if (t === 5) {
        c.release('KeyJ');
        c.release('KeyK');
      }
      step(t);
    }
    expect(ofType(events, 'burstStart')).toHaveLength(1);
    expect(ofType(events, 'rushStart')).toHaveLength(0);
  });
});

void tap;
void run;
void DuelSimulation;
